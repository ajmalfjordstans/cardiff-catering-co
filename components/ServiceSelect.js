'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

export const SERVICES = [
  { value: 'event-catering', label: 'Event catering' },
  { value: 'corporate-catering', label: 'Corporate catering' },
  { value: 'private-chef-hire', label: 'Private chef hire' },
  { value: 'finger-buffet', label: 'Finger buffet' },
  { value: 'other', label: 'Something else' },
];

function Field({ preset }) {
  const [value, setValue] = useState(preset);

  // An Enquire link clicked later (same page, new ?service=) should re-select.
  useEffect(() => {
    if (preset) setValue(preset);
  }, [preset]);

  return (
    <div>
      <label htmlFor="service">I&apos;m enquiring about *</label>
      <select id="service" name="service" required value={value} onChange={(e) => setValue(e.target.value)}>
        <option value="" disabled>Choose a service</option>
        {SERVICES.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>
    </div>
  );
}

function FromQuery() {
  const service = useSearchParams().get('service');
  const preset = SERVICES.some((s) => s.value === service) ? service : '';
  return <Field preset={preset} />;
}

export default function ServiceSelect() {
  return (
    <Suspense fallback={<Field preset="" />}>
      <FromQuery />
    </Suspense>
  );
}
