import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { HomePage } from './pages/HomePage';
import { PackagesPage } from './pages/PackagesPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PackageDetailPage } from './pages/PackageDetailPage';
import { LicensesPage } from './pages/LicensesPage';
import { PACKAGES } from './data/packagesData';
import { findPackageBySlug, getPageTitle, parseRoute } from './utils/siteLogic';
import { refreshScrollTriggers } from './hooks/useGsapAnimations';

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  const navigate = useCallback((href: string) => {
    if (href === window.location.pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', href);
    setPathname(href);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const route = parseRoute(pathname);

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  const renderPage = () => {
    switch (route.page) {
      case 'packages':
        return <PackagesPage currentPath={pathname} onNavigate={navigate} />;
      case 'gallery':
        return <GalleryPage currentPath={pathname} onNavigate={navigate} />;
      case 'about':
        return <AboutPage currentPath={pathname} onNavigate={navigate} />;
      case 'contact':
        return <ContactPage currentPath={pathname} onNavigate={navigate} />;
      case 'licenses':
        return <LicensesPage currentPath={pathname} onNavigate={navigate} />;
      case 'package-detail': {
        const pkg = findPackageBySlug(route.slug) ?? PACKAGES[0];
        return (
          <PackageDetailPage
            pkg={pkg}
            currentPath={pathname}
            onNavigate={navigate}
          />
        );
      }
      case 'home':
      default:
        return <HomePage currentPath={pathname} onNavigate={navigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" onExitComplete={() => refreshScrollTriggers()}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => refreshScrollTriggers()}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
