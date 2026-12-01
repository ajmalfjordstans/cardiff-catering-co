import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import AddToOrder from '@/components/AddToOrder';

export const metadata = {
  title: 'Finger Buffet Menus',
  description:
    'Three finger buffet menus from Cardiff Catering Co., from £8.50 per head, featuring sandwiches, sausage rolls, platters and more.',
};

export default function FingerBuffetPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumb"><Link href="/menus">Menus</Link> / Finger buffet</div>
          <h1 className="hero-in">Finger buffet menus</h1>
          <p className="hero-in hero-in-delay-1" style={{ color: '#D8DED7', maxWidth: '60ch' }}>
            A selection of tasty finger foods perfect for informal gatherings and events — three boards to suit any budget, priced per head.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal as="div" className="menu-tier">
            <div>
              <span className="tier-no">Board No. 1</span>
              <h2>Finger buffet menu one</h2>
              <p className="items">Selection of 3 types of sandwich<span className="sep">·</span>sausage rolls<span className="sep">·</span>crisp selection<span className="sep">·</span>mini pizza platter<span className="sep">·</span>mixed chicken bites platter with sweet chilli<span className="sep">·</span>fruit platter.</p>
            </div>
            <div className="price-tag">
              <b>£8.50</b>
              <span>Per head</span>
              <AddToOrder boardId="board-1" name="Finger buffet menu one" pricePerHead={8.5} />
            </div>
          </Reveal>

          <Reveal as="div" className="menu-tier">
            <div>
              <span className="tier-no">Board No. 2</span>
              <h2>Finger buffet menu two</h2>
              <p className="items">Selection of sandwiches<span className="sep">·</span>sausage rolls<span className="sep">·</span>crisp selection<span className="sep">·</span>mini pizza platter<span className="sep">·</span>mixed chicken bites platter with sweet chilli dip<span className="sep">·</span>mixed Indian platter with mango chutney dip<span className="sep">·</span>mixed Chinese platter<span className="sep">·</span>fruit platter.</p>
            </div>
            <div className="price-tag">
              <b>£10.00</b>
              <span>Per head</span>
              <AddToOrder boardId="board-2" name="Finger buffet menu two" pricePerHead={10} />
            </div>
          </Reveal>

          <Reveal as="div" className="menu-tier">
            <div>
              <span className="tier-no">Board No. 3</span>
              <h2>Finger buffet menu three</h2>
              <p className="items">Selection of sandwiches<span className="sep">·</span>sausage rolls<span className="sep">·</span>crisp selection<span className="sep">·</span>mini pizza platter<span className="sep">·</span>tandoori or peri peri chicken platter<span className="sep">·</span>mixed chicken bites platter with sweet chilli dip<span className="sep">·</span>cheese and pineapple skewers<span className="sep">·</span>mixed Indian platter with mango chutney dip<span className="sep">·</span>mixed Chinese platter<span className="sep">·</span>fruit platter<span className="sep">·</span>mini desserts platter.</p>
            </div>
            <div className="price-tag">
              <b>£12.50</b>
              <span>Per head</span>
              <AddToOrder boardId="board-3" name="Finger buffet menu three" pricePerHead={12.5} />
            </div>
          </Reveal>

          <p style={{ marginTop: 28 }} className="tagline">All boards can be adapted for vegetarian, vegan, gluten-free and other dietary requirements — just let us know when booking.</p>

          <Reveal as="div" className="buffet-gallery stagger">
            <div className="photo">
              <Image src="/photos/buffet-1.jpg" alt="Tray of finger sandwiches" fill sizes="(max-width: 860px) 50vw, 33vw" />
            </div>
            <div className="photo">
              <Image src="/photos/buffet-2.jpg" alt="Platters of sausage rolls, spring rolls and samosas" fill sizes="(max-width: 860px) 50vw, 33vw" />
            </div>
            <div className="photo">
              <Image src="/photos/buffet-3.jpg" alt="Tiered stand of petit fours and desserts" fill sizes="(max-width: 860px) 50vw, 33vw" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band" style={{ textAlign: 'left' }}>
        <Reveal className="wrap">
          <h2>Not sure which board suits your event?</h2>
          <p>Tell us about your event and headcount, and we&apos;ll recommend the right option — or build a custom menu.</p>
          <Link className="btn on-dark" href="/contact">Get a quote</Link>
        </Reveal>
      </section>
    </>
  );
}
