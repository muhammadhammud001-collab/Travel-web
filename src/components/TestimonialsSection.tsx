import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { SITE_ASSETS } from '../data/siteAssets';
import { TESTIMONIALS } from '../data/siteContent';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [stepPx, setStepPx] = useState(450);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstCardRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const dotCount = 4;

  useEffect(() => {
    const measure = () => {
      const cardEl = firstCardRef.current;
      const trackEl = trackRef.current;
      if (!cardEl || !trackEl) return;
      const cardWidth = cardEl.getBoundingClientRect().width;
      const styles = window.getComputedStyle(trackEl);
      const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
      setStepPx(cardWidth + gap);
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (firstCardRef.current) observer.observe(firstCardRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const offsetPx = activeIndex * stepPx;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) {
      setActiveIndex((prev) => Math.min(prev + 1, dotCount - 1));
    } else {
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    }
  };

  return (
    <section className="mb-14 sm:mb-20 lg:mb-[100px] w-full">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
        <div className="flex flex-col gap-8 sm:gap-12 lg:gap-[80px] w-full">
          {/* Header Row */}
          <div
            data-gsap="reveal"
            className="flex flex-row justify-between items-end w-full gap-4"
          >
            <h2 className="text-black text-[34px] sm:text-[54px] lg:text-[64px] font-normal leading-[1.04]">
              <span className="flex flex-wrap items-baseline gap-x-2.5">
                <span>Kisah</span>
                <em className="font-serif italic font-normal leading-[0.85]">
                  nyata
                </em>
              </span>
              <span className="block mt-1">dari para pelancong</span>
            </h2>

            <img
              src={SITE_ASSETS.quoteIcon}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-7 h-7 sm:w-10 sm:h-10 shrink-0 object-contain"
            />
          </div>

          {/* Horizontal Slider */}
          <div
            data-gsap="reveal"
            role="region"
            aria-label="Karusel kisah pelancong"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="w-full overflow-hidden py-1"
          >
            <motion.div
              ref={trackRef}
              className="flex gap-4 sm:gap-8"
              animate={{ x: -offsetPx }}
              transition={{ type: 'spring', stiffness: 210, damping: 28, mass: 0.9 }}
            >
              {TESTIMONIALS.map((item, idx) => (
                <motion.article
                  key={`${item.name}-${idx}`}
                  ref={idx === 0 ? firstCardRef : undefined}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="shrink-0 w-[calc(100vw-40px)] max-w-[360px] sm:w-[390px] lg:w-[418px] border border-black rounded-[22px] sm:rounded-[25px] p-6 sm:p-8 flex flex-col justify-between gap-5 bg-white"
                >
                  <p className="text-[15px] sm:text-[16px] leading-[1.45] sm:leading-[1.35] text-[#333333]">
                    {item.quote}
                  </p>
                  <div className="flex items-center gap-4 sm:gap-5">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0 bg-[#f3f3f3]">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-between items-start gap-1">
                      <div className="text-[15px] sm:text-[16px] font-bold leading-[1.2] text-black">
                        {item.name}
                      </div>
                      <div className="text-[14px] sm:text-[16px] font-normal leading-[1.2] text-black">
                        {item.location}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* Pagination Dots with generous touch targets */}
            <div
              className="flex items-center justify-center gap-1 mt-6 sm:mt-8"
              role="group"
              aria-label="Slide testimoni"
            >
              {Array.from({ length: dotCount }).map((_, idx) => {
                const isSelected = activeIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Tampilkan slide ${idx + 1} dari ${dotCount}`}
                    aria-pressed={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className="min-w-[32px] min-h-[32px] flex items-center justify-center cursor-pointer"
                  >
                    <motion.span
                      animate={{ scale: isSelected ? 1.25 : 1 }}
                      whileTap={{ scale: 0.85 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                      className={`block w-2.5 h-2.5 rounded-full transition-colors duration-200 ${
                        isSelected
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
  );
}
