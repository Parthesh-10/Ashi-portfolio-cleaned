'use client';

import React, { useState } from 'react';
import Reveal from '@/components/Reveal';

interface ApplicationRow {
  readonly label: string;
  readonly value: string;
}

const APPLICATION_ROWS: readonly ApplicationRow[] = [
  { label: 'Applicant', value: 'Aashi' },
  { label: 'Position', value: 'Junior Human Anatomy Designer' },
  { label: 'Proposal', value: 'A second heart: distributed or alternating' },
  { label: 'Status', value: 'Awaiting divine feedback' },
] as const;

export default function DesignerToGodClosing() {
  const [name, setName] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedSuggestion = suggestion.trim();
    if (!trimmedSuggestion || status === 'sending') return;

    setStatus('sending');
    try {
      await fetch('/api/find-your-fit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fields: {
            Name: name.trim() || 'Anonymous',
            Suggestion: trimmedSuggestion,
            Source: '/casestudy/designer-to-god suggestion box',
          },
        }),
      });
    } catch {
      // Keep UI non-blocking
    } finally {
      setName('');
      setSuggestion('');
      setStatus('sent');
    }
  };

  return (
    <>
      {/* 7. Reflection */}
      <section
        id="reflection"
        aria-label="7. Reflection"
        className="box-border w-full bg-[#EBD5C1] px-6 py-14 md:px-12 md:py-20 xl:px-[min(10.4vw,200px)]"
      >
        <div className="mx-auto w-full">
          <Reveal>
            <span className="inline-block rounded-full border border-[#7A6B63]/45 px-4 py-1 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium text-[#4B382A] md:text-sm">
              7. Reflection
            </span>

            <h2 className="mt-5 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.75rem,3.1vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#4B382A]">
              To build this, I would have to apply in heaven
            </h2>

            <p className="mt-3 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-relaxed text-[#4B382A]/85 md:text-base">
              I started with a question, found the surprising facts, traced the problem to
              one overworked organ, and imagined two designs. This case study is my
              application.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 max-w-[780px] box-border rounded-2xl border border-dashed border-[#7A6B63]/65 p-6 md:p-8">
              <dl className="m-0 space-y-3 font-[family-name:var(--font-outfit),sans-serif] text-sm md:text-base">
                {APPLICATION_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 sm:grid-cols-[110px_1fr] sm:gap-4"
                  >
                    <dt className="font-normal text-[#7A6B63]">{row.label}</dt>
                    <dd className="m-0 font-medium text-[#4B382A]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Coming soon */}
      <section
        aria-label="Coming soon"
        className="box-border w-full bg-[linear-gradient(90deg,#F3B387_0%,#E28047_100%)] px-6 py-14 md:px-12 md:py-20 xl:px-[min(10.4vw,200px)]"
      >
        <div className="mx-auto w-full">
          <Reveal>
            <span className="inline-block rounded-full border border-white/75 px-4 py-1 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium text-white md:text-sm">
              Coming soon
            </span>

            <h2 className="mt-5 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.75rem,3.1vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-white">
              Another solution to this problem is in the works.
            </h2>

            <p className="mt-3 font-[family-name:var(--font-outfit),sans-serif] text-base font-normal text-white/95 md:text-lg">
              Stay tuned.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Suggestion box */}
      <section
        id="suggest"
        aria-label="Suggestion box"
        className="box-border w-full bg-[#3D2E22] px-6 py-14 md:px-12 md:py-20 xl:px-[min(10.4vw,200px)]"
      >
        <div className="mx-auto w-full">
          <Reveal>
            <span className="inline-block rounded-full border border-[#F5EFE6]/45 px-4 py-1 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium text-[#F5EFE6] md:text-sm">
              Suggestion box
            </span>

            <h2 className="mt-5 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.75rem,3.1vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#F5EFE6]">
              Have a better idea?
            </h2>

            <p className="mt-2 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-relaxed text-[#F5EFE6]/80 md:text-base">
              Suggest a third design, a flaw I missed, or a fix for one of the challenges
              above.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={handleSubmit} className="mt-6 max-w-[780px] space-y-4">
              <div>
                <label htmlFor="dtg-suggestion-name" className="sr-only">
                  Your name (optional)
                </label>
                <input
                  id="dtg-suggestion-name"
                  type="text"
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name (optional)"
                  className="box-border w-full rounded-xl border-0 bg-white px-5 py-3.5 font-[family-name:var(--font-outfit),sans-serif] text-sm text-[#3D2E22] placeholder:text-[#7A6B63] focus:outline-none focus:ring-2 focus:ring-[#E2854B]"
                />
              </div>

              <div>
                <label htmlFor="dtg-suggestion-body" className="sr-only">
                  Your suggestion
                </label>
                <textarea
                  id="dtg-suggestion-body"
                  rows={5}
                  required
                  maxLength={500}
                  value={suggestion}
                  onChange={(e) => setSuggestion(e.target.value)}
                  placeholder="Your suggestion"
                  className="box-border w-full resize-y rounded-2xl border-0 bg-white px-5 py-4 font-[family-name:var(--font-outfit),sans-serif] text-sm text-[#3D2E22] placeholder:text-[#7A6B63] focus:outline-none focus:ring-2 focus:ring-[#E2854B]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="cursor-pointer rounded-full border-0 bg-[#FAF6F2] px-7 py-3 font-[family-name:var(--font-outfit),sans-serif] text-sm font-medium text-[#4B382A] transition-opacity duration-200 hover:opacity-90 disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending...' : 'Send suggestion'}
                </button>

                <span
                  role="status"
                  aria-live="polite"
                  className="font-[family-name:var(--font-outfit),sans-serif] text-xs text-[#F0B995] md:text-sm"
                >
                  {status === 'sent' && 'Thanks! Your suggestion has been noted.'}
                </span>
              </div>
            </form>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-10 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#F5EFE6]/70">
              This is an independent speculative design exploration, not a clinically
              validated medical proposal. Figures are approximate and drawn from WHO and
              published cardiology research; hypotheses are marked as mine.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
