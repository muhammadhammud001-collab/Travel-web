import { useRef } from 'react';
import { motion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BeliefsSection } from '../components/BeliefsSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { NewsletterSection } from '../components/NewsletterSection';
import { LongArrowSvg } from '../components/LongArrowSvg';
import { SITE_ASSETS } from '../data/siteAssets';
import { getFeaturedPackages } from '../utils/siteLogic';
import { useGsapPageAnimations } from '../hooks/useGsapAnimations';

interface HomePageProps {
  currentPath: string;
  onNavigate: (href: string) => void;
}

export function HomePage({ currentPath, onNavigate }: HomePageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(pageRef, 'home');

  const featuredPackages = getFeaturedPackages();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col bg-white">
      {/* Hero Section */}
      <section className="relative w-full pb-12 sm:pb-16 lg:pb-[72px] overflow-hidden bg-neutral-900">
        <video
          data-gsap="parallax"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={SITE_ASSETS.heroVideoPoster}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none will-change-transform"
        >
          <source src={SITE_ASSETS.heroVideoMp4} type="video/mp4" />
        </video>
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/55 pointer-events-none"
          aria-hidden="true"
        />

        <Navbar
          variant="transparent"
          currentPath={currentPath}
          onNavigate={onNavigate}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
          <div className="flex flex-col items-center gap-10 sm:gap-16 lg:gap-[100px] pt-4 sm:pt-8 lg:pt-[40px] w-full">
            {/* Hero Label + Display Headline */}
            <div className="flex flex-col items-center gap-4 text-center">
              <div
                data-gsap="hero-badge"
                className="rounded-[50px] px-4 sm:px-6 py-2 sm:py-2.5 text-white text-[13px] sm:text-[16px] font-bold leading-[1.25]"
                style={{
                  backgroundImage:
                    'linear-gradient(174deg, rgba(255,255,255,0.2) 18%, rgba(255,255,255,0.6) 89%)',
                }}
              >
                Tempat Terbaik untuk Memulai Petualangan Anda
              </div>

              <h1 className="text-white text-[34px] sm:text-[64px] lg:text-[80px] font-normal leading-[1.12] sm:leading-[1.02] flex flex-col items-center gap-y-1 sm:gap-y-0">
                <span
                  data-gsap="hero-line"
                  className="flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-5"
                >
                  <span>Mulai</span>
                  <em className="font-serif italic font-normal leading-[1.05] sm:leading-[0.82]">
                    Perjalanan
                  </em>
                </span>
                <span
                  data-gsap="hero-line"
                  className="flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-5"
                >
                  <span>bukan</span>
                  <em className="font-serif italic font-normal leading-[1.05] sm:leading-[0.82]">
                    sekadar
                  </em>
                  <span>destinasi</span>
                </span>
                <span
                  data-gsap="hero-line"
                  className="flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-5"
                >
                  <span>bersama</span>
                  <em className="font-serif italic font-normal leading-[1.05] sm:leading-[0.82]">
                    wisata kami.
                  </em>
                </span>
              </h1>
            </div>

            {/* Hero Bottom Row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 sm:gap-6 w-full">
              <p
                data-gsap="hero-sub"
                className="w-full sm:w-[46%] lg:w-[40%] text-white text-[15px] sm:text-[16px] font-normal leading-[1.45] sm:leading-[1.3] text-left"
              >
                Buka gerbang menuju ragam budaya, bentang alam yang memukau, dan
                petualangan seru bersama kami.
              </p>

              <div data-gsap="hero-cta" className="w-full sm:w-auto shrink-0">
                <motion.a
                  href="/about"
                  onClick={(e) => handleLink(e, '/about')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  className="group w-full sm:w-auto min-h-[46px] sm:min-h-0 inline-flex items-center justify-center gap-2 border border-white rounded-[50px] px-8 py-2.5 text-white text-[15px] sm:text-[16px] font-bold leading-[1.2] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span>Jelajahi Sekarang</span>
                  <LongArrowSvg className="w-6 h-2 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* Paket Wajib Dicoba Section */}
        <section className="my-14 sm:my-20 lg:my-[100px] w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div className="flex flex-col gap-8 sm:gap-10 lg:gap-12 w-full">
              {/* Section Header */}
              <div
                data-gsap="reveal"
                className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5 sm:gap-8 w-full"
              >
                <h2 className="text-black text-[34px] sm:text-[54px] lg:text-[64px] font-normal leading-[1.04]">
                  <span className="flex flex-wrap items-baseline gap-x-2.5">
                    <span>Paket</span>
                    <em className="font-serif italic font-normal leading-[0.85]">
                      wajib
                    </em>
                  </span>
                  <span className="block mt-1">dicoba</span>
                </h2>

                <div className="w-full lg:w-[35%] flex flex-col items-start gap-5 sm:gap-7">
                  <p className="text-[15px] sm:text-[16px] leading-[1.45] sm:leading-[1.35] text-[#333333]">
                    Nikmati paket wisata pilihan kami yang dirancang khusus untuk
                    membawa Anda pada petualangan yang memikat dan penuh makna.
                  </p>
                  <motion.a
                    href="/packages"
                    onClick={(e) => handleLink(e, '/packages')}
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group inline-flex items-center gap-2.5 text-black text-[15px] sm:text-[16px] font-bold leading-[1.2] py-1 whitespace-nowrap hover:opacity-75 transition-opacity"
                  >
                    <span>Lihat Semua Paket</span>
                    <LongArrowSvg className="w-6 h-2 opacity-100 sm:opacity-0 sm:-translate-x-1 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 transition-all duration-200" />
                  </motion.a>
                </div>
              </div>

              {/* 4 Featured Package Cards */}
              <div
                data-gsap="stagger-group"
                role="list"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full"
              >
                {featuredPackages.map((pkg) => (
                  <div
                    key={pkg.slug}
                    data-gsap="stagger-item"
                    role="listitem"
                    className="w-full"
                  >
                    <motion.a
                      href={`/package/${pkg.slug}`}
                      onClick={(e) => handleLink(e, `/package/${pkg.slug}`)}
                      whileHover={{ y: -6 }}
                      whileTap={{ scale: 0.985 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                      className="group relative flex items-end justify-between h-[340px] sm:h-[380px] lg:h-[400px] rounded-[22px] sm:rounded-[25px] overflow-hidden p-4 bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                    >
                      <img
                        src={pkg.coverImage}
                        alt={pkg.title}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="relative z-10 flex justify-between items-end gap-4 w-full">
                        <div className="flex flex-col items-start gap-1 w-[72%]">
                          <span className="text-white text-[16px] font-bold leading-[1.25] text-left">
                            {pkg.title}
                          </span>
                          <span className="text-white/95 text-[14px] sm:text-[16px] font-normal leading-[1.2]">
                            {pkg.homeDuration}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-white text-[15px] sm:text-[16px] font-normal tabular-nums shrink-0">
                          <span>$</span>
                          <span>{pkg.price}</span>
                        </div>
                      </div>
                    </motion.a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Keyakinan Sejati Section */}
        <BeliefsSection />

        {/* Kisah Perjalanan dalam Gambar Video Banner */}
        <section className="my-14 sm:my-20 lg:my-[100px] w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div
              data-gsap="reveal"
              className="relative w-full h-[280px] sm:h-[440px] lg:h-[500px] rounded-[22px] sm:rounded-[25px] overflow-hidden flex items-center justify-center bg-neutral-900"
            >
              <video
                data-gsap="parallax"
                autoPlay
                loop
                muted
                playsInline
                poster={SITE_ASSETS.homeVideoPoster}
                aria-label="Video perjalanan tebing laut pesisir yang indah"
                className="absolute inset-0 w-full h-full object-cover will-change-transform"
              >
                <source src={SITE_ASSETS.homeVideoMp4} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/25" aria-hidden="true" />
              <div className="relative z-10 flex flex-col items-center justify-center text-center gap-4 sm:gap-6 px-5 sm:px-10">
                <h2 className="flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-4 text-white text-[32px] sm:text-[54px] lg:text-[64px] font-normal leading-tight sm:leading-none">
                  <span>Kisah</span>
                  <em className="font-serif italic font-normal leading-[0.85]">
                    Perjalanan
                  </em>
                  <span>dalam gambar</span>
                </h2>
                <p className="text-white text-[15px] sm:text-[16px] font-normal leading-[1.4] sm:leading-[1.3] text-center max-w-lg">
                  Lihat apa yang membuat setiap pengalaman wisata bersama kami
                  begitu istimewa.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Kisah Nyata dari Para Pelancong */}
        <TestimonialsSection />

        {/* Buletin + Mitra */}
        <NewsletterSection
          backgroundImage={SITE_ASSETS.newsletterHomeBg}
          backgroundAlt="Mercusuar pesisir yang menghadap ke laut"
        />
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
