import { SITE_URL } from '@/lib/site';
import { SERVICE_ORDER } from '@/lib/servicePages';

// Home plus the three service pages. Other old addresses redirect (see next.config.mjs).
export default function sitemap() {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...SERVICE_ORDER.map((slug) => ({ url: `${SITE_URL}/${slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 })),
  ];
}
