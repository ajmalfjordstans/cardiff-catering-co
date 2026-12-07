import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { SERVICE_PAGES, SERVICE_ORDER } from '@/lib/servicePages';
import { SITE_URL } from '@/lib/site';

const SHARE_IMAGE = '/opengraph-image.jpg';
const SHARE_ALT = 'Cardiff Catering Company — event, corporate and private chef catering in Cardiff';

export function serviceMetadata(slug) {
  const p = SERVICE_PAGES[slug];
  const url = `${SITE_URL}/${slug}`;
  return {
    title: { absolute: `${p.label} in Cardiff | Cardiff Catering Company` },
    description: p.metaDescription,
    alternates: { canonical: url, languages: { 'en-GB': url } },
    // A page's openGraph/twitter replace the layout's rather than merging, so repeat the
    // shared fields and the share image here.
    openGraph: {
      type: 'website',
      locale: 'en_GB',
      siteName: 'Cardiff Catering Company',
      title: p.metaTitle,
      description: p.metaDescription,
      url,
      images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: SHARE_ALT }],
    },
    twitter: {
      card: 'summary_large_image',
      title: p.metaTitle,
      description: p.metaDescription,
      images: [{ url: SHARE_IMAGE, alt: SHARE_ALT }],
    },
  };
}

function ItemList({ items }) {
  return (
    <ul className="ledger-list">
      {items.map((name) => (
        <li key={name}>
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ServicePage({ slug }) {
  const p = SERVICE_PAGES[slug];
  const enquire = `/?service=${slug}#contact`;
  const others = SERVICE_ORDER.filter((s) => s !== slug).map((s) => SERVICE_PAGES[s]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: p.label,
    serviceType: p.label,
    description: p.metaDescription,
    url: `${SITE_URL}/${slug}`,
    areaServed: { '@type': 'City', name: 'Cardiff' },
    provider: { '@type': 'FoodEstablishment', name: 'Cardiff Catering Company', url: `${SITE_URL}/`, telephone: '+447340345288' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="page-hero svc-hero">
        <div className="wrap svc-hero-grid">
          <div>
            <div className="crumb"><Link href="/#services">Services</Link> / {p.label}</div>
            <h1>{p.title}</h1>
            <p className="svc-intro">{p.intro}</p>
            <div className="svc-actions">
              <Link className="enquire-btn" href={enquire}>{p.heroButton}</Link>
              <a className="link-arrow" href="tel:+447340345288">Call 07340 345288</a>
            </div>
          </div>
          <div className="svc-hero-photo">
            <Image src={p.photo.src} alt={p.photo.alt} fill priority sizes="(max-width: 860px) 100vw, 40vw" />
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <h2>{p.occasionsTitle}</h2>
            {p.occasionsText && <p>{p.occasionsText}</p>}
          </Reveal>
          <Reveal as="div" className="occasion-grid stagger">
            {p.occasions.map((o, i) => (
              <div className="occasion" key={o.title}>
                <span className="occasion-no">{String(i + 1).padStart(2, '0')}</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="band">
        <div className="wrap svc-feature">
          <Reveal as="div" className="svc-feature-photo">
            <Image src={p.feature.photo.src} alt={p.feature.photo.alt} fill sizes="(max-width: 860px) 100vw, 45vw" />
          </Reveal>
          <Reveal>
            <h2>{p.feature.title}</h2>
            <p>{p.feature.text}</p>
            {p.feature.items && <ItemList items={p.feature.items} />}
            {p.feature.sub && (
              <div className="svc-sub">
                <h3>{p.feature.sub.title}</h3>
                <p>{p.feature.sub.text}</p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {(p.extra || p.steps) && (
        <section>
          <div className="wrap svc-extra">
            {p.extra && (
              <Reveal>
                <h2>{p.extra.title}</h2>
                <p>{p.extra.text}</p>
              </Reveal>
            )}
            {p.steps && (
              <Reveal>
                <h2>{p.steps.title}</h2>
                {p.steps.text && <p>{p.steps.text}</p>}
                <ol className="svc-steps">
                  {p.steps.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <Link className="link-arrow" href="/#menu">Browse our menus</Link>
              </Reveal>
            )}
          </div>
        </section>
      )}

      <section className="band svc-cta">
        <Reveal as="div" className="wrap">
          <h2>{p.cta.title}</h2>
          <p>{p.cta.text}</p>
          <div className="svc-actions">
            <Link className="enquire-btn" href={enquire}>{p.cta.button}</Link>
            <a className="link-arrow" href="tel:+447340345288">Call 07340 345288</a>
          </div>
        </Reveal>
      </section>

      <section className="svc-others">
        <div className="wrap">
          <span className="kicker">Other services</span>
          <div className="svc-rows">
            {others.map((o) => (
              <div className="svc-row" key={o.slug}>
                <h3><Link className="svc-link" href={`/${o.slug}`}>{o.label}</Link></h3>
                <p>{o.blurb}</p>
                <span className="svc-more" aria-hidden="true">More info &rarr;</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
