'use client';

import React, { useState } from 'react';
import Reveal from '@/components/Reveal';

interface ComparisonRow {
  readonly question: string;
  readonly distributed: string;
  readonly alternating: string;
}

const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    question: 'Both hearts active',
    distributed: 'Always',
    alternating: 'Only during handover',
  },
  {
    question: 'Rest for the heart',
    distributed: 'Lower load, no full rest',
    alternating: 'Scheduled full rest',
  },
  {
    question: 'If one heart fails',
    distributed: 'Other covers at reduced capacity',
    alternating: 'Other takes over fully',
  },
  {
    question: 'Open problems',
    distributed: 'Pressure balance, lung routing',
    alternating: 'Handover, clot risk, sensing',
  },
] as const;

export default function DesignerToGodImagination() {
  const [awakeMode, setAwakeMode] = useState<'awake' | 'asleep'>('awake');

  return (
    <section
      id="imagination"
      aria-label="6. Imagination"
      className="box-border w-full bg-[#FAF6F2] px-6 py-14 md:px-12 md:py-20 xl:px-[min(10.4vw,200px)]"
    >
      <div className="mx-auto w-full">
        <Reveal>
          <span className="inline-block rounded-full border border-[#7A6B63]/45 px-4 py-1 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium text-[#4B382A] md:text-sm">
            6. Imagination
          </span>

          <h2 className="mt-5 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.75rem,3.1vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#4B382A]">
            Two ways to build a second heart
          </h2>
        </Reveal>

        {/* Proposal A */}
        <Reveal delay={80}>
          <div className="mt-8 box-border grid grid-cols-1 items-center gap-8 rounded-3xl bg-white p-6 md:p-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <h3 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-2xl font-medium tracking-[-0.01em] text-[#4B382A] md:text-[28px]">
                Proposal A. Distributed heart
              </h3>
              <p className="mt-3 font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-relaxed text-[#6E5D52] md:text-base">
                Two pumps share the work. One serves the upper body and one serves the
                lower body. Both route blood through the lungs (
                <em>pulmonary circulation</em>).
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-xs font-semibold uppercase tracking-wide text-[#4B382A] md:text-sm">
                    Advantages
                  </h4>
                  <ul className="mt-2.5 space-y-2 pl-4 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#6E5D52] list-disc md:text-sm">
                    <li>Each pump carries less load</li>
                    <li>One can sustain circulation if the other fails</li>
                    <li>Shorter routes to each region</li>
                  </ul>
                </div>

                <div>
                  <h4 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-xs font-semibold uppercase tracking-wide text-[#4B382A] md:text-sm">
                    Challenges
                  </h4>
                  <ul className="mt-2.5 space-y-2 pl-4 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#6E5D52] list-disc md:text-sm">
                    <li>Balancing two outputs and pressures</li>
                    <li>Routing both circuits through the lungs</li>
                    <li>Space and a second coronary supply</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="box-border flex items-center justify-center rounded-2xl bg-[#4A382B] p-6">
              <svg
                viewBox="0 0 340 340"
                className="w-full max-w-[340px]"
                role="img"
                aria-label="Proposal A diagram showing Heart 1 serving Head and arms and Heart 2 serving Abdomen and legs, both routing through Lungs"
              >
                {/* Animated dotted flow curves */}
                <path
                  d="M78 118 Q 120 105, 165 58"
                  fill="none"
                  stroke="#F0B995"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="dtg-dash-flow"
                />
                <path
                  d="M78 135 Q 82 175, 140 175"
                  fill="none"
                  stroke="#F0B995"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="dtg-dash-flow"
                />
                <path
                  d="M210 175 Q 258 180, 265 225"
                  fill="none"
                  stroke="#F0B995"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="dtg-dash-flow"
                />
                <path
                  d="M250 250 Q 200 265, 175 292"
                  fill="none"
                  stroke="#F0B995"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  className="dtg-dash-flow"
                />

                {/* Head and arms */}
                <rect x="115" y="24" width="110" height="36" rx="18" fill="#F0B995" />
                <text
                  x="170"
                  y="46"
                  textAnchor="middle"
                  className="fill-[#3D2E22] text-[12px] font-medium"
                >
                  Head and arms
                </text>

                {/* Heart 1 */}
                <circle cx="72" cy="118" r="34" fill="#E2854B" />
                <text
                  x="72"
                  y="122"
                  textAnchor="middle"
                  className="fill-white text-[12px] font-medium"
                >
                  Heart 1
                </text>

                {/* Lungs */}
                <rect x="122" y="154" width="96" height="42" rx="21" fill="#89A894" />
                <text
                  x="170"
                  y="179"
                  textAnchor="middle"
                  className="fill-[#233028] text-[12px] font-medium"
                >
                  Lungs
                </text>

                {/* Heart 2 */}
                <circle cx="268" cy="236" r="34" fill="#E2854B" />
                <text
                  x="268"
                  y="240"
                  textAnchor="middle"
                  className="fill-white text-[12px] font-medium"
                >
                  Heart 2
                </text>

                {/* Abdomen and legs */}
                <rect x="108" y="286" width="124" height="36" rx="18" fill="#F0B995" />
                <text
                  x="170"
                  y="308"
                  textAnchor="middle"
                  className="fill-[#3D2E22] text-[12px] font-medium"
                >
                  Abdomen and legs
                </text>
              </svg>
            </div>
          </div>
        </Reveal>

        {/* Proposal B */}
        <Reveal delay={140}>
          <div className="mt-6 box-border grid grid-cols-1 items-center gap-8 rounded-3xl bg-white p-6 md:p-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <h3 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-2xl font-medium tracking-[-0.01em] text-[#4B382A] md:text-[28px]">
                Proposal B. Alternating heart
              </h3>
              <p className="mt-3 font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-relaxed text-[#6E5D52] md:text-base">
                Two pumps take turns. The brain senses sleep and wakefulness and hands
                circulation to one heart while the other rests.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-xs font-semibold uppercase tracking-wide text-[#4B382A] md:text-sm">
                    Advantages
                  </h4>
                  <ul className="mt-2.5 space-y-2 pl-4 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#6E5D52] list-disc md:text-sm">
                    <li>Scheduled full rest for each heart</li>
                    <li>A damaged heart can be offloaded and treated</li>
                    <li>Built-in redundancy</li>
                  </ul>
                </div>

                <div>
                  <h4 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-xs font-semibold uppercase tracking-wide text-[#4B382A] md:text-sm">
                    Challenges
                  </h4>
                  <ul className="mt-2.5 space-y-2 pl-4 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#6E5D52] list-disc md:text-sm">
                    <li>Seamless handover without a pressure drop</li>
                    <li>Keeping the idle heart conditioned and clot-free</li>
                    <li>Reliable sleep, wake and emergency sensing</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="box-border flex flex-col items-center justify-center rounded-2xl bg-[#4A382B] p-6">
              <div
                className="mb-4 inline-flex rounded-full bg-[#E5D6C3] p-1"
                role="group"
                aria-label="Sleep and wakefulness state"
              >
                <button
                  type="button"
                  onClick={() => setAwakeMode('awake')}
                  aria-pressed={awakeMode === 'awake'}
                  className={`cursor-pointer rounded-full border-0 px-4 py-1 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium transition-colors duration-200 ${
                    awakeMode === 'awake'
                      ? 'bg-[#E2854B] text-white'
                      : 'bg-transparent text-[#4B382A]'
                  }`}
                >
                  Awake
                </button>
                <button
                  type="button"
                  onClick={() => setAwakeMode('asleep')}
                  aria-pressed={awakeMode === 'asleep'}
                  className={`cursor-pointer rounded-full border-0 px-4 py-1 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium transition-colors duration-200 ${
                    awakeMode === 'asleep'
                      ? 'bg-[#E2854B] text-white'
                      : 'bg-transparent text-[#4B382A]'
                  }`}
                >
                  Asleep
                </button>
              </div>

              <svg
                viewBox="0 0 340 280"
                className="w-full max-w-[340px]"
                role="img"
                aria-label="Proposal B diagram showing Brain state sensor switching circulation between Day heart and Night heart"
              >
                {/* Brain sensor lines */}
                <path
                  d="M135 50 Q 100 74, 82 108"
                  fill="none"
                  stroke="#E5D6C3"
                  strokeOpacity="0.65"
                  strokeWidth="2"
                  strokeDasharray="3 4"
                />
                <path
                  d="M205 50 Q 240 74, 258 108"
                  fill="none"
                  stroke="#E5D6C3"
                  strokeOpacity="0.65"
                  strokeWidth="2"
                  strokeDasharray="3 4"
                />

                {/* Active pumping animated dotted curve */}
                {awakeMode === 'awake' ? (
                  <path
                    d="M84 182 Q 100 220, 130 246"
                    fill="none"
                    stroke="#E2854B"
                    strokeWidth="4"
                    strokeDasharray="6 6"
                    className="dtg-dash-flow"
                  />
                ) : (
                  <path
                    d="M256 182 Q 240 220, 210 246"
                    fill="none"
                    stroke="#E2854B"
                    strokeWidth="4"
                    strokeDasharray="6 6"
                    className="dtg-dash-flow"
                  />
                )}

                {/* Brain: state sensor */}
                <rect x="102" y="14" width="136" height="36" rx="18" fill="#89A894" />
                <text
                  x="170"
                  y="36"
                  textAnchor="middle"
                  className="fill-[#233028] text-[12px] font-medium"
                >
                  Brain: state sensor
                </text>

                {/* Day heart */}
                <circle
                  cx="78"
                  cy="144"
                  r="42"
                  fill={awakeMode === 'awake' ? '#E2854B' : '#6F5B4D'}
                />
                <text
                  x="78"
                  y="148"
                  textAnchor="middle"
                  className={`text-[12px] font-medium ${
                    awakeMode === 'awake' ? 'fill-white' : 'fill-[#3D2E22]'
                  }`}
                >
                  Day heart
                </text>

                {/* Night heart */}
                <circle
                  cx="262"
                  cy="144"
                  r="42"
                  fill={awakeMode === 'asleep' ? '#E2854B' : '#6F5B4D'}
                />
                <text
                  x="262"
                  y="148"
                  textAnchor="middle"
                  className={`text-[12px] font-medium ${
                    awakeMode === 'asleep' ? 'fill-white' : 'fill-[#3D2E22]'
                  }`}
                >
                  Night heart
                </text>

                {/* Lungs and body */}
                <rect x="104" y="232" width="132" height="40" rx="20" fill="#E9DDD0" />
                <text
                  x="170"
                  y="256"
                  textAnchor="middle"
                  className="fill-[#3D2E22] text-[12px] font-medium"
                >
                  Lungs and body
                </text>
              </svg>

              <p className="mt-3 text-center font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal text-[#F0B995]">
                {awakeMode === 'awake'
                  ? 'Day heart pumping, night heart resting'
                  : 'Night heart pumping, day heart resting'}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Proposal Comparison Table */}
        <Reveal delay={180}>
          <div className="mt-10">
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left font-[family-name:var(--font-outfit),sans-serif] text-xs md:text-sm">
                <thead>
                  <tr className="bg-[#4A382B] text-white">
                    <th className="rounded-tl-2xl px-6 py-4 font-semibold">
                      Question
                    </th>
                    <th className="px-6 py-4 font-semibold">
                      A. Distributed
                    </th>
                    <th className="rounded-tr-2xl px-6 py-4 font-semibold">
                      B. Alternating
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.question}
                      className="border-b border-[#E6DDD3]"
                    >
                      <td className="px-6 py-4 font-semibold text-[#E2854B]">
                        {row.question}
                      </td>
                      <td className="px-6 py-4 font-normal text-[#4B382A]">
                        {row.distributed}
                      </td>
                      <td className="px-6 py-4 font-normal text-[#4B382A]">
                        {row.alternating}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#6E5D52] md:text-sm">
              Open questions for both: blood pressure regulation, electrical conduction
              and synchronisation, energy cost, and space in the chest.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
