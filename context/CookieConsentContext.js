'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export const COOKIE_NAME = 'sc_cookie_choice';
// Change this whenever app/cookies/page.js changes so visitors are asked again.
export const POLICY_VERSION = '2026-12-21';
const SIX_MONTHS_SECONDS = 60 * 60 * 24 * 183;
const SIX_MONTHS_MS = SIX_MONTHS_SECONDS * 1000;

function readChoice() {
  try {
    const prefix = `${COOKIE_NAME}=`;
    const entry = document.cookie
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(prefix));
    if (!entry) return null;
    const parsed = JSON.parse(decodeURIComponent(entry.slice(prefix.length)));
    if (
      !parsed ||
      parsed.version !== POLICY_VERSION ||
      typeof parsed.media !== 'boolean' ||
      typeof parsed.savedAt !== 'number'
    ) {
      return null;
    }
    if (Date.now() - parsed.savedAt >= SIX_MONTHS_MS) return null;
    return { media: parsed.media, version: parsed.version, savedAt: parsed.savedAt };
  } catch {
    return null;
  }
}

function writeChoice(media) {
  const payload = {
    version: POLICY_VERSION,
    media: Boolean(media),
    savedAt: Date.now(),
  };
  try {
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(payload))}; Path=/; Max-Age=${SIX_MONTHS_SECONDS}; SameSite=Lax${secure}`;
  } catch {
    /* cookies unavailable — choice will still apply for this page view */
  }
  return payload;
}

const CookieConsentContext = createContext(null);

export function CookieConsentProvider({ children }) {
  const [choice, setChoice] = useState(null);
  const [hydrated, setHydrated] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    setChoice(readChoice());
    setHydrated(true);
  }, []);

  const bannerVisible = hydrated && !choice && !settingsOpen;

  useEffect(() => {
    document.body.classList.toggle('has-cookie-banner', bannerVisible);
    return () => document.body.classList.remove('has-cookie-banner');
  }, [bannerVisible]);

  // Wire any [data-cookie-settings] button (footer and /cookies page) to open the modal.
  useEffect(() => {
    const onClick = (e) => {
      const target = e.target instanceof Element ? e.target.closest('[data-cookie-settings]') : null;
      if (!target) return;
      e.preventDefault();
      setSettingsOpen(true);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const savePreferences = useCallback(({ media }) => {
    setChoice(writeChoice(media));
    setSettingsOpen(false);
  }, []);

  const acceptAll = useCallback(() => {
    savePreferences({ media: true });
  }, [savePreferences]);

  const rejectOptional = useCallback(() => {
    savePreferences({ media: false });
  }, [savePreferences]);

  const openSettings = useCallback(() => setSettingsOpen(true), []);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);

  const value = useMemo(
    () => ({
      consent: choice,
      hydrated,
      bannerVisible,
      settingsOpen,
      acceptAll,
      rejectOptional,
      savePreferences,
      openSettings,
      closeSettings,
    }),
    [choice, hydrated, bannerVisible, settingsOpen, acceptAll, rejectOptional, savePreferences, openSettings, closeSettings]
  );

  return <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>;
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) throw new Error('useCookieConsent must be used inside CookieConsentProvider');
  return ctx;
}
