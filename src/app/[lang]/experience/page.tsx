import { notFound } from 'next/navigation';
import { isValidLocale } from '@/lib/i18n/config';
import { createPageMetadata } from '@/lib/metadata';
import { experiences, pageLabels } from '@/lib/site-content';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return createPageMetadata(lang, 'experience', {
    en: {
      title: 'Experience',
      description:
        'Research and pharmaceutical experience across formulation science, quality control, and natural products.',
    },
    zh: {
      title: '学习与研究经历',
      description: '谷昱宁在药物制剂、质量控制与天然产物研究方面的科研和实践经历。',
    },
  });
}

export default async function ExperiencePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const label = pageLabels[lang];
  const items = experiences[lang];

  return (
    <div className="page-shell">
      <header className="page-heading">
        <h1>
          {lang === 'zh' ? (
            <>
              学习与
              <wbr />
              研究经历
            </>
          ) : (
            label.experience
          )}
        </h1>
      </header>

      {items.length > 0 ? (
        <div className="stack-list">
          {items.map((item) => (
            <article className="stack-item" key={`${item.title}-${item.period}`}>
              <time>{item.period}</time>
              <div className="stack-item-body">
                <h2>{item.title}</h2>
                <p className="organization">{item.organization}</p>
                {item.supervisor ? <p className="meta">{item.supervisor}</p> : null}
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
}
