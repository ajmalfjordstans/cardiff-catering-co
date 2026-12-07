import { SITE_URL } from '@/lib/site';

// Single-page site: the other routes (/about, /menus, /contact…) redirect to sections of /.
export default function sitemap() {
  return [{ url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }];
}
