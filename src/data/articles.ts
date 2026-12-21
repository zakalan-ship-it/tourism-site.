import type { L } from '../i18n/languages';
import { istanbulArticles } from './articles-istanbul';
import { moreArticles } from './articles-more';
import { questionArticles } from './articles-questions';

/**
 * Travel guide articles (/guides/). Written for search: each opens with a short direct answer
 * (the snippet), then numbered lists and an FAQ (marked up as FAQPage).
 *
 * Rules: no prices, opening hours or fees that change — point to official sources instead.
 * No promises beyond the approved policies. `related` links only to existing tours/activities.
 */
export interface ArticleItem { name: L; text: L }
export interface ArticleSection { h: L; p?: L[]; items?: ArticleItem[]; ordered?: boolean }
export interface Article {
  slug: string;
  destination: 'istanbul' | 'cappadocia' | 'turkiye';
  image: string;
  published: string;
  updated: string;
  title: L;
  /** <title> for search results, if different from the page heading. */
  metaTitle?: L;
  description: L;
  /** The direct answer shown first on the page — what Google can lift as a snippet. */
  lead: L;
  sections: ArticleSection[];
  faq: { q: L; a: L }[];
  /** 'tours/<slug>' or 'activities/<slug>' */
  related?: string[];
}

export const articles: Article[] = [...istanbulArticles, ...moreArticles, ...questionArticles];
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const articleUi = {
  title: { en: 'Türkiye Travel Guides', zh: '土耳其旅行攻略' },
  lead: {
    en: 'Practical guides written by licensed tour guides: what to see, where to shop, what to eat and how to plan your days in Istanbul, Cappadocia and beyond.',
    zh: '由持证导游撰写的实用攻略：伊斯坦布尔、卡帕多奇亚等地的必看景点、购物、美食与行程安排。',
  },
  eyebrow: { en: 'Travel guides', zh: '旅行攻略' },
  read: { en: 'Read the guide', zh: '阅读攻略' },
  inShort: { en: 'In short', zh: '简要回答' },
  related: { en: 'Tours for this guide', zh: '相关线路' },
  faq: { en: 'Frequently asked questions', zh: '常见问题' },
  more: { en: 'More travel guides', zh: '更多攻略' },
  updated: { en: 'Updated', zh: '更新于' },
  by: { en: 'By the WellXplore guides', zh: 'WellXplore 导游团队' },
  ask: {
    en: 'Planning a trip? Our licensed guides answer in English and Chinese.',
    zh: '正在计划行程？我们的持证导游用中文和英文为您解答。',
  },
  askCta: { en: 'Ask a guide', zh: '咨询导游' },
  dest: {
    istanbul: { en: 'Istanbul', zh: '伊斯坦布尔' },
    cappadocia: { en: 'Cappadocia', zh: '卡帕多奇亚' },
    turkiye: { en: 'Türkiye', zh: '土耳其' },
  },
} satisfies Record<string, L | Record<string, L>>;
