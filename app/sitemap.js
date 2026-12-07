import { SITE_URL } from '@/lib/site';
import { SERVICE_ORDER } from '@/lib/servicePages';
import { BOARDS, BOARD_ORDER, boardPath } from '@/lib/boards';

// Home, the three service pages and the three finger buffet menus. Other old addresses redirect (see next.config.mjs).
export default function sitemap() {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...SERVICE_ORDER.map((slug) => ({ url: `${SITE_URL}/${slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 })),
    ...BOARD_ORDER.map((id) => ({ url: `${SITE_URL}${boardPath(BOARDS[id])}`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 })),
  ];
}
