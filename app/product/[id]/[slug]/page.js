import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToOrder from '@/components/AddToOrder';
import { BOARDS, BOARD_ORDER, boardPath, shortMoney } from '@/lib/boards';
import { SITE_URL, ASSET_URL } from '@/lib/site';

// The three finger buffet menus, at the same addresses as the old site's product pages.
const findBoard = (id, slug) => BOARD_ORDER.map((b) => BOARDS[b]).find((b) => b.productId === id && b.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return BOARD_ORDER.map((b) => ({ id: BOARDS[b].productId, slug: BOARDS[b].slug }));
}

export async function generateMetadata({ params }) {
  const { id, slug } = await params;
  const b = findBoard(id, slug);
  if (!b) return {};
  const url = `${SITE_URL}${boardPath(b)}`;
  const title = `${b.name} ${shortMoney(b.pricePerHead)} per head`;
  const description = `${b.name}, ${shortMoney(b.pricePerHead)} per head: ${b.items.join(', ').toLowerCase()}. Finger buffet catering in Cardiff.`;
  const image = { url: b.photo.src, alt: b.photo.alt };
  return {
    title: { absolute: `${title} | Cardiff Catering Company` },
    description,
    alternates: { canonical: url, languages: { 'en-GB': url } },
    openGraph: { type: 'website', locale: 'en_GB', siteName: 'Cardiff Catering Company', title, description, url, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function MenuPage({ params }) {
  const { id, slug } = await params;
  const b = findBoard(id, slug);
  if (!b) notFound();
  const others = BOARD_ORDER.map((o) => BOARDS[o]).filter((o) => o.id !== b.id);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: b.name,
    description: b.items.join(', '),
    image: `${ASSET_URL}${b.photo.src}`,
    brand: { '@type': 'Brand', name: 'Cardiff Catering Company' },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}${boardPath(b)}`,
      price: b.pricePerHead.toFixed(2),
      priceCurrency: 'GBP',
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="page-hero menu-page">
        <div className="wrap menu-page-grid">
          <div className="menu-page-photo">
            <Image src={b.photo.src} alt={b.photo.alt} fill priority quality={90} sizes="(max-width: 860px) 100vw, 45vw" />
          </div>
          <div>
            <div className="crumb"><Link href="/#menu">Finger buffet menus</Link> / Menu {b.no}</div>
            <h1>{b.name}</h1>
            <p className="menu-page-price"><b>{shortMoney(b.pricePerHead)}</b> per head</p>
            <div className="menu-page-order">
              <AddToOrder boardId={b.id} withSandwiches />
            </div>
            <ul className="menu-page-items">
              {b.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="svc-others">
        <div className="wrap">
          <span className="kicker">Other menus</span>
          <div className="svc-rows">
            {others.map((o) => (
              <div className="svc-row" key={o.id}>
                <h3><Link className="svc-link" href={boardPath(o)}>{o.name}</Link></h3>
                <p>{shortMoney(o.pricePerHead)} per head</p>
                <span className="svc-more" aria-hidden="true">View menu &rarr;</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
