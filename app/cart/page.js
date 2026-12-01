import Link from 'next/link';
import CartClient from '@/components/CartClient';

export const metadata = {
  title: 'Your Order',
  description: 'Review the finger buffet boards you have added and the estimated cost.',
};

export default function CartPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumb"><Link href="/finger-buffet-menus">Finger buffet</Link> / Your order</div>
          <h1>Your order</h1>
          <p style={{ color: '#D8DED7', maxWidth: '60ch' }}>
            A running estimate of what you&apos;ve added — not a booking yet.
          </p>
        </div>
      </section>
      <CartClient />
    </>
  );
}
