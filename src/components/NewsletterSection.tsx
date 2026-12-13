import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_ASSETS } from '../data/siteAssets';
import { validateNewsletterForm } from '../utils/siteLogic';

interface NewsletterSectionProps {
  backgroundImage: string;
  backgroundAlt?: string;
}

export function NewsletterSection({
  backgroundImage,
  backgroundAlt = 'Latar pemandangan petualangan',
}: NewsletterSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateNewsletterForm({ name, phone, email });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <section className="relative mt-14 sm:mt-20 lg:mt-[100px] w-full overflow-hidden">
      {/* Full-bleed Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          data-gsap="parallax"
          src={backgroundImage}
          alt={backgroundAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center will-change-transform"
        />
      </div>

      {/* Top White-to-Transparent Gradient Fade */}
      <div
        className="absolute top-0 left-0 right-0 h-[240px] sm:h-[300px] z-[1] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
        <div className="flex flex-col justify-between items-center w-full min-h-[760px] sm:min-h-[1080px] lg:h-[1570px] pb-10 sm:pb-12">
          {/* Top Heading + White Form Card */}
          <div className="flex flex-col items-center gap-8 sm:gap-12 lg:gap-16 w-full">
            <div
              data-gsap="reveal"
              className="flex flex-col items-center text-center gap-4 sm:gap-6"
            >
              <h2 className="text-black text-[34px] sm:text-[54px] lg:text-[64px] font-normal leading-[1.04]">
                <span className="flex flex-wrap items-baseline justify-center gap-x-2.5">
                  <span>Siap</span>
                  <em className="font-serif italic font-normal leading-[0.85]">
                    memulai
                  </em>
                </span>
                <span className="flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-4 mt-1">
                  <span>perjalanan</span>
                  <em className="font-serif italic font-normal leading-[0.85]">
                    baru?
                  </em>
                </span>
              </h2>

              <p className="text-center text-[15px] sm:text-[18px] lg:text-[20px] leading-[1.45] sm:leading-[1.35] text-[#333333] max-w-full sm:max-w-[75%] lg:max-w-[70%]">
                Jangan biarkan liburan impian Anda sekadar menjadi angan-angan.
                Ambil langkah sekarang dan biarkan kami merancang petualangan tak
                terlupakan Anda berikutnya. Bergabunglah bersama kami untuk
                mewujudkan impian perjalanan menjadi kenyataan.
              </p>
            </div>

            {/* White Rounded Form Card */}
            <div
              data-gsap="reveal"
              className="bg-white rounded-[22px] sm:rounded-[25px] w-full lg:w-[70%] p-6 sm:p-10 lg:p-[50px] shadow-xs"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="newsletter-success"
                    role="status"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="py-6 sm:py-8 text-center flex flex-col items-center gap-4"
                  >
                    <p className="text-[17px] sm:text-[18px] font-medium text-black">
                      Terima kasih! Data Anda telah kami terima!
                    </p>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setEmail('');
                      }}
                      className="min-h-[44px] sm:min-h-0 px-6 py-2.5 rounded-full border border-black text-black text-[14px] hover:bg-black hover:text-white transition-colors cursor-pointer"
                    >
                      Kirim Lagi
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="newsletter-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-label="Formulir berlangganan buletin"
                    className="flex flex-col gap-3.5 sm:gap-3"
                  >
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                      <div className="flex flex-col gap-1.5 sm:gap-2 w-full">
                        <label
                          htmlFor="newsletter-name"
                          className="text-[15px] sm:text-[16px] font-normal text-black text-left"
                        >
                          Nama
                        </label>
                        <input
                          id="newsletter-name"
                          name="name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full h-[46px] sm:h-[38px] px-4 rounded-[25px] border border-[#cccccc] bg-white text-[#333333] text-[16px] sm:text-[14px] focus:outline-none focus:border-black transition-colors"
                        />
                        {errors.name && (
                          <span className="text-[13px] text-red-600">{errors.name}</span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5 sm:gap-2 w-full">
                        <label
                          htmlFor="newsletter-phone"
                          className="text-[15px] sm:text-[16px] font-normal text-black text-left"
                        >
                          Nomor Telepon
                        </label>
                        <input
                          id="newsletter-phone"
                          name="phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full h-[46px] sm:h-[38px] px-4 rounded-[25px] border border-[#cccccc] bg-white text-[#333333] text-[16px] sm:text-[14px] focus:outline-none focus:border-black transition-colors"
                        />
                        {errors.phone && (
                          <span className="text-[13px] text-red-600">{errors.phone}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 sm:gap-2 w-full mt-0.5 sm:mt-1">
                      <label
                        htmlFor="newsletter-email"
                        className="text-[15px] sm:text-[16px] font-normal text-black text-left"
                      >
                        Email
                      </label>
                      <input
                        id="newsletter-email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-[46px] sm:h-[38px] px-4 rounded-[25px] border border-[#cccccc] bg-white text-[#333333] text-[16px] sm:text-[14px] focus:outline-none focus:border-black transition-colors"
                      />
                      {errors.email && (
                        <span className="text-[13px] text-red-600">{errors.email}</span>
                      )}
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.985 }}
                      className="mt-3 w-full min-h-[46px] sm:min-h-0 py-3 sm:py-2.5 px-4 bg-black text-white text-[15px] sm:text-[14px] font-normal rounded-[25px] hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      Berlangganan Sekarang
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Partner Logos Marquee */}
          <div className="flex flex-col items-center gap-6 sm:gap-10 w-full mt-12 sm:mt-16">
            <p className="text-center text-[16px] sm:text-[20px] leading-[1.3] text-white drop-shadow-xs">
              Dipercaya oleh mitra dan merek terkemuka kami
            </p>

            <div className="w-full overflow-hidden">
              <div className="animate-xplore-marquee items-center">
                {[0, 1].map((dupIdx) => (
                  <div
                    key={dupIdx}
                    aria-hidden={dupIdx === 1}
                    className="flex items-center justify-around shrink-0 min-w-[780px] sm:min-w-[1000px] lg:min-w-[1240px]"
                  >
                    {SITE_ASSETS.partnerLogos.map((logoSrc, logoIdx) => (
                      <div
                        key={`${dupIdx}-${logoIdx}`}
                        className="flex items-center justify-center max-w-[150px] sm:max-w-[200px] px-3 sm:px-4"
                      >
                        <img
                          src={logoSrc}
                          alt={dupIdx === 0 ? `Logo merek mitra ${logoIdx + 1}` : ''}
                          referrerPolicy="no-referrer"
                          className="h-auto max-h-9 sm:max-h-12 w-auto object-contain"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
