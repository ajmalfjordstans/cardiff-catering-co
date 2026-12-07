import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { CartProvider } from '@/context/CartContext';
import './globals.css';

export const metadata = {
  metadataBase: new URL('https://cardiff-catering-co.vercel.app'),
  title: {
    default: 'Cardiff Catering Co. — Event, Corporate & Private Chef Catering',
    template: '%s — Cardiff Catering Co.',
  },
  description:
    'Cardiff Catering Co. is a family-owned caterer in Cardiff, Wales, serving fresh, locally-sourced finger buffets, hot buffets, corporate breakfasts and private chef hire.',
  icons: { icon: '/logo-crest.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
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
