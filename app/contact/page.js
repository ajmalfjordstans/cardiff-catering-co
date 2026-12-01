import Link from 'next/link';
import Reveal from '@/components/Reveal';

export const metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Cardiff Catering Co. to book event catering, corporate catering or private chef hire in Cardiff, Wales.',
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumb">Contact</div>
          <h1 className="hero-in">Let&apos;s plan your event</h1>
          <p className="hero-in hero-in-delay-1" style={{ color: '#D8DED7', maxWidth: '60ch' }}>
            Have a question or ready to book our services? Fill out the form below and we&apos;ll get back to you as soon as possible.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap contact-grid">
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
              <p>Browse our <Link href="/finger-buffet-menus" className="link-arrow">finger buffet menus</Link> or see the full <Link href="/menus" className="link-arrow">menu range</Link> before you get in touch.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
