import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_ASSETS } from '../data/siteAssets';
import { NAV_LINKS } from '../data/siteContent';

interface NavbarProps {
  variant: 'transparent' | 'light';
  currentPath: string;
  onNavigate: (href: string) => void;
}

export function Navbar({ variant, currentPath, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const isLight = variant === 'light';

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`w-full relative z-30 ${isLight ? 'bg-white' : 'bg-transparent'}`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-[100px]">
        <div className="flex items-center justify-between py-4 sm:py-6 lg:py-8">
          <motion.a
            href="/"
            aria-label="Beranda Xplore"
            onClick={(e) => handleLinkClick(e, '/')}
            whileHover={{ opacity: 0.78 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            <img
              src={isLight ? SITE_ASSETS.logoBlack : SITE_ASSETS.logoWhite}
              alt="xplore."
              referrerPolicy="no-referrer"
              className={isLight ? 'h-5 sm:h-6 w-auto' : 'w-[62px] sm:w-[68px] h-auto'}
            />
          </motion.a>

          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-[72px]"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                currentPath === link.href ||
                (link.href === '/packages' && currentPath.startsWith('/package/'));
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative text-[16px] leading-[1.6] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                    isLight ? 'text-black' : 'text-white'
                  } ${isActive ? 'font-medium' : 'font-normal'}`}
                >
                  {link.label}
                </motion.a>
              );
            })}
          </nav>

          <motion.button
            type="button"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            whileTap={{ scale: 0.92 }}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors cursor-pointer ${
              menuOpen
                ? 'bg-black text-white'
                : isLight
                  ? 'text-black hover:bg-black/5'
                  : 'text-white hover:bg-white/10'
            }`}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile / Tablet Slide-over Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              aria-label="Navigasi mobile"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="relative z-10 w-[82vw] sm:w-1/2 max-w-[320px] sm:max-w-[360px] h-full bg-black px-6 sm:px-8 pt-5 pb-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <a
                  href="/"
                  aria-label="Beranda Xplore"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="inline-flex items-center"
                >
                  <img
                    src={SITE_ASSETS.logoWhite}
                    alt="xplore."
                    referrerPolicy="no-referrer"
                    className="w-[62px] h-auto"
                  />
                </a>
                <motion.button
                  type="button"
                  aria-label="Tutup menu navigasi"
                  onClick={() => setMenuOpen(false)}
                  whileTap={{ scale: 0.9 }}
                  className="inline-flex items-center justify-center w-11 h-11 text-white hover:opacity-75 cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>
              <div className="flex flex-col">
                {NAV_LINKS.map((link, idx) => {
                  const isActive =
                    currentPath === link.href ||
                    (link.href === '/packages' && currentPath.startsWith('/package/'));
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.08 + idx * 0.055,
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`text-right text-[18px] py-4 border-b border-[#404040] hover:opacity-75 transition-opacity ${
                        isActive ? 'text-white font-semibold' : 'text-white/85 font-normal'
                      }`}
                    >
                      {link.label}
                    </motion.a>
                  );
                })}
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
