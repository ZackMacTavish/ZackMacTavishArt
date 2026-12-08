#!/usr/bin/env node
/**
 * Generate per-route social-sharing (Open Graph / Twitter) images.
 *
 * Artwork outputs are 1200×630 progressive JPEGs. The home logo also ships
 * in landscape, X, and square ratios so each link surface can choose its
 * preferred crop without altering the mark:
 *   - Facebook / Meta     1200×630, < 8 MB, JPG or PNG
 *   - LinkedIn            1200×627, < 5 MB, JPG or PNG
 *   - X / Twitter         1200×628 (summary_large_image), < 5 MB
 *   - Microsoft Teams     uses Open Graph; same 1200×630 works
 *   - Slack / Discord     Open Graph; same 1200×630 works
 *   - iMessage / WhatsApp Open Graph; same 1200×630 works
 *
 * Source images live in src/assets/ ; outputs are written to public/og/ where
 * they ship as static, hashed-deploy-stable URLs (https://zackmactavish.com/og/{slug}.jpg).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src', 'assets');
const OUT = path.join(ROOT, 'public', 'og');

// Per-route source image + alt text. The alt is what surfaces in social
// previews and assistive tech.
const ROUTES = [
  {
    slug: 'home',
    source: 'og/website-logoresolutions-square-logo-1200px.png',
    alt: 'White Zack MacTavish logo on a black background.',
    logo: true,
  },
  {
    slug: 'about',
    source: 'Me.jpeg',
    alt: 'Portrait of artist Zack MacTavish.',
    // Portraits look better with the subject biased toward the top.
    position: 'top',
  },
  {
    slug: '3d',
    source: 'House—Mash.jpg',
    alt: '3D rendered house composition from Zack MacTavish — 3D & Graffiti work.',
  },
  {
    slug: 'composition',
    source: 'Composition-BackCover-Pt.2-01.jpg',
    alt: 'Back cover composition piece from Zack MacTavish — Composition series.',
  },
  {
    slug: 'dwelling',
    source: 'CapeHouseLg.jpg',
    alt: 'Cape house painting from Zack MacTavish — Dwelling series.',
  },
  {
    slug: 'photography',
    source: 'Aquarium.jpg',
    alt: 'Aquarium photograph by Zack MacTavish — Photography series.',
  },
  {
    slug: 'printmaking',
    source: '52.jpg',
    alt: 'Print from Zack MacTavish — Printmaking series.',
  },
];

const TARGET_WIDTH = 1200;
const TARGET_HEIGHT = 630;
const TWITTER_HEIGHT = 628;
// Quality 82 keeps every output well under 300KB while staying visually clean.
const JPEG_OPTIONS = {
  quality: 82,
  mozjpeg: true,
  chromaSubsampling: '4:4:4',
  progressive: true,
};

function ensureOutDir() {
  fs.mkdirSync(OUT, { recursive: true });
}

async function renderLogoVariant(inputPath, outputPath, width, height, format = 'jpeg') {
  const markSize = Math.round(Math.min(width, height) * 0.76);
  const mark = await sharp(inputPath)
    .grayscale()
    .threshold(240)
    .negate()
    .trim({ background: '#000000' })
    .resize(markSize, markSize, { fit: 'inside' })
    .png()
    .toBuffer();
  const canvas = sharp({
    create: {
      width,
      height,
      channels: 3,
      background: '#000000',
    },
  }).composite([{ input: mark, gravity: 'center' }]);

  if (format === 'png') {
    await canvas.removeAlpha().png({ compressionLevel: 9 }).toFile(outputPath);
  } else {
    await canvas.jpeg(JPEG_OPTIONS).toFile(outputPath);
  }
}

async function renderRoute(route) {
  const inputPath = path.join(SRC, route.source);
  if (!fs.existsSync(inputPath)) {
    console.warn(`[og] SKIP ${route.slug}: missing source ${route.source}`);
    return null;
  }
  const outputFile = route.logo ? 'home-og-black.jpg' : `${route.slug}.jpg`;
  const outputPath = path.join(OUT, outputFile);

  if (route.logo) {
    await renderLogoVariant(inputPath, outputPath, TARGET_WIDTH, TARGET_HEIGHT);
    await renderLogoVariant(inputPath, path.join(OUT, 'home-x-black.jpg'), TARGET_WIDTH, TWITTER_HEIGHT);
    await renderLogoVariant(inputPath, path.join(OUT, 'home-square-black.jpg'), TARGET_WIDTH, TARGET_WIDTH);
    await renderLogoVariant(inputPath, path.join(ROOT, 'public', 'og-default-black.png'), TARGET_WIDTH, TARGET_HEIGHT, 'png');
    await renderLogoVariant(inputPath, path.join(ROOT, 'public', 'og-default-square-black.png'), TARGET_WIDTH, TARGET_WIDTH, 'png');
  } else {
    await sharp(inputPath)
      .resize(TARGET_WIDTH, TARGET_HEIGHT, {
        fit: 'cover',
        position: route.position || 'attention',
      })
      .jpeg(JPEG_OPTIONS)
      .toFile(outputPath);
  }
  const size = fs.statSync(outputPath).size;
  console.log(
    `[og] ${route.slug.padEnd(12)} -> ${path.relative(ROOT, outputPath)}  ${(size / 1024).toFixed(1)} KB`,
  );
  return { slug: route.slug, alt: route.alt, bytes: size, file: outputFile };
}

async function run() {
  ensureOutDir();
  const results = [];
  for (const route of ROUTES) {
    const result = await renderRoute(route);
    if (result) results.push(result);
  }

  // Persist a manifest with alt text so the prerender step can read it back.
  const manifest = Object.fromEntries(results.map((result) => {
    const entry = { file: result.file, alt: result.alt };
    if (result.slug === 'home') {
      entry.variants = {
        openGraph: {
          file: 'home-og-black.jpg',
          width: 1200,
          height: 630,
          surfaces: ['Microsoft Teams', 'Facebook', 'LinkedIn', 'Slack', 'Discord', 'Bluesky', 'Mastodon', 'WhatsApp', 'iMessage'],
        },
        x: { file: 'home-x-black.jpg', width: 1200, height: 628, surfaces: ['X'] },
        square: { file: 'home-square-black.jpg', width: 1200, height: 1200, surfaces: ['compact and square previews'] },
      };
    }
    return [result.slug, entry];
  }));
  fs.writeFileSync(path.join(OUT, 'og-manifest.json'), JSON.stringify(manifest, null, 2));
  console.log(`[og] wrote ${path.relative(ROOT, path.join(OUT, 'og-manifest.json'))}`);
}

run().catch((err) => {
  console.error('[og] failed:', err);
  process.exit(1);
});
