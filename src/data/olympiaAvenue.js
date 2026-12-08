import fullJpg from '../assets/Olympia-Full.jpg';
import fullAvif640 from '../assets/optimized/Olympia-Full-640.avif';
import fullAvif960 from '../assets/optimized/Olympia-Full-960.avif';
import fullAvif1400 from '../assets/optimized/Olympia-Full-1400.avif';
import fullWebp640 from '../assets/optimized/Olympia-Full-640.webp';
import fullWebp960 from '../assets/optimized/Olympia-Full-960.webp';
import fullWebp1400 from '../assets/optimized/Olympia-Full-1400.webp';

import foldedJpg from '../assets/Olympia-Folded.jpg';
import foldedAvif640 from '../assets/optimized/Olympia-Folded-640.avif';
import foldedAvif960 from '../assets/optimized/Olympia-Folded-960.avif';
import foldedAvif1400 from '../assets/optimized/Olympia-Folded-1400.avif';
import foldedWebp640 from '../assets/optimized/Olympia-Folded-640.webp';
import foldedWebp960 from '../assets/optimized/Olympia-Folded-960.webp';
import foldedWebp1400 from '../assets/optimized/Olympia-Folded-1400.webp';

import detail1Jpg from '../assets/Olympia-detail1.jpg';
import detail1Avif640 from '../assets/optimized/Olympia-detail1-640.avif';
import detail1Avif960 from '../assets/optimized/Olympia-detail1-960.avif';
import detail1Avif1400 from '../assets/optimized/Olympia-detail1-1400.avif';
import detail1Webp640 from '../assets/optimized/Olympia-detail1-640.webp';
import detail1Webp960 from '../assets/optimized/Olympia-detail1-960.webp';
import detail1Webp1400 from '../assets/optimized/Olympia-detail1-1400.webp';

import detail2Jpg from '../assets/Olympia-detail2.jpg';
import detail2Avif640 from '../assets/optimized/Olympia-detail2-640.avif';
import detail2Avif960 from '../assets/optimized/Olympia-detail2-960.avif';
import detail2Avif1400 from '../assets/optimized/Olympia-detail2-1400.avif';
import detail2Webp640 from '../assets/optimized/Olympia-detail2-640.webp';
import detail2Webp960 from '../assets/optimized/Olympia-detail2-960.webp';
import detail2Webp1400 from '../assets/optimized/Olympia-detail2-1400.webp';

const avifSet = (a, b, c) => `${a} 640w, ${b} 960w, ${c} 1400w`;

export const olympiaAvenueImages = {
  hero: {
    src: fullJpg,
    avifSrcSet: avifSet(fullAvif640, fullAvif960, fullAvif1400),
    webpSrcSet: avifSet(fullWebp640, fullWebp960, fullWebp1400),
    alt: 'Olympia Avenue quilt, full view',
    width: 3327,
    height: 4159,
  },
  folded: {
    src: foldedJpg,
    avifSrcSet: avifSet(foldedAvif640, foldedAvif960, foldedAvif1400),
    webpSrcSet: avifSet(foldedWebp640, foldedWebp960, foldedWebp1400),
    alt: 'Olympia Avenue quilt with the corner folded back to show the green backing',
    width: 3511,
    height: 5016,
  },
  detail: {
    src: detail1Jpg,
    avifSrcSet: avifSet(detail1Avif640, detail1Avif960, detail1Avif1400),
    webpSrcSet: avifSet(detail1Webp640, detail1Webp960, detail1Webp1400),
    alt: 'Detail of Olympia Avenue quilt showing the printed house and pieced floral fabric',
    width: 3840,
    height: 5760,
  },
  wide: {
    src: detail2Jpg,
    avifSrcSet: avifSet(detail2Avif640, detail2Avif960, detail2Avif1400),
    webpSrcSet: avifSet(detail2Webp640, detail2Webp960, detail2Webp1400),
    alt: 'Detail of the Olympia Avenue quilt corner, with a brown star and green binding',
    width: 5760,
    height: 3840,
  },
};
