import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { SITE_ASSETS } from '../data/siteAssets';
import { CONTACT_INFO } from '../data/siteContent';
import { validateContactForm } from '../utils/siteLogic';
import { useGsapPageAnimations } from '../hooks/useGsapAnimations';

interface ContactPageProps {
  currentPath: string;
  onNavigate: (href: string) => void;
}

export function ContactPage({ currentPath, onNavigate }: ContactPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(pageRef, 'contact');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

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
        <PageHeaderBanner
          regularText="Hubungi"
          serifText="Kami"
          backgroundImage={SITE_ASSETS.heroGalleryBg}
          imageAlt="Latar danau pegunungan berhutan untuk halaman Hubungi Kami"
        />

        {/* Form + Contact Info Section */}
        <section className="mt-10 sm:mt-16 lg:mt-[100px] pb-12 sm:pb-16 lg:pb-[100px] w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-stretch gap-10 sm:gap-12 lg:gap-[100px] w-full">
              {/* Left Message Form (60%) */}
              <div data-gsap="reveal" className="w-full lg:w-[60%]">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="contact-success"
                      role="status"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="rounded-[22px] sm:rounded-[25px] border border-black p-7 sm:p-10 text-center flex flex-col items-center justify-center gap-4 min-h-[240px] sm:min-h-[280px]"
                    >
                      <p className="text-[17px] sm:text-[18px] font-medium text-black">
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
                        className="min-h-[44px] sm:min-h-0 px-6 py-2.5 rounded-full bg-black text-white text-[14px] hover:bg-neutral-800 transition-colors cursor-pointer"
                      >
                        Kirim Pesan Lain
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24 }}
                      onSubmit={handleSubmit}
                      noValidate
                      aria-label="Formulir pesan kontak"
                      className="flex flex-col gap-3.5 sm:gap-3"
                    >
                      <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-3">
                        <div className="flex flex-col gap-1.5 sm:gap-2 w-full">
                          <label
                            htmlFor="contact-name"
                            className="text-[14px] font-bold text-[#333333]"
                          >
                            Nama
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full h-[46px] sm:h-[38px] px-4 rounded-[25px] border border-[#cccccc] bg-white text-[#333333] text-[16px] sm:text-[14px] focus:outline-none focus:border-black transition-colors"
                          />
                          {errors.name && (
                            <span className="text-[13px] text-red-600">
                              {errors.name}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5 sm:gap-2 w-full">
                          <label
                            htmlFor="contact-email"
                            className="text-[14px] font-bold text-[#333333]"
                          >
                            Alamat Email
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full h-[46px] sm:h-[38px] px-4 rounded-[25px] border border-[#cccccc] bg-white text-[#333333] text-[16px] sm:text-[14px] focus:outline-none focus:border-black transition-colors"
                          />
                          {errors.email && (
                            <span className="text-[13px] text-red-600">
                              {errors.email}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5 sm:gap-2 w-full mt-0.5 sm:mt-1">
                        <label
                          htmlFor="contact-message"
                          className="text-[14px] font-bold text-[#333333]"
                        >
                          Pesan
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={6}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full min-h-[140px] sm:min-h-[150px] p-4 rounded-[22px] sm:rounded-[25px] border border-[#cccccc] bg-white text-[#333333] text-[16px] sm:text-[14px] resize-y focus:outline-none focus:border-black transition-colors"
                        />
                        {errors.message && (
                          <span className="text-[13px] text-red-600">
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
              </div>

              {/* Right 3 Contact Info Cards (40%) */}
              <div
                data-gsap="stagger-group"
                className="w-full lg:w-[40%] flex flex-col justify-between gap-3.5 sm:gap-[14px]"
              >
                <div data-gsap="stagger-item">
                  <motion.a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="flex items-start gap-4 sm:gap-5 border border-black rounded-[22px] sm:rounded-[25px] px-5 sm:px-6 py-4 sm:py-[18px] w-full"
                  >
                    <div className="w-11 h-11 sm:w-[50px] sm:h-[50px] shrink-0 flex items-center justify-center">
                      <img
                        src={SITE_ASSETS.contactPhoneIcon}
                        alt="Ikon telepon"
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 sm:w-[50px] sm:h-[50px] object-contain"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 sm:gap-2 min-w-0">
                      <div className="text-[15px] sm:text-[16px] font-bold leading-[1.2] text-black">
                        Nomor Telepon
                      </div>
                      <div className="text-[15px] sm:text-[16px] font-normal leading-[1.2] text-black break-words">
                        {CONTACT_INFO.phone}
                      </div>
                    </div>
                  </motion.a>
                </div>

                <div data-gsap="stagger-item">
                  <motion.a
                    href={`mailto:${CONTACT_INFO.email}`}
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="flex items-start gap-4 sm:gap-5 border border-black rounded-[22px] sm:rounded-[25px] px-5 sm:px-6 py-4 sm:py-[18px] w-full"
                  >
                    <div className="w-11 h-11 sm:w-[50px] sm:h-[50px] shrink-0 flex items-center justify-center">
                      <img
                        src={SITE_ASSETS.contactMailIcon}
                        alt="Ikon email"
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 sm:w-[50px] sm:h-[50px] object-contain"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 sm:gap-2 min-w-0">
                      <div className="text-[15px] sm:text-[16px] font-bold leading-[1.2] text-black">
                        Email
                      </div>
                      <div className="text-[15px] sm:text-[16px] font-normal leading-[1.2] text-black break-all sm:break-words">
                        {CONTACT_INFO.email}
                      </div>
                    </div>
                  </motion.a>
                </div>

                <div data-gsap="stagger-item">
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="flex items-start gap-4 sm:gap-5 border border-black rounded-[22px] sm:rounded-[25px] px-5 sm:px-6 py-4 sm:py-[18px] w-full"
                  >
                    <div className="w-11 h-11 sm:w-[50px] sm:h-[50px] shrink-0 flex items-center justify-center">
                      <img
                        src={SITE_ASSETS.contactMapIcon}
                        alt="Ikon lokasi peta"
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 sm:w-[50px] sm:h-[50px] object-contain"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 sm:gap-2 min-w-0">
                      <div className="text-[15px] sm:text-[16px] font-bold leading-[1.2] text-black">
                        Alamat
                      </div>
                      <div className="text-[15px] sm:text-[16px] font-normal leading-[1.35] text-black break-words">
                        {CONTACT_INFO.addressContact}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Temukan Kami di Peta Section */}
        <section className="bg-[#f3f3f3] py-12 sm:py-16 lg:py-[100px] w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
            <div className="flex flex-col gap-8 sm:gap-12 w-full">
              <div
                data-gsap="reveal"
                className="flex flex-col items-center text-center gap-4 sm:gap-5"
              >
                <h2 className="flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-4 text-black text-[34px] sm:text-[54px] lg:text-[64px] font-normal leading-tight sm:leading-none">
                  <span>Temukan Kami di</span>
                  <em className="font-serif italic font-normal leading-[0.85]">
                    Peta
                  </em>
                </h2>

                <p className="text-center text-[15px] sm:text-[18px] lg:text-[20px] leading-[1.45] sm:leading-[1.35] text-[#333333] max-w-full sm:max-w-[75%] lg:max-w-[70%]">
                  Jelajahi lokasi kami dengan mudah melalui peta interaktif di
                  bawah ini. Baik Anda berencana berkunjung langsung atau sekadar
                  ingin tahu lokasi kantor kami, peta ini akan memandu Anda tepat
                  ke tempat kami.
                </p>
              </div>

              <div
                data-gsap="reveal"
                className="relative w-full h-[300px] sm:h-[400px] rounded-[22px] sm:rounded-[25px] overflow-hidden bg-[#eaeaea]"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-[#333333]">
                  <img
                    src={SITE_ASSETS.contactMapIcon}
                    alt=""
                    aria-hidden="true"
                    className="w-10 h-10 object-contain opacity-80"
                  />
                  <div className="text-[17px] sm:text-[18px] font-semibold text-black">
                    Yogyakarta, Daerah Istimewa Yogyakarta
                  </div>
                  <p className="text-[14px] text-[#555555] max-w-md">
                    {CONTACT_INFO.addressContact}
                  </p>
                  <a
                    href="https://maps.google.com/?q=Yogyakarta,+Special+Region+of+Yogyakarta,+Indonesia"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center px-5 py-2.5 rounded-full bg-black text-white text-[14px] font-medium hover:bg-neutral-800 transition-colors"
                  >
                    Buka di Google Maps
                  </a>
                </div>
                <iframe
                  title="Peta Lokasi Kantor Xplore"
                  src={CONTACT_INFO.mapEmbedUrl}
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="relative z-10 w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
