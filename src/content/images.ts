// Every photo used on the guide pages, with its licence and credit. All are
// real photographs under free licences (Wikimedia Commons, StockSnap); none are
// AI-generated. Treatment photos are illustrative and do not show clinics
// listed on AppointPanda. CC BY / CC BY-SA images must keep their credit
// visible wherever they appear (see <CreditedImage>).

export interface SiteImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Short caption shown with the credit */
  caption: string;
  credit: {
    author: string;
    license: 'CC0' | 'CC BY 2.0' | 'CC BY 4.0' | 'CC BY-SA 3.0' | 'CC BY-SA 4.0';
    sourceUrl: string;
    sourceName: 'Wikimedia Commons' | 'StockSnap';
  };
}

export const LICENSE_URLS: Record<SiteImage['credit']['license'], string> = {
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
};

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const images = {
  // ------------------------------------------------------------- emirates
  dubai: {
    src: '/images/treatments/clinic-room.jpg', width: 960, height: 640,
    alt: 'A dental treatment room with a patient chair and overhead light',
    caption: 'Dental treatment room',
    credit: { author: 'Public domain', license: 'CC0', sourceName: 'StockSnap', sourceUrl: '' },
  },
  'abu-dhabi': {
    src: '/images/treatments/clinic-chair-white.jpg', width: 960, height: 640,
    alt: 'A modern dental treatment chair in a bright, white clinic room',
    caption: 'Dental treatment room',
    credit: { author: 'Public domain', license: 'CC0', sourceName: 'StockSnap', sourceUrl: '' },
  },
  sharjah: {
    src: '/images/treatments/clinic-chair-overhead.jpg', width: 960, height: 640,
    alt: 'A dental chair seen from above in a clinic treatment room',
    caption: 'Dental chair from above',
    credit: { author: 'Public domain', license: 'CC0', sourceName: 'StockSnap', sourceUrl: '' },
  },
  ajman: {
    src: '/images/treatments/clinic-room.jpg', width: 960, height: 640,
    alt: 'A dental treatment room with a patient chair and overhead light',
    caption: 'Dental treatment room',
    credit: { author: 'Public domain', license: 'CC0', sourceName: 'StockSnap', sourceUrl: '' },
  },
  'ras-al-khaimah': {
    src: '/images/treatments/clinic-chair-white.jpg', width: 960, height: 640,
    alt: 'A modern dental treatment chair in a bright, white clinic room',
    caption: 'Dental treatment room',
    credit: { author: 'Public domain', license: 'CC0', sourceName: 'StockSnap', sourceUrl: '' },
  },
  fujairah: {
    src: '/images/treatments/clinic-chair-overhead.jpg', width: 960, height: 640,
    alt: 'A dental chair seen from above in a clinic treatment room',
    caption: 'Dental chair from above',
    credit: { author: 'Public domain', license: 'CC0', sourceName: 'StockSnap', sourceUrl: '' },
  },
  'umm-al-quwain': {
    src: '/images/treatments/clinic-room.jpg', width: 960, height: 640,
    alt: 'A dental treatment room with a patient chair and overhead light',
    caption: 'Dental treatment room',
    credit: { author: 'Public domain', license: 'CC0', sourceName: 'StockSnap', sourceUrl: '' },
  },

  // ----------------------------------------------------------- treatments
  implantModel: {
    src: '/images/treatments/implant-model.jpg', width: 1800, height: 1200,
    alt: 'Hands holding a dental model showing an implant post beneath an artificial tooth',
    caption: 'Dental implant model',
    credit: { author: 'Peter Kasprzyk', license: 'CC0', sourceName: 'Wikimedia Commons', sourceUrl: commons('Dental_implants_(Unsplash).jpg') },
  },
  braces: {
    src: '/images/treatments/clinic-chair-overhead.jpg', width: 960, height: 640,
    alt: 'A dental chair seen from above in a clinic treatment room',
    caption: 'Dental chair from above',
    credit: { author: 'Public domain', license: 'CC0', sourceName: 'StockSnap', sourceUrl: '' },
  },
  panoramicXray: {
    src: '/images/treatments/panoramic-xray.jpg', width: 1800, height: 904,
    alt: 'Panoramic dental X-ray showing both jaws, fillings and the position of the back teeth',
    caption: 'Panoramic dental X-ray',
    credit: { author: 'Fastsmiles', license: 'CC0', sourceName: 'Wikimedia Commons', sourceUrl: commons('Pano-GH21101912.jpg') },
  },
  whiteningMaterials: {
    src: '/images/treatments/curing-light.jpg', width: 960, height: 636,
    alt: 'A dentist using a blue curing light on a tooth',
    caption: 'Bonding with a curing light',
    credit: { author: 'Public domain', license: 'CC0', sourceName: 'StockSnap', sourceUrl: '' },
  },
  toothbrush: {
    src: '/images/treatments/toothbrush.jpg', width: 1800, height: 1200,
    alt: 'Toothpaste being squeezed onto a toothbrush',
    caption: 'Daily brushing',
    credit: { author: 'Steve Buissinne', license: 'CC0', sourceName: 'Wikimedia Commons', sourceUrl: commons('Toothbrush,_Toothpaste,_Dental_Care_(571741).jpg') },
  },
  xrayViewer: {
    src: '/images/treatments/panoramic-xray.jpg', width: 1800, height: 904,
    alt: 'A panoramic dental X-ray showing all the teeth and jaws',
    caption: 'Panoramic dental X-ray',
    credit: { author: 'Public domain', license: 'CC0', sourceName: 'StockSnap', sourceUrl: '' },
  },
  chairWhite: {
    src: '/images/treatments/clinic-chair-white.jpg', width: 960, height: 640,
    alt: 'A modern white dental treatment room with the chair, overhead light and instrument tray',
    caption: 'Dental treatment room',
    credit: { author: 'Daniel Frank', license: 'CC0', sourceName: 'StockSnap', sourceUrl: 'https://stocksnap.io/photo/chair-dentist-3J10QN5PTS' },
  },
  chairOverhead: {
    src: '/images/treatments/clinic-chair-overhead.jpg', width: 960, height: 640,
    alt: 'Dental chair and instrument unit seen from above',
    caption: 'Dental chair from above',
    credit: { author: 'Daniel Frank', license: 'CC0', sourceName: 'StockSnap', sourceUrl: 'https://stocksnap.io/photo/chair-dentist-E4SV0WQ539' },
  },
  clinicRoom: {
    src: '/images/treatments/clinic-room.jpg', width: 960, height: 640,
    alt: 'Dental instruments mounted on a treatment unit next to the chair headrest',
    caption: 'Treatment unit and instruments',
    credit: { author: 'Daniel Frank', license: 'CC0', sourceName: 'StockSnap', sourceUrl: 'https://stocksnap.io/photo/chair-dentist-N79O15BH30' },
  },
  childCheckup: {
    src: '/images/treatments/child-checkup.jpg', width: 960, height: 636,
    alt: 'A dentist in gloves examining a child\'s teeth in the dental chair',
    caption: 'A child\'s dental check-up',
    credit: { author: 'Michal Jarmoluk', license: 'CC0', sourceName: 'StockSnap', sourceUrl: 'https://stocksnap.io/photo/dentist-orthodontist-YXEEJ34DKF' },
  },
  curingLight: {
    src: '/images/treatments/curing-light.jpg', width: 960, height: 636,
    alt: 'A dentist using a blue curing light on a patient\'s front teeth',
    caption: 'Bonding with a curing light',
    credit: { author: 'Michal Jarmoluk', license: 'CC0', sourceName: 'StockSnap', sourceUrl: 'https://stocksnap.io/photo/dentist-orthodontist-6HV52GTPO3' },
  },
  chairClassic: {
    src: '/images/treatments/clinic-room.jpg', width: 960, height: 640,
    alt: 'A dental treatment room with a patient chair and overhead light',
    caption: 'Dental treatment room',
    credit: { author: 'Public domain', license: 'CC0', sourceName: 'StockSnap', sourceUrl: '' },
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

export const serviceImage: Record<string, ImageKey> = {
  'dental-implants': 'implantModel',
  invisalign: 'chairOverhead',
  braces: 'braces',
  veneers: 'curingLight',
  'hollywood-smile': 'clinicRoom',
  'teeth-whitening': 'whiteningMaterials',
  'root-canal': 'xrayViewer',
  'teeth-cleaning': 'toothbrush',
  'emergency-dentist': 'chairClassic',
  'pediatric-dentistry': 'childCheckup',
  'wisdom-tooth-removal': 'panoramicXray',
  'dental-crowns': 'chairWhite',
};

export const imageForService = (slug: string): SiteImage => images[serviceImage[slug] ?? 'chairWhite'];
export const imageForEmirate = (slug: string): SiteImage => images[slug as ImageKey] ?? images.dubai;
export const allImages = Object.values(images) as SiteImage[];
