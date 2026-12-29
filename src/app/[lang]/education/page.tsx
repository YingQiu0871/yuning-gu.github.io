import { notFound } from 'next/navigation';
import { isValidLocale } from '@/lib/i18n/config';
import { createPageMetadata } from '@/lib/metadata';
import { education, pageLabels } from '@/lib/site-content';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return createPageMetadata(lang, 'education', {
    en: {
      title: 'Education',
      description: 'Education and interdisciplinary training in pharmaceutical sciences and technology.',
    },
    zh: {
      title: '教育背景',
      description: '谷昱宁在药物科学、药剂学与技术领域的教育及跨学科学习经历。',
    },
  });
}

export default async function EducationPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const label = pageLabels[lang];
  const items = education[lang];

  return (
    <div className="page-shell">
      <header className="page-heading">
        <h1>{label.education}</h1>
      </header>

      {items.length > 0 ? (
        <div className="stack-list">
          {items.map((item) => (
            <article className="stack-item" key={`${item.degree}-${item.period}`}>
              <time>{item.period}</time>
              <div className="stack-item-body">
                <h2>{item.degree}</h2>
                <p className="organization">{item.school}</p>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
}
