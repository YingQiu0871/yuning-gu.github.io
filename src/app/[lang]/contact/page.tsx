import { notFound } from 'next/navigation';
import { isValidLocale } from '@/lib/i18n/config';
import { createPageMetadata } from '@/lib/metadata';
import { pageLabels, profile } from '@/lib/site-content';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return createPageMetadata(lang, 'contact', {
    en: {
      title: 'Contact',
      description: 'Contact Yuning Gu for academic exchange and research collaboration.',
    },
    zh: {
      title: '联系方式',
      description: '联系谷昱宁，进行学术交流或探讨科研合作。',
    },
  });
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const label = pageLabels[lang];
  const zh = lang === 'zh';

  return (
    <div className="page-shell">
      <header className="page-heading">
        <h1>{label.contact}</h1>
        <p className="page-intro">{label.contactIntro}</p>
      </header>

      <div className="contact-grid">
        <section className="contact-card">
          <h2>{zh ? '学术联系' : 'Academic contact'}</h2>
          <a className="contact-detail contact-detail-link" href={`mailto:${profile.email}`}>
            <span>{label.email}</span>
            <strong>{profile.email}</strong>
          </a>
          <a
            className="contact-detail contact-detail-link"
            href={`mailto:${profile.personalEmail}`}
          >
            <span>{label.personalEmail}</span>
            <strong>{profile.personalEmail}</strong>
          </a>
          <div className="contact-detail">
            <span>{label.affiliation}</span>
            <strong>
              {zh ? '巴黎萨克雷大学药学院' : 'Faculty of Pharmacy, Université Paris-Saclay'}
            </strong>
          </div>
          <div className="contact-detail">
            <span>{label.programme}</span>
            <strong>
              {zh
                ? '药物与健康产品开发 M2（D2HP）'
                : 'M2 Development of Drugs and Health Products (D2HP)'}
            </strong>
          </div>
        </section>

        <section className="contact-card">
          <h2>{label.profiles}</h2>
          <a
            className="contact-detail contact-detail-link"
            href={profile.googleScholar}
            target="_blank"
            rel="noreferrer"
          >
            <span>Google Scholar</span>
            <strong>Yuning Gu</strong>
          </a>
          <a
            className="contact-detail contact-detail-link"
            href={profile.orcid}
            target="_blank"
            rel="noreferrer"
          >
            <span>ORCID</span>
            <strong>0009-0003-2561-8122</strong>
          </a>
          <a
            className="contact-detail contact-detail-link"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <span>LinkedIn</span>
            <strong>yuninggu2002</strong>
          </a>
          <a
            className="contact-detail contact-detail-link"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            <span>GitHub</span>
            <strong>YingQiu0871</strong>
          </a>
          <a
            className="contact-detail contact-detail-link"
            href={profile.researchGate}
            target="_blank"
            rel="noreferrer"
          >
            <span>ResearchGate</span>
            <strong>Yuning Gu</strong>
          </a>
        </section>
      </div>
    </div>
  );
}
