'use client';

import { useState } from 'react';
import Reveal from '@/components/Reveal';
import ServiceSelect from '@/components/ServiceSelect';

export default function EnquiryForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          phone: data.get('phone'),
          service: data.get('service'),
          message: data.get('message'),
          copy: data.get('copy') === 'on',
          website: data.get('website'),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Something went wrong. Please try again.');
      form.reset();
      setStatus('sent');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <Reveal className="enquiry-sent" role="status">
        <h3>Thank you — your enquiry is on its way.</h3>
        <p>We&apos;ve emailed you a confirmation and will get back to you as soon as possible.</p>
        <button type="button" className="link-arrow" onClick={() => setStatus('idle')}>
          Send another enquiry
        </button>
      </Reveal>
    );
  }

  return (
    <Reveal as="form" className="enquiry" onSubmit={onSubmit} noValidate={false}>
      <div>
        <label htmlFor="name">Name *</label>
        <input id="name" name="name" type="text" autoComplete="name" maxLength={120} required />
      </div>
      <div>
        <label htmlFor="email">Email address *</label>
        <input id="email" name="email" type="email" autoComplete="email" maxLength={200} required />
      </div>
      <div>
        <label htmlFor="phone">Phone number *</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} required />
      </div>
      <ServiceSelect />
      <div>
        <label htmlFor="message">Message *</label>
        <textarea id="message" name="message" rows={6} maxLength={5000} required />
      </div>
      {/* Honeypot for bots: hidden from people and screen readers */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 500, textTransform: 'none', letterSpacing: 0 }}>
        <input type="checkbox" name="copy" style={{ width: 'auto' }} /> Send me a copy
      </label>
      {status === 'error' && (
        <p className="enquiry-error" role="alert">{error}</p>
      )}
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Submit'}
      </button>
    </Reveal>
  );
}
