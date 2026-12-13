import { SITE_ASSETS } from './siteAssets';

export interface BeliefItem {
  title: string;
  description: string;
  icon: string;
  dark: boolean;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  location: string;
  avatar: string;
}

export interface TeamMember {
  name: string;
  role: string;
  photoBw: string;
  photoColor: string;
  instagram: string;
  email: string;
  linkedin: string;
}

export interface CultureSlide {
  image: string;
  location: string;
  alt: string;
}

export interface EuropeSlide {
  image: string;
  alt: string;
}

export const BELIEFS: BeliefItem[] = [
  {
    title: 'Fokus pada Pelanggan',
    description:
      'Mengutamakan pelanggan adalah kompas yang memandu layanan wisata kami. Kebutuhan Anda selalu menjadi prioritas utama.',
    icon: SITE_ASSETS.valueUserIcon,
    dark: false,
  },
  {
    title: 'Wisata Berkelanjutan',
    description:
      'Berkomitmen pada perjalanan yang bertanggung jawab dan ramah lingkungan, menjelajahi dunia dengan jejak karbon dan polusi minimal.',
    icon: SITE_ASSETS.valueSustainableIcon,
    dark: true,
  },
  {
    title: 'Pengalaman Autentik',
    description:
      'Kami menghadirkan perjalanan yang membawa Anda larut dalam pertemuan tak terlupakan bersama keragaman budaya dan lanskap dunia.',
    icon: SITE_ASSETS.valueAuthenticIcon,
    dark: false,
  },
  {
    title: 'Pemandu Berkualitas',
    description:
      'Setiap perjalanan dipandu oleh para ahli berwawasan luas dan penuh semangat yang memperkaya pengalaman wisata Anda.',
    icon: SITE_ASSETS.valueStarIcon,
    dark: true,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Komitmen Xplore terhadap kepuasan pelanggan benar-benar patut diapresiasi. Jika Anda menginginkan pengalaman wisata yang melampaui kebiasaan, saya sangat merekomendasikan Xplore.',
    name: 'Priya Marcella',
    location: 'India',
    avatar: SITE_ASSETS.testimonials[0],
  },
  {
    quote:
      'Mereka menghadirkan petualangan luar biasa yang tak akan pernah saya lupakan. Akomodasinya berkelas tinggi dan jadwal perjalanannya memadukan relaksasi serta keseruan dengan sempurna.',
    name: 'Jose Miguel',
    location: 'Spanyol',
    avatar: SITE_ASSETS.testimonials[1],
  },
  {
    quote:
      'Pilihan destinasi yang beragam serta dedikasi mereka terhadap kepuasan pelanggan menjadikan Xplore pilihan utama saya untuk petualangan berikutnya.',
    name: 'Angellina Diana',
    location: 'Italia',
    avatar: SITE_ASSETS.testimonials[2],
  },
  {
    quote:
      'Pelayanan Xplore sangat rapi dari awal hingga akhir. Setiap detail perjalanan dipersiapkan dengan matang sehingga kami bisa menikmati liburan tanpa rasa khawatir.',
    name: 'Michael Davidson',
    location: 'New York',
    avatar: SITE_ASSETS.testimonials[3],
  },
  {
    quote:
      'Keautentikan setiap pengalaman, dipadukan dengan pemandu yang sangat memahami wilayah setempat, membuat saya menyelami jantung setiap destinasi dan membangun kenangan abadi.',
    name: 'James Swartz',
    location: 'Thailand',
    avatar: SITE_ASSETS.testimonials[4],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Anita Patel',
    role: 'Pendiri & CEO',
    photoBw: SITE_ASSETS.team.anitaBw,
    photoColor: SITE_ASSETS.team.anitaColor,
    instagram: 'https://instagram.com/peterdraw.co',
    email: 'mailto:peterdraw@gmail.com',
    linkedin: 'https://www.linkedin.com/company/peterdraw-co/',
  },
  {
    name: 'Smith Xander',
    role: 'Spesialis Perjalanan',
    photoBw: SITE_ASSETS.team.smithBw,
    photoColor: SITE_ASSETS.team.smithColor,
    instagram: 'https://instagram.com/peterdraw.co',
    email: 'mailto:peterdraw@gmail.com',
    linkedin: 'https://www.linkedin.com/company/peterdraw-co/',
  },
  {
    name: 'Olivia Martinez',
    role: 'Manajer Pemasaran',
    photoBw: SITE_ASSETS.team.oliviaBw,
    photoColor: SITE_ASSETS.team.oliviaColor,
    instagram: 'https://instagram.com/peterdraw.co',
    email: 'mailto:peterdraw@gmail.com',
    linkedin: 'https://www.linkedin.com/company/peterdraw-co/',
  },
];

export const CULTURE_SLIDES: CultureSlide[] = [
  {
    image: SITE_ASSETS.cultureSlides[0],
    location: 'Festival Budaya Daerah',
    alt: 'Busana adat tradisional di pelataran desa warisan budaya',
  },
  {
    image: SITE_ASSETS.cultureSlides[1],
    location: 'Festival Budaya Daerah',
    alt: 'Upacara budaya dan perayaan warisan tradisi lokal',
  },
  {
    image: SITE_ASSETS.cultureSlides[2],
    location: 'Festival Budaya Daerah',
    alt: 'Festival jalanan budaya dan seni kerajinan tradisional',
  },
];

export const EUROPE_SLIDES: EuropeSlide[] = [
  { image: SITE_ASSETS.europeSlides[0], alt: 'Kota bersejarah di puncak bukit Eropa saat senja keemasan' },
  { image: SITE_ASSETS.europeSlides[1], alt: 'Trem melintas di jalanan musim gugur Eropa' },
  { image: SITE_ASSETS.europeSlides[2], alt: 'Alun-alun katedral bergaya Gotik di kota tua Eropa' },
  { image: SITE_ASSETS.europeSlides[3], alt: 'Arsitektur klasik Eropa dan alun-alun berbatu' },
  { image: SITE_ASSETS.europeSlides[4], alt: 'Tepi sungai Eropa yang indah dengan jembatan batu' },
  { image: SITE_ASSETS.europeSlides[5], alt: 'Panorama desa pegunungan Alpen Eropa yang memukau' },
];

export const NAV_LINKS = [
  { label: 'Perjalanan', href: '/packages' },
  { label: 'Galeri', href: '/gallery' },
  { label: 'Tentang', href: '/about' },
  { label: 'Kontak', href: '/contact' },
] as const;

export const FOOTER_DISCOVER = [
  { label: 'Tentang Kami', href: '/about' },
  { label: 'Paket Wisata', href: '/packages' },
  { label: 'Galeri', href: '/gallery' },
  { label: 'Lisensi', href: '/references/licenses' },
] as const;

export const FOOTER_PACKAGES_COL_1 = [
  { label: 'Surga Tropis', href: '/package/tropical-paradise-recreation' },
  { label: 'Wisata Kapal Pesiar', href: '/package/cruise-getaway-expedition' },
  { label: 'Budaya Maroko', href: '/package/cultural-immersion-in-morocco' },
  { label: 'Ekspedisi Sungai', href: '/package/river-expedition-in-thuringia' },
] as const;

export const FOOTER_PACKAGES_COL_2 = [
  { label: 'Petualangan Gunung', href: '/package/mountain-odyssey-adventure' },
  { label: 'Safari Satwa Liar', href: '/package/wildlife-safari-expedition' },
  { label: 'Petualangan Roma', href: '/package/roma-city-adventure' },
  { label: 'Ekspedisi Amazon', href: '/package/amazon-rainforest-expedition' },
] as const;

export const CONTACT_INFO = {
  phone: '+123 456 7890',
  email: 'info@xplore.com',
  addressContact: 'Jl. Pengembara No. 123, Kota Yogyakarta, DIY, Indonesia',
  addressFooter: 'Jl. Pengembara No. 123, Kota Yogyakarta, DIY, Indonesia',
  copyright: 'Hak Cipta © 2024',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54928.466679519806!2d110.35424542808747!3d-7.803249951883499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5787bd5b6bc5%3A0x21723fd4d3684f71!2sYogyakarta%2C%20Yogyakarta%20City%2C%20Special%20Region%20of%20Yogyakarta!5e1!3m2!1sid!2sid!4v1724825884458!5m2!1sid!2sid',
} as const;
