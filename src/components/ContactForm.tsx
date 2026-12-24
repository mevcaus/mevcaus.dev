import React, { useEffect, useRef, useState } from 'react';
import { EMAIL, MAILTO } from '../data/contact';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqeogppb';

type Status = 'idle' | 'sending' | 'sent' | 'error';

// The fields are uncontrolled and read when the form is sent. The page is
// prerendered, so someone can type before React hydrates it, and that text
// is what should go out.
function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const sentRef = useRef<HTMLParagraphElement>(null);
  // Set synchronously, so a second click before React re-renders can't send
  // the message twice. The status state is for what the visitor sees.
  const inFlight = useRef(false);

  // The form goes away once it's sent, so move focus to the note that
  // replaces it instead of dropping it on the page.
  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus();
  }, [status]);

  const sending = status === 'sending';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error(`Formspree returned ${res.status}`);
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      inFlight.current = false;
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
    <>
      {/* action and method make it a plain POST to Formspree when JS hasn't
          run (the home page is prerendered); handleSubmit sends it with fetch. */}
      <form
        className="form"
        action={FORMSPREE_ENDPOINT}
        method="POST"
        onSubmit={handleSubmit}
        aria-label="Contact form"
        aria-busy={sending}
      >
        <div className="form-row">
          <label className="form-field">
            <span className="form-label">Your name</span>
            <input
              className="form-input"
              type="text"
              name="name"
              autoComplete="name"
              readOnly={sending}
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
              readOnly={sending}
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
            readOnly={sending}
            required
          />
        </label>
        {/* A honeypot. People never see it, but bots that fill every field
            fill this one, and Formspree drops any message where it isn't empty. */}
        <input type="text" name="_gotcha" hidden autoComplete="off" />
        {/* Without JS the form posts straight to Formspree, the service that
            delivers it, and the visitor finishes on Formspree's own page, so
            say so before the button, where it's read before pressing. Hidden
            once the inline script runs (controls.css); if the bundle then
            fails, the form still posts the same way. */}
        <p className="form-hint no-js-only">
          JavaScript is off, so sending will open Formspree's page to finish.
        </p>
        {/* Outlined, since the form is the second way to reach me and the
            hero's email is the page's one filled button. aria-disabled, not
            disabled: a disabled button drops keyboard focus. Both labels
            share one grid cell, so the button keeps the wider one's width in
            any font; the one not shown is hidden from screen readers too. */}
        <button
          type="submit"
          className="button"
          aria-disabled={sending}
        >
          <span className="send-labels">
            <span data-shown={!sending}>Send message</span>
            <span data-shown={sending}>Sending…</span>
          </span>
        </button>
        {status === 'error' && (
          <p className="form-error" role="alert">
            That didn't send. Try again, or email me at{' '}
            <a href={MAILTO}>{EMAIL}</a>.
          </p>
        )}
      </form>
      {/* Says the form is sending wherever focus is (Enter in a field leaves
          it there). Outside the form, since the form is aria-busy meanwhile. */}
      <p className="visually-hidden" role="status">
        {sending ? 'Sending your message.' : ''}
      </p>
    </>
  );
}

export default ContactForm;
