'use client';

import React, { useState } from 'react';
import Reveal from '@/components/Reveal';

interface OrganCard {
  readonly id: string;
  readonly name: string;
  readonly count: string;
  readonly isSingle?: boolean;
}

const ORGAN_CARDS: readonly OrganCard[] = [
  { id: 'kidneys', name: 'Kidneys', count: '2' },
  { id: 'lungs', name: 'Lungs', count: '2' },
  { id: 'eyes', name: 'Eyes', count: '2' },
  { id: 'ears', name: 'Ears', count: '2' },
  { id: 'heart', name: 'Heart', count: '1', isSingle: true },
] as const;

interface SingleOrganComparison {
  readonly title: string;
  readonly description: string;
  readonly restPercent: number;
  readonly repairPercent: number;
  readonly highlighted?: boolean;
}

const SINGLE_ORGANS: readonly SingleOrganComparison[] = [
  {
    title: 'Liver',
    description:
      'Single organ. Can regenerate: it can regrow after part of it is removed or damaged.',
    restPercent: 84,
    repairPercent: 64,
  },
  {
    title: 'Stomach',
    description:
      'Single organ. Works in bursts around meals and rests between them. Its lining is replaced every few days.',
    restPercent: 90,
    repairPercent: 48,
  },
  {
    title: 'Heart',
    description:
      'Single organ. Beats about 100,000 times a day from before birth until death, and renews only about 1% of its cells a year.',
    restPercent: 20,
    repairPercent: 7,
    highlighted: true,
  },
] as const;

export default function DesignerToGodCuriosity() {
  const [revealedOrgans, setRevealedOrgans] = useState<Record<string, boolean>>({});

  const toggleOrgan = (id: string) => {
    setRevealedOrgans((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="curiosity"
      aria-label="1. Curiosity"
      className="box-border w-full bg-[#FAF6F2] px-6 py-14 md:px-12 md:py-20 xl:px-[min(10.4vw,200px)]"
    >
      <div className="mx-auto w-full">
        <Reveal>
          <span className="inline-block rounded-full border border-[#7A6B63]/45 px-4 py-1 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium text-[#4B382A] md:text-sm">
            1. Curiosity
          </span>

          <h2 className="mt-5 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.75rem,3.1vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#4B382A]">
            You have two kidneys and two lungs. Why only one heart?
          </h2>

          <p className="mt-3 font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-relaxed text-[#6E5D52] md:text-base">
            It started as a simple question. Tap each organ to count how many we get.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
            {ORGAN_CARDS.map((organ) => {
              const isRevealed = Boolean(revealedOrgans[organ.id]);
              return (
                <button
                  key={organ.id}
                  type="button"
                  onClick={() => toggleOrgan(organ.id)}
                  aria-pressed={isRevealed}
                  className={`box-border flex min-h-[120px] cursor-pointer flex-col items-center justify-center rounded-2xl border bg-[#FAF6F2] px-4 py-6 text-center transition-colors duration-200 md:min-h-[140px] ${
                    isRevealed && organ.isSingle
                      ? 'border-[#D97236] bg-[#FDF1E8]'
                      : isRevealed
                        ? 'border-[#89A894] bg-[#F3F8F4]'
                        : 'border-[#E6DDD3] hover:border-[#C9BCB0]'
                  }`}
                >
                  <span className="font-[family-name:var(--font-outfit),sans-serif] text-sm font-medium text-[#4B382A] md:text-base">
                    {organ.name}
                  </span>
                  {isRevealed && (
                    <span
                      className={`mt-2 font-[family-name:var(--font-outfit),sans-serif] text-2xl font-bold leading-none md:text-3xl ${
                        organ.isSingle ? 'text-[#D97236]' : 'text-[#5A7A65]'
                      }`}
                    >
                      {organ.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-14 md:mt-20">
            <h3 className="max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.5rem,2.75vw,2.35rem)] font-medium leading-[1.18] tracking-[-0.02em] text-[#4B382A]">
              But not every organ comes in pairs. Why focus on the heart?
            </h3>

            <p className="mt-3 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-relaxed text-[#6E5D52] md:text-base">
              The liver, stomach and brain are also single organs. The difference is what
              they get to do between work: rest, heal and renew. The heart is the one
              single organ that never gets to.
            </p>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {SINGLE_ORGANS.map((item) => (
              <div
                key={item.title}
                className={`box-border flex flex-col justify-between rounded-2xl bg-[#FBF6EE] p-6 shadow-[0_6px_20px_rgba(0,0,0,0.06)] md:p-7 ${
                  item.highlighted
                    ? 'border border-[#E2854B]'
                    : 'border border-transparent'
                }`}
              >
                <div>
                  <h4 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-2xl font-medium tracking-[-0.01em] text-[#4B382A] md:text-[28px]">
                    {item.title}
                  </h4>
                  <p className="mt-2 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#7A6B63] md:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-col items-center">
                  <div
                    className="flex h-36 w-full max-w-[200px] items-end justify-center gap-6 border-b border-l border-[#4B382A]/70 px-6 pb-0 pt-2"
                    aria-label={`${item.title} rest and repair comparison`}
                  >
                    <div
                      className="w-7 bg-[#E5D6C3]"
                      style={{ height: `${item.restPercent}%` }}
                      title="Rest"
                    />
                    <div
                      className="w-7 bg-[#89A894]"
                      style={{ height: `${item.repairPercent}%` }}
                      title="Repair"
                    />
                  </div>
                  <div className="mt-2 flex w-full max-w-[200px] justify-center gap-6 px-6 text-center font-[family-name:var(--font-outfit),sans-serif] text-[11px] text-[#7A6B63]">
                    <span className="w-7">Rest</span>
                    <span className="w-7">Repair</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-8 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-relaxed text-[#4B382A] md:text-base">
            <strong className="font-semibold">That is the real question.</strong> It is
            not only that the heart is single. It is that it is single, essential and
            never off duty.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
