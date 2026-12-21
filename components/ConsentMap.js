'use client';

import { useCookieConsent } from '@/context/CookieConsentContext';

export default function ConsentMap({ title, src, provider = 'Google Maps' }) {
  const { consent, hydrated, savePreferences, openSettings } = useCookieConsent();

  if (hydrated && consent?.media) {
    return (
      <iframe
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div className="map-consent-placeholder">
      <p className="map-consent-title">{provider} is paused</p>
      <p>Allow maps and videos to load the interactive map here.</p>
      <div className="map-consent-actions">
        <button
          type="button"
          className="cookie-btn cookie-btn-primary"
          onClick={() => savePreferences({ media: true })}
        >
          Load {provider}
        </button>
        <button type="button" className="cookie-btn cookie-btn-link" onClick={openSettings}>
          Cookie settings
        </button>
      </div>
    </div>
  );
}
