import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findPackageBySlug,
  getFeaturedPackages,
  getPageTitle,
  parseRoute,
  stepCarousel,
  validateContactForm,
  validateNewsletterForm,
} from './siteLogic';

test('parseRoute resolves all static and dynamic Xplore routes', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/packages'), { page: 'packages' });
  assert.deepEqual(parseRoute('/packages/'), { page: 'packages' });
  assert.deepEqual(parseRoute('/gallery'), { page: 'gallery' });
  assert.deepEqual(parseRoute('/about'), { page: 'about' });
  assert.deepEqual(parseRoute('/contact'), { page: 'contact' });
  assert.deepEqual(parseRoute('/references/licenses'), { page: 'licenses' });
  assert.deepEqual(parseRoute('/package/amazon-rainforest-expedition'), {
    page: 'package-detail',
    slug: 'amazon-rainforest-expedition',
  });
  assert.deepEqual(parseRoute('/unknown-path'), { page: 'home' });
});

test('featured packages and package lookup match reference catalog', () => {
  const featured = getFeaturedPackages();
  assert.equal(featured.length, 4);
  assert.equal(featured[0].slug, 'amazon-rainforest-expedition');

  const amazon = findPackageBySlug('amazon-rainforest-expedition');
  assert.ok(amazon);
  assert.equal(amazon.price, '799');
  assert.equal(amazon.itinerary.length, 7);
  assert.equal(
    getPageTitle({ page: 'package-detail', slug: 'amazon-rainforest-expedition' }),
    'Ekspedisi Hutan Hujan Amazon - Xplore',
  );
  assert.equal(getPageTitle({ page: 'packages' }), 'Paket Wisata - Xplore');
});

test('stepCarousel wraps forwards and backwards cleanly', () => {
  assert.equal(stepCarousel(0, 1, 3), 1);
  assert.equal(stepCarousel(2, 1, 3), 0);
  assert.equal(stepCarousel(0, -1, 3), 2);
  assert.equal(stepCarousel(0, 1, 0), 0);
});

test('validateNewsletterForm rejects missing/invalid fields and accepts valid input', () => {
  const bad = validateNewsletterForm({ name: '', phone: '', email: 'invalid' });
  assert.equal(bad.valid, false);
  assert.equal(bad.errors.name, 'Mohon masukkan nama Anda.');
  assert.equal(bad.errors.phone, 'Mohon masukkan nomor telepon Anda.');
  assert.equal(bad.errors.email, 'Mohon masukkan alamat email yang valid.');

  const ok = validateNewsletterForm({
    name: 'Priya Marcella',
    phone: '+123 456 7890',
    email: 'priya@example.com',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});

test('validateContactForm rejects missing/invalid fields and accepts valid input', () => {
  const bad = validateContactForm({ name: ' ', email: 'bad-email', message: '' });
  assert.equal(bad.valid, false);
  assert.equal(bad.errors.name, 'Mohon masukkan nama Anda.');
  assert.equal(bad.errors.email, 'Mohon masukkan alamat email yang valid.');
  assert.equal(bad.errors.message, 'Mohon tulis pesan Anda.');

  const ok = validateContactForm({
    name: 'Jose Miguel',
    email: 'jose@example.com',
    message: 'Tertarik dengan paket Ekspedisi Hutan Hujan Amazon.',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});
