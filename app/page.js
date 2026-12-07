import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import ScrollCookHero from '@/components/ScrollCookHero';
import { BOARDS, BOARD_ORDER, boardPath, shortMoney } from '@/lib/boards';
import GalleryLightbox from '@/components/GalleryLightbox';
import EnquiryForm from '@/components/EnquiryForm';
import { SITE_URL, ASSET_URL } from '@/lib/site';

// Only photos not used anywhere above the gallery. `area` places each tile in the collage.
// Structured data for Google: the business, its services/prices, and the FAQ section below.
const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['LocalBusiness', 'FoodEstablishment'],
      '@id': `${SITE_URL}/#business`,
      name: 'Cardiff Catering Company',
      alternateName: 'Cardiff Catering Co.',
      description:
        'Family-owned catering in Cardiff and the surrounding areas: event and wedding catering, corporate catering, private chef hire and finger buffets.',
      url: SITE_URL,
      logo: `${ASSET_URL}/logo-crest.svg`,
      image: `${ASSET_URL}/opengraph-image.jpg`,
      telephone: '+447340345288',
      email: 'info@cardiffcatering.co.uk',
      address: { '@type': 'PostalAddress', addressLocality: 'Cardiff', addressRegion: 'Wales', addressCountry: 'GB' },
      areaServed: { '@type': 'City', name: 'Cardiff' },
      priceRange: '£8.50–£12.50 per head',
      sameAs: ['https://www.instagram.com/chef_jackjones/'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Catering services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Event catering' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Corporate catering' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Private chef hire' } },
          ...BOARD_ORDER.map((id) => ({
            '@type': 'Offer',
            url: `${SITE_URL}${boardPath(BOARDS[id])}`,
            price: BOARDS[id].pricePerHead.toFixed(2),
            priceCurrency: 'GBP',
            itemOffered: { '@type': 'Product', name: BOARDS[id].name, image: `${ASSET_URL}${BOARDS[id].photo.src}` },
          })),
        ],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Do you offer vegetarian/vegan options?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes, we offer a variety of vegetarian and vegan options to accommodate all dietary preferences.' },
        },
        {
          '@type': 'Question',
          name: 'Can you cater to dietary restrictions?',
          acceptedAnswer: { '@type': 'Answer', text: 'Absolutely, we can cater to any dietary restrictions or allergies to ensure all guests are satisfied.' },
        },
        {
          '@type': 'Question',
          name: 'What is your booking process?',
          acceptedAnswer: { '@type': 'Answer', text: 'To book our services, simply contact us via phone or email to discuss your event details and requirements.' },
        },
      ],
    },
  ],
};

// Gallery: clustered collage round a big centre tile (lamb). `area` places each tile; tap opens it full size.
const GALLERY_PHOTOS = [
  { src: '/gallery/lamb-tenderstem.jpg', area: 'f-a', alt: 'Roast lamb with tenderstem broccoli and jus', caption: 'Roast lamb, tenderstem & jus' },
  { src: '/gallery/pasta-pansy.jpg', area: 'f-c', alt: 'Tagliatelle with herbs and an edible pansy', caption: 'Herb tagliatelle' },
  { src: '/gallery/meringue-strawberry.jpg', area: 'f-b', alt: 'Meringue with strawberry, cream and chocolate sticks', caption: 'Strawberry meringue' },
  { src: '/gallery/eggs-hollandaise.jpg', area: 'f-d', alt: 'Poached eggs with hollandaise and edible flowers', caption: 'Eggs with hollandaise' },
  { src: '/gallery/seared-steak-grill.jpg', area: 'f-e', alt: 'Seared steak slices fresh off the grill', caption: 'Seared steak off the grill' },
  { src: '/gallery/ragu-parmesan.jpg', area: 'f-f', alt: 'Pasta ragu topped with parmesan and micro herbs', caption: 'Ragù with parmesan' },
  { src: '/gallery/mushrooms-on-toast.jpg', area: 'f-g', alt: 'Roasted mushrooms on toast with a pansy', caption: 'Mushrooms on toast' },
  { src: '/gallery/waffle-stack-bacon.jpg', area: 'f-h', alt: 'Waffle stack with bacon and honey', caption: 'Waffles with bacon' },
  { src: '/photos/home-3.png', area: 'f-j', alt: 'Hot buffet trays of rice and tomato sauce', caption: 'Hot buffet' },
  { src: '/photos/buffet-1.jpg', area: 'f-k', alt: 'Sandwich platters with crisps', caption: 'Sandwich platters' },
  { src: '/photos/buffet-3.jpg', area: 'f-m', alt: 'Afternoon tea stand with cakes and pastries', caption: 'Afternoon tea' },
];

// Services rows: each opens its own page; Enquire jumps to the form with the service preselected.
const SERVICES_ROWS = [
  { slug: 'event-catering', label: 'Event catering', photo: '/photos/home-4.png', text: 'Bespoke event catering for unforgettable experiences. Fresh, local ingredients. Book now!' },
  { slug: 'corporate-catering', label: 'Corporate catering', photo: '/photos/about-1.jpg', text: 'Tailored catering for your business needs. Professional service. Enquire today!' },
  { slug: 'private-chef-hire', label: 'Private chef hire', photo: '/photos/home-3.png', text: 'Personalized dining experiences in your own home. Exceptional chefs. Contact us now!' },
];

const CATERING_STYLES = ['BBQ', 'Wood-fired pizza oven', 'Finger buffets', 'Hot buffets', 'Breakfast buffets'];

// Signature dishes: names and descriptions exactly as in the client's reference design.
const SIGNATURE_DISHES = [
  { src: '/gallery/green-risotto.jpg', name: 'Garden Green Risotto', text: 'Creamy green risotto, tenderstem broccoli and edible flowers.' },
  { src: '/gallery/prawn-avocado-toast.jpg', name: 'Spiced Prawn Toast', text: 'Seared prawns on avocado and toasted bread, finished with a smoky pink sauce.' },
  { src: '/gallery/waffle-stack-bacon.jpg', name: 'Waffle, Bacon & Honey', text: 'Crisp waffle and bacon with a golden drizzle and fresh pea shoots.' },
  { src: '/gallery/pavlova-berries.jpg', name: 'Berry Pavlova', text: 'Soft meringue, cream, fresh berries and a berry coulis.' },
];

// "Our specialities" from the old site's Menus page: its wording and photos.
const SPECIALITIES = [
  { src: '/specialities/finger-buffet.jpg', alt: 'Canapés of cheese, cherry tomatoes and gherkins on cocktail sticks', name: 'Finger buffet', text: 'A selection of tasty finger foods perfect for informal gatherings and events.' },
  { src: '/specialities/hot-buffet.jpg', alt: 'Steaming pans of hot food on a buffet', name: 'Hot buffet', text: 'Hearty and satisfying hot dishes, ideal for larger events and celebrations.' },
  { src: '/specialities/corporate-breakfast.jpg', alt: 'Breakfast table with biscuits and fruit skewers', name: 'Corporate breakfast', text: 'Start the day right with our delicious and energising corporate breakfast options.' },
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <div id="top" />
      <ScrollCookHero />

      <section id="about" className="band">
        <div className="wrap about-grid">
          <Reveal>
            <h2>About us</h2>
            <p>Cardiff Catering Company is a family-owned business dedicated to providing exceptional catering services in Cardiff and the surrounding areas. With over 10 years of experience in the industry, we are committed to creating delicious dishes using the freshest ingredients sourced locally.</p>
            <Link className="btn on-dark" href="/#contact">Book Now</Link>
          </Reveal>
          <Reveal as="div" className="about-photos stagger">
            <div className="photo p1">
              <Image src="/gallery/chef-live-fire-grill.jpg" alt="Chef cooking over a live-fire grill" fill sizes="(max-width: 860px) 50vw, 22vw" />
            </div>
            <div className="photo p2">
              <Image src="/photos/about-1.jpg" alt="Chef pouring sauce over plated roasted potatoes" fill sizes="(max-width: 860px) 50vw, 22vw" />
            </div>
            <div className="photo p3">
              <Image src="/gallery/roast-pork-gravy.jpg" alt="Gravy poured over roast pork, sprouts and potatoes" fill sizes="(max-width: 860px) 50vw, 22vw" />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="kind">
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">Kind words</span>
            <h2>What clients say</h2>
          </Reveal>
          <Reveal className="testimonial">
            <p className="quote">&ldquo;Fantastic food, will definitely be ordering again.&rdquo;</p>
            <p className="by">Almanita Weston</p>
          </Reveal>
        </div>
      </section>

      <section id="gallery">
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">Our food</span>
            <h2>An experience worth savouring</h2>
            <p>Beautifully prepared food, thoughtfully presented and made to bring people together.</p>
          </Reveal>
          <GalleryLightbox photos={GALLERY_PHOTOS} />
          <div className="insta-cta">
            <p>View more of our gallery on Instagram.</p>
            <a className="btn on-dark" href="https://www.instagram.com/chef_jackjones/" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
              </svg>
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h3 style={{ marginBottom: 6 }}>Why Cardiff Catering Company</h3>
          <Reveal as="ul" className="ledger-list">
            <li><span>Experience</span><span>10+ years</span></li>
            <li><span>Ingredients</span><span>Local &amp; Welsh</span></li>
            <li><span>Oven</span><span>Wood-fired</span></li>
            <li><span>Diets</span><span>All catered for</span></li>
            <li><span>Service</span><span>Event · corporate · private</span></li>
          </Reveal>
        </div>
      </section>

      <section id="signature">
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">Signature Dishes</span>
            <h2>From the pass.</h2>
          </Reveal>
          <Reveal as="div" className="sig-grid stagger">
            {SIGNATURE_DISHES.map((d) => (
              <figure className="sig-dish" key={d.name}>
                <div className="sig-photo">
                  <Image src={d.src} alt={d.name} fill quality={90} sizes="(max-width: 700px) 75vw, (max-width: 1100px) 34vw, 25vw" />
                </div>
                <figcaption>
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                </figcaption>
              </figure>
            ))}
          </Reveal>

          <Reveal as="div" className="section-head sig-sub">
            <h3>Our specialities</h3>
            <p>At Cardiff Catering Company, we specialise in a range of catering options, each designed to bring exceptional flavour and quality to your event. Our signature menu items, featuring the woodford pizza oven and expertly prepared bbq dishes, showcase our dedication to culinary excellence.</p>
          </Reveal>
          <Reveal as="div" className="sig-grid sig-grid-3 stagger">
            {SPECIALITIES.map((d) => (
              <figure className="sig-dish" key={d.name}>
                <div className="sig-photo">
                  <Image src={d.src} alt={d.alt} fill quality={90} sizes="(max-width: 700px) 75vw, (max-width: 1100px) 34vw, 33vw" />
                </div>
                <figcaption>
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="services">
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <h2>Services</h2>
          </Reveal>
          <Reveal as="div" className="svc-rows">
            {SERVICES_ROWS.map((r) => (
              <div className="svc-row" key={r.slug}>
                <h3><Link className="svc-link" href={`/${r.slug}`}>{r.label}</Link></h3>
                <p>{r.text} <span className="svc-more" aria-hidden="true">More info &rarr;</span></p>
                <Link className="enquire-btn" href={`/?service=${r.slug}#contact`} aria-label={`Enquire about ${r.label.toLowerCase()}`}>Enquire</Link>
                <Image className="svc-photo" src={r.photo} alt="" width={150} height={105} />
              </div>
            ))}
          </Reveal>
          <Reveal as="div" className="styles-strip">
            <span className="kicker">Catering styles</span>
            <ul>
              {CATERING_STYLES.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="menu">
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">Finger buffet menu</span>
            <h2>Finger buffet menus</h2>
            <p>A selection of tasty finger foods perfect for informal gatherings and events.</p>
          </Reveal>

          <div className="dish-rows">
            <Reveal as="div" className="dish-row">
              <Link className="dish-photo" href={boardPath(BOARDS['board-1'])}><Image src={BOARDS['board-1'].photo.src} alt={BOARDS['board-1'].photo.alt} fill sizes="(max-width: 800px) 100vw, 50vw" /></Link>
              <div>
                <span className="tier-no">Board No. 1</span>
                <h3><Link href={boardPath(BOARDS['board-1'])}>Finger buffet menu 1</Link></h3>
                <p className="items">Selection of 3 types of sandwich<span className="sep">·</span>sausage rolls<span className="sep">·</span>crisp selection<span className="sep">·</span>mini pizza platter<span className="sep">·</span>mixed chicken bites platter with sweet chilli<span className="sep">·</span>fruit platter.</p>
                <div className="price-tag">
                  <div className="price-main"><b>{shortMoney(BOARDS['board-1'].pricePerHead)}</b><span>per head</span></div>
                  <Link className="btn" href={boardPath(BOARDS['board-1'])}>Choose sandwiches &amp; order</Link>
                </div>
              </div>
            </Reveal>

            <Reveal as="div" className="dish-row">
              <Link className="dish-photo" href={boardPath(BOARDS['board-2'])}><Image src={BOARDS['board-2'].photo.src} alt={BOARDS['board-2'].photo.alt} fill sizes="(max-width: 800px) 100vw, 50vw" /></Link>
              <div>
                <span className="tier-no">Board No. 2</span>
                <h3><Link href={boardPath(BOARDS['board-2'])}>Finger buffet menu 2</Link></h3>
                <p className="items">Selection of sandwiches<span className="sep">·</span>sausage rolls<span className="sep">·</span>crisp selection<span className="sep">·</span>mini pizza platter<span className="sep">·</span>mixed chicken bites platter with sweet chilli dip<span className="sep">·</span>mixed Indian platter with mango chutney dip<span className="sep">·</span>mixed Chinese platter<span className="sep">·</span>fruit platter.</p>
                <div className="price-tag">
                  <div className="price-main"><b>{shortMoney(BOARDS['board-2'].pricePerHead)}</b><span>per head</span></div>
                  <Link className="btn" href={boardPath(BOARDS['board-2'])}>Choose sandwiches &amp; order</Link>
                </div>
              </div>
            </Reveal>

            <Reveal as="div" className="dish-row">
              <Link className="dish-photo" href={boardPath(BOARDS['board-3'])}><Image src={BOARDS['board-3'].photo.src} alt={BOARDS['board-3'].photo.alt} fill sizes="(max-width: 800px) 100vw, 50vw" /></Link>
              <div>
                <span className="tier-no">Board No. 3</span>
                <h3><Link href={boardPath(BOARDS['board-3'])}>Finger buffet menu 3</Link></h3>
                <p className="items">Selection of sandwiches<span className="sep">·</span>sausage rolls<span className="sep">·</span>crisp selection<span className="sep">·</span>mini pizza platter<span className="sep">·</span>tandoori or peri peri chicken platter<span className="sep">·</span>mixed chicken bites platter with sweet chilli dip<span className="sep">·</span>cheese and pineapple skewers<span className="sep">·</span>mixed Indian platter with mango chutney dip<span className="sep">·</span>mixed Chinese platter<span className="sep">·</span>fruit platter<span className="sep">·</span>mini desserts platter.</p>
                <div className="price-tag">
                  <div className="price-main"><b>{shortMoney(BOARDS['board-3'].pricePerHead)}</b><span>per head</span></div>
                  <Link className="btn" href={boardPath(BOARDS['board-3'])}>Choose sandwiches &amp; order</Link>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal as="div" className="dietary">
            <h3>Dietary requirements</h3>
            <p className="tagline">We are delighted to cater to specific dietary needs and preferences, including vegetarian, vegan, gluten-free, and allergies. Please inform us of any requirements when booking, and we will create a menu tailored to your needs.</p>
            <Link className="btn" href="/#contact">Discuss your needs</Link>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <Reveal as="div" className="section-head" style={{ margin: '0 auto 36px' }}>
            <h2>Frequently Asked Questions</h2>
          </Reveal>
          <Reveal style={{ maxWidth: 720, margin: '0 auto' }}>
            <details className="faq-item" open>
              <summary>Do you offer vegetarian/vegan options?</summary>
              <p>Yes, we offer a variety of vegetarian and vegan options to accommodate all dietary preferences.</p>
            </details>
            <details className="faq-item">
              <summary>Can you cater to dietary restrictions?</summary>
              <p>Absolutely, we can cater to any dietary restrictions or allergies to ensure all guests are satisfied.</p>
            </details>
            <details className="faq-item">
              <summary>What is your booking process?</summary>
              <p>To book our services, simply contact us via phone or email to discuss your event details and requirements.</p>
            </details>
          </Reveal>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <h2>Contact us</h2>
            <p>Have a question or ready to book our services? Fill out the form below and we&apos;ll get back to you as soon as possible.</p>
          </Reveal>
          <div className="contact-grid">
            <EnquiryForm />
            <Reveal>
              <div className="contact-card">
                <h3>Cardiff Catering Company</h3>
                <p>Serving Cardiff and the surrounding areas.</p>
                <div className="contact-actions">
                  <a className="btn" href="tel:+447340345288">Call 07340 345288</a>
                  <a className="btn on-dark ghost" href="mailto:info@cardiffcatering.co.uk">info@cardiffcatering.co.uk</a>
                </div>
              </div>
              <div className="contact-card">
                <h3>Prefer to plan ahead?</h3>
                <p>Browse our <Link href="/#menu" className="link-arrow">finger buffet menus</Link> or see <Link href="/#gallery" className="link-arrow">our food</Link> before you get in touch.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
