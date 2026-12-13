import { useRef } from 'react';
import { motion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { BeliefsSection } from '../components/BeliefsSection';
import { NewsletterSection } from '../components/NewsletterSection';
import { LongArrowSvg } from '../components/LongArrowSvg';
import { SITE_ASSETS } from '../data/siteAssets';
import { TEAM_MEMBERS } from '../data/siteContent';
import { useGsapPageAnimations } from '../hooks/useGsapAnimations';

interface AboutPageProps {
  currentPath: string;
  onNavigate: (href: string) => void;
}

export function AboutPage({ currentPath, onNavigate }: AboutPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(pageRef, 'about');

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col bg-white">
      <Navbar variant="light" currentPath={currentPath} onNavigate={onNavigate} />

      <main className="flex-1">
        <PageHeaderBanner
          regularText="Tentang"
          serifText="Kami"
          backgroundImage={SITE_ASSETS.heroAboutBg}
          imageAlt="Pura bersejarah di tepi danau yang dikelilingi hutan tropis"
        />

        {/* Merancang Pengalaman Perjalanan Section */}
        <section className="mt-10 sm:mt-16 lg:mt-[100px] pb-12 sm:pb-16 lg:pb-[100px] w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-8 sm:gap-12 lg:gap-[130px]">
              {/* Left Stacked Media */}
              <div
                data-gsap="stagger-group"
                className="w-full lg:w-1/2 flex flex-col gap-4 sm:gap-5 lg:gap-10"
              >
                <div
                  data-gsap="stagger-item"
                  className="w-full h-[160px] sm:h-[180px] rounded-[22px] sm:rounded-[25px] overflow-hidden relative bg-neutral-900"
                >
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={SITE_ASSETS.aboutTopVideoPoster}
                    aria-label="Air terjun hutan mengalir di atas bebatuan berlumut"
                    className="w-full h-full object-cover"
                  >
                    <source src={SITE_ASSETS.aboutTopVideoMp4} type="video/mp4" />
                  </video>
                </div>

                <div
                  data-gsap="stagger-item"
                  className="w-full h-[220px] sm:h-[300px] rounded-[22px] sm:rounded-[25px] overflow-hidden bg-neutral-100"
                >
                  <img
                    src={SITE_ASSETS.aboutPhoto}
                    alt="Kota tepi danau yang indah dengan menara gereja bersejarah terpantul di air"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Right Text + CTA */}
              <div
                data-gsap="reveal"
                className="w-full lg:w-1/2 flex flex-col items-start gap-7 sm:gap-10 lg:gap-14"
              >
                <div className="flex flex-col gap-4 sm:gap-6">
                  <h2 className="text-black text-[34px] sm:text-[54px] lg:text-[64px] font-normal leading-[1.04]">
                    <span className="flex flex-wrap items-baseline gap-x-2.5">
                      <span>Merancang</span>
                      <em className="font-serif italic font-normal leading-[0.85]">
                        pengalaman
                      </em>
                    </span>
                    <span className="block mt-1">perjalanan</span>
                  </h2>

                  <p className="text-[15px] sm:text-[16px] leading-[1.45] sm:leading-[1.35] text-[#333333]">
                    Kami bersemangat merancang pengalaman perjalanan luar biasa yang
                    meninggalkan kesan mendalam. Dengan pengalaman bertahun-tahun,
                    kami telah menyempurnakan seni merangkai perjalanan unik yang
                    memadukan petualangan, budaya, dan keberlanjutan. Misi kami
                    adalah menghubungkan para pelancong dengan keajaiban dunia
                    sembari menjaga kelestariannya bagi generasi mendatang.
                  </p>
                </div>

                <motion.a
                  href="/packages"
                  onClick={(e) => handleLink(e, '/packages')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  className="group w-full sm:w-auto min-h-[46px] sm:min-h-0 inline-flex items-center justify-center gap-2.5 bg-black text-white border border-black rounded-[50px] px-8 py-2.5 text-[15px] sm:text-[16px] font-bold leading-[1.2] whitespace-nowrap transition-colors duration-200 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  <span>Jelajahi Sekarang</span>
                  <LongArrowSvg className="w-6 h-2 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.a>
              </div>
            </div>
          </div>
        </section>

        {/* Keyakinan Sejati */}
        <BeliefsSection />

        {/* Kisah Perjalanan dalam Video */}
        <section className="my-14 sm:my-20 lg:my-[100px] w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div
              data-gsap="reveal"
              className="relative w-full h-[300px] sm:h-[450px] lg:h-[560px] rounded-[22px] sm:rounded-[25px] overflow-hidden bg-neutral-900"
            >
              <video
                data-gsap="parallax"
                autoPlay
                loop
                muted
                playsInline
                poster={SITE_ASSETS.aboutJourneyVideoPoster}
                aria-label="Rekaman udara punggung pegunungan hijau berkabut"
                className="absolute inset-0 w-full h-full object-cover will-change-transform"
              >
                <source src={SITE_ASSETS.aboutJourneyVideoMp4} type="video/mp4" />
              </video>

              <div
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col justify-between items-start w-full h-full p-5 sm:p-10">
                {/* Top Right Location Label */}
                <div className="w-full flex justify-end">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/80 sm:bg-transparent backdrop-blur-xs sm:backdrop-blur-none px-3 py-1.5 sm:p-0">
                    <img
                      src={SITE_ASSETS.locationIconBlack}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 object-contain"
                    />
                    <span className="text-[13px] sm:text-[16px] leading-[1.3] text-[#333333] font-normal">
                      Lokasi Selat Pegunungan, Nusantara
                    </span>
                  </div>
                </div>

                {/* Bottom Left Heading */}
                <h2 className="flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-5 text-white text-[30px] sm:text-[54px] lg:text-[64px] font-normal leading-tight sm:leading-none">
                  <span>Kisah</span>
                  <em className="font-serif italic font-normal leading-[0.85]">
                    perjalanan
                  </em>
                  <span>dalam video</span>
                </h2>
              </div>
            </div>
          </div>
        </section>

        {/* Tim Kami yang Penuh Semangat */}
        <section className="w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div className="flex flex-col gap-8 sm:gap-12 lg:gap-[80px]">
              {/* Header */}
              <div
                data-gsap="reveal"
                className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 sm:gap-6"
              >
                <h2 className="text-black text-[34px] sm:text-[54px] lg:text-[64px] font-normal leading-[1.04]">
                  <span className="flex flex-wrap items-baseline gap-x-2.5">
                    <span>Tim kami yang</span>
                    <em className="font-serif italic font-normal leading-[0.85]">
                      penuh
                    </em>
                  </span>
                  <span className="block mt-1">semangat</span>
                </h2>

                <p className="w-full lg:w-[30%] text-[15px] sm:text-[16px] leading-[1.45] sm:leading-[1.35] text-[#333333]">
                  Kenali jantung dan jiwa dari xplore — tim dinamis kami yang
                  terdiri dari para pencinta perjalanan.
                </p>
              </div>

              {/* 3 Teammates Grid */}
              <div
                data-gsap="stagger-group"
                className="grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-6 lg:gap-10 w-full"
              >
                {TEAM_MEMBERS.map((member) => (
                  <div key={member.name} data-gsap="stagger-item">
                    <motion.article
                      whileHover={{ y: -5 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                      className="group flex flex-col gap-4 sm:gap-6"
                    >
                      <div className="relative h-[340px] sm:h-[300px] lg:h-[400px] rounded-[22px] sm:rounded-[25px] overflow-hidden bg-neutral-900">
                        {/* Black & White Portrait (Default on sm+) */}
                        <img
                          src={member.photoBw}
                          alt={member.name}
                          referrerPolicy="no-referrer"
                          className="hidden sm:block absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 group-hover:opacity-0 group-focus-within:opacity-0"
                        />
                        {/* Color Portrait (Always visible on mobile touch, hover reveal on sm+) */}
                        <img
                          src={member.photoColor}
                          alt={member.name}
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover object-top opacity-100 sm:opacity-0 transition-opacity duration-500 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                        />

                        {/* Bottom Social Icons Overlay (visible on mobile touch, hover reveal on sm+) */}
                        <div
                          className="absolute inset-x-0 bottom-0 h-[120px] sm:h-[140px] flex items-end pb-5 sm:items-center sm:pb-0 justify-center gap-8 sm:gap-10 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-300"
                          style={{
                            backgroundImage:
                              'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(0,0,0,0.88) 100%)',
                          }}
                        >
                          <a
                            href={member.instagram}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Instagram ${member.name}`}
                            className="w-11 h-11 flex items-center justify-center hover:scale-110 transition-transform"
                          >
                            <img
                              src={SITE_ASSETS.instagramIcon}
                              alt=""
                              aria-hidden="true"
                              referrerPolicy="no-referrer"
                              className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
                            />
                          </a>
                          <a
                            href={member.email}
                            aria-label={`Email ${member.name}`}
                            className="w-11 h-11 flex items-center justify-center hover:scale-110 transition-transform"
                          >
                            <img
                              src={SITE_ASSETS.emailTeamIcon}
                              alt=""
                              aria-hidden="true"
                              referrerPolicy="no-referrer"
                              className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
                            />
                          </a>
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`LinkedIn ${member.name}`}
                            className="w-11 h-11 flex items-center justify-center hover:scale-110 transition-transform"
                          >
                            <img
                              src={SITE_ASSETS.linkedinIcon}
                              alt=""
                              aria-hidden="true"
                              referrerPolicy="no-referrer"
                              className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
                            />
                          </a>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 sm:gap-2 items-start">
                        <h3 className="text-black text-[24px] sm:text-[26px] lg:text-[32px] font-normal leading-[1.1]">
                          {member.name}
                        </h3>
                        <p className="text-[15px] sm:text-[16px] leading-[1.3] text-[#333333]">
                          {member.role}
                        </p>
                      </div>
                    </motion.article>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <NewsletterSection
          backgroundImage={SITE_ASSETS.newsletterAboutBg}
          backgroundAlt="Jalan pegunungan melewati hutan pinus musim dingin"
        />
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
