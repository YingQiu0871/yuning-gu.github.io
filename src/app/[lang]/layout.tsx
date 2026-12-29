import type { Viewport } from 'next';
import '../globals.css';
import SiteFrame from '@/components/layout/SiteFrame';
import PersonStructuredData from '@/components/seo/PersonStructuredData';
import { isValidLocale, locales, type Locale } from '@/lib/i18n/config';
import { createHomeMetadata } from '@/lib/metadata';
import { fontVariables } from '@/lib/fonts';
import { notFound } from 'next/navigation';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  return createHomeMetadata(lang);
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0b1a22' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1a22' },
  ],
};

export default async function LangRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const skipLabel = lang === 'zh' ? '跳转到主要内容' : 'Skip to content';

  return (
    <html lang={lang} className={fontVariables} suppressHydrationWarning>
      <head>
        <PersonStructuredData lang={lang as Locale} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          {skipLabel}
        </a>
        <SiteFrame lang={lang}>{children}</SiteFrame>
      </body>
    </html>
  );
}
