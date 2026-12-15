import React, { useEffect, useRef, useState } from 'react';
import { EMAIL } from '../data/contact';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqeogppb';

type Status = 'idle' | 'sending' | 'sent' | 'error';

interface Fields {
  name: string;
  email: string;
  message: string;
}

const EMPTY: Fields = { name: '', email: '', message: '' };

function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const sentRef = useRef<HTMLParagraphElement>(null);

  // The form goes away once it's sent, so move focus to the note that
  // replaces it instead of dropping it on the page.
  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus();
  }, [status]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  const sending = status === 'sending';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error(`Formspree returned ${res.status}`);
      setFields(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <p className="form-note" ref={sentRef} tabIndex={-1} role="status">
        Sent. Thanks for writing.
      </p>
    );
  }

  return (
    // action and method make it a plain POST to Formspree when JS hasn't run
    // (the home page is prerendered); handleSubmit sends it with fetch.
    <form
      className="form"
      action={FORMSPREE_ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      aria-label="Contact form"
    >
      <div className="form-row">
        <label className="form-field">
          <span className="form-label">Name</span>
          <input
            className="form-input"
            type="text"
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={handleChange}
            required
          />
        </label>
        <label className="form-field">
          <span className="form-label">Your email</span>
          <input
            className="form-input"
            type="email"
            name="email"
            autoComplete="email"
            value={fields.email}
            onChange={handleChange}
            required
          />
        </label>
      </div>
      <label className="form-field">
        <span className="form-label">Message</span>
        <textarea
          className="form-input form-textarea"
          name="message"
          rows={5}
          value={fields.message}
          onChange={handleChange}
          required
        />
      </label>
      {/* aria-disabled, not disabled: a disabled button drops keyboard focus. */}
      <button
        type="submit"
        className="button button--primary"
        aria-disabled={sending}
      >
        {sending ? 'Sending' : 'Send message'}
      </button>
      {status === 'error' && (
        <p className="form-error" role="alert">
          That didn't send. Try again, or email me at{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      )}
    </form>
  );
}

export default ContactForm;
