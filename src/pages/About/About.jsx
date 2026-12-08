import favicon16 from '../../assets/og/website-logoresolutions-16px.png';
import favicon32 from '../../assets/og/website-logoresolutions-32px.png';
import appleTouchIcon from '../../assets/og/website-logoresolutions-180px.png';
import icon192 from '../../assets/og/website-logoresolutions-192px.png';
import icon256 from '../../assets/og/favicon-clean-256.png';
import icon512 from '../../assets/og/website-logoresolutions-512px.png';
import React, { Suspense, lazy, useLayoutEffect, useEffect, useState } from 'react';
import { Seo, ImageTextSplit, NarrativeFeatureSection } from '../../foundation/adapter'
import styled from 'styled-components';
import portrait from '../../assets/Portrait.jpg';
import portraitWebp640 from '../../assets/optimized/Portrait-640.webp';
import portraitWebp960 from '../../assets/optimized/Portrait-960.webp';
import portraitWebp1200 from '../../assets/optimized/Portrait-1200.webp';
import portraitAvif640 from '../../assets/optimized/Portrait-640.avif';
import portraitAvif960 from '../../assets/optimized/Portrait-960.avif';
import portraitAvif1200 from '../../assets/optimized/Portrait-1200.avif';
import imagereplace from '../../assets/BlackTurtleneck-popart-01.jpg';
import imagereplaceWebp from '../../assets/optimized/BlackTurtleneck-popart-01.webp';
import imagereplaceAvif from '../../assets/optimized/BlackTurtleneck-popart-01.avif';
import quilthanging from '../../assets/hangingquilts.jpg';
import quilthangingWebp from '../../assets/optimized/hangingquilts.webp';
import quilthangingAvif from '../../assets/optimized/hangingquilts.avif';
// Removed agency/client section; no longer importing text layout components from Printmaking
import { useLocation } from 'react-router-dom';
import { canonicalFromLocation, visuallyHiddenHeadingStyle } from '../../utils/seo';
import ResponsiveImage from '../../components/Images/ResponsiveImage';

const Scene = lazy(() => import('../../components/Three/three'));

const AUTHOR_SAME_AS = [
  'https://dribbble.com/Zmactavish',
  'https://www.instagram.com/zackmichaelmactavish',
  'https://www.linkedin.com/in/zacharymactavish/',
  'https://github.com/ZackMacTavish',
  'https://medium.com/@zmactavish',
];
// ===================== SEO/OG/FAVICON ASSETS =====================
// import faviconIco from '../../assets/favicon.ico';


/* Writing the first main section in flex, but switching over to grids, with Theme Provider built in for dark-light modes*/
const NewSectionTheme = styled.div`
display: flex;
align-items: center;
justify-content: space-between;
height: ${(props) => props.Backgroundheight};
width: 100vw;
background-color: ${(props) => props.theme.backgroundColor};
@media (max-width: 1000px) {
flex-direction: column;
height: auto;
padding-bottom: var(--space-section-spacious);
;}
`

/* Parent container */
export const NewSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: ${(props) => props.Backgroundheight};
  width: 100vw;
  background-color: ${(props) => props.Backgroundcolor};

  @media (max-width: 1000px) {
    flex-direction: column;
    align-items: center;     /* center children horizontally */
    justify-content: center; /* stack them centered */
    height: auto;
    padding: var(--space-section-compact) 0 var(--space-section-spacious);
    text-align: center;      /* also center any text */
  }
`;

const ParagraphTwo = styled.div`
  position: relative;
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 500;
  padding-right: 4vw;
  font-size: 2.5rem;
  width: ${(props) => props.Widthsize};
  color: white;

  @media (max-width: 1400px) {  
    font-size: 1.8rem;
    padding: var(--space-section-compact) 0;
    gap: var(--space-grid-gap);

  @media (max-width: 1000px) {  
    width: 90%;
    padding-right: 0;
    margin-top: 1vh;      /* move text up slightly */
    padding-bottom: 3vh;  /* add space below */
    text-align: left;      /* left-align text */
  }

  @media (max-width: 850px) {
    font-size: 1.4rem;
    padding-top: 2vh;
  }

  @media (max-width: 450px) {
    font-size: 1.4rem;
  }
`;

// Keep split copy styles local so inherited layout props do not offset centering.
const SplitText = styled.div`
  width: auto;
  color: ${(props) => props.theme.narrativeText};
  font-family: 'Space Grotesk', sans-serif;
  font-size: inherit;
  font-weight: 500;
  line-height: 1.6;
  max-width: none;
  margin: 0;
  align-self: center;
`;

/* Shared by the intro and quilt sections so both occupy identical space. */
const SPLIT_WIDTH = 'min(86vw, 1120px)';
const SPLIT_GAP = 'clamp(1.5rem, 3.5vw, 3.5rem)';
const SPLIT_MEDIA_WIDTH = 'min(26vw, 28rem)';
const SPLIT_TEXT_WIDTH = 'min(32vw, 34rem)';
const SPLIT_TEXT_SIZE = 'clamp(1.04rem, 1.18vw, 1.26rem)';

/* ---------- About intro: circular portrait beside copy (mirrors mactavish.xyz) ---------- */
const AboutIntro = styled.div`
  width: ${SPLIT_WIDTH};
  margin: 0 auto;
  padding: clamp(3.5rem, 8vw, 7rem) 0 clamp(1.75rem, 2.6vw, 2.1rem);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${SPLIT_GAP};

  @media (max-width: 1000px) {
    flex-direction: column;
    gap: 1.5rem;
  }

  @media (max-width: 700px) {
    padding-bottom: 3.5vh;
  }
`;

const AboutPortrait = styled(ResponsiveImage)`
  display: block;
  flex-shrink: 0;
  width: ${SPLIT_MEDIA_WIDTH};
  height: ${SPLIT_MEDIA_WIDTH};
  border-radius: 50%;
  overflow: hidden;
  object-fit: cover;
  object-position: center;

  @media (max-width: 700px) {
    width: 44vw;
    height: 44vw;
  }
`;

const AboutIntroText = styled(SplitText)`
  width: ${SPLIT_TEXT_WIDTH};
  font-size: ${SPLIT_TEXT_SIZE};

  @media (max-width: 1000px) {
    width: 100%;
    max-width: 36rem;
    font-size: 1.18rem;
    text-align: center;
  }
`;

const QuiltSplit = styled(ImageTextSplit)`
  && {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    width: ${SPLIT_WIDTH};
    max-width: none;
    gap: ${SPLIT_GAP};
  }

  && > div:first-child {
    flex: 0 0 ${SPLIT_MEDIA_WIDTH};
    width: ${SPLIT_MEDIA_WIDTH};
    max-width: none;
    margin-bottom: 0;
  }

  && picture {
    width: 100%;
  }

  && > div:last-child {
    flex: 0 0 auto;
    width: ${SPLIT_TEXT_WIDTH};
    max-width: none;
    height: auto;
    font-size: ${SPLIT_TEXT_SIZE};
  }

  @media (max-width: 1000px) {
    && {
      flex-direction: column;
      gap: 1.5rem;
    }

    && > div:first-child {
      flex: 0 0 auto;
      width: 100%;
    }

    && > div:last-child {
      width: 100%;
      max-width: 36rem;
      margin: 0 auto;
      font-size: 1.18rem;
      text-align: center;
      align-items: center;
    }
  }
`;

export const QuiltContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center; /* vertically center content on desktop */
  justify-content: flex-start; /* image on left for desktop */
  width: 100%;
  padding: var(--space-section) var(--space-page-gutter);
  gap: var(--space-grid-gap);
  background-color: ${(props) => props.theme.backgroundColor};

  @media (max-width: 1000px) {
    flex-direction: column;
    padding: var(--space-section-compact) 0;
    gap: var(--space-grid-gap);
    align-items: center; /* center block horizontally */
  }
`;

export const QuiltImage = styled.img`
  flex: 0 0 auto;
  max-width: 33%; /* desktop size */
  height: auto;
  object-fit: contain;

  @media (max-width: 1000px) {
    max-width: 100%; /* full width on mobile */
    width: 100%;
  }
`;

export const QuiltText = styled(ParagraphTwo)`
  flex: 1;
  max-width: 45%;
  padding-right: 8vw;
  font-size: 2.2rem;
  color: white;

  @media (max-width: 1400px) {
    font-size: 1.6rem;
  }

  @media (max-width: 1000px) {
    max-width: 90%;
    padding-right: 0;
    font-size: 1.4rem;
    text-align: left;
    margin-top: 1vh; /* move text up slightly */
    padding-bottom: 3vh; /* add padding below */
  }
`;

const SplitQuiltText = styled.div`
  width: auto;
  color: ${(props) => props.theme.pageText};
  font-family: 'Space Grotesk', sans-serif;
  font-size: inherit;
  font-weight: 500;
  line-height: 1.6;
  max-width: none;
  margin: 0;
  align-self: center;
`;
/* ---------- Scene Section Styling ---------- */
const ArtDiv = styled.div`
  overflow-y: hidden;
  width: 100vw;
`;


const GridThemes = styled.div`
  display: grid;
  overflow-y: hidden;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
  grid-template-rows: 1fr 1fr 1fr 1fr 1fr;
  background-color: ${(props) => props.theme.backgroundColor};
  height: 100vh;
  width: 100vw;

  @media (max-width: 450px) {
    grid-template-rows: auto 1fr;
    height: auto;
  }
`;

const GridHeaderContainer = styled.div`
  display: grid;
  grid-column-start: 2;
  grid-column-end: 5;
  grid-row-start: 2;
  grid-row-end: 4;
  align-self: center;
  justify-self: start;
  z-index: 200;
  gap: 0.3rem;
  width: fit-content;
  padding-left: 0;
  padding: 1.5rem 2rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  backdrop-filter: blur(4px);

  @media (max-width: 1000px) {
    width: 85vw;
    padding: 1.2rem 1.5rem;
  }
  @media (max-width: 800px) {
    grid-column-start: 1;
    grid-column-end: -1;
    padding: 1.2rem 1rem 1.2rem 1.5rem;
    width: fit-content;
    margin-left: 2vw;
    backdrop-filter: none;
    background: rgba(0, 0, 0, 0.5);
  }

  @media (prefers-reduced-motion: reduce) {
    backdrop-filter: none;
    background: rgba(0, 0, 0, 0.5);
  }
`;

const GridHeader = styled.h1`
  font-size: clamp(16px, 5.5vw, 3.8rem);
  line-height: 1.2;
  color: white;
  font-family: var(--font-display);
  font-weight: 600;
  font-variation-settings: 'SOFT' 60, 'WONK' 1;
  text-shadow: 2px 2px 50px rgba(0, 0, 0, 1);
  margin: 0;

  @media (max-width: 1200px) {
    font-size: clamp(14px, 5vw, 3rem);
  }
  @media (max-width: 1000px) {
    font-size: clamp(14px, 4.5vw, 2.8rem);
  }
  @media (max-width: 800px) {
    font-size: clamp(12px, 3.5vw, 2rem);
  }
`;

const GridSubtext = styled.p`
  font-size: clamp(14px, 2.5vw, 1.4rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
  font-family: 'Space Grotesk', sans-serif;
  text-shadow: 1px 1px 30px rgba(0, 0, 0, 0.8);
  margin: 0;
  font-weight: 400;

  @media (max-width: 1000px) {
    font-size: clamp(12px, 2.2vw, 1.2rem);
  }
  @media (max-width: 800px) {
    font-size: clamp(14px, 3.5vw, 1.1rem);
    text-shadow: 0 0 15px rgba(0, 0, 0, 0.95), 1px 1px 8px rgba(0, 0, 0, 0.9);
  }
`;

const GridCTA = styled.a`
  display: inline-block;
  width: fit-content;
  padding: 0.85rem 2rem;
  background-color: white;
  color: #1a1a1a;
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(13px, 1.8vw, 1.1rem);
  font-weight: 600;
  text-decoration: none;
  border-radius: 4px;
  transition: all 0.3s ease;
  cursor: pointer;
  margin-top: 0.5rem;
  text-shadow: none;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);

  &:hover {
    background-color: #f0f0f0;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
  }

  @media (max-width: 1000px) {
    padding: 0.75rem 1.8rem;
    font-size: clamp(12px, 1.5vw, 1rem);
  }
  @media (max-width: 800px) {
    padding: 0.7rem 1.6rem;
    font-size: clamp(11px, 1.3vw, 0.9rem);
  }
`;

const GridImage = styled.div`
  display: grid; 
  grid-column-start: 1;
  grid-column-end: -1;
  grid-row-start: 2;
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  
  canvas {
    width: 100vw !important;
    margin-left: calc(-50vw + 50%) !important;
  }
`;


const About = () => {
  const [isDesktop, setDesktop] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth > 900;
  });
  const [allowMotion, setAllowMotion] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const location = useLocation();
  const canonical = canonicalFromLocation(location);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const updateMedia = () => {
      setDesktop(window.innerWidth > 900);
      setAllowMotion(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    };
    window.addEventListener('resize', updateMedia);

    return () => {
      window.removeEventListener('resize', updateMedia);
    };
  }, []);

  return (
    <div>
      <Seo 
        title="About | Zack MacTavish Art & Design" 
        description="About Zack MacTavish, an artist and product designer based in Philadelphia, PA." 
  image="https://zackmactavish.com/og/about.jpg"
        url={canonical}
        keywords={["about", "artist", "product designer", "Philadelphia"]}
  authorName="Zack MacTavish"
  authorAlternateNames={["Zachary MacTavish", "Zack MacTavish Art", "Zachary MacTavish Art"]}
        sameAs={AUTHOR_SAME_AS}
        favicons={[
          { rel: 'icon', type: 'image/png', sizes: '16x16', href: favicon16 },
          { rel: 'icon', type: 'image/png', sizes: '32x32', href: favicon32 },
          { rel: 'apple-touch-icon', sizes: '180x180', href: appleTouchIcon },
          { rel: 'icon', type: 'image/png', sizes: '192x192', href: icon192 },
          { rel: 'icon', type: 'image/png', sizes: '256x256', href: icon256 },
          { rel: 'icon', type: 'image/png', sizes: '512x512', href: icon512 },
          { rel: 'icon', href: '/favicon.ico' }
        ]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Zack MacTavish",
          "alternateName": ["Zachary MacTavish", "Zack MacTavish Art", "Zachary MacTavish Art"],
          "url": canonical,
          "sameAs": AUTHOR_SAME_AS
        }}
      />
      <h1 style={visuallyHiddenHeadingStyle}>About Zack MacTavish</h1>
      {/* ---------- Module 1: About Picture + First Paragraph (ImageTextSplit) ---------- */}
      <NarrativeFeatureSection $spacing="spacious" style={{ position: 'relative' }}>
        <AboutIntro>
          <AboutPortrait
            src={portrait}
            avifSrcSet={`${portraitAvif640} 640w, ${portraitAvif960} 960w, ${portraitAvif1200} 1200w`}
            webpSrcSet={`${portraitWebp640} 640w, ${portraitWebp960} 960w, ${portraitWebp1200} 1200w`}
            sizes="(max-width: 700px) 44vw, 21vw"
            alt="Portrait of Zack MacTavish"
            width={960}
            height={960}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            zoom={false}
          />
          <AboutIntroText>
       Zachary MacTavish is a multidisciplinary artist exploring memory, place, and personal 
       history through painting, textile, collage, and print. Having moved over twenty times across 
       six states, his practice is rooted in how displacement and movement shape identity over time. 
       His first solo show, Composition, used the composition notebook as a metaphor for 
       self-reflection across environments and personal growth.
          </AboutIntroText>
        </AboutIntro>
      </NarrativeFeatureSection>
      {/* ---------- Module 2 removed per request ---------- */}

      {/* ---------- Module 3: Quilt + Third Paragraph (ImageTextSplit) ---------- */}
      <NarrativeFeatureSection $preserveSpacing style={{ backgroundColor: 'var(--surface-secondary)' }}>
        <QuiltSplit splitSize="medium" imageMaxHeight="500px" imageSrc={quilthanging} imageWebp={quilthangingWebp} imageAvif={quilthangingAvif} imageAlt="Installed quilt from the Dwelling series">
          <SplitQuiltText>
            His current work shifts focus from transition to permanence: the homes, families, 
            and communities that endure across a life in motion. Working in quilting, embroidery, 
            collage, painting, and an artist book, MacTavish archives personal and familial histories 
            through fiber and stitch, treating the domestic and inherited as subjects worthy of preservation.
          </SplitQuiltText>
        </QuiltSplit>
      </NarrativeFeatureSection>

      {/* ---------- Module 4: Three.js Scene ---------- */}
      <ArtDiv>
        <GridThemes>
          <GridHeaderContainer>
            <GridHeader>Thanks for stopping by</GridHeader>
            <GridSubtext>I built this website. Check out my design portfolio.</GridSubtext>
            <GridCTA href="https://mactavish.xyz" target="_blank" rel="noopener noreferrer">View Portfolio</GridCTA>
          </GridHeaderContainer>
          <GridImage>
            {isDesktop && allowMotion ? (
              <Suspense fallback={null}>
                <Scene />
              </Suspense>
            ) : (
              <ResponsiveImage style={{ width: '100vw', height: '70vh', objectFit: 'cover' }} imgStyle={{ width: '100vw', height: '70vh', objectFit: 'cover' }} src={imagereplace} webpSrc={imagereplaceWebp} avifSrc={imagereplaceAvif} alt="Pop-art portrait" width={3706} height={3706} loading="lazy" decoding="async" />
            )}
          </GridImage>
        </GridThemes>
      </ArtDiv>
    </div>
  );
};

export default About;