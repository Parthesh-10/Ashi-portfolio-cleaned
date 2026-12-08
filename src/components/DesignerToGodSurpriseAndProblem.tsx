'use client';

import React, { useState } from 'react';
import Reveal from '@/components/Reveal';
import HeartbeatCounterCard from '@/components/HeartbeatCounterCard';

export default function DesignerToGodSurpriseAndProblem() {
  const [activityMode, setActivityMode] = useState<'rest' | 'exercising'>('rest');

  const systolePercent = activityMode === 'rest' ? 33 : 52;
  const diastolePercent = 100 - systolePercent;

  return (
    <>
      {/* 2. Surprise */}
      <section
        id="surprise"
        aria-label="2. Surprise"
        className="box-border w-full bg-[#EBD5C1] px-6 py-14 md:px-12 md:py-20 xl:px-[min(10.4vw,200px)]"
      >
        <div className="mx-auto w-full">
          <Reveal>
            <span className="inline-block rounded-full border border-[#7A6B63]/45 px-4 py-1 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium text-[#4B382A] md:text-sm">
              2. Surprise
            </span>

            <h2 className="mt-5 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.75rem,3.1vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#4B382A]">
              The heart never stops. I had never really thought about that.
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left interactive beats counter card */}
            <Reveal delay={80}>
              <HeartbeatCounterCard />
            </Reveal>

            {/* Right renewal explanation + chart */}
            <Reveal delay={140}>
              <div>
                <h3 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-xl font-semibold text-[#4B382A] md:text-2xl">
                  The second surprise: it barely repairs itself
                </h3>

                <p className="mt-3 font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-relaxed text-[#4B382A]/90 md:text-base">
                  Skin heals in days and the liver can regrow. Heart muscle cells (
                  <em>cardiomyocytes</em>) are replaced at only about 1% per year at age 25,
                  falling to about 0.45% by age 75. Over a lifetime, less than half are ever
                  replaced.
                </p>

                <div className="mt-6">
                  <svg
                    viewBox="0 0 360 150"
                    className="w-full max-w-[380px] overflow-visible"
                    role="img"
                    aria-label="Heart cell renewal rate from 1% at age 25 to 0.45% at age 75"
                  >
                    <text
                      x="0"
                      y="16"
                      className="fill-[#6E5D52] text-[11px]"
                    >
                      Renewal
                    </text>

                    <line
                      x1="44"
                      y1="14"
                      x2="44"
                      y2="118"
                      stroke="#6E5D52"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    <line
                      x1="44"
                      y1="118"
                      x2="340"
                      y2="118"
                      stroke="#6E5D52"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    <line
                      x1="44"
                      y1="70"
                      x2="340"
                      y2="70"
                      stroke="#6E5D52"
                      strokeOpacity="0.25"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />

                    <polygon
                      points="54,28 318,86 318,118 54,118"
                      fill="#4B382A"
                      fillOpacity="0.1"
                    />
                    <line
                      x1="54"
                      y1="28"
                      x2="318"
                      y2="86"
                      stroke="#E2854B"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="54" cy="28" r="5" fill="#E2854B" />
                    <circle cx="318" cy="86" r="5" fill="#E2854B" />

                    <text
                      x="64"
                      y="24"
                      className="fill-[#4B382A] text-[12px] font-medium"
                    >
                      1% at 25
                    </text>
                    <text
                      x="252"
                      y="104"
                      className="fill-[#4B382A] text-[12px] font-medium"
                    >
                      0.45% at 75
                    </text>
                    <text
                      x="44"
                      y="138"
                      className="fill-[#6E5D52] text-[11px]"
                    >
                      Age 25
                    </text>
                    <text
                      x="298"
                      y="138"
                      className="fill-[#6E5D52] text-[11px]"
                    >
                      Age 75
                    </text>
                  </svg>

                  <p className="mt-4 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#6E5D52]">
                    Approximate values from carbon-14 dating studies (Bergmann et al., 2009).
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Problem */}
      <section
        id="problem"
        aria-label="3. Problem"
        className="box-border w-full bg-[#FAF6F2] px-6 py-14 md:px-12 md:py-20 xl:px-[min(10.4vw,200px)]"
      >
        <div className="mx-auto w-full">
          <Reveal>
            <span className="inline-block rounded-full border border-[#7A6B63]/45 px-4 py-1 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium text-[#4B382A] md:text-sm">
              3. Problem
            </span>

            <h2 className="mt-5 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.75rem,3.1vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#4B382A]">
              A tiny design flaw: one heart that never gets to rest
            </h2>

            <p className="mt-3 max-w-[720px] font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-relaxed text-[#6E5D52] md:text-base">
              The heart is a very strong muscle, but strength is not the same as rest. The
              question is whether it ever gets time to repair itself.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Left card: Systole vs Diastole */}
            <Reveal delay={80}>
              <div className="box-border rounded-2xl bg-white p-6 md:p-8">
                <h3 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-xl font-medium text-[#4B382A] md:text-2xl">
                  Its only rest is between beats
                </h3>

                <p className="mt-3 font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-relaxed text-[#6E5D52]">
                  The cardiac cycle has two phases.{' '}
                  <strong className="font-semibold text-[#4B382A]">Systole</strong> is the
                  squeeze. <strong className="font-semibold text-[#4B382A]">Diastole</strong>{' '}
                  is the relaxation, when the chambers refill and the heart muscle itself
                  receives most of its blood through the coronary arteries.
                </p>

                <div
                  className="mt-5 inline-flex rounded-full bg-[#E9DDD0] p-1"
                  role="group"
                  aria-label="Heart activity state"
                >
                  <button
                    type="button"
                    onClick={() => setActivityMode('rest')}
                    aria-pressed={activityMode === 'rest'}
                    className={`cursor-pointer rounded-full border-0 px-4 py-1.5 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium transition-colors duration-200 ${
                      activityMode === 'rest'
                        ? 'bg-[#E2854B] text-white'
                        : 'bg-transparent text-[#4B382A]'
                    }`}
                  >
                    At rest
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivityMode('exercising')}
                    aria-pressed={activityMode === 'exercising'}
                    className={`cursor-pointer rounded-full border-0 px-4 py-1.5 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium transition-colors duration-200 ${
                      activityMode === 'exercising'
                        ? 'bg-[#E2854B] text-white'
                        : 'bg-transparent text-[#4B382A]'
                    }`}
                  >
                    Exercising
                  </button>
                </div>

                <div className="mt-4 flex h-11 w-full overflow-hidden rounded-xl font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium text-white">
                  <div
                    className="flex items-center justify-center bg-[#E2854B] transition-[width] duration-300 motion-reduce:transition-none"
                    style={{ width: `${systolePercent}%` }}
                  >
                    Systole
                  </div>
                  <div
                    className="flex items-center justify-center bg-[#89A894] transition-[width] duration-300 motion-reduce:transition-none"
                    style={{ width: `${diastolePercent}%` }}
                  >
                    Diastole
                  </div>
                </div>

                <p className="mt-4 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#6E5D52] md:text-sm">
                  {activityMode === 'rest'
                    ? 'At rest, about two thirds of each beat is diastole. This is the only repair window.'
                    : 'During exercise, heart rate rises and diastole shrinks—leaving even less time to recover.'}
                </p>
              </div>
            </Reveal>

            {/* Right card: Why cells are not replaced */}
            <Reveal delay={140}>
              <div className="box-border rounded-2xl bg-white p-6 md:p-8">
                <h3 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-xl font-medium text-[#4B382A] md:text-2xl">
                  Why cells are not replaced
                </h3>

                <p className="mt-3 font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-relaxed text-[#6E5D52]">
                  Heart cells multiply rapidly before birth. Soon after, most exit the cell
                  cycle, and the heart grows by making existing cells larger (
                  <em>hypertrophy</em>) rather than by adding new ones.
                </p>

                <div className="mt-5">
                  <svg
                    viewBox="0 0 360 110"
                    className="w-full max-w-[380px] overflow-visible"
                    role="img"
                    aria-label="Cell division peaks in the womb and nearly stops at birth"
                  >
                    <line
                      x1="12"
                      y1="88"
                      x2="348"
                      y2="88"
                      stroke="#6E5D52"
                      strokeOpacity="0.4"
                      strokeWidth="1"
                    />
                    <line
                      x1="145"
                      y1="16"
                      x2="145"
                      y2="88"
                      stroke="#6E5D52"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M12 87 C 65 82, 102 18, 145 18 C 195 18, 250 76, 348 85"
                      fill="none"
                      stroke="#E2854B"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                    <text
                      x="20"
                      y="14"
                      className="fill-[#4B382A] text-[11px] font-medium"
                    >
                      Cell division (womb)
                    </text>
                    <text
                      x="154"
                      y="38"
                      className="fill-[#4B382A] text-[11px]"
                    >
                      Birth: division nearly stops
                    </text>
                    <text
                      x="12"
                      y="104"
                      className="fill-[#6E5D52] text-[11px]"
                    >
                      Womb
                    </text>
                    <text
                      x="306"
                      y="104"
                      className="fill-[#6E5D52] text-[11px]"
                    >
                      Lifetime
                    </text>
                  </svg>
                </div>

                <div className="mt-4 box-border rounded-xl bg-[#F7EAE1] p-4 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#4B382A] md:text-sm">
                  <strong className="font-semibold text-[#E2854B]">My hypothesis:</strong> if
                  heart cells kept dividing freely, the heart might not know when to stop
                  growing. Stopping division may be the body&apos;s way of keeping a precise,
                  working pump, at the cost of repair.
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={180}>
            <p className="mt-10 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-base font-normal leading-relaxed text-[#4B382A] md:text-lg">
              This is how a design flaw appears: the organ that keeps everything alive has the
              least ability to rebuild itself, and almost no scheduled rest.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
