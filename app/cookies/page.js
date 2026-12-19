import { SITE_URL } from '@/lib/site';

export const metadata = {
  title: 'Cookie policy',
  description: 'The cookies and similar storage used on the Cardiff Catering Company website, and how to change your choice.',
  alternates: { canonical: `${SITE_URL}/cookies` },
};

// Keep this in step with what the website really uses. After a change, also change data-version on
// the cookie banner in app/layout.js.
export default function CookiesPage() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <h1>Cookie policy</h1>
          <p>Last updated 19 December 2026</p>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="legal">
          <h2>What we use</h2>
          <p>Cookies and browser storage are small pieces of information kept on your device. The necessary items below are always on, because the website needs them. Optional items are used only if you allow them.</p>
          <h2>Necessary</h2>
          <ul>
            <li><strong>sc_cookie_choice</strong>: Remembering your cookie choice, with a random number for your browser. <em>We ask again after 6 months.</em></li>
            <li><strong>cardiff_catering_cart</strong>: Remembering the items in your basket. <em>Until you empty the basket or clear your browser.</em></li>
          </ul>
          <h2>Optional</h2>
          <ul>
            <li><strong>Maps and videos: Google Maps</strong>: Showing our map on the home page. Google may set its own cookies. <em>Set by Google.</em></li>
          </ul>
          <h2>Your choice</h2>
          <p>You can change your mind at any time: <button type="button" data-cookie-settings="">open cookie settings</button>. Refusing optional items does not stop you using the website.</p>
          <p>We keep a record of each choice for 24 months: a random number for your browser, this website’s address, what you allowed, the time and the policy version. It does not contain your name, email address or IP address. SHOPCUBE LTD keeps these records for us.</p>
          <p>The fonts on this website come from Google Fonts. Google receives your IP address to deliver them, but the fonts do not set cookies.</p>
          <h2>Your browser</h2>
          <p>You can also delete or block cookies and site data in your browser’s settings. If you block necessary items, parts of the website may stop working.</p>
          <h2>Contact</h2>
          <p>Cardiff Catering Company, 1 Caldicot Road, Cardiff, CF5 5EH. Email <a href="mailto:info@cardiffcatering.co.uk">info@cardiffcatering.co.uk</a> or call <a href="tel:+447340345288">07340 345288</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
