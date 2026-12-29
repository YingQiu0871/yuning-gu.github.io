import type { Locale } from '@/lib/i18n/config';
import { profile, SITE_URL } from '@/lib/site-content';

export default function PersonStructuredData({ lang }: { lang: Locale }) {
  const zh = lang === 'zh';
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: profile.name,
    alternateName: [profile.chineseName, '盈秋', 'YingQiu0871'],
    url: `${SITE_URL}/${lang}/`,
    image: `${SITE_URL}/og.png`,
    email: profile.email,
    jobTitle: zh
      ? '巴黎萨克雷大学 D2HP 硕士二年级学生'
      : 'M2 student in Development of Drugs and Health Products',
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'Université Paris-Saclay',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: zh ? '黑龙江中医药大学' : 'Heilongjiang University of Chinese Medicine',
    },
    sameAs: [
      profile.github,
      profile.orcid,
      profile.googleScholar,
      profile.linkedin,
      profile.researchGate,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, '\\u003c'),
      }}
    />
  );
}
