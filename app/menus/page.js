import Link from 'next/link';
import Reveal from '@/components/Reveal';

export const metadata = {
  title: 'Menus',
  description:
    "Explore Cardiff Catering Co.'s menus: finger buffet, hot buffet and corporate breakfast, made with fresh, locally-sourced Welsh ingredients.",
};

export default function MenusPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumb">Menus</div>
          <h1 className="hero-in">Delivering culinary excellence</h1>
          <p className="hero-in hero-in-delay-1" style={{ color: '#D8DED7', maxWidth: '60ch' }}>
            Explore our menus and discover the flavours Cardiff Catering Co. has to offer — from corporate events to private parties, using the freshest, locally-sourced ingredients.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal as="div" className="section-head">
            <span className="kicker">Our specialities</span>
            <h2>A menu for every event</h2>
            <p>Signature dishes featuring our wood-fired pizza oven and expertly prepared BBQ, alongside crowd-pleasing buffets and breakfasts.</p>
          </Reveal>
          <Reveal as="div" className="menu-category-grid stagger">
            <div className="menu-category">
              <div className="body">
                <h3>Finger buffet</h3>
                <p>A selection of tasty finger foods perfect for informal gatherings and events, from £8.50 per head across three boards.</p>
                <Link className="link-arrow" href="/finger-buffet-menus">View finger buffet menus</Link>
              </div>
            </div>
            <div className="menu-category">
              <div className="body">
                <h3>Hot buffet</h3>
                <p>Hearty and satisfying hot dishes, ideal for larger events and celebrations — ask us for a tailored hot buffet quote.</p>
                <Link className="link-arrow" href="/contact">Enquire about hot buffet</Link>
              </div>
            </div>
            <div className="menu-category">
              <div className="body">
                <h3>Corporate breakfast</h3>
                <p>Start the day right with delicious, energising corporate breakfast options for your team or clients.</p>
                <Link className="link-arrow" href="/contact">Enquire about breakfast</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band">
        <div className="wrap about-grid">
          <Reveal>
            <span className="kicker">Fresh, local, delicious</span>
            <h2>Sourced from trusted Welsh suppliers</h2>
            <p>We work closely with local suppliers like Farmers Pantry Butchers, Ashtons Fishmongers and local veg suppliers to ensure fresh, seasonal variety in all our menus — plus our wood-fired oven for authentic, fresh pizza.</p>
          </Reveal>
          <Reveal>
            <Link className="btn on-dark" href="/contact">Discuss your needs</Link>
          </Reveal>
        </div>
      </section>

      <section>
        <Reveal className="wrap">
          <span className="kicker">Dietary requirements</span>
          <h2>We cater to every need</h2>
          <p style={{ maxWidth: '60ch' }}>We&apos;re delighted to cater to specific dietary needs and preferences, including vegetarian, vegan, gluten-free and allergies. Please let us know of any requirements when booking, and we&apos;ll tailor your menu accordingly.</p>
          <Link className="btn" style={{ marginTop: 10 }} href="/contact">Discuss your needs</Link>
        </Reveal>
      </section>
    </>
  );
}
