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

const OG_IMAGE_ALT: Record<Locale, string> = {
  en: 'Yuning Gu — Pharmaceutical Sciences',
  zh: '谷昱宁 — 药物科学',
};

export const HOME_COPY: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'Yuning Gu | Pharmaceutical Sciences',
    description:
      'Academic portfolio of Yuning Gu, working across pharmaceutical technology, drug delivery, natural products, and clinical research.',
  },
  zh: {
    title: '谷昱宁 | 药物科学',
    description: '谷昱宁的学术主页，研究方向涵盖药物制剂技术、药物递送、天然产物与临床研究。',
  },
};

export function localizedPath(lang: Locale, slug = ''): string {
  return slug ? `${SITE_URL}/${lang}/${slug}/` : `${SITE_URL}/${lang}/`;
}

export function languageAlternates(slug = ''): Record<string, string> {
  return {
    en: localizedPath('en', slug),
    zh: localizedPath('zh', slug),
    'x-default': localizedPath('en', slug),
  };
}

function shareImages(lang: Locale) {
  return [
    {
      url: `${SITE_URL}/og.png`,
      width: 1200,
      height: 630,
      alt: OG_IMAGE_ALT[lang],
    },
  ];
}

export function createHomeMetadata(lang: Locale): Metadata {
  const localized = HOME_COPY[lang];
  const canonical = localizedPath(lang);
  const title = localized.title;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: lang === 'zh' ? '%s | 谷昱宁' : '%s | Yuning Gu',
    },
    description: localized.description,
    alternates: {
      canonical,
      languages: languageAlternates(),
    },
    openGraph: {
      type: 'profile',
      url: canonical,
      title,
      description: localized.description,
      siteName: 'Yuning Gu',
      locale: OG_LOCALE[lang],
      images: shareImages(lang),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: localized.description,
      images: shareImages(lang),
    },
  };
}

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
  const canonical = localizedPath(lang, slug);
  const title = `${localized.title} | ${SITE_NAME[lang]}`;

  return {
    title: localized.title,
    description: localized.description,
    alternates: {
      canonical,
      languages: languageAlternates(slug),
    },
    openGraph: {
      type: 'website',
      url: canonical,
      title,
      description: localized.description,
      siteName: 'Yuning Gu',
      locale: OG_LOCALE[lang],
      images: shareImages(lang),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: localized.description,
      images: shareImages(lang),
    },
  };
}
