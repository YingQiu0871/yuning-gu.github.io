import type { Metadata } from 'next';
import { isValidLocale, type Locale } from '@/lib/i18n/config';
import { SITE_URL } from '@/lib/site-content';

const SITE_NAME: Record<Locale, string> = {
  en: 'Yuning Gu',
  zh: '谷昱宁',
};

const OG_LOCALE: Record<Locale, string> = {
  en: 'en_GB',
  zh: 'zh_CN',
};

export function createPageMetadata(
  lang: string,
  slug: string,
  copy: {
    en: { title: string; description: string };
    zh: { title: string; description: string };
  },
): Metadata {
  if (!isValidLocale(lang)) return {};
  const localized = copy[lang];
  const canonical = `${SITE_URL}/${lang}/${slug}/`;
  const title = `${localized.title} | ${SITE_NAME[lang]}`;

  return {
    title: localized.title,
    description: localized.description,
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}/en/${slug}/`,
        zh: `${SITE_URL}/zh/${slug}/`,
      },
    },
    openGraph: {
      type: 'website',
      url: canonical,
      title,
      description: localized.description,
      siteName: 'Yuning Gu',
      locale: OG_LOCALE[lang],
      images: [
        {
          url: `${SITE_URL}/og.png`,
          width: 1200,
          height: 630,
          alt: 'Yuning Gu — Pharmaceutical Sciences',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: localized.description,
      images: [`${SITE_URL}/og.png`],
    },
  };
}
