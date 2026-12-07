import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <Image src="/logo.svg" alt="Cardiff Catering Co." width={120} height={40} style={{ filter: 'brightness(2.4)' }} />
          <p style={{ marginTop: 14 }}>Family-owned catering, serving Cardiff and the surrounding areas for over 10 years.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <p><Link href="/#food">Our food</Link></p>
          <p><Link href="/#services">Our services</Link></p>
          <p><Link href="/#menu">Finger buffet menu</Link></p>
          <p><Link href="/#gallery">Gallery</Link></p>
          <p><Link href="/#about">About us</Link></p>
        </div>
        <div>
          <h3>Get in touch</h3>
          <p><Link href="/#contact">Contact form</Link></p>
          <p>Cardiff, Wales, UK</p>
        </div>
      </div>
      <div className="wrap foot-bottom">
        <small>&copy; {new Date().getFullYear()} Cardiff Catering Co. All rights reserved.</small>
        <small>Design concept — not affiliated with the original cardiffcateringcompany.co.uk</small>
      </div>
    </footer>
  );
}
