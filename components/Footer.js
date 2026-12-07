import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <Image src="/logo-crest.svg" alt="Cardiff Catering Company" width={92} height={92} />
          <p style={{ marginTop: 14 }}>Family-owned catering, serving Cardiff and the surrounding areas for over 10 years.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <p><Link href="/event-catering">Event catering</Link></p>
          <p><Link href="/corporate-catering">Corporate catering</Link></p>
          <p><Link href="/private-chef-hire">Private chef hire</Link></p>
          <p><Link href="/#menu">Finger buffet menu</Link></p>
          <p><Link href="/#gallery">Chef’s Gallery</Link></p>
          <p><Link href="/#about">About us</Link></p>
        </div>
        <div>
          <h3>Get in touch</h3>
          <p><a href="tel:+447340345288">07340 345288</a></p>
          <p><a href="mailto:info@cardiffcatering.co.uk">info@cardiffcatering.co.uk</a></p>
          <p><Link href="/#contact">Contact form</Link></p>
          <p>Cardiff, Wales, UK</p>
        </div>
      </div>
      <div className="wrap foot-bottom">
        <small>&copy; {new Date().getFullYear()} Cardiff Catering Company. All rights reserved.</small>
     <small></small>
        <small>Powered by shopcube</small>
      </div>
    </footer>
  );
}
