'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Instrument_Serif } from 'next/font/google';
import PageContainer from '@/components/PageContainer';
import Reveal from '@/components/Reveal';
import { WORK_FAN_CARDS } from '@/constant/workFan';
import type { CSSPropertiesWithVars } from '@/types/css';

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['italic'],
  subsets: ['latin'],
  display: 'swap',
});

// Total spread transition duration in milliseconds
const SPREAD_DURATION_MS = 1100;
// Smooth deceleration curve for deck-opening spread
const SPREAD_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
// Outward stagger per ring from center card (0ms -> 70ms -> 140ms)
const SPREAD_STAGGER_MS = 70;
// Delay after heading reveal starts before cards begin spreading
const SPREAD_START_DELAY_MS = 150;
// Initial stacked scale before spreading
const SPREAD_START_SCALE = 0.9;
// IntersectionObserver threshold to trigger the one-time spread
const IN_VIEW_THRESHOLD = 0.35;

interface FanGeometry {
  readonly xUnits: number;
  readonly yUnits: number;
  readonly rotateDeg: number;
  readonly z: number;
  readonly staggerSteps: number;
}

const FAN_GEOMETRY: readonly FanGeometry[] = [
  { xUnits: -1.85, yUnits: 0.25, rotateDeg: -12, z: 1, staggerSteps: 2 },
  { xUnits: -1.0, yUnits: 0.07, rotateDeg: -5, z: 2, staggerSteps: 1 },
  { xUnits: 0, yUnits: 0, rotateDeg: 0, z: 4, staggerSteps: 0 },
  { xUnits: 1.0, yUnits: 0.07, rotateDeg: 5, z: 2, staggerSteps: 1 },
  { xUnits: 1.85, yUnits: 0.25, rotateDeg: 12, z: 1, staggerSteps: 2 },
] as const;

export default function WorkFan() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasSpread, setHasSpread] = useState(false);
  const [hasSettled, setHasSettled] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    let triggered = false;
    let settleTimer: number | null = null;
    let fallbackTimer: number | null = null;

    const triggerSpread = () => {
      if (triggered) return;
      triggered = true;
      setHasSpread(true);
      const totalWait =
        SPREAD_START_DELAY_MS + SPREAD_STAGGER_MS * 2 + SPREAD_DURATION_MS;
      settleTimer = window.setTimeout(() => {
        setHasSettled(true);
      }, totalWait);
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry && entry.isIntersecting) {
                triggerSpread();
                observer?.disconnect();
              }
            },
            { threshold: IN_VIEW_THRESHOLD }
          )
        : null;

    if (observer) {
      observer.observe(el);
    }

    fallbackTimer = window.setTimeout(() => {
      triggerSpread();
      observer?.disconnect();
    }, 3000);

    return () => {
      observer?.disconnect();
      if (settleTimer !== null) window.clearTimeout(settleTimer);
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
    };
  }, []);

  const sectionVars: CSSPropertiesWithVars = {
    '--wf-duration': `${SPREAD_DURATION_MS}ms`,
    '--wf-ease': SPREAD_EASE,
    '--wf-start-scale': String(SPREAD_START_SCALE),
    '--wf-btn-delay': `${SPREAD_START_DELAY_MS + SPREAD_STAGGER_MS * 2 + SPREAD_DURATION_MS - 400}ms`,
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Judge me by work I did for clients"
      data-spread={hasSpread ? 'on' : 'off'}
      data-settled={hasSettled ? 'on' : 'off'}
      style={sectionVars}
      className="workfan-section box-border w-full overflow-x-clip py-14 md:py-20"
    >
      <PageContainer>
        <Reveal>
          <h2 className="m-0 text-center font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.85rem,2.8vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#333943]">
            <span className="block">Judge me by work</span>
            <span
              className={`${instrumentSerif.className} block font-normal italic text-[#AC8AE5]`}
            >
              I did for clients
            </span>
          </h2>
        </Reveal>

        <div className="workfan-stage relative mx-auto mt-[28px] flex w-full max-w-[1000px] items-start justify-center">
          {WORK_FAN_CARDS.map((card, idx) => {
            const geom = FAN_GEOMETRY[idx];
            const delayMs =
              SPREAD_START_DELAY_MS + geom.staggerSteps * SPREAD_STAGGER_MS;
            const hideOnMobile = idx === 0 || idx === 4;

            const cardVars: CSSPropertiesWithVars = {
              '--wf-x': `calc(${geom.xUnits} * var(--wf-card-w))`,
              '--wf-y': `calc(${geom.yUnits} * var(--wf-card-w))`,
              '--wf-rot': `${geom.rotateDeg}deg`,
              '--wf-z': String(geom.z),
              '--wf-delay': `${delayMs}ms`,
            };

            const cardClassName = `workfan-card absolute left-1/2 top-0 aspect-[0.72] overflow-hidden bg-[#E7DAF9] shadow-[0_10px_30px_rgba(51,57,67,0.14)] block ${
              hideOnMobile ? 'hidden md:block' : ''
            }`;

            const cardImage = (
              <Image
                src={card.src}
                alt={card.alt}
                fill
                quality={85}
                sizes="(min-width: 1024px) 220px, 30vw"
                draggable={false}
                className="object-cover"
              />
            );

            if (card.external) {
              return (
                <a
                  key={card.id}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={card.alt}
                  style={cardVars}
                  className={cardClassName}
                >
                  {cardImage}
                </a>
              );
            }

            return (
              <Link
                key={card.id}
                href={card.href}
                aria-label={card.alt}
                style={cardVars}
                className={cardClassName}
              >
                {cardImage}
              </Link>
            );
          })}
        </div>

        <div className="mt-[26px] flex justify-center">
          <Link
            href="/services"
            className="workfan-cta box-border inline-flex items-center justify-center rounded-full border-0 bg-[#F0FE8C] px-7 py-3 font-[family-name:var(--font-outfit),sans-serif] text-[15px] font-medium text-[#333943] no-underline shadow-[0_4px_14px_rgba(51,57,67,0.08)] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(51,57,67,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#333943]"
          >
            See more
          </Link>
        </div>

        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: `
                .workfan-card {
                  opacity: 1 !important;
                  translate: calc(-50% + var(--wf-x, 0px)) var(--wf-y, 0px) !important;
                  rotate: var(--wf-rot, 0deg) !important;
                  scale: 1 !important;
                }
                .workfan-cta {
                  opacity: 1 !important;
                  translate: 0 0 !important;
                }
              `,
            }}
          />
        </noscript>
      </PageContainer>
    </section>
  );
}
