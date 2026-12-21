'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useCookieConsent } from '@/context/CookieConsentContext';

export default function CookieBanner() {
  const {
    consent,
    bannerVisible,
    settingsOpen,
    acceptAll,
    rejectOptional,
    savePreferences,
    openSettings,
    closeSettings,
  } = useCookieConsent();

  const [mediaEnabled, setMediaEnabled] = useState(false);
  const closeBtnRef = useRef(null);
  const lastFocusRef = useRef(null);

  useEffect(() => {
    if (!settingsOpen) return;
    setMediaEnabled(Boolean(consent?.media));
    lastFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeSettings();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      lastFocusRef.current?.focus?.();
    };
  }, [settingsOpen, consent, closeSettings]);

  if (!bannerVisible && !settingsOpen) return null;

  return (
    <>
      {bannerVisible && (
        <aside className="cookie-banner" role="region" aria-label="Cookie notice">
          <div className="wrap cookie-banner-inner">
            <div className="cookie-banner-copy">
              <p className="cookie-banner-title">Cookies &amp; privacy</p>
              <p>
                We use necessary storage to remember your basket and cookie choice. Optional cookies are only used to
                show the Google Map on our home page if you allow it. Read our{' '}
                <Link href="/cookies" className="cookie-link">Cookie policy</Link>.
              </p>
            </div>
            <div className="cookie-banner-actions">
              <button type="button" className="cookie-btn cookie-btn-link" onClick={openSettings}>
                Settings
              </button>
              <button type="button" className="cookie-btn cookie-btn-outline" onClick={rejectOptional}>
                Reject optional
              </button>
              <button type="button" className="cookie-btn cookie-btn-primary" onClick={acceptAll}>
                Accept all
              </button>
            </div>
          </div>
        </aside>
      )}

      {settingsOpen && (
        <div className="cookie-modal-backdrop" onClick={closeSettings}>
          <div
            className="cookie-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-settings-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cookie-modal-head">
              <h2 id="cookie-settings-title">Cookie settings</h2>
              <button
                ref={closeBtnRef}
                type="button"
                className="cookie-modal-close"
                onClick={closeSettings}
                aria-label="Close cookie settings"
              >
                &times;
              </button>
            </div>
            <p className="cookie-modal-intro">
              Choose which optional items this website may load. Necessary items stay on so the site and your basket
              work properly. Read our <Link href="/cookies" className="cookie-link" onClick={closeSettings}>Cookie policy</Link>.
            </p>

            <div className="cookie-options">
              <div className="cookie-option">
                <div>
                  <h3>Necessary</h3>
                  <p>Remembering your cookie choice (6 months) and keeping items in your basket.</p>
                </div>
                <span className="cookie-always">Always on</span>
              </div>

              <label className="cookie-option cookie-option-toggle" htmlFor="cookie-media-toggle">
                <div>
                  <h3>Maps and videos</h3>
                  <p>Google Maps embed on the home page. Google may set its own cookies when the map loads.</p>
                </div>
                <span className="cookie-switch">
                  <input
                    id="cookie-media-toggle"
                    type="checkbox"
                    checked={mediaEnabled}
                    onChange={(e) => setMediaEnabled(e.target.checked)}
                  />
                  <span className="cookie-switch-track" aria-hidden="true" />
                </span>
              </label>
            </div>

            <div className="cookie-modal-actions">
              <button type="button" className="cookie-btn cookie-btn-outline" onClick={rejectOptional}>
                Reject optional
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn-outline"
                onClick={() => savePreferences({ media: mediaEnabled })}
              >
                Save choice
              </button>
              <button type="button" className="cookie-btn cookie-btn-primary" onClick={acceptAll}>
                Accept all
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
