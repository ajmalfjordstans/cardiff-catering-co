'use client';

import { UK_PHONE_HINT, UK_PHONE_PATTERN, trimUkPhone } from '@/lib/phone';

// Phone field that stops at the length of a UK number (see lib/phone.js).
export default function PhoneInput({ id }) {
  function onInput(e) {
    const el = e.currentTarget;
    const next = trimUkPhone(el.value);
    if (next !== el.value) el.value = next;
    el.setCustomValidity('');
  }

  return (
    <input
      id={id}
      name="phone"
      type="tel"
      autoComplete="tel"
      pattern={UK_PHONE_PATTERN}
      title={UK_PHONE_HINT}
      onInput={onInput}
      onInvalid={(e) => e.currentTarget.setCustomValidity(e.currentTarget.validity.valueMissing ? '' : UK_PHONE_HINT)}
      required
    />
  );
}
