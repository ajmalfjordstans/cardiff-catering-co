import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

export const metadata = {
  title: 'About Us',
  description:
    'Cardiff Catering Co. is a family-owned business providing exceptional catering in Cardiff and the surrounding areas for over 10 years.',
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumb">About</div>
          <h1 className="hero-in">A family business, ten years in the making</h1>
        </div>
      </section>

      <section>
        <div className="wrap about-grid">
          <Reveal>
            <span className="kicker">About us</span>
            <h2>Cooking Cardiff proud since day one</h2>
            <p>Cardiff Catering Co. is a family-owned business dedicated to providing exceptional catering services in Cardiff and the surrounding areas. With over 10 years of experience in the industry, we are committed to creating delicious dishes using the freshest ingredients sourced locally.</p>
            <p>From intimate private dinners to full-scale corporate events, we bring the same care and attention to every plate we serve.</p>
            <Link className="btn" href="/contact">Book now</Link>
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

      <section className="band" style={{ textAlign: 'left' }}>
        <Reveal className="wrap">
          <span className="kicker">Our promise</span>
          <h2>Fresh, local, and delicious</h2>
          <p style={{ maxWidth: '60ch' }}>We work closely with local suppliers like Farmers Pantry Butchers, Ashtons Fishmongers, and local veg suppliers to ensure fresh, seasonal variety in all our menus.</p>
        </Reveal>
      </section>

      <section>
        <Reveal className="wrap">
          <h2>Let&apos;s plan your next event</h2>
          <Link className="btn" href="/contact">Contact us</Link>
        </Reveal>
      </section>
    </>
  );
}
