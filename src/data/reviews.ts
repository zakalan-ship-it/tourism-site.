import type { Review, ReviewSource } from './types';
import { site } from '../config/site';

/**
 * GENUINE GUEST REVIEWS ONLY — never invent, edit the meaning of, or paraphrase a review.
 *
 * Add a review here and it appears automatically:
 * - on the homepage ("Trusted by Travellers Exploring Türkiye"),
 * - on every tour / experience page listed in `products` (as a review of that product),
 * - on all other tour / experience pages as a clearly labelled company review.
 * Every review section is hidden while this list is empty.
 *
 * Rules: copy reviews from Google / Tripadvisor with the link in sourceUrl, or use reviews guests sent
 * you directly (source: 'direct') with their permission. Only list a product when the review is about it.
 *
 * Example:
 * {
 *   name: 'Sarah M.', country: { en: 'United Kingdom', zh: '英国' }, date: '2026-10-14', rating: 5,
 *   text: { en: 'Özlem showed us Istanbul like a friend…', zh: 'Özlem 像朋友一样带我们游览伊斯坦布尔……' },
 *   source: 'google', sourceUrl: 'https://maps.app.goo.gl/…', products: ['istanbul-private-tour'],
 *   photo: 'review-sarah', photoConsent: true,
 * },
 */
export const reviews: Review[] = [];

const newestFirst = (a: Review, b: Review) => b.date.localeCompare(a.date);

/** Reviews verifiably about this tour or activity. */
export const reviewsFor = (slug: string) => reviews.filter((r) => r.products?.includes(slug)).sort(newestFirst);

/** Most recent reviews, for the homepage and as company reviews on product pages. */
export const latestReviews = (n = 6) => [...reviews].sort(newestFirst).slice(0, n);

export const platformName: Record<ReviewSource, string> = { google: 'Google', tripadvisor: 'Tripadvisor', direct: 'WellXplore' };

/** Platforms with a verified rating (profile link + rating + count all filled in). */
export function platformStats() {
  return (['google', 'tripadvisor'] as const)
    .map((id) => ({ id, name: platformName[id], ...site.reviews[id] }))
    .filter((p) => p.profileUrl && p.rating !== null && p.count !== null) as { id: 'google' | 'tripadvisor'; name: string; profileUrl: string; rating: number; count: number }[];
}

/** Platform profile links (shown as "Read all reviews on …" even before a rating is entered). */
export const platformLinks = () =>
  (['google', 'tripadvisor'] as const).filter((id) => site.reviews[id].profileUrl).map((id) => ({ id, name: platformName[id], url: site.reviews[id].profileUrl }));

/** Whether any review content exists at all. */
export const hasReviews = () => reviews.length > 0 || platformStats().length > 0;
