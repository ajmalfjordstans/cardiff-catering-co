import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { CartProvider } from '@/context/CartContext';
import { SITE_URL, ASSET_URL } from '@/lib/site';
import './globals.css';

const SITE_NAME = 'Cardiff Catering Company';
const DESCRIPTION =
  'Family-owned caterer in Cardiff, Wales. Event and wedding catering, corporate catering, private chef hire and finger buffets, made with fresh, local ingredients.';

export const metadata = {
  metadataBase: new URL(ASSET_URL),
  title: {
    default: 'Cardiff Catering Company | Event, Corporate & Private Chef Catering in Cardiff',
    template: '%s | Cardiff Catering Company',
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'catering Cardiff',
    'Cardiff caterers',
    'wedding catering Cardiff',
    'event catering Cardiff',
    'corporate catering Cardiff',
    'private chef Cardiff',
    'finger buffet Cardiff',
    'buffet catering Wales',
    'corporate breakfast catering',
  ],
  category: 'food',
  alternates: { canonical: `${SITE_URL}/`, languages: { 'en-GB': `${SITE_URL}/` } },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: 'Cardiff Catering Company',
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cardiff Catering Company',
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: { icon: '/logo-crest.svg', apple: '/logo-crest.svg' },
};

export const viewport = {
  themeColor: '#080808',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        {/* The cookie banner: asks before the Google map loads. When the cookie policy (app/cookies)
            changes, change data-version too, and visitors are asked again. */}
        <script
          async
          src="https://store.shopcube.co.uk/sc-assets/cookie-consent.js"
          data-cookie-consent=""
          data-categories="media"
          data-policy="/cookies"
          data-version="2026-12-19"
          data-color="#080808"
        />
      </head>
      <body>
        <CartProvider>
          <Header />
          {children}
          <Footer />
          <BackToTop />
        </CartProvider>
      </body>
    </html>
  );
}
