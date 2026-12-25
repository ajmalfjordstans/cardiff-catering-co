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
          <p><a href="mailto:info@cardiffcateringcompany.co.uk">info@cardiffcateringcompany.co.uk</a></p>
          <p><Link href="/#contact">Contact form</Link></p>
          <p>Cardiff, Wales, UK</p>
          <p>
            <a
              className="foot-social"
              href="https://www.instagram.com/chef_jackjones/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
              </svg>
              <span>@chef_jackjones</span>
            </a>
          </p>
        </div>
      </div>
      <div className="wrap foot-bottom">
        <small>&copy; {new Date().getFullYear()} Cardiff Catering Company. All rights reserved.</small>
        <small>
          <Link href="/cookies">Cookie policy</Link>
          {' · '}
          <button type="button" className="foot-cookie" data-cookie-settings="">Cookie settings</button>
        </small>
        <a
          className="foot-powered"
          href="https://shopcube.co.uk"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Powered by</span>
          <Image src="/shopcube-logo.webp" alt="ShopCube" width={321} height={72} />
        </a>
      </div>
    </footer>
  );
}
