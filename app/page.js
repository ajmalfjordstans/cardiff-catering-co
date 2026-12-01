import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy-wrap wrap">
            <h1 className="hero-in">Great food from a Cardiff kitchen</h1>
            <p className="tagline hero-in hero-in-delay-1">
              Fresh, local, family-cooked catering for weddings, offices and everything between — ten years of feeding Cardiff well.
            </p>
            <div className="cta-row hero-in hero-in-delay-2">
              <Link className="btn on-dark" href="/contact">Book your event</Link>
              <Link className="link-arrow" href="/finger-buffet-menus" style={{ color: 'var(--cream-white)', borderColor: 'var(--brass)' }}>
                View the finger buffet menus
              </Link>
            </div>
          </div>
          <div className="hero-photo hero-in hero-in-delay-2">
            <Image
              src="/photos/home-2.png"
              alt="Chef grilling meat and sausages on an outdoor charcoal grill"
              fill
              sizes="(max-width: 860px) 100vw, 45vw"
              priority
            />
          </div>
        </div>
        <div className="stamp-row hero-in hero-in-delay-3">
          <div className="stamp"><b>10+ yrs</b><span>Family-run in Cardiff</span></div>
          <div className="stamp"><b>Welsh suppliers</b><span>Farmers Pantry &amp; Ashtons</span></div>
          <div className="stamp"><b>Wood-fired</b><span>Pizza cooked on site</span></div>
          <div className="stamp"><b>Any diet</b><span>Veggie, vegan, gluten-free</span></div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">What we do</span>
            <h2>Catering for every occasion</h2>
          </Reveal>
          <Reveal as="div" className="services-list stagger">
            <div className="service-row">
              <svg className="mark" viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 4v12a3 3 0 003 3v11M11 4v12M15 4v12M26 4c-5 0-5 7-5 7v19"/></svg>
              <h3>Event catering</h3>
              <p>Bespoke catering for weddings, birthdays and celebrations, built around fresh, local ingredients.</p>
              <Link className="link-arrow" href="/contact">Enquire</Link>
            </div>
            <div className="service-row">
              <svg className="mark" viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="6" y="10" width="22" height="20" /><path d="M12 10V6h10v4M12 17h2M20 17h2M12 22h2M20 22h2"/></svg>
              <h3>Corporate catering</h3>
              <p>Tailored menus for meetings, conferences and corporate breakfasts, delivered on time, every time.</p>
              <Link className="link-arrow" href="/contact">Enquire</Link>
            </div>
            <div className="service-row">
              <svg className="mark" viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M17 4c-4 0-6 3-6 6 0 2 1 3 2 4h8c1-1 2-2 2-4 0-3-2-6-6-6z"/><path d="M14 14v4h6v-4M17 22v8"/></svg>
              <h3>Private chef hire</h3>
              <p>A personalised dining experience in your own home, with an exceptional chef at the stove.</p>
              <Link className="link-arrow" href="/contact">Enquire</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <hr className="rule" />

      <section>
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">Our menus</span>
            <h2>Explore what we serve</h2>
          </Reveal>
          <Reveal as="div" className="menu-category-grid stagger">
            <div className="menu-category">
              <div className="photo">
                <Image src="/photos/buffet-1.jpg" alt="Tray of finger sandwiches" fill sizes="(max-width: 860px) 100vw, 33vw" />
              </div>
              <div className="body">
                <h3>Finger buffet</h3>
                <p>A selection of tasty finger foods perfect for informal gatherings and events.</p>
                <Link className="link-arrow" href="/finger-buffet-menus">See menus from £8.50pp</Link>
              </div>
            </div>
            <div className="menu-category">
              <div className="photo">
                <Image src="/photos/home-3.png" alt="Hot buffet trays of rice and sauces" fill sizes="(max-width: 860px) 100vw, 33vw" />
              </div>
              <div className="body">
                <h3>Hot buffet</h3>
                <p>Hearty, satisfying hot dishes, ideal for larger events and celebrations.</p>
                <Link className="link-arrow" href="/contact">Ask about hot buffet</Link>
              </div>
            </div>
            <div className="menu-category">
              <div className="photo">
                <Image src="/photos/home-4.png" alt="Plated fine dining main course" fill sizes="(max-width: 860px) 100vw, 33vw" />
              </div>
              <div className="body">
                <h3>Corporate breakfast</h3>
                <p>Start the day right with delicious, energising breakfast spreads for the office.</p>
                <Link className="link-arrow" href="/contact">Ask about breakfast</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="photo-band">
        <Image
          src="/photos/home-band.png"
          alt="Tiered dessert stand with pavlovas and berries"
          fill
          sizes="100vw"
          style={{ objectPosition: 'center 20%' }}
        />
      </section>

      <section className="band">
        <div className="wrap about-grid">
          <Reveal>
            <span className="kicker">Fresh, local, delicious</span>
            <h2>Sourced from trusted Welsh suppliers</h2>
            <p>We work closely with Farmers Pantry Butchers, Ashtons Fishmongers and local veg suppliers to bring fresh, seasonal variety to every menu — plus our wood-fired oven for pizza cooked on site.</p>
            <Link className="btn on-dark" href="/about">About us</Link>
          </Reveal>
          <Reveal className="testimonial">
            <p className="quote">&ldquo;Fantastic food, will definitely be ordering again.&rdquo;</p>
            <p className="by">— Almanita Weston</p>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">Questions</span>
            <h2>Frequently asked</h2>
          </Reveal>
          <Reveal style={{ maxWidth: 720 }}>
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
              <p>Get in touch via our <Link href="/contact" className="link-arrow">contact form</Link> with your event details, and we&apos;ll come back to you with a tailored quote.</p>
            </details>
          </Reveal>
        </div>
      </section>

      <section style={{ textAlign: 'left' }}>
        <Reveal className="wrap">
          <h2>Ready to book your event?</h2>
          <p>Fill out a short form and we&apos;ll get back to you as soon as possible.</p>
          <Link className="btn" href="/contact">Contact us</Link>
        </Reveal>
      </section>
    </>
  );
}
