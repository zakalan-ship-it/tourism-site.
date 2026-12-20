import type { L, Lang } from '../i18n/languages';

/** Key of a photo in src/assets/images (file name without extension). See images.ts. */
export type ImageKey = string;

export type Region = 'marmara' | 'aegean' | 'central' | 'mediterranean';

export interface Attraction {
  name: L;
  text: L;
}

export interface Destination {
  slug: string;
  region: Region;
  name: L;
  tagline: L;
  intro: L;
  attractions: Attraction[];
  bestTime: L;
  gettingThere: L;
  image: ImageKey;
  gallery?: ImageKey[];
  featured?: boolean;
}

export type TourCategory = 'cultural' | 'historical' | 'nature' | 'food' | 'combined';
export type TourType = 'group' | 'private' | 'day';
/** Meal codes: B = breakfast, L = lunch, D = dinner */
export type Meal = 'B' | 'L' | 'D';

export interface ItineraryDay {
  title: L;
  text: L;
  meals?: Meal[];
}

export interface Departures {
  /** ISO date (YYYY-MM-DD) of first and last departure */
  from: string;
  to: string;
  /** 1 = Monday … 7 = Sunday. Omit for daily departures. */
  weekdays?: number[];
}

export interface Offer {
  /** Discount in percent, applied to priceFrom */
  discount: number;
  /** ISO date until which the offer can be booked */
  validUntil: string;
  label?: L;
}

/** A question and answer. Answers may contain simple links. */
export interface FaqItem {
  q: L;
  a: L;
}

export interface Tour {
  slug: string;
  title: L;
  summary: L;
  overview: L;
  destinations: string[]; // destination slugs, in visiting order
  days: number;
  nights: number;
  category: TourCategory;
  type: TourType;
  /** Starting price in site.currency. null = price on request. */
  priceFrom: number | null;
  /** Whether priceFrom is per person (default) or for the whole private group. */
  priceUnit?: 'person' | 'group';
  maxGroup?: number;
  minTravellers?: number;
  departures: Departures | null; // null = on request
  highlights: L[];
  itinerary: ItineraryDay[];
  /** Keys of shared phrases in phrases.ts, or inline text */
  included: (string | L)[];
  excluded: (string | L)[];
  hotels?: { city: string; hotel: L }[];
  important?: (string | L)[];
  image: ImageKey;
  gallery?: ImageKey[];
  offer?: Offer;
  featured?: boolean;
  /** Who guides this tour, if not Mesut or Özlem in person (e.g. partner guides in Cappadocia). */
  ledBy?: L;
  /** Named stops shown as picture cards (e.g. the photo tour). image only where we have a real photo of that place. */
  stops?: { name: L; text: L; image?: ImageKey }[];
  /** Languages the tour is offered in (default: all). E.g. ['zh'] for Chinese-only products. */
  langs?: Lang[];
  /** Extra questions specific to this tour (shown first in its FAQ). */
  faq?: FaqItem[];
}

export type ActivityCategory =
  | 'cultural'
  | 'historical'
  | 'bosphorus'
  | 'food'
  | 'balloon'
  | 'private'
  | 'shopping'
  | 'adventure'
  | 'family';

export interface Activity {
  slug: string;
  category: ActivityCategory;
  destination: string; // destination slug
  title: L;
  summary: L;
  description: L;
  /** Duration in hours (use 8+ for full day) */
  hours: number;
  priceFrom: number | null;
  priceUnit?: 'person' | 'group' | 'boat';
  /** Alternative prices by duration, e.g. private yacht by the hour (USD, whole boat). */
  priceOptions?: { hours: number; price: number }[];
  /** Extra photos shown under the hero. */
  gallery?: ImageKey[];
  includes: (string | L)[];
  meetingPoint: L;
  goodToKnow?: L[];
  image: ImageKey;
  offer?: Offer;
  featured?: boolean;
  /** Extra questions specific to this experience (shown first in its FAQ). */
  faq?: FaqItem[];
}

export interface Vehicle {
  id: string;
  name: L;
  models: string;
  passengers: number;
  luggage: number;
  features: L[];
  /** Short label shown on the photo, e.g. "Private transfer". */
  tagline: L;
  /** Photo key in src/assets/images. */
  image?: string;
}

export interface TransferRoute {
  id: string;
  from: L;
  to: L;
  kind: 'airport' | 'city' | 'intercity';
  /** Destination slug: the route is listed on that destination's page. */
  destination: string;
  /** Extra sentence shown on the route's own page. */
  note?: L;
  durationMin: number;
  /** One-way price per vehicle id. Missing = on request. */
  prices: Partial<Record<string, number>>;
}

/** Where a review was originally published. 'direct' = sent to us (e-mail, WhatsApp, WeChat) with permission. */
export type ReviewSource = 'google' | 'tripadvisor' | 'direct';

/** A genuine guest review. See src/data/reviews.ts. */
export interface Review {
  /** Name exactly as the guest agreed to show it, e.g. 'Sarah M.' */
  name: string;
  /** Guest's country, only if they agreed to show it. */
  country?: L;
  /** ISO date the review was written (YYYY-MM-DD). */
  date: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Review text. Translate faithfully; keep the original wording in the guest's language. */
  text: L;
  source: ReviewSource;
  /** Link to the review on Google / Tripadvisor. */
  sourceUrl?: string;
  /** Tour or activity slugs this review is verifiably about. Empty = a review of the company. */
  products?: string[];
  /** Guest photo in src/assets/images, shown only with photoConsent: true. */
  photo?: ImageKey;
  photoConsent?: boolean;
}

export interface Inspiration {
  title: L;
  text: L;
  image: ImageKey;
  href: string; // path without language prefix, e.g. 'destinations/cappadocia'
  tag: L;
}
