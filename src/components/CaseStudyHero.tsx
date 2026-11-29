'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Instrument_Serif } from 'next/font/google';
import PageContainer from '@/components/PageContainer';
import Reveal from '@/components/Reveal';

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['italic'],
  subsets: ['latin'],
  display: 'swap',
});

export interface CaseStudyStat {
  readonly value: string;
  readonly caption: string;
}

export interface CaseStudySlide {
  readonly src: string;
  readonly alt: string;
}

const HERO_STATS: readonly CaseStudyStat[] = [
  { value: '32+', caption: 'clients acquired' },
  { value: '1 yr', caption: 'of constant tweaks, rounds and rewrites' },
  { value: '8', caption: 'slides, one decision-making journey' },
] as const;

const HERO_SLIDES: readonly CaseStudySlide[] = [
  {
    src: '/casestudy/pitch-deck/slide-01.webp',
    alt: 'Pitch deck slide 1: Lead Generation System for XYZ',
  },
  {
    src: '/casestudy/pitch-deck/slide-02.webp',
    alt: 'Pitch deck slide 2: Profile Audit',
  },
  {
    src: '/casestudy/pitch-deck/slide-03.webp',
    alt: 'Pitch deck slide 3: What are we Offering',
  },
  {
    src: '/casestudy/pitch-deck/slide-04.webp',
    alt: 'Pitch deck slide 4: Your first 90 days',
  },
  {
    src: '/casestudy/pitch-deck/slide-05.webp',
    alt: 'Pitch deck slide 5: Month one Plan',
  },
  {
    src: '/casestudy/pitch-deck/slide-06.webp',
    alt: 'Pitch deck slide 6: Why choose us',
  },
  {
    src: '/casestudy/pitch-deck/slide-07.webp',
    alt: 'Pitch deck slide 7: How we work',
  },
  {
    src: '/casestudy/pitch-deck/slide-08.webp',
    alt: 'Pitch deck slide 8: Let’s turn your business into a brand',
  },
] as const;

export default function CaseStudyHero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const hasMultipleSlides = HERO_SLIDES.length > 1;
  const activeSlide = HERO_SLIDES[slideIndex] ?? HERO_SLIDES[0];

  const handleNext = () => {
    if (!hasMultipleSlides) return;
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <PageContainer as="section" className="box-border pt-28 pb-16 md:pt-36 md:pb-20">
      <Reveal delay={0}>
        <div className="inline-flex items-center rounded-full border border-[#313944] px-3.5 py-1">
          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#313944]">
            CASE STUDY · SALES DESIGN
          </span>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <h1 className="mt-6 max-w-[1100px] text-[clamp(2.25rem,6vw,5.5rem)] font-bold leading-[1.02] tracking-tight text-[#2D2F44] max-lg:text-balance">
          The pitch deck that
          <br />
          closed{' '}
          <span
            className={`${instrumentSerif.className} italic font-normal text-[#B388EB]`}
          >
            32+ clients.
          </span>
        </h1>
      </Reveal>

      <Reveal delay={240}>
        <p className="mt-5 max-w-[900px] text-sm md:text-base leading-relaxed text-[#65696E]">
          One year. Eight slides. A sales pitch, translated into a visual one, for
          business owners who never wanted a lecture on digital marketing.
        </p>
      </Reveal>

      <Reveal delay={360}>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.value}
              className="box-border rounded-[22px] border border-[#313944] bg-white p-5 flex flex-col justify-center"
            >
              <p className="text-3xl md:text-4xl font-bold leading-none text-[#2D2F44]">
                {stat.value}
              </p>
              <p className="mt-2 text-xs leading-snug text-[#65696E]">{stat.caption}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={480}>
        <div className="mt-6 box-border w-full rounded-2xl md:rounded-3xl border border-[#2D2F44] bg-white shadow-[6px_6px_0_0_#2D2F44] overflow-hidden">
          <div
            className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[#2D2F44]/15 bg-white"
            aria-hidden="true"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#B388EB]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#EAF77F]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2D2F44]" />
          </div>

          <div className="relative aspect-video w-full bg-[#E7DAF9] overflow-hidden">
            <Image
              src={activeSlide.src}
              alt={activeSlide.alt}
              fill
              priority
              quality={85}
              sizes="(min-width: 1024px) 80vw, 100vw"
              className="object-cover"
            />
            <button
              type="button"
              onClick={handleNext}
              disabled={!hasMultipleSlides}
              aria-label="Next slide"
              className="absolute bottom-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#2D2F44] bg-[#EAF77F] text-[#2D2F44] p-0 cursor-pointer disabled:opacity-60 disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B388EB] transition-transform hover:scale-105 motion-reduce:transition-none"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </Reveal>
    </PageContainer>
  );
}
