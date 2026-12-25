import { SITE_URL } from '@/lib/site';

export const metadata = {
  title: 'Cookie policy',
  description: 'The cookies and similar storage used on the Cardiff Catering Company website, and how to change your choice.',
  alternates: { canonical: `${SITE_URL}/cookies` },
};

// Keep this in step with what the website really uses. After a change, also change POLICY_VERSION
// in context/CookieConsentContext.js, and visitors are asked again.
export default function CookiesPage() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <h1>Cookie policy</h1>
          <p>Last updated 21 December 2026</p>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="legal">
          <h2>What we use</h2>
          <p>Cookies and browser storage are small pieces of information kept on your device. The necessary items below are always on, because the website needs them. Optional items are used only if you allow them.</p>
          <h2>Necessary</h2>
          <ul>
            <li><strong>sc_cookie_choice</strong>: Remembering your cookie choice in your browser. <em>We ask again after 6 months.</em></li>
            <li><strong>cardiff_catering_cart</strong>: Remembering the items in your basket. <em>Until you empty the basket or clear your browser.</em></li>
          </ul>
          <h2>Optional</h2>
          <ul>
            <li><strong>Maps and videos: Google Maps</strong>: Showing our map on the home page. Google may set its own cookies. <em>Set by Google.</em></li>
          </ul>
          <h2>Your choice</h2>
          <p>You can change your mind at any time: <button type="button" data-cookie-settings="">open cookie settings</button>. Refusing optional items does not stop you using the website.</p>
          <p>Your choice is stored only in your browser and is not sent to our servers.</p>
          <p>The fonts on this website come from Google Fonts. Google receives your IP address to deliver them, but the fonts do not set cookies.</p>
          <h2>Your browser</h2>
          <p>You can also delete or block cookies and site data in your browser’s settings. If you block necessary items, parts of the website may stop working.</p>
          <h2>Contact</h2>
          <p>Cardiff Catering Company, 1 Caldicot Road, Cardiff, CF5 5EH. Email <a href="mailto:info@cardiffcateringcompany.co.uk">info@cardiffcateringcompany.co.uk</a> or call <a href="tel:+447340345288">07340 345288</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
