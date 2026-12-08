import fullJpg from '../assets/ArmisticeBlvd-Full.jpg';
import fullAvif640 from '../assets/optimized/ArmisticeBlvd-Full-640.avif';
import fullAvif960 from '../assets/optimized/ArmisticeBlvd-Full-960.avif';
import fullAvif1400 from '../assets/optimized/ArmisticeBlvd-Full-1400.avif';
import fullWebp640 from '../assets/optimized/ArmisticeBlvd-Full-640.webp';
import fullWebp960 from '../assets/optimized/ArmisticeBlvd-Full-960.webp';
import fullWebp1400 from '../assets/optimized/ArmisticeBlvd-Full-1400.webp';

import foldedJpg from '../assets/ArmisticeBlvd-Folded.jpg';
import foldedAvif640 from '../assets/optimized/ArmisticeBlvd-Folded-640.avif';
import foldedAvif960 from '../assets/optimized/ArmisticeBlvd-Folded-960.avif';
import foldedAvif1400 from '../assets/optimized/ArmisticeBlvd-Folded-1400.avif';
import foldedWebp640 from '../assets/optimized/ArmisticeBlvd-Folded-640.webp';
import foldedWebp960 from '../assets/optimized/ArmisticeBlvd-Folded-960.webp';
import foldedWebp1400 from '../assets/optimized/ArmisticeBlvd-Folded-1400.webp';

import detail1Jpg from '../assets/ArmisticeBlvd-detail1.jpg';
import detail1Avif640 from '../assets/optimized/ArmisticeBlvd-detail1-640.avif';
import detail1Avif960 from '../assets/optimized/ArmisticeBlvd-detail1-960.avif';
import detail1Avif1400 from '../assets/optimized/ArmisticeBlvd-detail1-1400.avif';
import detail1Webp640 from '../assets/optimized/ArmisticeBlvd-detail1-640.webp';
import detail1Webp960 from '../assets/optimized/ArmisticeBlvd-detail1-960.webp';
import detail1Webp1400 from '../assets/optimized/ArmisticeBlvd-detail1-1400.webp';

import detail2Jpg from '../assets/ArmisticeBlvd-detail2.jpg';
import detail2Avif640 from '../assets/optimized/ArmisticeBlvd-detail2-640.avif';
import detail2Avif960 from '../assets/optimized/ArmisticeBlvd-detail2-960.avif';
import detail2Avif1400 from '../assets/optimized/ArmisticeBlvd-detail2-1400.avif';
import detail2Webp640 from '../assets/optimized/ArmisticeBlvd-detail2-640.webp';
import detail2Webp960 from '../assets/optimized/ArmisticeBlvd-detail2-960.webp';
import detail2Webp1400 from '../assets/optimized/ArmisticeBlvd-detail2-1400.webp';

const srcSet = (a, b, c) => `${a} 640w, ${b} 960w, ${c} 1400w`;

export const armisticeBlvdImages = {
  hero: {
    src: fullJpg,
    avifSrcSet: srcSet(fullAvif640, fullAvif960, fullAvif1400),
    webpSrcSet: srcSet(fullWebp640, fullWebp960, fullWebp1400),
    alt: 'Armistice Blvd. quilt, full view',
    width: 3118,
    height: 3898,
  },
  folded: {
    src: foldedJpg,
    avifSrcSet: srcSet(foldedAvif640, foldedAvif960, foldedAvif1400),
    webpSrcSet: srcSet(foldedWebp640, foldedWebp960, foldedWebp1400),
    alt: 'Armistice Blvd. quilt with the black backing folded over the top',
    width: 3244,
    height: 2821,
  },
  detail: {
    src: detail2Jpg,
    avifSrcSet: srcSet(detail2Avif640, detail2Avif960, detail2Avif1400),
    webpSrcSet: srcSet(detail2Webp640, detail2Webp960, detail2Webp1400),
    alt: 'Detail of the Armistice Blvd. quilt with a blue panel, black diamond, and red and white patches',
    width: 4352,
    height: 3784,
  },
  wide: {
    src: detail1Jpg,
    avifSrcSet: srcSet(detail1Avif640, detail1Avif960, detail1Avif1400),
    webpSrcSet: srcSet(detail1Webp640, detail1Webp960, detail1Webp1400),
    alt: 'Detail of the Armistice Blvd. quilt showing the printed house, black diamond, and green window patch',
    width: 5486,
    height: 3657,
  },
};
