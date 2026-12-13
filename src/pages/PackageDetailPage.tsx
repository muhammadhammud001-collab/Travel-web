import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ImageLightbox, type LightboxImage } from '../components/ImageLightbox';
import { SITE_ASSETS } from '../data/siteAssets';
import { type TravelPackage } from '../data/packagesData';
import { validateContactForm } from '../utils/siteLogic';
import { useGsapPageAnimations } from '../hooks/useGsapAnimations';

interface PackageDetailPageProps {
  pkg: TravelPackage;
  currentPath: string;
  onNavigate: (href: string) => void;
}

export function PackageDetailPage({
  pkg,
  currentPath,
  onNavigate,
}: PackageDetailPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(pageRef, `package-${pkg.slug}`);

  const [openDay, setOpenDay] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Reset accordion and form state when switching between packages
  useEffect(() => {
    setOpenDay(null);
    setSubmitted(false);
    setErrors({});
  }, [pkg.slug]);

  const galleryLightboxItems: LightboxImage[] = pkg.gallery.map((src, idx) => ({
    src,
    alt: `Foto galeri ${pkg.title} ${idx + 1}`,
    caption: pkg.title,
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactForm({ name, email, message });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col bg-white">
      <Navbar variant="light" currentPath={currentPath} onNavigate={onNavigate} />

      <main className="flex-1">
        {/* Detail Header */}
        <section className="mt-6 sm:mt-10 lg:mt-[80px] w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-6 sm:gap-8">
              <div className="w-full lg:max-w-[60%]">
                <h1
                  data-gsap="hero-line"
                  className="text-black text-[34px] sm:text-[60px] lg:text-[80px] font-normal leading-[1.06] sm:leading-none text-left"
                >
                  {pkg.title}
                </h1>
              </div>

              <div
                data-gsap="hero-sub"
                className="w-full lg:max-w-[35%] flex flex-col items-start gap-5 sm:gap-7"
              >
                <div className="flex flex-col items-start gap-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={SITE_ASSETS.locationIconBlack}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-5 h-5 shrink-0 object-contain"
                    />
                    <span className="text-[15px] sm:text-[16px] leading-[1.3] text-[#333333]">
                      {pkg.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <img
                      src={SITE_ASSETS.durationIconBlack}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-5 h-5 shrink-0 object-contain"
                    />
                    <span className="text-[15px] sm:text-[16px] leading-[1.3] text-[#333333]">
                      {pkg.duration}
                    </span>
                  </div>
                </div>

                <p className="text-[15px] sm:text-[16px] leading-[1.45] sm:leading-[1.35] text-[#333333] text-left">
                  {pkg.shortDescription}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Hero Image */}
        <section className="w-full h-[240px] sm:h-[480px] lg:h-[674px] mt-8 sm:mt-12 lg:mt-[80px] mb-8 sm:mb-12 lg:mb-16 overflow-hidden bg-neutral-100">
          <img
            data-gsap="parallax"
            src={pkg.heroImage}
            alt={pkg.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center will-change-transform"
          />
        </section>

        {/* Main Content + Sidebar Message Form */}
        <section className="mb-14 sm:mb-20 lg:mb-[100px] w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-10 sm:gap-12 w-full">
              {/* Left Details (70%) */}
              <div className="w-full lg:w-[70%]">
                {/* Harga / Kuota / Jadwal */}
                <div data-gsap="reveal" className="flex flex-col gap-3 w-full">
                  <div className="grid grid-cols-[105px_1fr] sm:grid-cols-[150px_1fr] items-center">
                    <span className="text-[15px] sm:text-[16px] text-[#808080]">
                      Harga
                    </span>
                    <span className="text-[15px] sm:text-[16px] font-bold text-black tabular-nums">
                      $ {pkg.price}
                    </span>
                  </div>
                  <div className="grid grid-cols-[105px_1fr] sm:grid-cols-[150px_1fr] items-center">
                    <span className="text-[15px] sm:text-[16px] text-[#808080]">
                      Kuota
                    </span>
                    <span className="text-[15px] sm:text-[16px] font-bold text-black tabular-nums">
                      {pkg.quota}
                    </span>
                  </div>
                  <div className="grid grid-cols-[105px_1fr] sm:grid-cols-[150px_1fr] items-center">
                    <span className="text-[15px] sm:text-[16px] text-[#808080]">
                      Jadwal
                    </span>
                    <span className="text-[15px] sm:text-[16px] font-bold text-black">
                      {pkg.schedule}
                    </span>
                  </div>
                </div>

                {/* Deskripsi + Termasuk + Tidak Termasuk */}
                <div
                  data-gsap="reveal"
                  className="border-t border-b border-[#808080]/40 my-8 sm:my-12 lg:my-16 py-8 sm:py-12 lg:py-16 flex flex-col gap-7 sm:gap-8"
                >
                  <p className="text-[15px] sm:text-[16px] leading-[1.5] sm:leading-[1.45] text-[#333333]">
                    {pkg.description}
                  </p>

                  <div className="flex flex-col gap-4 sm:gap-6">
                    <h2 className="text-[22px] sm:text-[26px] lg:text-[32px] font-bold leading-[1.1] text-black">
                      Termasuk:
                    </h2>
                    <div className="flex flex-col gap-2.5 sm:gap-2">
                      {pkg.includes.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                          <img
                            src={SITE_ASSETS.tickIcon}
                            alt=""
                            aria-hidden="true"
                            referrerPolicy="no-referrer"
                            className="w-5 h-5 sm:w-6 sm:h-6 mt-0.5 sm:mt-0 shrink-0 object-contain"
                          />
                          <span className="text-[15px] sm:text-[16px] leading-[1.4] sm:leading-[1.35] text-[#333333]">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 sm:gap-6">
                    <h2 className="text-[22px] sm:text-[26px] lg:text-[32px] font-bold leading-[1.1] text-black">
                      Tidak Termasuk:
                    </h2>
                    <div className="flex flex-col gap-2.5 sm:gap-2">
                      {pkg.excludes.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                          <img
                            src={SITE_ASSETS.xIcon}
                            alt=""
                            aria-hidden="true"
                            referrerPolicy="no-referrer"
                            className="w-5 h-5 sm:w-6 sm:h-6 mt-0.5 sm:mt-0 shrink-0 object-contain"
                          />
                          <span className="text-[15px] sm:text-[16px] leading-[1.4] sm:leading-[1.35] text-[#333333]">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Rencana Perjalanan Interactive Accordion */}
                <div className="flex flex-col gap-6 sm:gap-10">
                  <h2
                    data-gsap="reveal"
                    className="text-[22px] sm:text-[26px] lg:text-[32px] font-bold leading-[1.1] text-black"
                  >
                    Rencana Perjalanan
                  </h2>

                  <div
                    data-gsap="stagger-group"
                    className="flex flex-col gap-4 sm:gap-6 w-full"
                  >
                    {pkg.itinerary.map((day, idx) => {
                      const isExpanded = openDay === idx;
                      return (
                        <div
                          key={`${day.day}-${idx}`}
                          data-gsap="stagger-item"
                          className={`border border-black rounded-[12px] sm:rounded-[10px] transition-colors duration-200 overflow-hidden ${
                            isExpanded ? 'bg-white' : 'bg-[#f3f3f3]'
                          }`}
                        >
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => setOpenDay(isExpanded ? null : idx)}
                            className="w-full text-left px-5 sm:px-6 lg:px-10 py-5 sm:py-6 flex flex-col sm:flex-row items-start gap-3 sm:gap-8 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                          >
                            <div className="flex items-center justify-between w-full sm:w-[15%] shrink-0">
                              <span className="text-[15px] sm:text-[16px] font-bold leading-[1.2] text-black">
                                {day.day}
                              </span>
                              <ChevronDown
                                aria-hidden="true"
                                className={`w-5 h-5 text-black sm:hidden transition-transform duration-300 ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                              />
                            </div>

                            <div className="flex flex-col flex-1 min-w-0 w-full">
                              <div className="flex items-start justify-between gap-3 w-full">
                                <span
                                  className={`text-[15px] sm:text-[16px] leading-[1.3] text-black ${
                                    isExpanded ? 'font-bold' : 'font-normal'
                                  }`}
                                >
                                  {day.title}
                                </span>
                                <ChevronDown
                                  aria-hidden="true"
                                  className={`hidden sm:block w-5 h-5 text-black shrink-0 transition-transform duration-300 ${
                                    isExpanded ? 'rotate-180' : ''
                                  }`}
                                />
                              </div>

                              <AnimatePresence initial={false}>
                                {isExpanded && day.bullets.length > 0 && (
                                  <motion.div
                                    key="bullets"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{
                                      duration: 0.3,
                                      ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="overflow-hidden"
                                  >
                                    <ul className="list-disc pl-5 flex flex-col gap-1.5 text-[14px] sm:text-[15px] leading-[1.45] text-[#333333] pt-3">
                                      {day.bullets.map((bullet, bIdx) => (
                                        <li key={bIdx}>{bullet}</li>
                                      ))}
                                    </ul>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>

                            <AnimatePresence initial={false}>
                              {isExpanded && day.image && (
                                <motion.div
                                  key="photo"
                                  initial={{ opacity: 0, scale: 0.94 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.94 }}
                                  transition={{ duration: 0.28 }}
                                  className="w-full sm:w-[28%] h-[160px] sm:h-[120px] rounded-[10px] overflow-hidden shrink-0 bg-neutral-100 mt-1 sm:mt-0"
                                >
                                  <img
                                    src={day.image}
                                    alt={`${day.day}: ${day.title}`}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Sidebar Message Form */}
              <aside
                data-gsap="reveal"
                className="w-full lg:w-[255px] xl:w-[270px] shrink-0 flex flex-col gap-7 sm:gap-10"
              >
                <div className="border-b-4 border-black pb-3">
                  <h2 className="text-[16px] font-bold leading-[1.3] text-black">
                    Pesan
                  </h2>
                </div>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="pkg-success"
                      role="status"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28 }}
                      className="rounded-[20px] border border-black p-6 text-center flex flex-col items-center gap-3"
                    >
                      <p className="text-[15px] font-medium text-black">
                        Terima kasih! Pesan Anda telah kami terima!
                      </p>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setMessage('');
                        }}
                        className="min-h-[44px] sm:min-h-0 px-5 py-2 rounded-full bg-black text-white text-[13px] cursor-pointer"
                      >
                        Kirim Lagi
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="pkg-form"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24 }}
                      onSubmit={handleSubmit}
                      noValidate
                      aria-label="Formulir pertanyaan paket wisata"
                      className="flex flex-col gap-3.5 sm:gap-3 w-full"
                    >
                      <div className="flex flex-col gap-1.5 sm:gap-2 w-full">
                        <label
                          htmlFor="pkg-name"
                          className="text-[14px] font-bold text-[#333333]"
                        >
                          Nama
                        </label>
                        <input
                          id="pkg-name"
                          name="name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full h-[46px] sm:h-[38px] px-4 rounded-[25px] border border-[#cccccc] bg-white text-[#333333] text-[16px] sm:text-[14px] focus:outline-none focus:border-black"
                        />
                        {errors.name && (
                          <span className="text-[12px] text-red-600">{errors.name}</span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5 sm:gap-2 w-full">
                        <label
                          htmlFor="pkg-email"
                          className="text-[14px] font-bold text-[#333333]"
                        >
                          Alamat Email
                        </label>
                        <input
                          id="pkg-email"
                          name="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full h-[46px] sm:h-[38px] px-4 rounded-[25px] border border-[#cccccc] bg-white text-[#333333] text-[16px] sm:text-[14px] focus:outline-none focus:border-black"
                        />
                        {errors.email && (
                          <span className="text-[12px] text-red-600">{errors.email}</span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5 sm:gap-2 w-full">
                        <label
                          htmlFor="pkg-message"
                          className="text-[14px] font-bold text-[#333333]"
                        >
                          Pesan
                        </label>
                        <textarea
                          id="pkg-message"
                          name="message"
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full min-h-[140px] sm:min-h-[150px] p-4 rounded-[22px] sm:rounded-[25px] border border-[#cccccc] bg-white text-[#333333] text-[16px] sm:text-[14px] resize-y focus:outline-none focus:border-black"
                        />
                        {errors.message && (
                          <span className="text-[12px] text-red-600">
                            {errors.message}
                          </span>
                        )}
                      </div>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.985 }}
                        className="mt-2 w-full min-h-[46px] sm:min-h-0 py-3 sm:py-2.5 px-4 bg-black text-white text-[15px] sm:text-[14px] font-normal rounded-[25px] hover:bg-neutral-800 transition-colors cursor-pointer"
                      >
                        Kirim
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </aside>
            </div>
          </div>
        </section>

        {/* Kisah Nyata dari Para Pelancong */}
        <TestimonialsSection />

        {/* 3-Photo Asymmetric Detail Gallery */}
        {pkg.gallery.length >= 3 && (
          <section className="my-14 sm:my-20 lg:my-[100px] w-full">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
              <div
                data-gsap="stagger-group"
                className="flex flex-col lg:flex-row justify-between items-stretch gap-4 sm:gap-6 lg:gap-10 w-full"
              >
                <div data-gsap="stagger-item" className="w-full lg:w-1/2">
                  <motion.button
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    onClick={() => setLightboxIdx(0)}
                    aria-label={`Lihat foto 1 ${pkg.title}`}
                    className="group w-full h-[260px] sm:h-[460px] lg:h-[680px] rounded-[22px] sm:rounded-[25px] overflow-hidden cursor-pointer bg-neutral-100 block"
                  >
                    <img
                      src={pkg.gallery[0]}
                      alt={`Sorotan 1 ${pkg.title}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </motion.button>
                </div>

                <div className="w-full lg:w-1/2 flex flex-col gap-4 sm:gap-6 lg:gap-10">
                  <div data-gsap="stagger-item">
                    <motion.button
                      type="button"
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      onClick={() => setLightboxIdx(1)}
                      aria-label={`Lihat foto 2 ${pkg.title}`}
                      className="group w-full h-[200px] sm:h-[260px] lg:h-[320px] rounded-[22px] sm:rounded-[25px] overflow-hidden cursor-pointer bg-neutral-100 block"
                    >
                      <img
                        src={pkg.gallery[1]}
                        alt={`Sorotan 2 ${pkg.title}`}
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
                      onClick={() => setLightboxIdx(2)}
                      aria-label={`Lihat foto 3 ${pkg.title}`}
                      className="group w-full h-[200px] sm:h-[260px] lg:h-[320px] rounded-[22px] sm:rounded-[25px] overflow-hidden cursor-pointer bg-neutral-100 block"
                    >
                      <img
                        src={pkg.gallery[2]}
                        alt={`Sorotan 3 ${pkg.title}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer onNavigate={onNavigate} />

      <ImageLightbox
        images={galleryLightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </div>
  );
}
