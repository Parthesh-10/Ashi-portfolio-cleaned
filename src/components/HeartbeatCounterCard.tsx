'use client';

import { useEffect, useRef, useState } from 'react';
import HeartbeatLine from '@/components/HeartbeatLine';
import type { CSSPropertiesWithVars } from '@/types/css';

const MIN_AGE = 0;
const MAX_AGE = 100;
const DEFAULT_AGE = 20;
const TWEEN_DURATION_MS = 450;

function computeBeats(ageYears: number): number {
  return Math.round(ageYears * 365.25 * 100000);
}

export default function HeartbeatCounterCard() {
  const [age, setAge] = useState<number>(DEFAULT_AGE);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>(() =>
    computeBeats(DEFAULT_AGE).toLocaleString('en-US')
  );

  const numberRef = useRef<HTMLDivElement>(null);
  const currentDisplayValueRef = useRef<number>(computeBeats(DEFAULT_AGE));
  const rafRef = useRef<number | null>(null);
  const liveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      if (liveTimerRef.current !== null) {
        window.clearTimeout(liveTimerRef.current);
      }
    };
  }, []);

  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextAge = Number(e.target.value);
    setAge(nextAge);

    const targetValue = computeBeats(nextAge);

    if (liveTimerRef.current !== null) {
      window.clearTimeout(liveTimerRef.current);
    }
    liveTimerRef.current = window.setTimeout(() => {
      setLiveAnnouncement(
        `${targetValue.toLocaleString('en-US')} heartbeats for age ${nextAge} ${nextAge === 1 ? 'year' : 'years'}`
      );
    }, 500);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (prefersReducedMotion) {
      currentDisplayValueRef.current = targetValue;
      if (numberRef.current) {
        numberRef.current.textContent = targetValue.toLocaleString('en-US');
      }
      return;
    }

    const startValue = currentDisplayValueRef.current;
    const delta = targetValue - startValue;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / TWEEN_DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      const nextDisplay = Math.round(startValue + delta * eased);

      currentDisplayValueRef.current = nextDisplay;
      if (numberRef.current) {
        numberRef.current.textContent = nextDisplay.toLocaleString('en-US');
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const fillPercent = ((age - MIN_AGE) / (MAX_AGE - MIN_AGE)) * 100;
  const sliderStyle: CSSPropertiesWithVars = {
    '--fill': `${fillPercent}%`,
  };

  return (
    <div className="@container box-border w-full rounded-[28px] bg-[#FAF6F2] p-6 md:p-8">
      <p className="m-0 max-w-[36ch] font-[family-name:var(--font-outfit),sans-serif] text-[0.95rem] font-light leading-snug text-[#4A4540]">
        Beats since you were born. Move the slider to your age.
      </p>

      <div
        ref={numberRef}
        className="mt-4 font-[family-name:var(--font-outfit),sans-serif] text-[15cqw] font-light leading-[1.08] tracking-[-0.02em] text-[#E2854B] whitespace-nowrap tabular-nums"
      >
        {computeBeats(DEFAULT_AGE).toLocaleString('en-US')}
      </div>

      <span className="sr-only" aria-live="polite">
        {liveAnnouncement}
      </span>

      <div className="mt-6">
        <input
          type="range"
          min={MIN_AGE}
          max={MAX_AGE}
          step={1}
          value={age}
          onChange={handleAgeChange}
          aria-label="Your age in years"
          aria-valuetext={`${age} ${age === 1 ? 'year' : 'years'}`}
          style={sliderStyle}
          className="hb-range-slider block w-full cursor-pointer"
        />
      </div>

      <p className="mt-5 mb-0 font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal text-[#4A4540]">
        Age: <strong className="font-semibold text-[#4B382A]">{age}</strong>{' '}
        {age === 1 ? 'year' : 'years'}, at about 100,000 beats a day
      </p>

      <div className="mt-4">
        <HeartbeatLine />
      </div>
    </div>
  );
}
