import React from 'react';
import { ZoomIn } from 'lucide-react';
import styled from 'styled-components';

const Picture = styled.picture`
  position: relative;

  &:hover > [data-image-zoom-cue],
  > img[data-image-zoom='true']:focus-visible + [data-image-zoom-cue] {
    opacity: 1;
    transform: translateY(0);
  }

  @media (hover: none), (pointer: coarse) {
    > [data-image-zoom-cue] {
      opacity: 0.86;
      transform: translateY(0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    > [data-image-zoom-cue] {
      transition: none;
    }
  }
`;

const ZoomCue = styled.span`
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  padding: 0.42rem 0.62rem;
  border: 1px solid ${(props) => props.theme.landingControlBorder};
  border-radius: 999px;
  background: ${(props) => props.theme.landingControlBackground};
  color: ${(props) => props.theme.landingControlText};
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.72rem;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 160ms ease, transform 160ms ease;
  pointer-events: none;
  backdrop-filter: blur(8px);
`;

const ResponsiveImage = React.forwardRef(function ResponsiveImage(
  {
    className,
    src,
    webpSrc,
    webpSrcSet,
    avifSrc,
    avifSrcSet,
    srcSet,
    sizes,
    alt,
    style,
    imgStyle,
    loading = 'lazy',
    decoding = 'async',
    fetchPriority,
    zoom = true,
    ...imgProps
  },
  ref
) {
  return (
    <Picture className={className} style={style}>
      {avifSrc || avifSrcSet ? <source srcSet={avifSrcSet || avifSrc} sizes={sizes} type="image/avif" /> : null}
      {webpSrc || webpSrcSet ? <source srcSet={webpSrcSet || webpSrc} sizes={sizes} type="image/webp" /> : null}
      <img
        ref={ref}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        data-image-zoom={zoom && alt ? 'true' : undefined}
        data-cursor-hover={zoom && alt ? 'true' : undefined}
        role={zoom && alt ? 'button' : undefined}
        tabIndex={zoom && alt ? 0 : undefined}
        aria-label={zoom && alt ? `View ${alt} larger` : undefined}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          objectFit: 'inherit',
          objectPosition: 'inherit',
          cursor: zoom && alt ? 'zoom-in' : undefined,
          ...imgStyle,
        }}
        {...imgProps}
      />
      {zoom && alt ? (
        <ZoomCue data-image-zoom-cue aria-hidden="true">
          <ZoomIn size={14} strokeWidth={1.8} />
          View larger
        </ZoomCue>
      ) : null}
    </Picture>
  );
});

export default ResponsiveImage;