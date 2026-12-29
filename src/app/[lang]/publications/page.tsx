import { notFound } from 'next/navigation';
import { isValidLocale } from '@/lib/i18n/config';
import { createPageMetadata } from '@/lib/metadata';
import Authors from '@/components/Authors';
import {
  formatPublicationDate,
  pageLabels,
  publicationNotes,
  publicationTypeLabels,
  publications,
} from '@/lib/site-content';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return createPageMetadata(lang, 'publications', {
    en: {
      title: 'Publications',
      description:
        'Peer-reviewed publications by Yuning Gu in clinical epidemiology, metabolic health, natural products, and pharmacology.',
    },
    zh: {
      title: '发表论文',
      description: '谷昱宁在临床流行病学、代谢健康、天然产物与药理学方向发表的学术论文。',
    },
  });
}

export default async function PublicationsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const label = pageLabels[lang];
  const zh = lang === 'zh';
  const sep = zh ? '，' : ', ';

  return (
    <div className="page-shell">
      <header className="page-heading">
        <h1>{label.publications}</h1>
        <p className="page-intro">
          {zh
            ? '研究主题横跨临床生物标志物、糖尿病、天然活性成分与药物作用机制。'
            : 'Peer-reviewed work across clinical biomarkers, diabetes, natural bioactive compounds, and mechanisms of drug action.'}
        </p>
      </header>

      {publications.length > 0 ? (
        <div className="stack-list">
          {publications.map((publication) => {
            const doiUrl = `https://doi.org/${publication.doi}`;
            return (
              <article className="stack-item" key={publication.doi}>
                <div className="stack-meta">
                  <div>{formatPublicationDate(publication.date, lang)}</div>
                  <div>{publicationTypeLabels[lang][publication.type]}</div>
                </div>
                <div className="stack-item-body">
                  <h2 lang={zh ? 'en' : undefined}>
                    <a
                      className="publication-title-link"
                      href={doiUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {publication.title}
                    </a>
                  </h2>
                  <p className="authors" lang={zh ? 'en' : undefined}>
                    <Authors list={publication.authors} />
                  </p>
                  <p className="venue">
                    <span lang={zh ? 'en' : undefined}>{publication.venue}</span>
                    {publication.note
                      ? `${sep}${zh ? publicationNotes[publication.note] : publication.note}`
                      : ''}
                  </p>
                  <a
                    className="doi-link"
                    href={doiUrl}
                    target="_blank"
                    rel="noreferrer"
                    lang="en"
                  >
                    DOI: {publication.doi} ↗
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
