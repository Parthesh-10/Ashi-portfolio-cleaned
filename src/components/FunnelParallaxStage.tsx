'use client';

import React, { useEffect, useRef } from 'react';

const PIN_SCROLL_VH = 120; // Extra scroll distance (in vh) while section stays pinned
const START_OFFSET_VH = 75; // Yellow funnel start offset below viewport bottom
const PURPLE_START_OFFSET_VH = 90; // Purple funnel travels farther for parallax depth
const YELLOW_END_P = 0.7; // Yellow funnel finishes rising at p = 0.70
const RIGHT_DELAY = 0.12; // Purple funnel starts after yellow
const PURPLE_END_P = 0.85; // Purple funnel finishes at p = 0.85 (0.85..1.0 hold)
const MIN_PIN_WIDTH = 1024; // Pinning enabled only on lg+ when stage fits viewport

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));
const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

export interface FunnelParallaxStageProps {
  header: React.ReactNode;
  yellowFunnel: React.ReactNode;
  purpleFunnel: React.ReactNode;
}

export default function FunnelParallaxStage({
  header,
  yellowFunnel,
  purpleFunnel,
}: FunnelParallaxStageProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const yellowRef = useRef<HTMLDivElement>(null);
  const purpleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const outer = outerRef.current;
    const stage = stageRef.current;
    const yellowEl = yellowRef.current;
    const purpleEl = purpleRef.current;
    if (!outer || !stage || !yellowEl || !purpleEl) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mq.matches;

    let outerTop = 0;
    let stageHeight = 0;
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let canPin = false;
    let isNearViewport = false;
    let rafId = 0;

    function applyStaticFinal() {
      if (!outer || !stage || !yellowEl || !purpleEl) return;
      outer.style.height = '';
      outer.setAttribute('data-pin', 'off');
      stage.style.setProperty('--yf-y', '0px');
      stage.style.setProperty('--yf-scale', '1');
      stage.style.setProperty('--yf-o', '1');
      stage.style.setProperty('--pf-y', '0px');
      stage.style.setProperty('--pf-scale', '1');
      stage.style.setProperty('--pf-o', '1');
      yellowEl.style.willChange = 'auto';
      purpleEl.style.willChange = 'auto';
    }

    function applyProgress() {
      rafId = 0;
      if (!outer || !stage || !yellowEl || !purpleEl) return;

      if (reducedMotion) {
        applyStaticFinal();
        return;
      }

      const scrollY = window.scrollY;

      if (canPin) {
        const scrollSpan = Math.max(1, (PIN_SCROLL_VH / 100) * vh);
        const p = clamp01((scrollY - outerTop) / scrollSpan);

        const a = easeOutCubic(clamp01(p / YELLOW_END_P));
        const b = easeOutCubic(clamp01((p - RIGHT_DELAY) / (PURPLE_END_P - RIGHT_DELAY)));

        const yOffset = (1 - a) * START_OFFSET_VH;
        const pOffset = (1 - b) * PURPLE_START_OFFSET_VH;
        const yScale = 0.94 + 0.06 * a;
        const pScale = 0.94 + 0.06 * b;
        const yOpacity = clamp01(a / 0.25);
        const pOpacity = clamp01(b / 0.25);

        stage.style.setProperty('--yf-y', `${yOffset.toFixed(3)}vh`);
        stage.style.setProperty('--yf-scale', yScale.toFixed(4));
        stage.style.setProperty('--yf-o', yOpacity.toFixed(3));
        stage.style.setProperty('--pf-y', `${pOffset.toFixed(3)}vh`);
        stage.style.setProperty('--pf-scale', pScale.toFixed(4));
        stage.style.setProperty('--pf-o', pOpacity.toFixed(3));

        const active = p > 0 && p < 1 ? 'transform, opacity' : 'auto';
        yellowEl.style.willChange = active;
        purpleEl.style.willChange = active;
      } else {
        const p = clamp01((scrollY + vh * 0.9 - outerTop) / Math.max(1, vh * 0.45));
        const a = easeOutCubic(p);
        const b = easeOutCubic(clamp01((p - RIGHT_DELAY) / (1 - RIGHT_DELAY)));

        stage.style.setProperty('--yf-y', `${((1 - a) * 60).toFixed(2)}px`);
        stage.style.setProperty('--yf-scale', '1');
        stage.style.setProperty('--yf-o', clamp01(a / 0.35).toFixed(3));
        stage.style.setProperty('--pf-y', `${((1 - b) * 60).toFixed(2)}px`);
        stage.style.setProperty('--pf-scale', '1');
        stage.style.setProperty('--pf-o', clamp01(b / 0.35).toFixed(3));

        const active = p > 0 && p < 1 ? 'transform, opacity' : 'auto';
        yellowEl.style.willChange = active;
        purpleEl.style.willChange = active;
      }
    }

    function measure() {
      if (!outer || !stage) return;
      vw = window.innerWidth;
      vh = window.innerHeight;
      stageHeight = stage.offsetHeight;
      outerTop = outer.getBoundingClientRect().top + window.scrollY;

      canPin = !reducedMotion && vw >= MIN_PIN_WIDTH && stageHeight > 0 && stageHeight <= vh;
      if (canPin) {
        const pinPx = (PIN_SCROLL_VH / 100) * vh;
        outer.style.height = `${Math.round(stageHeight + pinPx)}px`;
        outer.setAttribute('data-pin', 'on');
      } else {
        outer.style.height = '';
        outer.setAttribute('data-pin', 'off');
      }

      applyProgress();
    }

    function onScroll() {
      if (!isNearViewport || reducedMotion) return;
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(applyProgress);
      }
    }

    function onReducedMotionChange(e: MediaQueryListEvent) {
      reducedMotion = e.matches;
      measure();
    }

    measure();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isNearViewport = entry.isIntersecting;
          if (isNearViewport) {
            applyProgress();
          }
        }
      },
      { rootMargin: '250px 0px' }
    );
    io.observe(outer);

    const ro = new ResizeObserver(measure);
    ro.observe(stage);

    mq.addEventListener('change', onReducedMotionChange);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      io.disconnect();
      ro.disconnect();
      mq.removeEventListener('change', onReducedMotionChange);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      outer.style.height = '';
    };
  }, []);

  return (
    <div ref={outerRef} className="w-full box-border" data-pin="off">
      <div
        ref={stageRef}
        className="sticky top-0 w-full overflow-x-clip py-10 md:py-16 box-border"
      >
        <div className="edits-page-container box-border">
          {header}

          <div className="mx-auto mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-0 w-full lg:w-[75.7%] max-w-[1454px]">
            <div
              ref={yellowRef}
              className="translate-y-[var(--yf-y,0px)] scale-[var(--yf-scale,1)] opacity-[var(--yf-o,1)]"
            >
              {yellowFunnel}
            </div>
            <div
              ref={purpleRef}
              className="translate-y-[var(--pf-y,0px)] scale-[var(--pf-scale,1)] opacity-[var(--pf-o,1)]"
            >
              {purpleFunnel}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
