import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Minus, Plus, RotateCcw, X } from 'lucide-react';
import styled from 'styled-components';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2147483646;
  display: grid;
  place-items: center;
  padding: clamp(3.5rem, 7vw, 5rem) clamp(1rem, 4vw, 3rem) clamp(1rem, 4vw, 3rem);
  box-sizing: border-box;
  background: rgba(0, 0, 0, 0.96);
  overflow: hidden;
  overscroll-behavior: contain;
`;

const Artwork = styled.picture`
  display: block;
  width: fit-content;
  height: fit-content;
  max-width: 100%;
  max-height: 100%;
  transform: translate3d(${(props) => props.$offsetX}px, ${(props) => props.$offsetY}px, 0) scale(${(props) => props.$zoom});
  transition: ${(props) => (props.$dragging ? 'none' : 'transform 180ms ease')};
  cursor: ${(props) => (props.$zoom > 1 ? (props.$dragging ? 'grabbing' : 'grab') : 'default')};
  touch-action: ${(props) => (props.$zoom > 1 ? 'none' : 'auto')};
  user-select: none;

  img {
    display: block;
    width: auto;
    height: auto;
    max-width: calc(100vw - clamp(2rem, 8vw, 6rem));
    max-height: calc(100dvh - clamp(4.5rem, 11vw, 8rem));
    object-fit: contain;
    box-shadow: 0 16px 60px rgba(0, 0, 0, 0.32);
  }
`;

const IconButton = styled.button`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.64);
  color: #fff;
  cursor: pointer;

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }

  &:not(:disabled):hover,
  &:focus-visible {
    border-color: #fff;
    background: rgba(255, 255, 255, 0.12);
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 3px;
  }
`;

const CloseButton = styled(IconButton)`
  position: fixed;
  top: max(1rem, env(safe-area-inset-top));
  right: max(1rem, env(safe-area-inset-right));
  z-index: 1;
`;

const ZoomControls = styled.div`
  position: fixed;
  left: 50%;
  bottom: max(1rem, env(safe-area-inset-bottom));
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transform: translateX(-50%);
`;

const ZoomLevel = styled.output`
  min-width: 3.5rem;
  color: #fff;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
  text-align: center;
`;

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;
const KEYBOARD_PAN_STEP = 48;

function getImageData(image) {
  const picture = image.closest('picture');
  const sources = picture
    ? Array.from(picture.querySelectorAll('source')).map((source) => ({
        srcSet: source.srcset,
        type: source.type,
        media: source.media || undefined,
      }))
    : [];

  return {
    src: image.src,
    srcSet: image.srcset || undefined,
    alt: image.alt,
    sources,
  };
}

export default function ImageLightbox({ routeKey }) {
  const [activeImage, setActiveImage] = useState(null);
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const closeButtonRef = useRef(null);
  const artworkRef = useRef(null);
  const triggerRef = useRef(null);
  const dragRef = useRef(null);
  const zoomRef = useRef(MIN_ZOOM);
  zoomRef.current = zoom;

  const close = () => setActiveImage(null);
  const clampOffset = useCallback((candidate, targetZoom) => {
    const artwork = artworkRef.current;
    if (!artwork || targetZoom === MIN_ZOOM) return { x: 0, y: 0 };

    const maxX = Math.max(0, (artwork.offsetWidth * targetZoom - window.innerWidth) / 2);
    const maxY = Math.max(0, (artwork.offsetHeight * targetZoom - window.innerHeight) / 2);

    return {
      x: Math.min(maxX, Math.max(-maxX, candidate.x)),
      y: Math.min(maxY, Math.max(-maxY, candidate.y)),
    };
  }, []);
  const resetZoom = () => {
    setZoom(MIN_ZOOM);
    setOffset({ x: 0, y: 0 });
  };
  const changeZoom = (nextZoom) => {
    const boundedZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextZoom));
    setZoom(boundedZoom);
    setOffset((currentOffset) => clampOffset(currentOffset, boundedZoom));
  };

  useEffect(() => {
    const open = (image) => {
      triggerRef.current = image;
      resetZoom();
      setActiveImage(getImageData(image));
    };
    const handleClick = (event) => {
      const image = event.target.closest?.('img[data-image-zoom="true"]');
      if (image && !image.closest('a, button, [data-image-zoom-disabled]')) open(image);
    };
    const handleKeyDown = (event) => {
      const image = event.target.closest?.('img[data-image-zoom="true"]');
      if (!image || image.closest('a, button, [data-image-zoom-disabled]')) return;
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      open(image);
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!activeImage) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleDialogKeyDown = (event) => {
      if (event.key === 'Escape') close();
      const panDirections = {
        ArrowLeft: { x: KEYBOARD_PAN_STEP, y: 0 },
        ArrowRight: { x: -KEYBOARD_PAN_STEP, y: 0 },
        ArrowUp: { x: 0, y: KEYBOARD_PAN_STEP },
        ArrowDown: { x: 0, y: -KEYBOARD_PAN_STEP },
      };
      if (zoomRef.current > MIN_ZOOM && panDirections[event.key]) {
        event.preventDefault();
        setOffset((currentOffset) => clampOffset({
          x: currentOffset.x + panDirections[event.key].x,
          y: currentOffset.y + panDirections[event.key].y,
        }, zoomRef.current));
      }
      if (event.key === 'Tab') {
        const controls = Array.from(document.querySelectorAll('[data-lightbox-control]:not(:disabled)'));
        const currentIndex = controls.indexOf(document.activeElement);
        const nextIndex = event.shiftKey
          ? (currentIndex <= 0 ? controls.length - 1 : currentIndex - 1)
          : (currentIndex + 1) % controls.length;
        event.preventDefault();
        controls[nextIndex]?.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleDialogKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleDialogKeyDown);
      triggerRef.current?.focus({ preventScroll: true });
    };
  }, [activeImage, clampOffset]);

  useEffect(() => {
    setActiveImage(null);
  }, [routeKey]);

  if (!activeImage) return null;

  return createPortal(
    <Overlay
      role="dialog"
      aria-modal="true"
      aria-label={activeImage.alt ? `Expanded view: ${activeImage.alt}` : 'Expanded image view'}
      onTouchMove={(event) => event.stopPropagation()}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <CloseButton ref={closeButtonRef} data-lightbox-control type="button" onClick={close} aria-label="Close expanded image">
        <X aria-hidden="true" size={24} strokeWidth={1.8} />
      </CloseButton>
      <ZoomControls aria-label="Image zoom controls">
        <IconButton data-lightbox-control type="button" onClick={() => changeZoom(zoom - ZOOM_STEP)} disabled={zoom === MIN_ZOOM} aria-label="Zoom out">
          <Minus aria-hidden="true" size={22} />
        </IconButton>
        <IconButton data-lightbox-control type="button" onClick={resetZoom} disabled={zoom === MIN_ZOOM} aria-label="Reset zoom">
          <RotateCcw aria-hidden="true" size={20} />
        </IconButton>
        <ZoomLevel aria-live="polite">{Math.round(zoom * 100)}%</ZoomLevel>
        <IconButton data-lightbox-control type="button" onClick={() => changeZoom(zoom + ZOOM_STEP)} disabled={zoom === MAX_ZOOM} aria-label="Zoom in">
          <Plus aria-hidden="true" size={22} />
        </IconButton>
      </ZoomControls>
      <Artwork
        ref={artworkRef}
        $zoom={zoom}
        $offsetX={offset.x}
        $offsetY={offset.y}
        $dragging={dragging}
        onPointerDown={(event) => {
          if (zoom === MIN_ZOOM) return;
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          dragRef.current = { x: event.clientX, y: event.clientY, offset };
          setDragging(true);
        }}
        onPointerMove={(event) => {
          if (!dragRef.current) return;
          setOffset(clampOffset({
            x: dragRef.current.offset.x + event.clientX - dragRef.current.x,
            y: dragRef.current.offset.y + event.clientY - dragRef.current.y,
          }, zoomRef.current));
        }}
        onPointerUp={() => {
          dragRef.current = null;
          setDragging(false);
        }}
        onPointerCancel={() => {
          dragRef.current = null;
          setDragging(false);
        }}
        onLostPointerCapture={() => {
          dragRef.current = null;
          setDragging(false);
        }}
      >
        {activeImage.sources.map((source) => (
          <source key={`${source.type}-${source.srcSet}`} srcSet={source.srcSet} type={source.type} media={source.media} sizes="100vw" />
        ))}
        <img src={activeImage.src} srcSet={activeImage.srcSet} sizes="100vw" alt={activeImage.alt} draggable="false" />
      </Artwork>
    </Overlay>,
    document.body,
  );
}