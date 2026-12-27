import type { Viewport } from 'next';
import '../globals.css';
import SiteFrame from '@/components/layout/SiteFrame';
import PersonStructuredData from '@/components/seo/PersonStructuredData';
import { createHomeMetadata } from '@/lib/metadata';
import { fontVariables } from '@/lib/fonts';

export const metadata = createHomeMetadata('en');

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0b1a22' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1a22' },
  ],
};

export default function DefaultRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <PersonStructuredData lang="en" />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteFrame lang="en">{children}</SiteFrame>
      </body>
    </html>
  );
}
