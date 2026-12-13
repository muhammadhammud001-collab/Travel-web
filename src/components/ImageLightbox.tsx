import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onSelect,
}: ImageLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onSelect((activeIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft') {
        onSelect((activeIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, images.length, onClose, onSelect]);

  const current =
    activeIndex !== null && images[activeIndex] ? images[activeIndex] : null;

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau gambar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-[3px] flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.button
            type="button"
            aria-label="Tutup pratinjau gambar"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </motion.button>

          {images.length > 1 && (
            <>
              <motion.button
                type="button"
                aria-label="Gambar sebelumnya"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect((activeIndex - 1 + images.length) % images.length);
                }}
                className="absolute left-3 sm:left-8 z-20 w-11 h-11 rounded-full bg-black/55 sm:bg-white/15 backdrop-blur-xs text-white flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>

              <motion.button
                type="button"
                aria-label="Gambar berikutnya"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect((activeIndex + 1) % images.length);
                }}
                className="absolute right-3 sm:right-8 z-20 w-11 h-11 rounded-full bg-black/55 sm:bg-white/15 backdrop-blur-xs text-white flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </>
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="max-w-5xl max-h-[85vh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={current.src}
                src={current.src}
                alt={current.alt}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className="max-h-[74vh] sm:max-h-[78vh] w-auto max-w-full rounded-[16px] sm:rounded-[20px] object-contain"
              />
            </AnimatePresence>
            {current.caption && (
              <p className="text-white/90 text-[14px] sm:text-[15px] text-center px-4">
                {current.caption}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
