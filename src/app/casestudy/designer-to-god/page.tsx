import type { Metadata } from 'next';
import Image from 'next/image';
import Reveal from '@/components/Reveal';
import DesignerToGodCuriosity from '@/components/DesignerToGodCuriosity';
import DesignerToGodSurpriseAndProblem from '@/components/DesignerToGodSurpriseAndProblem';
import DesignerToGodEvidenceAndPossibility from '@/components/DesignerToGodEvidenceAndPossibility';
import DesignerToGodImagination from '@/components/DesignerToGodImagination';
import DesignerToGodClosing from '@/components/DesignerToGodClosing';

export const metadata: Metadata = {
  title: 'Designer to God | Case Study | Aashidesignz',
  description:
    'Why does the body have two kidneys and one heart? A case study in questioning the original design.',
};

const CASE_STUDY_IMAGES = {
  heroHeart: '/case-studies/designer-to-god/hero-heart.png',
} as const;

interface HeroStat {
  readonly value: string;
  readonly suffix?: string;
  readonly label: string;
}

const HERO_STATS: readonly HeroStat[] = [
  { value: '1', label: 'heart, no backup' },
  { value: '~1', suffix: '%', label: 'of heart cells renewed per year' },
  { value: '100k', label: 'beats a day' },
] as const;

export default function DesignerToGodPage() {
  return (
    <main className="box-border w-full overflow-x-clip bg-[#FAF6F2]">
      <section
        aria-label="Designer to God case study hero"
        className="relative box-border flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#745D79_0%,#94728D_50%,#B385A2_100%)] px-6 pt-28 pb-16 md:px-12 md:pt-32 md:pb-20 xl:px-[min(10.4vw,200px)]"
      >
        <div className="relative mx-auto flex w-full flex-col items-center justify-center text-center">
          <div className="relative flex w-full items-center justify-center py-10 md:py-14">
            <h1 className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-[clamp(2.5rem,6.7vw,8rem)] font-bold leading-[0.94] tracking-[0.01em] text-white">
              <span className="relative z-0 block -translate-y-4 leading-[0.89] sm:-translate-y-6 md:-translate-y-10">
                Application for the
              </span>
              <span className="relative z-20 block">position of</span>
              <span className="relative z-20 block">Designer to God</span>
            </h1>

            <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 aspect-[496/659] w-[clamp(220px,31vw,430px)] -translate-x-1/2 -translate-y-[44%]">
              <Image
                src={CASE_STUDY_IMAGES.heroHeart}
                alt="Translucent glowing anatomical heart illustration"
                width={496}
                height={659}
                quality={90}
                sizes="(min-width: 768px) 31vw, 60vw"
                priority
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          <Reveal delay={120}>
            <p className="relative z-20 mx-auto mt-12 max-w-[680px] font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1rem,1.45vw,1.35rem)] font-normal leading-[1.4] text-white/95 md:mt-16">
              Why does the body have two kidneys and one heart?
              <br className="hidden sm:inline" /> A case study in questioning the
              original design.
            </p>
          </Reveal>
        </div>
      </section>

      <section
        aria-label="Heart reliability statistics"
        className="relative z-20 -mt-7 box-border w-full rounded-t-[28px] bg-[#FAF6F2] px-6 py-10 md:-mt-9 md:rounded-t-[36px] md:px-12 md:py-12 xl:px-[min(10.4vw,200px)]"
      >
        <Reveal className="w-full">
          <div className="mx-auto grid w-full grid-cols-1 items-center gap-6 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:gap-10">
            <p className="m-0 font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-snug text-[#222026]">
              One heart, never off duty
            </p>

            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-start">
                <span className="font-[family-name:var(--font-outfit),sans-serif] text-[clamp(2rem,3vw,2.75rem)] font-normal leading-none tracking-[-0.02em] text-[#7A6B63]">
                  {stat.value}
                  {stat.suffix && (
                    <span className="text-[0.55em] font-medium">
                      {stat.suffix}
                    </span>
                  )}
                </span>
                <span className="mt-2 font-[family-name:var(--font-outfit),sans-serif] text-sm font-normal leading-snug text-[#7A6B63] md:text-[15px]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <DesignerToGodCuriosity />
      <DesignerToGodSurpriseAndProblem />
      <DesignerToGodEvidenceAndPossibility />
      <DesignerToGodImagination />
      <DesignerToGodClosing />
    </main>
  );
}
