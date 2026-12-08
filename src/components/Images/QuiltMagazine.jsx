import React from 'react';
import styled from 'styled-components';
import ResponsiveImage from './ResponsiveImage';

const GAP = 'clamp(0.75rem, 1.6vw, 1.5rem)';

const Magazine = styled.div`
  width: min(88vw, 1180px);
  margin: 0 auto;
  padding-block: clamp(2rem, 4vw, 4rem);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: 1fr auto auto;
  gap: ${GAP};

  /* Same widths as ImageTextSplit so the edges line up with the quilts below. */
  @media (max-width: 1320px) {
    width: min(90vw, 1080px);
  }

  @media (max-width: 900px) {
    width: 92vw;
    grid-template-rows: none;
  }
`;

/* Each card matches its photo's ratio and the photo fills it; multiply blends the white backdrop into the gray card. */
const Slot = styled.figure`
  position: relative;
  margin: 0;
  min-width: 0;
  aspect-ratio: ${(props) => props.$ratio};

  picture {
    position: absolute;
    inset: 0;
    display: block;
    overflow: hidden;
    isolation: isolate;
    background: #ececec;
    border-radius: 24px;
    object-fit: cover;
    object-position: center;
  }

  picture img {
    position: relative;
    z-index: 1;
    mix-blend-mode: multiply;
  }

  @media (max-width: 900px) {
    picture {
      border-radius: 16px;
    }
  }
`;

const Hero = styled(Slot)`
  grid-column: 1;
  grid-row: 1 / 3;

  @media (max-width: 900px) {
    grid-column: 1 / -1;
    grid-row: auto;
  }
`;

const Wide = styled(Slot)`
  grid-column: 2;
  grid-row: 2;
  align-self: end;

  @media (max-width: 900px) {
    grid-column: 1 / -1;
    grid-row: auto;
  }
`;

const Folded = styled(Slot)`
  grid-column: 1;
  grid-row: 3;

  @media (max-width: 900px) {
    grid-row: auto;
  }
`;

const Detail = styled(Slot)`
  grid-column: 2;
  grid-row: 3;

  @media (max-width: 900px) {
    grid-row: auto;
  }
`;

const Copy = styled.div`
  grid-column: 2;
  grid-row: 1;
  align-self: center;
  min-width: 0;
  font-family: 'Space Grotesk', sans-serif;

  @media (max-width: 900px) {
    grid-column: 1 / -1;
    grid-row: auto;
    padding-block: 0.5rem;
  }
`;

const FULL_SIZES = '(max-width: 900px) 92vw, 580px';
const HALF_SIZES = '(max-width: 900px) 46vw, 580px';

function Photo({ image, sizes, loading, fetchPriority }) {
  return (
    <ResponsiveImage
      src={image.src}
      avifSrcSet={image.avifSrcSet}
      webpSrcSet={image.webpSrcSet}
      sizes={sizes}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={loading}
      fetchPriority={fetchPriority}
    />
  );
}

export default function QuiltMagazine({ images, rowRatio = '7 / 10', children }) {
  return (
    <Magazine>
      <Hero $ratio="4 / 5">
        <Photo image={images.hero} sizes={FULL_SIZES} loading="eager" fetchPriority="high" />
      </Hero>
      <Copy>{children}</Copy>
      <Wide $ratio="3 / 2">
        <Photo image={images.wide} sizes={FULL_SIZES} />
      </Wide>
      <Folded $ratio={rowRatio}>
        <Photo image={images.folded} sizes={HALF_SIZES} />
      </Folded>
      <Detail $ratio={rowRatio}>
        <Photo image={images.detail} sizes={HALF_SIZES} />
      </Detail>
    </Magazine>
  );
}
