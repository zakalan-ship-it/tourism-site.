import { writeFileSync } from 'node:fs';
const R = '../../src/data/';
import { tours } from '../../src/data/tours';
import { cappadociaTours } from '../../src/data/tours-cappadocia';
import { istanbulTours } from '../../src/data/tours-istanbul';
import { photoTours } from '../../src/data/tours-photo';
import { kusadasiTours } from '../../src/data/tours-kusadasi';
import { antalyaTours, pamukkaleTours } from '../../src/data/tours-pamukkale-antalya';
import { d400Tours, turkeyD400Tours } from '../../src/data/tours-d400';
import { activities } from '../../src/data/activities';
import { cappadociaActivities } from '../../src/data/activities-cappadocia';
import { pamukkaleAntalyaActivities } from '../../src/data/activities-pamukkale-antalya';
import { routes, vehicles, pageRoutes } from '../../src/data/transfers';
import { phrases } from '../../src/data/phrases';
const en = (x: any) => (typeof x === 'string' ? (phrases[x]?.en ?? x) : x?.en ?? '');
const key = (x: any) => (typeof x === 'string' && phrases[x] ? x : '');
const src = new Map<string, string>();
for (const [f, arr] of [['tours-cappadocia.ts', cappadociaTours], ['tours-istanbul.ts', istanbulTours], ['tours-photo.ts', photoTours], ['tours-kusadasi.ts', kusadasiTours], ['tours-pamukkale-antalya.ts', [...antalyaTours, ...pamukkaleTours]], ['tours-d400.ts', [...d400Tours, ...turkeyD400Tours]], ['activities-cappadocia.ts', cappadociaActivities], ['activities-pamukkale-antalya.ts', pamukkaleAntalyaActivities]] as const)
  for (const t of arr as any[]) src.set(t.slug, f);
const T = tours.map((t: any) => ({
  slug: t.slug, title: t.title.en, file: src.get(t.slug) ?? 'tours.ts', category: t.category, type: t.type, days: t.days, nights: t.nights,
  destinations: t.destinations.join(', '), price: t.priceFrom, unit: t.priceUnit ?? 'person', maxGroup: t.maxGroup ?? null, minTravellers: t.minTravellers ?? null,
  departures: t.departures, offer: t.offer ?? null, featured: !!t.featured, ledBy: t.ledBy?.en ?? '', langs: t.langs ?? ['en', 'zh'],
  included: t.included.map(en), includedKeys: t.included.map(key).filter(Boolean), excluded: t.excluded.map(en), important: (t.important ?? []).map(en), importantKeys: (t.important ?? []).map(key).filter(Boolean),
  hotels: (t.hotels ?? []).map((h: any) => `${h.city}: ${h.hotel.en}`), summary: t.summary.en,
}));
const A = activities.map((a: any) => ({
  slug: a.slug, title: a.title.en, file: src.get(a.slug) ?? 'activities.ts', category: a.category, destination: a.destination, hours: a.hours,
  price: a.priceFrom, unit: a.priceUnit ?? 'person', options: a.priceOptions ?? null, offer: a.offer ?? null, featured: !!a.featured,
  includes: a.includes.map(en), goodToKnow: (a.goodToKnow ?? []).map(en), meeting: a.meetingPoint.en, summary: a.summary.en,
}));
const V = vehicles.map((v: any) => ({ id: v.id, name: v.name.en, models: v.models, passengers: v.passengers, luggage: v.luggage }));
const TR = routes.map((r: any) => ({ id: r.id, from: r.from.en, to: r.to.en, kind: r.kind, destination: r.destination, minutes: r.durationMin, prices: r.prices, page: pageRoutes.includes(r) }));
writeFileSync(process.argv[2] ?? 'data.json', JSON.stringify({ T, A, V, TR }, null, 1));
console.log(T.length, A.length, V.length, TR.length);
