import type { MetadataRoute } from 'next';
import { languageAlternates, localizedPath } from '@/lib/metadata';
import { CONTENT_UPDATED } from '@/lib/site-content';

export const dynamic = 'force-static';

const routes = ['', 'about', 'education', 'experience', 'publications', 'research', 'contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${CONTENT_UPDATED}T00:00:00.000Z`);

  return routes.flatMap((route) =>
    (['en', 'zh'] as const).map((lang) => ({
      url: localizedPath(lang, route),
      lastModified,
      changeFrequency: route === 'publications' ? ('monthly' as const) : ('yearly' as const),
      priority: route === '' ? 1 : route === 'publications' || route === 'research' ? 0.9 : 0.7,
      alternates: {
        languages: languageAlternates(route),
      },
    })),
  );
}
