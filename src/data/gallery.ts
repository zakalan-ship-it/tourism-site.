import type { L } from '../i18n/languages';
import type { ImageKey } from './types';

/**
 * "Real Journeys" — REAL GUEST PHOTOS ONLY, used with the guest's permission.
 * No stock photos, no AI-generated people. The gallery is hidden while no photo has consent: true.
 *
 * 1. Put the photo in src/assets/images (e.g. guest-chen-family-cappadocia.jpg).
 * 2. Add an entry below. Everything except image, alt and consent is optional.
 *
 * Example:
 * { image: 'guest-chen-family-cappadocia', consent: true,
 *   alt: { en: 'A family watching balloons at sunrise in Cappadocia', zh: '一家人在卡帕多奇亚看日出热气球' },
 *   destination: 'cappadocia', product: 'cappadocia-red-tour',
 *   country: { en: 'Singapore', zh: '新加坡' },
 *   comment: { en: 'The best morning of our trip.', zh: '这是我们旅途中最美好的早晨。' } },
 */
export interface GuestPhoto {
  image: ImageKey;
  /** Describe what is in the photo (for screen readers). */
  alt: L;
  /** Guest gave permission to publish this photo. Photos without it are never shown. */
  consent: boolean;
  destination?: string;
  /** Tour or activity slug. */
  product?: string;
  country?: L;
  comment?: L;
}

export const guestPhotos: GuestPhoto[] = [];

export const publishedGuestPhotos = () => guestPhotos.filter((p) => p.consent);
