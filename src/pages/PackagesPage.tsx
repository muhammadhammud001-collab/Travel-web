import { useRef } from 'react';
import { motion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { NewsletterSection } from '../components/NewsletterSection';
import { SITE_ASSETS } from '../data/siteAssets';
import { PACKAGES } from '../data/packagesData';
import { useGsapPageAnimations } from '../hooks/useGsapAnimations';

interface PackagesPageProps {
  currentPath: string;
  onNavigate: (href: string) => void;
}

export function PackagesPage({ currentPath, onNavigate }: PackagesPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(pageRef, 'packages');

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col bg-white">
      <Navbar variant="light" currentPath={currentPath} onNavigate={onNavigate} />

      <main className="flex-1">
        <PageHeaderBanner
          regularText="Paket"
          serifText="Wisata"
          backgroundImage={SITE_ASSETS.heroPackagesBg}
          imageAlt="Latar pegunungan Alpen untuk halaman Paket Wisata"
        />

        {/* All 9 Packages Grid */}
        <section className="my-10 sm:my-16 lg:my-[100px] w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div
              data-gsap="stagger-group"
              role="list"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 lg:gap-10 w-full"
            >
              {PACKAGES.map((pkg) => (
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
                    className="group relative flex items-end w-full h-[350px] sm:h-[400px] lg:h-[425px] rounded-[22px] sm:rounded-[25px] overflow-hidden bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                  >
                    <img
                      src={pkg.coverImage}
                      alt={pkg.title}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      className="relative z-10 w-full p-5 sm:p-6 pt-16 flex flex-col gap-3.5 sm:gap-4"
                      style={{
                        backgroundImage:
                          'linear-gradient(180deg, rgba(0,0,0,0) 0%, #000000 100%)',
                      }}
                    >
                      <h2 className="text-white text-[24px] sm:text-[28px] xl:text-[32px] font-bold leading-[1.12] text-left">
                        {pkg.title}
                      </h2>

                      <div className="flex justify-between items-end gap-3 w-full">
                        <div className="flex flex-col gap-1.5 sm:gap-2 min-w-0">
                          <div className="flex items-center gap-2">
                            <img
                              src={SITE_ASSETS.locationIconPinWhite}
                              alt=""
                              aria-hidden="true"
                              referrerPolicy="no-referrer"
                              className="w-4 h-4 shrink-0 object-contain"
                            />
                            <span className="text-white text-[14px] sm:text-[16px] font-normal leading-[1.2] truncate">
                              {pkg.location}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <img
                              src={SITE_ASSETS.timeIconWhite}
                              alt=""
                              aria-hidden="true"
                              referrerPolicy="no-referrer"
                              className="w-4 h-4 shrink-0 object-contain"
                            />
                            <span className="text-white text-[14px] sm:text-[16px] font-normal leading-[1.2]">
                              {pkg.packagesCardDuration}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 text-white text-[15px] sm:text-[16px] font-normal tabular-nums shrink-0">
                          <span>$</span>
                          <span>{pkg.price}</span>
                        </div>
                      </div>
                    </div>
                  </motion.a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <NewsletterSection
          backgroundImage={SITE_ASSETS.newsletterPackagesBg}
          backgroundAlt="Puncak gunung bersalju di pegunungan Alpen"
        />
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
