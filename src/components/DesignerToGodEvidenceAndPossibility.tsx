'use client';

import React, { useState } from 'react';
import Reveal from '@/components/Reveal';

interface EvidenceStat {
  readonly value: string;
  readonly description: string;
}

const EVIDENCE_STATS: readonly EvidenceStat[] = [
  {
    value: '~20M',
    description:
      'deaths a year from cardiovascular disease, roughly 1 in 3 worldwide (WHO)',
  },
  {
    value: '64M',
    description: 'people estimated to live with heart failure worldwide',
  },
  {
    value: '1B',
    description:
      'heart muscle cells can be lost in a large heart attack (myocardial infarction)',
  },
  {
    value: '1:250',
    description:
      'people may carry a genetic variant linked to cardiomyopathy (estimates vary by type)',
  },
] as const;

interface PossibilityCard {
  readonly title: string;
  readonly description: string;
}

const POSSIBILITY_CARDS: readonly PossibilityCard[] = [
  {
    title: 'Backup',
    description:
      'If one heart fails, the other keeps circulation going while the first is treated.',
  },
  {
    title: 'Rest',
    description:
      'Each heart gets time off, which could reduce wear and give repair time.',
  },
  {
    title: 'Reference in nature',
    description:
      'The octopus has three hearts: two branchial hearts for the gills and one systemic heart for the body.',
  },
] as const;

const TOTAL_CELLS = 72; // 12 x 6 grid
const INJURED_INDICES = new Set([
  16, 17, 18, 19, 27, 28, 29, 30, 31, 32, 39, 40, 41, 42, 43, 44, 52, 53, 54, 55,
]);

export default function DesignerToGodEvidenceAndPossibility() {
  const [tissueState, setTissueState] = useState<'healthy' | 'injury' | 'scar'>('healthy');
  const [dspState, setDspState] = useState<'normal' | 'variant'>('normal');

  return (
    <>
      {/* 4. Evidence */}
      <section
        id="evidence"
        aria-label="4. Evidence"
        className="box-border w-full bg-[#3D2E22] px-6 py-14 md:px-12 md:py-20 xl:px-[min(10.4vw,200px)]"
      >
        <div className="mx-auto w-full">
          <Reveal>
            <span className="inline-block rounded-full border border-[#F5EFE6]/35 px-4 py-1 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium text-[#F5EFE6] md:text-sm">
              4. Evidence
            </span>

            <h2 className="mt-5 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.75rem,3.1vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#F5EFE6]">
              What happens when heart cells are lost
            </h2>
          </Reveal>

          {/* 4 Stat cards */}
          <Reveal delay={80}>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {EVIDENCE_STATS.map((stat) => (
                <div
                  key={stat.value}
                  className="box-border rounded-2xl bg-[#4E3E31] p-6"
                >
                  <div className="font-[family-name:var(--font-outfit),sans-serif] text-[clamp(2rem,3vw,2.5rem)] font-normal leading-none tracking-[-0.02em] text-[#F0B995]">
                    {stat.value}
                  </div>
                  <p className="mt-3 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#F5EFE6]/80 md:text-sm">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* 2 Interactive diagram cards */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left: Injury becomes scar */}
            <Reveal delay={120}>
              <div className="box-border flex h-full flex-col justify-between rounded-2xl bg-[#4E3E31] p-6 md:p-8">
                <div>
                  <h3 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-xl font-medium text-[#F5EFE6] md:text-2xl">
                    Injury becomes scar
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#F5EFE6]/80 md:text-sm">
                    Lost muscle is replaced by <em>fibrosis</em>, scar tissue made by
                    cardiac fibroblasts. Scar does not contract, so the remaining muscle
                    works harder.
                  </p>

                  <div
                    className="mt-5 inline-flex rounded-full bg-[#625144] p-1"
                    role="group"
                    aria-label="Heart tissue state"
                  >
                    {(['healthy', 'injury', 'scar'] as const).map((mode) => {
                      const label =
                        mode === 'healthy'
                          ? 'Healthy'
                          : mode === 'injury'
                            ? 'Injury'
                            : 'Scar';
                      const active = tissueState === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setTissueState(mode)}
                          aria-pressed={active}
                          className={`cursor-pointer rounded-full border-0 px-4 py-1.5 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium transition-colors duration-200 ${
                            active
                              ? 'bg-[#E2854B] text-white'
                              : 'bg-transparent text-[#F5EFE6]/85'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="mt-6 grid grid-cols-12 gap-1.5"
                  role="img"
                  aria-label={`Grid of heart cells in ${tissueState} state`}
                >
                  {Array.from({ length: TOTAL_CELLS }, (_, idx) => {
                    const isAffected = INJURED_INDICES.has(idx);
                    let cellColor = 'bg-[#E2854B]';
                    if (tissueState === 'injury' && isAffected) {
                      cellColor = 'bg-[#C44D34]';
                    } else if (tissueState === 'scar' && isAffected) {
                      cellColor = 'bg-[#9E9187]';
                    }
                    return (
                      <span
                        key={idx}
                        className={`aspect-square w-full rounded-full transition-colors duration-300 motion-reduce:transition-none ${cellColor}`}
                      />
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Right: Desmoplakin */}
            <Reveal delay={160}>
              <div className="box-border flex h-full flex-col justify-between rounded-2xl bg-[#4E3E31] p-6 md:p-8">
                <div>
                  <h3 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-xl font-medium text-[#F5EFE6] md:text-2xl">
                    Desmoplakin: the rivet between cells
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#F5EFE6]/80 md:text-sm">
                    Desmosomes anchor neighbouring heart cells so they can pull together
                    without tearing apart. Desmoplakin (DSP) is a key protein in them. A
                    faulty DSP can let cells detach under load, causing inflammation,
                    scarring and rhythm problems.
                  </p>

                  <div
                    className="mt-5 inline-flex rounded-full bg-[#625144] p-1"
                    role="group"
                    aria-label="Desmoplakin state"
                  >
                    <button
                      type="button"
                      onClick={() => setDspState('normal')}
                      aria-pressed={dspState === 'normal'}
                      className={`cursor-pointer rounded-full border-0 px-4 py-1.5 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium transition-colors duration-200 ${
                        dspState === 'normal'
                          ? 'bg-[#E2854B] text-white'
                          : 'bg-transparent text-[#F5EFE6]/85'
                      }`}
                    >
                      Normal DSP
                    </button>
                    <button
                      type="button"
                      onClick={() => setDspState('variant')}
                      aria-pressed={dspState === 'variant'}
                      className={`cursor-pointer rounded-full border-0 px-4 py-1.5 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium transition-colors duration-200 ${
                        dspState === 'variant'
                          ? 'bg-[#E2854B] text-white'
                          : 'bg-transparent text-[#F5EFE6]/85'
                      }`}
                    >
                      DSP variant under load
                    </button>
                  </div>
                </div>

                <div
                  className={`mt-8 flex items-center justify-center transition-all duration-300 motion-reduce:transition-none ${
                    dspState === 'variant' ? 'gap-6 sm:gap-10' : 'gap-0'
                  }`}
                  role="img"
                  aria-label={
                    dspState === 'normal'
                      ? 'Cell A and Cell B securely anchored by normal DSP rivets'
                      : 'Cell A and Cell B detaching under load due to faulty DSP'
                  }
                >
                  <div className="flex h-24 w-36 items-center justify-center rounded-2xl bg-[#E2854B] font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium text-white sm:w-40">
                    Cell A
                  </div>

                  <div
                    className={`flex flex-col gap-2 transition-all duration-300 motion-reduce:transition-none ${
                      dspState === 'variant' ? 'opacity-45' : '-mx-2 z-10'
                    }`}
                    aria-hidden="true"
                  >
                    {[0, 1, 2, 3].map((rivet) => (
                      <span
                        key={rivet}
                        className={`block h-2.5 rounded-full border border-[#3D2E22] bg-white transition-all duration-300 motion-reduce:transition-none ${
                          dspState === 'variant' ? 'w-3' : 'w-6'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex h-24 w-36 items-center justify-center rounded-2xl bg-[#F3C29F] font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium text-[#3D2E22] sm:w-40">
                    Cell B
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Bottom callout */}
          <Reveal delay={200}>
            <div className="mt-6 box-border rounded-2xl bg-[#5A3F2B] p-5 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#F5EFE6]/90 md:p-6 md:text-sm">
              <strong className="font-semibold text-[#E2854B]">Why rest may matter.</strong>{' '}
              In several conditions the heart can recover when its workload drops. In{' '}
              <strong className="font-semibold text-[#F5EFE6]">
                tachycardia-induced cardiomyopathy
              </strong>
              , controlling a too-fast rate can restore function.{' '}
              <strong className="font-semibold text-[#F5EFE6]">Takotsubo</strong> and many
              cases of{' '}
              <strong className="font-semibold text-[#F5EFE6]">
                peripartum cardiomyopathy
              </strong>{' '}
              often improve over weeks or months. In some patients, a mechanical pump
              (LVAD) unloads the heart enough for{' '}
              <strong className="font-semibold text-[#F5EFE6]">reverse remodelling</strong>.
              This is not true of every disease, and genetic forms such as DSP
              cardiomyopathy may not reverse. My hypothesis is that, for many, more rest
              would give healing a chance.
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Possibility */}
      <section
        id="possibility"
        aria-label="5. Possibility"
        className="box-border w-full bg-[#EBD5C1] px-6 py-14 md:px-12 md:py-20 xl:px-[min(10.4vw,200px)]"
      >
        <div className="mx-auto w-full">
          <Reveal>
            <span className="inline-block rounded-full border border-[#7A6B63]/45 px-4 py-1 font-[family-name:var(--font-outfit),sans-serif] text-xs font-medium text-[#4B382A] md:text-sm">
              5. Possibility
            </span>

            <h2 className="mt-5 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.75rem,3.1vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#4B382A]">
              People live well on one kidney. So why not two hearts?
            </h2>

            <p className="mt-3 max-w-[780px] font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-relaxed text-[#4B382A]/85 md:text-base">
              If one kidney fails, the other keeps the body going. A second heart would
              work the same way: a backup, and a chance for the first one to rest and
              heal.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
              {POSSIBILITY_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="box-border rounded-2xl bg-white p-6 md:p-7"
                >
                  <h3 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-lg font-semibold text-[#4B382A]">
                    {card.title}
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-outfit),sans-serif] text-xs font-normal leading-relaxed text-[#6E5D52] md:text-sm">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
