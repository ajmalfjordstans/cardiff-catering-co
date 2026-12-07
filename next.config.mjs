/** @type {import('next').NextConfig} */

// Old site (Webador) addresses that Google has indexed. Permanent redirects keep their
// rankings and any shared links pointing at the right part of the new site.
const OLD_URLS = [
  ['/about', '/#about'],
  ['/about-us', '/#about'],
  ['/catering-services', '/#services'],
  ['/gallery', '/#gallery'],
  ['/contact', '/#contact'],
  ['/menus', '/#menu'],
  ['/finger-buffet-menus', '/#menu'],
  // /product/<id>/<slug> are real pages again (the three finger buffet menus).
];

const nextConfig = {
  agentRules: false,
  // 90 = Our food collage (sharper photos); 75 = everything else.
  images: { qualities: [75, 90] },
  async redirects() {
    return OLD_URLS.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
