import { motion } from 'motion/react';
import { BELIEFS } from '../data/siteContent';

export function BeliefsSection() {
  return (
    <section className="bg-[#f3f3f3] py-12 sm:py-16 lg:py-[100px] w-full">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 sm:gap-12 lg:gap-[90px]">
          {/* Left Column */}
          <div
            data-gsap="reveal"
            className="w-full lg:w-[45%] lg:h-[512px] flex flex-col justify-between items-start gap-5 sm:gap-8"
          >
            <h2 className="text-black text-[34px] sm:text-[54px] lg:text-[64px] font-normal leading-[1.04]">
              <span className="flex flex-wrap items-baseline gap-x-2.5">
                <span>Keyakinan</span>
                <em className="font-serif italic font-normal leading-[0.85]">
                  sejati
                </em>
              </span>
              <span className="flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5 mt-1">
                <span>untuk</span>
                <em className="font-serif italic font-normal leading-[0.85]">
                  manfaat
                </em>
                <span>Anda</span>
              </span>
            </h2>

            <p className="text-[15px] sm:text-[16px] leading-[1.45] sm:leading-[1.35] text-[#333333]">
              Keyakinan kami bukan sekadar kata-kata, melainkan fondasi dari setiap
              petualangan yang kami hadirkan. Dengan komitmen tinggi terhadap
              keberlanjutan, keaslian, dan kepuasan pelanggan, kami memastikan setiap
              perjalanan Anda bersama kami selalu bermakna.
            </p>
          </div>

          {/* Right Column: 4 Alternating Value Cards */}
          <div
            data-gsap="stagger-group"
            className="w-full lg:w-[50%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5"
          >
            {BELIEFS.map((item) => (
              <div key={item.title} data-gsap="stagger-item">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className={`flex items-start gap-4 sm:gap-6 rounded-[22px] sm:rounded-[25px] border border-black px-5 sm:px-10 lg:px-[50px] py-5 sm:py-6 ${
                    item.dark ? 'bg-black text-white' : 'bg-transparent text-black'
                  }`}
                >
                  <div className="w-11 h-11 sm:w-[52px] sm:h-[52px] shrink-0 flex items-center justify-center">
                    <img
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 sm:w-[52px] sm:h-[52px] object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 sm:gap-2 min-w-0">
                    <h3
                      className={`text-[15px] sm:text-[16px] font-bold leading-[1.25] ${
                        item.dark ? 'text-white' : 'text-black'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`text-[14px] sm:text-[16px] font-normal leading-[1.35] sm:leading-[1.25] ${
                        item.dark ? 'text-[#9a9a9a]' : 'text-black'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
