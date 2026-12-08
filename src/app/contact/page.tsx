'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import ContactPopupTimer from '@/components/ContactPopupTimer';
import WhatsAppButton from '@/components/WhatsAppButton';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, website }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: unknown;
      } | null;

      if (res.ok && data?.ok === true) {
        setName('');
        setEmail('');
        setMessage('');
        setWebsite('');
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <ContactPopupTimer />
      <div className="contactContainer">
        <div className="formWrapper">
          <div className="contactImg">
            <Image
              src="/img/contactImg.webp"
              alt=""
              width={800}
              height={800}
              sizes="(max-width: 768px) 90vw, 400px"
            />
          </div>

          <div className="contactForm">
            <h1>Let’s Get in Touch</h1>

            <form
              id="contactForm"
              className="form"
              onSubmit={handleSubmit}
            >
              <h3>
                <label htmlFor="contact-name">Name</label>
              </h3>
              <input
                id="contact-name"
                className="name clickable"
                type="text"
                name="name"
                required
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <h3>
                <label htmlFor="contact-email">Email</label>
              </h3>
              <input
                id="contact-email"
                className="email clickable"
                type="email"
                name="email"
                required
                maxLength={200}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <h3>
                <label htmlFor="contact-message">Message</label>
              </h3>
              <textarea
                id="contact-message"
                className="message clickable"
                name="message"
                required
                maxLength={3000}
                rows={3}
                cols={20}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="sr-only"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <button
                type="submit"
                className="formSubmit clickable"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending...' : 'submit'}
              </button>

              <div
                role="status"
                aria-live="polite"
                className="mt-2 min-h-[2.25rem] text-sm leading-snug text-[#313944]"
              >
                {status === 'success' && (
                  <span>
                    Thanks! Your message has been sent. I&apos;ll get back to
                    you soon.
                  </span>
                )}
                {status === 'error' && (
                  <span>
                    Something went wrong. Please try again or email
                    contact@aashidesignz.com.
                  </span>
                )}
              </div>
            </form>
            <p>
              You can also reach me directly at{' '}
              <a href="mailto:hello.aashidesignz@gmail.com">
                hello.aashidesignz@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="spinner">
        <div className="spinnerInner"></div>
      </div>
      <WhatsAppButton />
    </>
  );
}
