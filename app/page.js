import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import ScrollCookHero from '@/components/ScrollCookHero';
import AddToOrder from '@/components/AddToOrder';
import GalleryLightbox from '@/components/GalleryLightbox';

const GALLERY_PHOTOS = [
  { src: '/gallery/chef-live-fire-grill.jpg', alt: 'The chef tending a live-fire grill with hanging tomahawk steaks', width: 726, height: 1100 },
  { src: '/gallery/pavlova-berries.jpg', alt: 'Pavlova with berries and edible flowers', width: 888, height: 1100 },
  { src: '/gallery/mushrooms-on-toast.jpg', alt: 'Roasted mushrooms on toast with a pansy', width: 882, height: 1100 },
  { src: '/gallery/prawn-avocado-toast.jpg', alt: 'Prawns with avocado and pink sauce on toast', width: 894, height: 1100 },
  { src: '/gallery/roast-pork-gravy.jpg', alt: 'Gravy poured over roast pork, sprouts and potatoes', width: 884, height: 1100 },
  { src: '/gallery/green-risotto.jpg', alt: 'Green risotto with tenderstem broccoli', width: 895, height: 1100 },
  { src: '/gallery/waffle-stack-bacon.jpg', alt: 'Waffle stack with bacon and honey', width: 854, height: 1100 },
];

export default function HomePage() {
  return (
    <>
      <div id="top" />
      <ScrollCookHero />

      <section id="food">
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">Our food</span>
            <h2>An experience worth savouring</h2>
            <p>Beautifully prepared food, thoughtfully presented and made to bring people together.</p>
          </Reveal>
          <Reveal as="div" className="food-mosaic stagger">
            <div className="photo"><Image src="/photos/home-2.png" alt="Chef grilling meat and sausages on an outdoor charcoal grill" fill sizes="(max-width: 860px) 100vw, 50vw" /></div>
            <div className="photo"><Image src="/photos/buffet-3.jpg" alt="Tiered stand of petit fours and desserts" fill sizes="(max-width: 860px) 50vw, 25vw" /></div>
            <div className="photo"><Image src="/photos/about-2.jpg" alt="Fresh scallops served on the half shell" fill sizes="(max-width: 860px) 50vw, 25vw" /></div>
            <div className="photo"><Image src="/photos/buffet-1.jpg" alt="Tray of finger sandwiches" fill sizes="(max-width: 860px) 50vw, 25vw" /></div>
            <div className="photo"><Image src="/photos/home-4.png" alt="Plated fine dining main course" fill sizes="(max-width: 860px) 50vw, 35vw" /></div>
          </Reveal>
        </div>
      </section>

      <section className="band-quote">
        <Image src="/photos/home-band.png" alt="" fill sizes="100vw" style={{ objectPosition: 'center 55%' }} />
        <Reveal as="h2">Served with pride. Remembered long after.</Reveal>
      </section>

      <section id="services">
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">Our services</span>
            <h2>Catering, your way</h2>
          </Reveal>
          <Reveal as="div" className="svc-rows">
            <Link href="/#contact">
              <h3>Event catering</h3>
              <p>Bespoke catering for weddings, birthdays and celebrations, built around fresh, local ingredients.</p>
              <span className="link-arrow">Enquire</span>
              <Image className="svc-photo" src="/photos/home-4.png" alt="" width={150} height={105} />
            </Link>
            <Link href="/#contact">
              <h3>Corporate catering</h3>
              <p>Tailored menus for meetings, conferences and corporate breakfasts, delivered on time, every time.</p>
              <span className="link-arrow">Enquire</span>
              <Image className="svc-photo" src="/photos/about-1.jpg" alt="" width={150} height={105} />
            </Link>
            <Link href="/#contact">
              <h3>Private chef hire</h3>
              <p>A personalised dining experience in your own home, with an exceptional chef at the stove.</p>
              <span className="link-arrow">Enquire</span>
              <Image className="svc-photo" src="/photos/home-3.png" alt="" width={150} height={105} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section id="about" className="band">
        <div className="wrap about-grid">
          <Reveal>
            <span className="kicker">About us</span>
            <h2>Cooking Cardiff proud since day one</h2>
            <p>Cardiff Catering Co. is a family-owned business dedicated to providing exceptional catering services in Cardiff and the surrounding areas. With over 10 years of experience in the industry, we are committed to creating delicious dishes using the freshest ingredients sourced locally.</p>
            <p>From intimate private dinners to full-scale corporate events, we bring the same care and attention to every plate we serve.</p>
            <Link className="btn on-dark" href="/#contact">Talk to us</Link>
          </Reveal>
          <Reveal as="div" className="about-photos stagger">
            <div className="photo">
              <Image src="/photos/about-1.jpg" alt="Chef plating roasted potatoes and sausages" fill sizes="(max-width: 860px) 50vw, 25vw" />
            </div>
            <div className="photo">
              <Image src="/photos/about-2.jpg" alt="Fresh scallops served on the half shell" fill sizes="(max-width: 860px) 50vw, 25vw" />
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h3 style={{ marginBottom: 6 }}>Why Cardiff Catering Co.</h3>
          <Reveal as="ul" className="ledger-list">
            <li><span>Experience</span><span>10+ years</span></li>
            <li><span>Ingredients</span><span>Local &amp; Welsh</span></li>
            <li><span>Oven</span><span>Wood-fired</span></li>
            <li><span>Diets</span><span>All catered for</span></li>
            <li><span>Service</span><span>Event · corporate · private</span></li>
          </Reveal>
        </div>
      </section>

      <section id="menu">
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">Finger buffet menu</span>
            <h2>Three boards, priced per head</h2>
            <p>A selection of tasty finger foods perfect for informal gatherings and events — all boards can be adapted for vegetarian, vegan, gluten-free and other dietary requirements.</p>
          </Reveal>

          <div className="dish-rows">
            <Reveal as="div" className="dish-row">
              <div className="dish-photo"><Image src="/gallery/prawn-avocado-toast.jpg" alt="Prawns with avocado and pink sauce on toast" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
              <div>
                <span className="tier-no">Board No. 1</span>
                <h3>Finger buffet menu one</h3>
                <p className="items">Selection of 3 types of sandwich<span className="sep">·</span>sausage rolls<span className="sep">·</span>crisp selection<span className="sep">·</span>mini pizza platter<span className="sep">·</span>mixed chicken bites platter with sweet chilli<span className="sep">·</span>fruit platter.</p>
                <div className="price-tag" style={{ display: 'inline-block' }}>
                  <b>£8.50</b>
                  <span>Per head</span>
                  <AddToOrder boardId="board-1" name="Finger buffet menu one" pricePerHead={8.5} />
                </div>
              </div>
            </Reveal>

            <Reveal as="div" className="dish-row">
              <div className="dish-photo"><Image src="/gallery/green-risotto.jpg" alt="Green risotto with tenderstem broccoli" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
              <div>
                <span className="tier-no">Board No. 2</span>
                <h3>Finger buffet menu two</h3>
                <p className="items">Selection of sandwiches<span className="sep">·</span>sausage rolls<span className="sep">·</span>crisp selection<span className="sep">·</span>mini pizza platter<span className="sep">·</span>mixed chicken bites platter with sweet chilli dip<span className="sep">·</span>mixed Indian platter with mango chutney dip<span className="sep">·</span>mixed Chinese platter<span className="sep">·</span>fruit platter.</p>
                <div className="price-tag" style={{ display: 'inline-block' }}>
                  <b>£10.00</b>
                  <span>Per head</span>
                  <AddToOrder boardId="board-2" name="Finger buffet menu two" pricePerHead={10} />
                </div>
              </div>
            </Reveal>

            <Reveal as="div" className="dish-row">
              <div className="dish-photo"><Image src="/gallery/pavlova-berries.jpg" alt="Pavlova with berries and edible flowers" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
              <div>
                <span className="tier-no">Board No. 3</span>
                <h3>Finger buffet menu three</h3>
                <p className="items">Selection of sandwiches<span className="sep">·</span>sausage rolls<span className="sep">·</span>crisp selection<span className="sep">·</span>mini pizza platter<span className="sep">·</span>tandoori or peri peri chicken platter<span className="sep">·</span>mixed chicken bites platter with sweet chilli dip<span className="sep">·</span>cheese and pineapple skewers<span className="sep">·</span>mixed Indian platter with mango chutney dip<span className="sep">·</span>mixed Chinese platter<span className="sep">·</span>fruit platter<span className="sep">·</span>mini desserts platter.</p>
                <div className="price-tag" style={{ display: 'inline-block' }}>
                  <b>£12.50</b>
                  <span>Per head</span>
                  <AddToOrder boardId="board-3" name="Finger buffet menu three" pricePerHead={12.5} />
                </div>
              </div>
            </Reveal>
          </div>

          <p style={{ marginTop: 28 }} className="tagline">All boards can be adapted for vegetarian, vegan, gluten-free and other dietary requirements — just let us know when booking. Ask us too about hot buffet and corporate breakfast spreads.</p>
        </div>
      </section>

      <section id="gallery" className="band">
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">Gallery</span>
            <h2>The kitchen&apos;s work</h2>
          </Reveal>
          <GalleryLightbox photos={GALLERY_PHOTOS} />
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
            <p className="by">— Almanita Weston</p>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <Reveal as="div" className="section-head" style={{ margin: '0 auto 36px' }}>
            <span className="kicker">Questions</span>
            <h2>Frequently asked</h2>
          </Reveal>
          <Reveal style={{ maxWidth: 720, margin: '0 auto' }}>
            <details className="faq-item" open>
              <summary>Do you offer vegetarian/vegan options?</summary>
              <p>Yes, we offer a variety of vegetarian and vegan options to accommodate all dietary preferences.</p>
            </details>
            <details className="faq-item">
              <summary>Can you cater to dietary restrictions?</summary>
              <p>Absolutely — let us know about any allergies or dietary requirements when booking and we&apos;ll tailor your menu accordingly.</p>
            </details>
            <details className="faq-item">
              <summary>What is your booking process?</summary>
              <p>Get in touch via the <Link href="/#contact" className="link-arrow">enquiry form</Link> below with your event details, and we&apos;ll come back to you with a tailored quote.</p>
            </details>
          </Reveal>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">Enquire</span>
            <h2>Let&apos;s plan your event</h2>
            <p>Have a question or ready to book our services? Fill out the form below and we&apos;ll get back to you as soon as possible.</p>
          </Reveal>
          <div className="contact-grid">
            <Reveal as="form" className="enquiry" action="#" method="post">
              <div>
                <label htmlFor="name">Name *</label>
                <input id="name" name="name" type="text" required />
              </div>
              <div>
                <label htmlFor="email">Email address *</label>
                <input id="email" name="email" type="email" required />
              </div>
              <div>
                <label htmlFor="message">Message *</label>
                <textarea id="message" name="message" rows={6} required />
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 500, textTransform: 'none', letterSpacing: 0 }}>
                <input type="checkbox" name="copy" style={{ width: 'auto' }} /> Send me a copy
              </label>
              <button className="btn" type="submit">Submit</button>
            </Reveal>
            <Reveal>
              <div className="contact-card">
                <h3>Cardiff Catering Co.</h3>
                <p>Serving Cardiff and the surrounding areas.</p>
                <p>Cardiff, Wales, UK</p>
              </div>
              <div className="contact-card">
                <h3>Prefer to plan ahead?</h3>
                <p>Browse our <Link href="/#menu" className="link-arrow">finger buffet menus</Link> or see the <Link href="/#food" className="link-arrow">food gallery</Link> before you get in touch.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
