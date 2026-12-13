import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { ImageLightbox, type LightboxImage } from '../components/ImageLightbox';
import { SITE_ASSETS } from '../data/siteAssets';
import { CULTURE_SLIDES, EUROPE_SLIDES } from '../data/siteContent';
import { stepCarousel } from '../utils/siteLogic';
import { useGsapPageAnimations } from '../hooks/useGsapAnimations';

interface GalleryPageProps {
  currentPath: string;
  onNavigate: (href: string) => void;
}

const BENTO_GALLERY_ITEMS: LightboxImage[] = [
  {
    src: SITE_ASSETS.galleryGrid[0],
    alt: 'Paviliun pagoda bersejarah di Asia yang dikelilingi pepohonan',
    caption: 'Suaka Pagoda Bersejarah',
  },
  {
    src: SITE_ASSETS.galleryGrid[1],
    alt: 'Menara batu kuno menghadap atap-atap kota gurun tua',
    caption: 'Panorama Menara Batu Kuno',
  },
  {
    src: SITE_ASSETS.galleryGrid[2],
    alt: 'Tiga pelancong mengenakan kimono tradisional berwarna-warni berjalan di gang sempit',
    caption: 'Kawasan Tradisional Kyoto',
  },
  {
    src: SITE_ASSETS.galleryGrid[3],
    alt: 'Menara masjid tepi air terpantul di permukaan air yang tenang',
    caption: 'Menara Masjid Bosphorus',
  },
  {
    src: SITE_ASSETS.galleryGrid[4],
    alt: 'Atap kuil bertingkat khas Himalaya di bawah langit dramatis',
    caption: 'Alun-Alun Warisan Kathmandu',
  },
  {
    src: SITE_ASSETS.galleryGrid[5],
    alt: 'Perahu dayung meluncur di bawah bunga sakura yang bermekaran',
    caption: 'Kanal Bunga Sakura Musim Semi',
  },
  {
    src: SITE_ASSETS.galleryGrid[6],
    alt: 'Lorong malam berhiaskan lentera hangat dengan kedai kuliner lokal',
    caption: 'Lorong Lentera Malam',
  },
];

export function GalleryPage({ currentPath, onNavigate }: GalleryPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(pageRef, 'gallery');

  const [cultureIdx, setCultureIdx] = useState(0);
  const [europeIdx, setEuropeIdx] = useState(0);
  const [europeStepPx, setEuropeStepPx] = useState(430);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const europeTrackRef = useRef<HTMLDivElement | null>(null);
  const europeFirstCardRef = useRef<HTMLDivElement | null>(null);
  const cultureTouchStartX = useRef<number | null>(null);
  const europeTouchStartX = useRef<number | null>(null);

  useEffect(() => {
    const measure = () => {
      const cardEl = europeFirstCardRef.current;
      const trackEl = europeTrackRef.current;
      if (!cardEl || !trackEl) return;
      const cardWidth = cardEl.getBoundingClientRect().width;
      const styles = window.getComputedStyle(trackEl);
      const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
      setEuropeStepPx(cardWidth + gap);
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (europeFirstCardRef.current) observer.observe(europeFirstCardRef.current);
    if (europeTrackRef.current) observer.observe(europeTrackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const europeOffset = europeIdx * europeStepPx;
  const currentCulture = CULTURE_SLIDES[cultureIdx];

  const handleCultureTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    cultureTouchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleCultureTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (cultureTouchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? cultureTouchStartX.current;
    const delta = cultureTouchStartX.current - endX;
    cultureTouchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    setCultureIdx((prev) =>
      stepCarousel(prev, delta > 0 ? 1 : -1, CULTURE_SLIDES.length)
    );
  };

  const handleEuropeTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    europeTouchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleEuropeTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (europeTouchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? europeTouchStartX.current;
    const delta = europeTouchStartX.current - endX;
    europeTouchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) {
      setEuropeIdx((prev) => Math.min(prev + 1, EUROPE_SLIDES.length - 1));
    } else {
      setEuropeIdx((prev) => Math.max(prev - 1, 0));
    }
  };

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col bg-white">
      <Navbar variant="light" currentPath={currentPath} onNavigate={onNavigate} />

      <main className="flex-1">
        <PageHeaderBanner
          regularText="Galeri"
          serifText="Visual"
          backgroundImage={SITE_ASSETS.heroGalleryBg}
          imageAlt="Latar lembah sungai berhutan untuk Galeri Visual"
        />

        {/* 3-Column Asymmetric 7-Photo Bento Grid */}
        <section className="mt-10 sm:mt-16 lg:mt-[100px] pb-12 sm:pb-16 lg:pb-[100px] w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div
              data-gsap="stagger-group"
              className="flex flex-col lg:flex-row justify-between items-stretch gap-4 sm:gap-5 lg:gap-[30px] w-full"
            >
              {/* Left Column */}
              <div className="flex flex-col gap-4 sm:gap-5 lg:gap-[30px] w-full lg:w-1/3">
                <div data-gsap="stagger-item">
                  <motion.button
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    onClick={() => setLightboxIdx(0)}
                    aria-label="Lihat foto Suaka Pagoda Bersejarah"
                    className="group relative w-full h-[165px] sm:h-[172px] rounded-[22px] sm:rounded-[25px] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black block"
                  >
                    <img
                      src={BENTO_GALLERY_ITEMS[0].src}
                      alt={BENTO_GALLERY_ITEMS[0].alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </motion.button>
                </div>
                <div data-gsap="stagger-item">
                  <motion.button
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    onClick={() => setLightboxIdx(1)}
                    aria-label="Lihat foto Panorama Menara Batu Kuno"
                    className="group relative w-full h-[240px] sm:h-[320px] lg:h-[430px] rounded-[22px] sm:rounded-[25px] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black block"
                  >
                    <img
                      src={BENTO_GALLERY_ITEMS[1].src}
                      alt={BENTO_GALLERY_ITEMS[1].alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </motion.button>
                </div>
              </div>

              {/* Center Column */}
              <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:gap-[30px] w-full lg:w-1/3">
                <div data-gsap="stagger-item">
                  <motion.button
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    onClick={() => setLightboxIdx(2)}
                    aria-label="Lihat foto Kawasan Tradisional Kyoto"
                    className="group relative w-full h-[220px] sm:h-[260px] lg:h-[330px] rounded-[22px] sm:rounded-[25px] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black block"
                  >
                    <img
                      src={BENTO_GALLERY_ITEMS[2].src}
                      alt={BENTO_GALLERY_ITEMS[2].alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </motion.button>
                </div>

                <div className="flex flex-row gap-4 sm:gap-5 lg:gap-[30px] w-full">
                  <div
                    data-gsap="stagger-item"
                    className="w-[38%] sm:w-[36%] lg:w-[130px] xl:w-[155px] shrink-0"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      onClick={() => setLightboxIdx(3)}
                      aria-label="Lihat foto Menara Masjid Bosphorus"
                      className="group relative w-full h-[185px] sm:h-[240px] lg:h-[272px] rounded-[22px] sm:rounded-[25px] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black block"
                    >
                      <img
                        src={BENTO_GALLERY_ITEMS[3].src}
                        alt={BENTO_GALLERY_ITEMS[3].alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </motion.button>
                  </div>
                  <div data-gsap="stagger-item" className="flex-1 min-w-0">
                    <motion.button
                      type="button"
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      onClick={() => setLightboxIdx(4)}
                      aria-label="Lihat foto Alun-Alun Warisan Kathmandu"
                      className="group relative w-full h-[185px] sm:h-[240px] lg:h-[272px] rounded-[22px] sm:rounded-[25px] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black block"
                    >
                      <img
                        src={BENTO_GALLERY_ITEMS[4].src}
                        alt={BENTO_GALLERY_ITEMS[4].alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:gap-[40px] w-full lg:w-1/3">
                <div data-gsap="stagger-item">
                  <motion.button
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    onClick={() => setLightboxIdx(5)}
                    aria-label="Lihat foto Kanal Bunga Sakura Musim Semi"
                    className="group relative w-full h-[230px] sm:h-[300px] lg:h-[380px] rounded-[22px] sm:rounded-[25px] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black block"
                  >
                    <img
                      src={BENTO_GALLERY_ITEMS[5].src}
                      alt={BENTO_GALLERY_ITEMS[5].alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </motion.button>
                </div>
                <div data-gsap="stagger-item">
                  <motion.button
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    onClick={() => setLightboxIdx(6)}
                    aria-label="Lihat foto Lorong Lentera Malam"
                    className="group relative w-full h-[180px] sm:h-[212px] rounded-[22px] sm:rounded-[25px] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black block"
                  >
                    <img
                      src={BENTO_GALLERY_ITEMS[6].src}
                      alt={BENTO_GALLERY_ITEMS[6].alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Perjalanan Budaya Carousel */}
        <section className="w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div className="flex flex-col gap-7 sm:gap-10 lg:gap-12 w-full">
              <h2
                data-gsap="reveal"
                className="flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-4 text-black text-[34px] sm:text-[54px] lg:text-[64px] font-normal leading-none text-center"
              >
                <span>Perjalanan</span>
                <em className="font-serif italic font-normal leading-[0.85]">
                  Budaya
                </em>
              </h2>

              <div
                data-gsap="reveal"
                role="region"
                aria-label="Slider Perjalanan Budaya"
                onTouchStart={handleCultureTouchStart}
                onTouchEnd={handleCultureTouchEnd}
                className="relative flex items-center justify-center sm:px-[60px]"
              >
                <motion.button
                  type="button"
                  aria-label="Slide budaya sebelumnya"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() =>
                    setCultureIdx((prev) => stepCarousel(prev, -1, CULTURE_SLIDES.length))
                  }
                  className="absolute left-3 sm:left-0 z-20 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/80 sm:bg-transparent backdrop-blur-xs shadow-xs sm:shadow-none cursor-pointer"
                >
                  <img
                    src={SITE_ASSETS.leftArrowIcon}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 sm:w-12 sm:h-12 object-contain"
                  />
                </motion.button>

                <div className="relative w-full h-[260px] sm:h-[440px] lg:h-[540px] rounded-[22px] sm:rounded-[25px] overflow-hidden bg-neutral-900">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentCulture.image}
                      src={currentCulture.image}
                      alt={currentCulture.alt}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-cover object-center"
                    />
                  </AnimatePresence>
                  <div
                    className="absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-black/60 to-transparent"
                    aria-hidden="true"
                  />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentCulture.location}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3 }}
                      className="absolute left-4 sm:left-6 bottom-4 sm:bottom-6 z-10 flex items-center gap-2 text-white"
                    >
                      <img
                        src={SITE_ASSETS.locationIconPinWhite}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="w-4 h-4 shrink-0 object-contain"
                      />
                      <span className="text-[14px] sm:text-[16px] font-normal leading-[1.2]">
                        {currentCulture.location}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <motion.button
                  type="button"
                  aria-label="Slide budaya berikutnya"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() =>
                    setCultureIdx((prev) => stepCarousel(prev, 1, CULTURE_SLIDES.length))
                  }
                  className="absolute right-3 sm:right-0 z-20 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/80 sm:bg-transparent backdrop-blur-xs shadow-xs sm:shadow-none cursor-pointer"
                >
                  <img
                    src={SITE_ASSETS.rightArrowIcon}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 sm:w-12 sm:h-12 object-contain"
                  />
                </motion.button>
              </div>
            </div>
          </div>
        </section>

        {/* Perjalanan di Eropa Carousel */}
        <section className="my-14 sm:my-20 lg:my-[100px] w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div className="flex flex-col gap-7 sm:gap-10 lg:gap-12 w-full">
              <h2
                data-gsap="reveal"
                className="flex flex-wrap items-baseline gap-x-2.5 text-black text-[34px] sm:text-[54px] lg:text-[64px] font-normal leading-none"
              >
                <span>Perjalanan</span>
                <em className="font-serif italic font-normal leading-[0.85]">
                  di Eropa
                </em>
              </h2>

              <div
                data-gsap="reveal"
                role="region"
                aria-label="Slider galeri Perjalanan di Eropa"
                onTouchStart={handleEuropeTouchStart}
                onTouchEnd={handleEuropeTouchEnd}
                className="w-full overflow-hidden py-1"
              >
                <motion.div
                  ref={europeTrackRef}
                  className="flex gap-4 sm:gap-10"
                  animate={{ x: -europeOffset }}
                  transition={{ type: 'spring', stiffness: 200, damping: 28, mass: 0.9 }}
                >
                  {EUROPE_SLIDES.map((slide, idx) => (
                    <motion.div
                      key={`${slide.image}-${idx}`}
                      ref={idx === 0 ? europeFirstCardRef : undefined}
                      whileHover={{ y: -4 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className="shrink-0 w-[calc(100vw-40px)] max-w-[360px] sm:w-[390px] h-[240px] sm:h-[330px] rounded-[22px] sm:rounded-[25px] overflow-hidden bg-neutral-100"
                    >
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </motion.div>
                  ))}
                </motion.div>

                {/* 6 Interactive Dots with accessible mobile hit areas */}
                <div
                  className="flex items-center justify-center gap-1 mt-6 sm:mt-10"
                  role="group"
                  aria-label="Slide galeri Eropa"
                >
                  {EUROPE_SLIDES.map((_, idx) => {
                    const isActive = europeIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Tampilkan slide Eropa ${idx + 1} dari ${EUROPE_SLIDES.length}`}
                        aria-pressed={isActive}
                        onClick={() => setEuropeIdx(idx)}
                        className="min-w-[32px] min-h-[32px] flex items-center justify-center cursor-pointer"
                      >
                        <motion.span
                          animate={{ scale: isActive ? 1.25 : 1 }}
                          whileTap={{ scale: 0.85 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                          className={`block w-2.5 h-2.5 rounded-full transition-colors duration-200 ${
                            isActive
                              ? 'bg-[#222222]'
                              : 'bg-[#222222]/35 hover:bg-[#222222]/60'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-bleed Bottom Mountain Video */}
        <section className="w-full h-[300px] sm:h-[560px] lg:h-[800px] relative overflow-hidden bg-neutral-900">
          <video
            data-gsap="parallax"
            autoPlay
            loop
            muted
            playsInline
            poster={SITE_ASSETS.galleryBottomVideoPoster}
            aria-label="Video udara punggung pegunungan berbatu"
            className="w-full h-full object-cover will-change-transform"
          >
            <source src={SITE_ASSETS.galleryBottomVideoMp4} type="video/mp4" />
          </video>
        </section>
      </main>

      <Footer onNavigate={onNavigate} />

      <ImageLightbox
        images={BENTO_GALLERY_ITEMS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </div>
  );
}
