import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PageContainer from '@/components/PageContainer';
import Reveal from '@/components/Reveal';

interface SectionNavItem {
  readonly num: string;
  readonly label: string;
  readonly href: string;
}

interface ContextCardItem {
  readonly title: string;
  readonly body: string;
}

const SECTION_NAV_ITEMS: readonly SectionNavItem[] = [
  { num: '01', label: 'Context', href: '#context' },
  { num: '02', label: 'Outcome', href: '#outcome' },
  { num: '03', label: 'Key stages', href: '#key-stages' },
  { num: '04', label: 'Final design', href: '#final-design' },
  { num: '05', label: 'Impact', href: '#impact' },
  { num: '06', label: 'Learnings & next steps', href: '#learnings' },
  { num: '07', label: 'Contact', href: '#contact' },
] as const;

const CONTEXT_CARDS: readonly ContextCardItem[] = [
  {
    title: 'The goal',
    body: 'Digitalise the new identity. Take our systems and strategies from offline marketing to online marketing.',
  },
  {
    title: 'The catch',
    body: 'An identity that looks great on a hoarding can disappear in a feed. It had to work at thumbnail size, on any background.',
  },
  {
    title: 'The brief to myself',
    body: 'One mark you can spot mid-scroll. Simple enough to run everywhere, warm enough to remember.',
  },
] as const;

const CONTEXT_IMAGE: {
  readonly src: string;
  readonly alt: string;
} = {
  src: '/case-studies/dot-visible/context.jpg',
  alt: 'Dot Visible poster mockup on a brick wall',
} as const;

interface KeyStageItem {
  readonly num: number;
  readonly title: string;
  readonly psychology: string;
  readonly strategy: string;
  readonly carded: boolean;
  readonly visualSide: 'left' | 'right';
}

const KEY_STAGES: readonly KeyStageItem[] = [
  {
    num: 1,
    title: 'Say it with a dot.',
    psychology:
      "A visual pun is quick to get and fun to retell. What's easy to decode is easy to remember.",
    strategy:
      'The name and the logo carry one idea, so every touchpoint repeats it for free.',
    carded: true,
    visualSide: 'left',
  },
  {
    num: 2,
    title: 'Keep it round.',
    psychology:
      'Circles feel friendly and complete. No sharp corners, so the brand feels approachable.',
    strategy:
      'A circle crops cleanly into avatars, stickers and app icons, exactly where online lives.',
    carded: true,
    visualSide: 'right',
  },
  {
    num: 3,
    title: 'Flat dot to ball.',
    psychology:
      "Depth reads as real and a little premium. A ball feels like it's about to move, and moving things get noticed.",
    strategy:
      'Plain solid dots look like punctuation. The gradient makes it a character you can animate later.',
    carded: false,
    visualSide: 'left',
  },
  {
    num: 4,
    title: 'No single color. On purpose.',
    psychology:
      "Warm oranges say energy and confidence. A hit of purple adds depth, so we don't look like every other orange brand.",
    strategy:
      'A gradient adapts to any screen, post or banner. One system, endless layouts.',
    carded: true,
    visualSide: 'right',
  },
  {
    num: 5,
    title: 'Two fonts, zero fuss.',
    psychology:
      'Round, bold shapes echo the ball and feel friendly. Clean body text feels honest.',
    strategy:
      "Both stay legible at small sizes on phones, which is where we're headed.",
    carded: false,
    visualSide: 'left',
  },
  {
    num: 6,
    title: 'Sound like it looks.',
    psychology:
      'People trust brands that sound the same everywhere. Short, plain words feel honest.',
    strategy:
      'One voice means any teammate can write a post that still sounds like us.',
    carded: false,
    visualSide: 'right',
  },
] as const;

const OUTCOME_CARDS: readonly ContextCardItem[] = [
  {
    title: 'A logo with a joke in it',
    body: '“Dot” became an actual dot. Name and mark are the same idea.',
  },
  {
    title: 'A system, not a color',
    body: 'The gradient is the brand color. The rest of the palette comes from its stops.',
  },
  {
    title: 'Digital-ready',
    body: 'Works as a wordmark, a logomark, an avatar, a favicon and a sticker.',
  },
] as const;

interface ConceptCard {
  readonly id: string;
  readonly label: string;
  readonly note: string;
  readonly highlight?: boolean;
}

const CONCEPT_EXPLORATIONS: readonly ConceptCard[] = [
  { id: 'flat-dot', label: 'flat dot:', note: 'too punctuation' },
  { id: 'ring', label: 'ring:', note: 'looks like a button' },
  { id: 'full-stop', label: 'visible.full stop:', note: 'tiny online' },
  { id: 'vdot', label: 'Vdot + V:', note: 'our logomark!' },
  { id: 'dot-trail', label: 'dot trail:', note: 'too busy' },
  { id: 'final', label: 'final concept!', note: '', highlight: true },
] as const;

const FINAL_MOCKUP_SLOTS = [
  'tote bag / merch',
  'social post',
  'website / digital ad',
] as const;

const IMPACT_STATS = [
  {
    id: 'system',
    metric: '1',
    title: 'system, everywhere',
    body: 'Same dot, gradient and voice on print and on screen.',
  },
  {
    id: 'layouts',
    metric: '∞',
    title: 'layouts',
    body: 'A gradient adapts to any size, post or banner.',
  },
  {
    id: 'spot',
    metric: 'orb',
    title: 'spot it mid-scroll',
    body: 'A glowing ball stands out in a busy feed.',
  },
] as const;

const LEARNED_ITEMS = [
  'Small ideas carry the most. One dot, a few colors, a reason for each, beat a hundred clever tricks.',
  'Design for the smallest screen first. If it works as an avatar, it works everywhere.',
  'If a joke explains itself in half a second, keep it.',
] as const;

const NEXT_UP_ITEMS = [
  {
    title: 'Make the ball move',
    body: 'Bounce, load, glow. Motion for the online world.',
  },
  {
    title: 'Social templates',
    body: 'Ready-made posts so the system is easy for the whole team.',
  },
  {
    title: 'Take it online, fully',
    body: 'Move our offline systems and strategies onto digital channels.',
  },
] as const;

function ConceptPreview({ id }: { readonly id: string }) {
  switch (id) {
    case 'flat-dot':
      return <span className="h-9 w-9 rounded-full bg-[#F48A3C]" />;
    case 'ring':
      return (
        <span className="h-9 w-9 rounded-full border-4 border-[#F48A3C]" />
      );
    case 'full-stop':
      return (
        <span className="font-[family-name:var(--font-outfit),sans-serif] text-lg font-bold tracking-tight text-[#111111]">
          visible.
        </span>
      );
    case 'vdot':
      return (
        <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#111111] font-[family-name:var(--font-outfit),sans-serif] text-xl font-bold text-white">
          V
          <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFBC5A,#E4572E,#4B1A5E)]" />
        </div>
      );
    case 'dot-trail':
      return (
        <div className="flex items-center gap-1.5">
          {(['h-6 w-6', 'h-5 w-5', 'h-4 w-4', 'h-3 w-3', 'h-2 w-2'] as const).map(
            (size) => (
              <span
                key={size}
                className={`${size} rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFBC5A,#E4572E,#4B1A5E)]`}
              />
            ),
          )}
        </div>
      );
    case 'final':
    default:
      return (
        <span className="h-12 w-12 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFBC5A_0%,#E4572E_58%,#4B1A5E_100%)] shadow-md" />
      );
  }
}

const SWATCHES = [
  { name: 'Yellow', hex: '#FFBC5A' },
  { name: 'Orange', hex: '#F48A3C' },
  { name: 'Maroon', hex: '#B32A05' },
  { name: 'Purple', hex: '#2E1259' },
] as const;

const VOICE_PILLS = [
  { label: 'Confident', className: 'bg-[#111111] text-white' },
  { label: 'Resourceful', className: 'bg-[#F48A3C] text-[#111111]' },
  { label: 'Straightforward', className: 'bg-[#B32A05] text-white' },
] as const;

function StageVisual({ num }: { readonly num: number }) {
  switch (num) {
    case 1:
      return (
        <div className="box-border flex h-full min-h-[220px] w-full items-center justify-center bg-[#FDE9CE] p-6">
          <div className="box-border w-full max-w-[340px] rounded-xl border border-[#E6D9C5] bg-[#FAF6EE] p-4 shadow-sm">
            <div className="flex items-center justify-between text-[10px] text-[#5A5268]">
              <span className="italic">Dot Visible</span>
              <span>early mark explorations</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3 text-center font-[family-name:var(--font-outfit),sans-serif] font-bold text-[#1A1625]">
              <div className="flex items-center justify-center gap-1 rounded-lg border border-dashed border-[#D8CBB8] py-2 text-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1A1625]" />
                <span>visible</span>
              </div>
              <div className="flex items-center justify-center gap-1 rounded-lg border border-dashed border-[#D8CBB8] py-2 text-sm">
                <span className="h-3.5 w-3.5 rounded-full border-2 border-[#1A1625]" />
                <span>visible</span>
              </div>
              <div className="flex items-center justify-center gap-1 rounded-lg border border-dashed border-[#D8CBB8] py-2 text-sm">
                <span className="h-2 w-2 rounded-full bg-[#E8893A]" />
                <span>visible</span>
              </div>
              <div className="flex items-center justify-center gap-1 rounded-lg border border-dashed border-[#D8CBB8] py-2 text-xs">
                <span className="h-3 w-3 rounded-full bg-[#1A1625] opacity-70" />
                <span>dot visible</span>
              </div>
              <div className="flex items-center justify-center gap-1 rounded-lg border border-[#E8893A] bg-[#FDE9CE]/60 py-2 text-sm">
                <span className="h-3 w-3 rounded-full bg-[linear-gradient(135deg,#F6B04F,#E4572E,#4B1A5E)]" />
                <span>visible</span>
              </div>
              <div className="flex items-center justify-center gap-1 rounded-lg border border-dashed border-[#D8CBB8] py-2 text-sm">
                <span className="h-3 w-1.5 rounded-l-full bg-[#1A1625]" />
                <span>visible</span>
              </div>
            </div>
          </div>
        </div>
      );
    case 2:
      return (
        <div className="box-border flex h-full min-h-[220px] w-full items-center justify-center bg-[#FDE9CE] p-6">
          <div className="box-border flex h-44 w-44 items-center justify-center rounded-xl border border-[#E6D9C5] bg-white p-4">
            <svg
              viewBox="0 0 120 120"
              className="h-full w-full"
              aria-hidden="true"
            >
              <line x1="60" y1="6" x2="60" y2="114" stroke="#E6D9C5" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="6" y1="60" x2="114" y2="60" stroke="#E6D9C5" strokeWidth="1" strokeDasharray="3 3" />
              <rect x="26" y="26" width="68" height="68" fill="none" stroke="#F48A3C" strokeWidth="0.75" strokeOpacity="0.45" />
              <circle cx="60" cy="60" r="34" fill="#FDE9CE" stroke="#E8893A" strokeWidth="1.5" />
              <line x1="60" y1="60" x2="84" y2="36" stroke="#E8893A" strokeWidth="1" strokeDasharray="2 2" />
              <circle cx="60" cy="60" r="2" fill="#E8893A" />
            </svg>
          </div>
        </div>
      );
    case 3:
      return (
        <div className="box-border flex h-full min-h-[220px] w-full flex-col justify-between rounded-2xl bg-[#FDE9CE] p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-[family-name:var(--font-outfit),sans-serif] text-xl font-bold leading-tight text-[#1A1625]">
                From Dot to
                <br />
                <span className="text-[#E8893A]">Dimension</span>
              </p>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#5A5268]">
                The Visible Orb · A Transformation in 3 Steps
              </p>
            </div>
            <span className="font-[family-name:var(--font-outfit),sans-serif] text-xs font-bold text-[#1A1625]">
              <span className="text-[#E8893A]">●</span>visible
            </span>
          </div>

          <div className="mt-6 grid grid-cols-3 items-center gap-3 text-center">
            <div className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#5A5268] text-xs text-[#5A5268]">
                +
              </div>
              <span className="mt-2 font-[family-name:var(--font-outfit),sans-serif] text-xs font-bold text-[#1A1625]">
                01
              </span>
              <span className="text-[10px] font-medium text-[#5A5268]">
                The Sketch
              </span>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-[#E8893A]" />
              <span className="mt-2 font-[family-name:var(--font-outfit),sans-serif] text-xs font-bold text-[#1A1625]">
                02
              </span>
              <span className="text-[10px] font-medium text-[#5A5268]">
                The Solid
              </span>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-20 w-20 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFBC5A_0%,#E4572E_55%,#4B1A5E_100%)] shadow-md" />
              <span className="mt-2 font-[family-name:var(--font-outfit),sans-serif] text-xs font-bold text-[#1A1625]">
                03
              </span>
              <span className="text-[10px] font-medium text-[#5A5268]">
                The Dimension
              </span>
            </div>
          </div>
        </div>
      );
    case 4:
      return (
        <div className="box-border flex h-full min-h-[220px] w-full flex-col justify-center bg-[#FDE9CE] p-6">
          <div className="h-14 w-full rounded-xl bg-[linear-gradient(90deg,#FFBC5A_0%,#F48A3C_35%,#B32A05_68%,#2E1259_100%)]" />
          <p className="mt-3 text-xs font-semibold text-[#1A1625]">
            Gradient primary
          </p>
          <div className="mt-3 grid grid-cols-4 gap-3 text-center">
            {SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center">
                <span
                  className="h-10 w-10 rounded-full"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="mt-1.5 text-[11px] font-semibold text-[#1A1625]">
                  {swatch.name}
                </span>
                <span className="text-[10px] text-[#5A5268]">{swatch.hex}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case 5:
      return (
        <div className="box-border flex h-full min-h-[180px] w-full flex-col items-center justify-center p-6">
          <div className="flex items-baseline gap-4">
            <span className="font-[family-name:var(--font-outfit),sans-serif] text-6xl font-bold tracking-tight text-[#111111]">
              Aa
            </span>
            <span className="font-[family-name:var(--font-instrument-sans),sans-serif] text-6xl font-medium tracking-tight text-[#F48A3C]">
              Aa
            </span>
          </div>
          <p className="mt-2 text-xs font-semibold text-[#1A1625]">
            Outfit + Poppins
          </p>
        </div>
      );
    case 6:
    default:
      return (
        <div className="box-border flex h-full min-h-[200px] w-full flex-col items-center justify-center gap-2.5 rounded-2xl bg-[#FDE9CE] p-6">
          {VOICE_PILLS.map((pill) => (
            <span
              key={pill.label}
              className={`inline-flex items-center justify-center rounded-full px-6 py-2 font-[family-name:var(--font-outfit),sans-serif] text-base font-bold ${pill.className}`}
            >
              {pill.label}
            </span>
          ))}
        </div>
      );
  }
}

export default function DotVisibleCaseStudy() {
  return (
    <div className="min-h-screen bg-[#FDF7EC] text-[#1A1625] font-[family-name:var(--font-instrument-sans),sans-serif]">
      {/* 1. HERO */}
      <PageContainer
        as="section"
        className="relative isolate box-border flex flex-col items-center text-center pt-28 pb-12 md:pt-36 md:pb-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[70%] md:w-[40%] max-w-[460px] -translate-x-[45%] -translate-y-[58%] rounded-full bg-[linear-gradient(180deg,#F6B04F_0%,#E4572E_52%,#4B1A5E_100%)] opacity-90"
        />

        <Reveal delay={0}>
          <h1 className="font-[family-name:var(--font-outfit),sans-serif] font-bold leading-[0.95] tracking-tight text-[#1A1625] text-[clamp(2.5rem,8vw,6.5rem)]">
            A dot that does a
            <br />
            lot more than
            <br />
            “end a sentence”
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-8 flex flex-col items-center">
            <div className="box-border max-w-[26rem] rounded-2xl border border-[#E6D9C5] bg-[#F5EBDC] px-5 py-4 text-left">
              <p className="text-sm leading-relaxed text-[#5A5268]">
                How a full stop became a brand, and how that brand packed its
                bags and moved from offline to online.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#context"
                className="box-border inline-flex items-center justify-center rounded-full border border-[#111111] bg-[#E8893A] px-5 py-2.5 text-sm font-semibold text-[#111111] shadow-[3px_3px_0_#111] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
              >
                Start the story
              </Link>
              <Link
                href="#final-design"
                className="box-border inline-flex items-center justify-center rounded-full border border-[#111111] bg-[#1A1625] px-5 py-2.5 text-sm font-semibold text-white shadow-[3px_3px_0_#E8893A] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
              >
                Skip to the logo
              </Link>
            </div>
          </div>
        </Reveal>
      </PageContainer>

      {/* 2. SECTION NAV PILL */}
      <PageContainer
        as="nav"
        aria-label="Case study sections"
        className="sticky top-[calc(var(--navbar-h,66px)-8px)] md:top-[calc(var(--navbar-h,66px)-2px)] lg:top-[calc(var(--navbar-h,66px)+8px)] z-40 box-border py-4"
      >
        <Reveal delay={200}>
          <ul className="box-border m-0 flex list-none items-center justify-between gap-4 overflow-x-auto whitespace-nowrap rounded-full border border-[#E6D9C5] bg-white px-4 py-2.5 md:px-6 md:py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SECTION_NAV_ITEMS.map((item) => (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  className="inline-flex items-center text-xs md:text-sm font-medium text-[#1A1625] hover:text-[#E8893A] transition-colors motion-reduce:transition-none"
                >
                  <span className="mr-1.5 font-bold text-[#E8893A]">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </PageContainer>

      {/* 3. SECTION 01: CONTEXT */}
      <PageContainer
        as="section"
        id="context"
        className="box-border scroll-mt-36 lg:scroll-mt-40 py-12 md:py-16"
      >
        <Reveal delay={0}>
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-[#E8893A]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8893A]">
              01 CONTEXT
            </span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h2 className="mt-3 font-[family-name:var(--font-outfit),sans-serif] font-bold leading-[1.05] tracking-tight text-[#1A1625] text-[clamp(2.25rem,5vw,3.5rem)]">
            Context
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-4 max-w-[36rem] text-sm md:text-base leading-relaxed text-[#5A5268]">
            Dot Visible helps brands get seen, from cinema screens to digital.
            Its home turf was{' '}
            <strong className="font-bold text-[#1A1625]">offline</strong>. The
            goal: bring everything online.
          </p>
        </Reveal>

        <Reveal delay={280}>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CONTEXT_CARDS.map((card) => (
              <div
                key={card.title}
                className="box-border flex flex-col gap-3 rounded-3xl border border-[#E6D9C5] bg-white p-6"
              >
                <span
                  aria-hidden="true"
                  className="h-5 w-5 rounded-full bg-[linear-gradient(135deg,#F6B04F_0%,#E4572E_60%,#4B1A5E_100%)]"
                />
                <h3 className="font-[family-name:var(--font-outfit),sans-serif] text-lg font-bold text-[#1A1625]">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5A5268]">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={360}>
          <div className="mt-8 relative w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden rounded-[2rem] bg-[#F3E9D8]">
            <Image
              src={CONTEXT_IMAGE.src}
              alt={CONTEXT_IMAGE.alt}
              fill
              quality={85}
              sizes="(min-width: 1280px) 1134px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </PageContainer>

      {/* 4. SECTION 02: OUTCOME */}
      <section
        id="outcome"
        className="scroll-mt-36 lg:scroll-mt-40 bg-[#07060B] py-14 md:py-20 text-white"
      >
        <PageContainer className="box-border">
          <Reveal delay={0}>
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFBC5A_0%,#E4572E_60%,#4B1A5E_100%)]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8893A]">
                02 OUTCOME
              </span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="mt-4 font-[family-name:var(--font-outfit),sans-serif] font-bold leading-[1.05] tracking-tight text-white text-[clamp(2.25rem,5vw,3.5rem)]">
              One dot.
              <br />
              One wordmark.
              <br />
              One gradient.
            </h2>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {OUTCOME_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="box-border flex flex-col gap-3 rounded-2xl border border-[#32145E]/70 bg-[#190A33] p-6"
                >
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFBC5A_0%,#E4572E_60%,#4B1A5E_100%)]"
                  />
                  <h3 className="font-[family-name:var(--font-outfit),sans-serif] text-base font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-white/70">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </PageContainer>
      </section>

      {/* 5. SECTION 03: KEY STAGES */}
      <PageContainer
        as="section"
        id="key-stages"
        className="box-border scroll-mt-36 lg:scroll-mt-40 border-t border-[#E6D9C5]/70 py-12 md:py-16"
      >
        <Reveal delay={0}>
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-[#E8893A]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8893A]">
              03 KEY STAGES
            </span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mt-3 font-[family-name:var(--font-outfit),sans-serif] font-bold leading-[1.05] tracking-tight text-[#1A1625] text-[clamp(2.25rem,5vw,3.5rem)]">
            Key stages
          </h2>
        </Reveal>

        <Reveal delay={180}>
          <p className="mt-4 max-w-[34rem] text-sm md:text-base leading-relaxed text-[#5A5268]">
            Six decisions. Each one has a reason in the brain and a reason in
            the strategy.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-10">
          {KEY_STAGES.map((stage) => {
            const textBlock = (
              <div
                className={`box-border flex flex-col justify-center ${
                  stage.carded ? 'p-6 md:p-8' : 'py-4 md:px-4'
                }`}
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F48A3C] font-[family-name:var(--font-outfit),sans-serif] text-sm font-bold text-white">
                  {stage.num}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-outfit),sans-serif] text-2xl font-bold tracking-tight text-[#1A1625]">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5A5268]">
                  <strong className="font-semibold text-[#E8893A]">
                    Psychology.
                  </strong>{' '}
                  {stage.psychology}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5A5268]">
                  <strong className="font-semibold text-[#E8893A]">
                    Strategy.
                  </strong>{' '}
                  {stage.strategy}
                </p>
              </div>
            );

            const visualBlock = (
              <div
                className={
                  stage.visualSide === 'right' ? 'md:order-2' : 'md:order-1'
                }
              >
                <StageVisual num={stage.num} />
              </div>
            );

            const orderedText = (
              <div
                className={
                  stage.visualSide === 'right' ? 'md:order-1' : 'md:order-2'
                }
              >
                {textBlock}
              </div>
            );

            return (
              <Reveal key={stage.num} delay={80}>
                <div
                  className={
                    stage.carded
                      ? 'box-border grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E6D9C5] bg-white md:grid-cols-2'
                      : 'box-border grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-10'
                  }
                >
                  {visualBlock}
                  {orderedText}
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Ideas that didn't make the cut */}
        <div className="mt-16">
          <Reveal delay={60}>
            <h3 className="font-[family-name:var(--font-outfit),sans-serif] text-2xl font-bold tracking-tight text-[#1A1625]">
              Ideas that didn’t make the cut
            </h3>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-6 box-border overflow-hidden rounded-2xl border border-[#2C2C2C] bg-[#262626] p-4 md:p-6 text-white/80">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[11px] text-white/50">
                <span>Logo v1.ai · RGB/Preview</span>
                <span>Layer 1 · Vector Explorations</span>
              </div>
              <div className="relative mt-4 flex min-h-[220px] flex-wrap items-center justify-center gap-6 rounded-lg bg-[#323232] p-6">
                <div className="flex flex-col items-start gap-2 text-xs text-white/70">
                  <span className="font-[family-name:var(--font-outfit),sans-serif] text-base font-bold text-white">
                    Visible
                  </span>
                  <span className="font-[family-name:var(--font-outfit),sans-serif] text-sm text-white/80">
                    ● visible
                  </span>
                  <span className="text-[11px] text-white/50">collision</span>
                </div>
                <div className="box-border flex h-28 w-28 flex-col items-center justify-center gap-1.5 bg-white p-3 text-[#111111] shadow-md">
                  <span className="font-[family-name:var(--font-outfit),sans-serif] text-xs font-bold">
                    <span className="text-[#E8893A]">●</span>visible
                  </span>
                  <span className="font-[family-name:var(--font-outfit),sans-serif] text-xs font-bold">
                    <span className="text-[#4B1A5E]">●</span>visible
                  </span>
                </div>
                <div className="flex flex-col items-start gap-2">
                  <span className="font-[family-name:var(--font-outfit),sans-serif] text-2xl font-bold text-white">
                    <span className="text-[#E8893A]">●</span>Visible
                  </span>
                  <span className="font-[family-name:var(--font-outfit),sans-serif] text-xl font-bold text-white/90">
                    <span className="text-[#E4572E]">V</span>isible
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {CONCEPT_EXPLORATIONS.map((item) => (
                <div
                  key={item.id}
                  className={`box-border rounded-2xl bg-white p-3 ${
                    item.highlight
                      ? 'border-2 border-[#E8893A]'
                      : 'border border-[#E6D9C5]'
                  }`}
                >
                  <div className="flex h-28 w-full items-center justify-center rounded-xl bg-[#FDE9CE]">
                    <ConceptPreview id={item.id} />
                  </div>
                  <p className="mt-2.5 text-xs text-[#5A5268]">
                    <strong
                      className={`font-semibold ${
                        item.highlight ? 'text-[#E8893A]' : 'text-[#1A1625]'
                      }`}
                    >
                      {item.label}
                    </strong>{' '}
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="relative aspect-[10/9] w-full overflow-hidden rounded-2xl bg-[#F3E9D8]">
                <Image
                  src="/case-studies/dot-visible/merch-jacket.jpg"
                  alt="Dot Visible orange jacket merchandise mockup"
                  fill
                  quality={85}
                  sizes="(min-width: 768px) 550px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="relative aspect-[10/9] w-full overflow-hidden rounded-2xl bg-[#F3E9D8]">
                <Image
                  src="/case-studies/dot-visible/merch-tote.jpg"
                  alt="Dot Visible orange tote bag merchandise mockup"
                  fill
                  quality={85}
                  sizes="(min-width: 768px) 550px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </PageContainer>

      {/* 6. SECTION 04: FINAL DESIGN */}
      <PageContainer
        as="section"
        id="final-design"
        className="box-border scroll-mt-36 lg:scroll-mt-40 border-t border-[#E6D9C5]/70 py-12 md:py-16"
      >
        <Reveal delay={0}>
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-[#E8893A]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8893A]">
              04 FINAL DESIGN
            </span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mt-3 font-[family-name:var(--font-outfit),sans-serif] font-bold leading-[1.05] tracking-tight text-[#1A1625] text-[clamp(2.25rem,5vw,3.5rem)]">
            Final design
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="box-border flex min-h-[260px] items-center justify-center rounded-3xl bg-[#0B0912] p-8 md:col-span-2">
              <div className="flex items-baseline gap-2">
                <span className="h-7 w-7 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFBC5A_0%,#E4572E_55%,#4B1A5E_100%)]" />
                <span className="font-[family-name:var(--font-outfit),sans-serif] text-5xl md:text-6xl font-bold tracking-tight text-[#FDF7EC]">
                  visible
                </span>
              </div>
            </div>

            <div className="box-border flex min-h-[260px] items-center justify-center rounded-3xl bg-[#FDE9CE] p-8">
              <div className="flex items-baseline gap-1.5">
                <span className="h-6 w-6 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFBC5A_0%,#E4572E_55%,#4B1A5E_100%)]" />
                <span className="font-[family-name:var(--font-outfit),sans-serif] text-6xl font-bold tracking-tight text-[#111111]">
                  V
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={220}>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {FINAL_MOCKUP_SLOTS.map((slot) => (
              <div
                key={slot}
                className="box-border flex min-h-[200px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#E8893A]/70 bg-[#FDE9CE]/80 p-6 text-center"
              >
                <span className="text-xs font-semibold text-[#B32A05]">
                  mockup space
                </span>
                <span className="mt-1 text-xs text-[#5A5268]">{slot}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-8">
            <Link
              href="#impact"
              className="box-border inline-flex items-center justify-center rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              See the impact
            </Link>
          </div>
        </Reveal>
      </PageContainer>

      {/* 7. SECTION 05: IMPACT */}
      <section
        id="impact"
        className="scroll-mt-36 lg:scroll-mt-40 bg-[#07060B] py-14 md:py-20 text-white"
      >
        <PageContainer className="box-border">
          <Reveal delay={0}>
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-[#E8893A]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8893A]">
                05 IMPACT
              </span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="mt-3 font-[family-name:var(--font-outfit),sans-serif] font-bold leading-[1.05] tracking-tight text-white text-[clamp(2.25rem,5vw,3.5rem)]">
              Impact
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-3 text-sm md:text-base text-white/70">
              The identity now travels from offline to online without changing
              its face.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {IMPACT_STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="box-border flex flex-col justify-between rounded-2xl bg-[#32145E] p-6"
                >
                  <div>
                    {stat.metric === 'orb' ? (
                      <div className="h-10 w-10 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFBC5A_0%,#E4572E_60%,#4B1A5E_100%)]" />
                    ) : (
                      <span className="font-[family-name:var(--font-outfit),sans-serif] text-4xl font-bold leading-none text-[#F48A3C]">
                        {stat.metric}
                      </span>
                    )}
                  </div>
                  <div className="mt-6">
                    <h3 className="font-[family-name:var(--font-outfit),sans-serif] text-base font-bold text-white">
                      {stat.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                      {stat.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </PageContainer>
      </section>

      {/* 8. SECTION 06: LEARNINGS & NEXT STEPS */}
      <PageContainer
        as="section"
        id="learnings"
        className="box-border scroll-mt-36 lg:scroll-mt-40 py-14 md:py-20"
      >
        <Reveal delay={0}>
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-[#E8893A]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8893A]">
              06 LEARNINGS &amp; NEXT STEPS
            </span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mt-3 font-[family-name:var(--font-outfit),sans-serif] font-bold leading-[1.05] tracking-tight text-[#2E1259] text-[clamp(2.25rem,5vw,3.5rem)]">
            Learnings &amp; next steps
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {LEARNED_ITEMS.map((text, index) => (
              <div
                key={index}
                className="box-border rounded-2xl bg-[#FDE9CE] p-6"
              >
                <span className="inline-block rounded-full bg-[#2E1259] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white">
                  LEARNED
                </span>
                <p className="mt-4 text-sm font-semibold leading-relaxed text-[#1A1625]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-10 flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-[#E8893A]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8893A]">
              NEXT UP
            </span>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
            {NEXT_UP_ITEMS.map((item) => (
              <div
                key={item.title}
                className="box-border rounded-2xl border border-[#E6D9C5] bg-white p-6"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-4 w-4 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFBC5A_0%,#E4572E_60%,#4B1A5E_100%)]"
                />
                <h3 className="mt-3 font-[family-name:var(--font-outfit),sans-serif] text-base font-bold text-[#1A1625]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A5268]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </PageContainer>

      {/* 9. SECTION 07: CONTACT */}
      <PageContainer
        as="section"
        id="contact"
        className="box-border scroll-mt-36 lg:scroll-mt-40 pb-16 pt-4 md:pb-24"
      >
        <Reveal delay={0}>
          <div className="relative box-border overflow-hidden rounded-3xl bg-[#2E1259] px-8 py-12 text-white md:px-12 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-10 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFBC5A_0%,#E4572E_58%,#4B1A5E_100%)] md:h-80 md:w-80"
            />

            <div className="relative z-10 max-w-[28rem]">
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full bg-[#E8893A]"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
                  CONTACT INFORMATION
                </span>
              </div>

              <h2 className="mt-4 font-[family-name:var(--font-outfit),sans-serif] font-bold leading-[1.02] tracking-tight text-white text-[clamp(2.25rem,5vw,3.5rem)]">
                Let’s get you visible
              </h2>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="box-border inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#1A1625] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
                >
                  Help with your brand
                </Link>
                <Link
                  href="#"
                  className="box-border inline-flex items-center justify-center rounded-full border border-white/50 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10 motion-reduce:transition-none"
                >
                  Back to top
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </PageContainer>
    </div>
  );
}
