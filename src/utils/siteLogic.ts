import { PACKAGES, type TravelPackage } from '../data/packagesData';

export type RouteMatch =
  | { page: 'home' }
  | { page: 'packages' }
  | { page: 'gallery' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'licenses' }
  | { page: 'package-detail'; slug: string };

export function parseRoute(pathname: string): RouteMatch {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  if (cleanPath === '/' || cleanPath === '/index.html') {
    return { page: 'home' };
  }
  if (cleanPath === '/packages') {
    return { page: 'packages' };
  }
  if (cleanPath === '/gallery') {
    return { page: 'gallery' };
  }
  if (cleanPath === '/about') {
    return { page: 'about' };
  }
  if (cleanPath === '/contact') {
    return { page: 'contact' };
  }
  if (cleanPath === '/references/licenses' || cleanPath === '/licenses') {
    return { page: 'licenses' };
  }
  if (cleanPath.startsWith('/package/')) {
    const slug = cleanPath.slice('/package/'.length).trim();
    if (slug) {
      return { page: 'package-detail', slug };
    }
  }
  return { page: 'home' };
}

export function getPageTitle(route: RouteMatch): string {
  switch (route.page) {
    case 'home':
      return 'Xplore - Paket Wisata & Petualangan';
    case 'packages':
      return 'Paket Wisata - Xplore';
    case 'gallery':
      return 'Galeri - Xplore';
    case 'about':
      return 'Tentang Kami - Xplore';
    case 'contact':
      return 'Hubungi Kami - Xplore';
    case 'licenses':
      return 'Lisensi - Xplore';
    case 'package-detail': {
      const pkg = findPackageBySlug(route.slug);
      return pkg ? `${pkg.title} - Xplore` : 'Xplore';
    }
  }
}

export function findPackageBySlug(slug: string): TravelPackage | undefined {
  return PACKAGES.find((pkg) => pkg.slug === slug);
}

export function getFeaturedPackages(): TravelPackage[] {
  return PACKAGES.filter((pkg) => pkg.featured);
}

export function stepCarousel(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateNewsletterForm(input: {
  name: string;
  phone: string;
  email: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name.trim()) {
    errors.name = 'Mohon masukkan nama Anda.';
  }
  if (!input.phone.trim()) {
    errors.phone = 'Mohon masukkan nomor telepon Anda.';
  }
  if (!input.email.trim() || !EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Mohon masukkan alamat email yang valid.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateContactForm(input: {
  name: string;
  email: string;
  message: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name.trim()) {
    errors.name = 'Mohon masukkan nama Anda.';
  }
  if (!input.email.trim() || !EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Mohon masukkan alamat email yang valid.';
  }
  if (!input.message.trim()) {
    errors.message = 'Mohon tulis pesan Anda.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
