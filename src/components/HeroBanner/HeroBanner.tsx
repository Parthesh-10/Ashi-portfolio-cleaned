'use client';
import { useEffect } from 'react';

const REST_WEIGHT = 700;
const THIN_WEIGHT = 200;
const APPROACH_TAU_MS = 80;
const RELEASE_TAU_MS = 160;
const POINTER_TAU_MS = 60;
const IDLE_STOP_MS = 120;
const RADIUS_FONT_RATIO = 0.85;
const VERTICAL_SCALE = 0.5;

function useLetterHoverEffect() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const bannerWrap = document.querySelector<HTMLElement>('.banner-wrap');
    const textEl = document.querySelector<HTMLElement>('.hi-aashi-text');
    const heroContainer = document.querySelector<HTMLElement>('.header.container');
    if (!bannerWrap || !textEl) return;

    const letterEls = Array.from(textEl.querySelectorAll<HTMLElement>('.hi-letter'));
    if (letterEls.length === 0) return;

    interface CachedLetter {
      el: HTMLElement;
      cx: number;
      cy: number;
      weight: number;
      lastWritten: number;
    }

    const letters: CachedLetter[] = letterEls.map((el) => ({
      el,
      cx: 0,
      cy: 0,
      weight: REST_WEIGHT,
      lastWritten: REST_WEIGHT,
    }));

    let radius = 120;

    function measureLetters() {
      if (!textEl || window.innerWidth < 768) return;
      const fontSize = parseFloat(window.getComputedStyle(textEl).fontSize) || 120;
      radius = fontSize * RADIUS_FONT_RATIO;
      const sx = window.scrollX;
      const sy = window.scrollY;
      for (const item of letters) {
        const rect = item.el.getBoundingClientRect();
        item.cx = rect.left + rect.width / 2 + sx;
        item.cy = rect.top + rect.height / 2 + sy;
      }
    }

    measureLetters();

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measureLetters);
      ro.observe(bannerWrap);
    }
    let mo: MutationObserver | undefined;
    if (typeof MutationObserver !== 'undefined' && heroContainer) {
      mo = new MutationObserver(() => {
        if (heroContainer.getAttribute('data-intro') !== 'playing') {
          measureLetters();
        }
      });
      mo.observe(heroContainer, { attributes: true, attributeFilter: ['data-intro'] });
    }
    window.addEventListener('resize', measureLetters);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureLetters).catch(() => { });
    }

    let pointerInside = false;
    let pointerInitialized = false;
    let rawX = 0;
    let rawY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let lastMoveTime = 0;
    let rafId = 0;
    let lastTime = 0;

    function startLoop() {
      if (rafId !== 0) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    function tick(now: number) {
      rafId = 0;
      const dt = Math.min(Math.max(now - lastTime, 0), 50);
      lastTime = now;

      if (window.innerWidth < 768 || heroContainer?.getAttribute('data-intro') === 'playing') {
        return;
      }

      if (pointerInside && pointerInitialized) {
        const ptrAlpha = 1 - Math.exp(-dt / POINTER_TAU_MS);
        smoothX += (rawX - smoothX) * ptrAlpha;
        smoothY += (rawY - smoothY) * ptrAlpha;
      }

      let allWithinThreshold = true;

      for (const item of letters) {
        let target = REST_WEIGHT;
        if (pointerInside && pointerInitialized) {
          const dx = item.cx - smoothX;
          const dy = (item.cy - smoothY) * VERTICAL_SCALE;
          const d = Math.hypot(dx, dy);
          const u = Math.max(0, Math.min(1, 1 - d / radius));
          const smoothstep = u * u * (3 - 2 * u);
          target = REST_WEIGHT - (REST_WEIGHT - THIN_WEIGHT) * smoothstep;
        }

        const tau = target < item.weight ? APPROACH_TAU_MS : RELEASE_TAU_MS;
        const alpha = 1 - Math.exp(-dt / tau);
        item.weight += (target - item.weight) * alpha;

        if (Math.abs(item.weight - target) > 0.3) {
          allWithinThreshold = false;
        } else if (!pointerInside && target === REST_WEIGHT) {
          item.weight = REST_WEIGHT;
        }

        if (Math.abs(item.weight - item.lastWritten) > 0.1) {
          item.el.style.fontVariationSettings = `'wght' ${item.weight.toFixed(1)}`;
          item.lastWritten = item.weight;
        }
      }

      const pointerIdle = !pointerInside || now - lastMoveTime >= IDLE_STOP_MS;
      if (!pointerIdle || !allWithinThreshold) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!pointerInside) {
        pointerInitialized = false;
      }
    }

    function onPointerMove(e: PointerEvent) {
      if (e.pointerType !== 'mouse' || window.innerWidth < 768) return;
      if (heroContainer?.getAttribute('data-intro') === 'playing') return;
      pointerInside = true;
      rawX = e.pageX;
      rawY = e.pageY;
      lastMoveTime = performance.now();
      if (!pointerInitialized) {
        smoothX = rawX;
        smoothY = rawY;
        pointerInitialized = true;
      }
      startLoop();
    }

    function onPointerLeave() {
      pointerInside = false;
      lastMoveTime = performance.now();
      startLoop();
    }

    bannerWrap.addEventListener('pointermove', onPointerMove, { passive: true });
    bannerWrap.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      if (ro) ro.disconnect();
      if (mo) mo.disconnect();
      window.removeEventListener('resize', measureLetters);
      bannerWrap.removeEventListener('pointermove', onPointerMove);
      bannerWrap.removeEventListener('pointerleave', onPointerLeave);
      for (const item of letters) {
        item.el.style.fontVariationSettings = '';
      }
    };
  }, []);
}

function useProfileScaleEffect() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const header = document.querySelector<HTMLElement>('.header');
    const imgContainer = document.querySelector<HTMLElement>('.profileImgContainer');
    if (!header || !imgContainer) return;

    const headerTop = header.getBoundingClientRect().top + window.scrollY;
    const headerHeight = header.offsetHeight;

    function handleScroll() {
      const start = headerTop + headerHeight * 0.2;
      const end = headerTop + window.innerHeight;
      const progress = Math.min(
        Math.max((window.scrollY - start) / (end - start), 0),
        1
      );
      const scale = 1 + 0.5 * progress;
      imgContainer!.style.setProperty('--scale', String(scale));
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
}

const HI_TEXT = "Hi! I'm Aashi";

function buildLetters() {
  return HI_TEXT.split('').map((ch, i) => ({ ch, i }));
}

const LETTERS = buildLetters();

function SparkleSvg() {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="sparkle-svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#AD89E8" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#CDBCF5" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#AD89E8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#sp-glow)" />
      <path
        d="M 50 2 Q 50 48 2 50 Q 50 52 50 98 Q 50 52 98 50 Q 50 48 50 2 Z"
        fill="#CDBCF5"
      />
      <polygon points="50,38 54,50 50,62 46,50" fill="#FFFFFF" />
      <polygon points="38,50 50,46 62,50 50,54" fill="#FFFFFF" />
      <circle cx="50" cy="50" r="3" fill="#FFFFFF" />
    </svg>
  );
}

export default function HeroBanner() {
  useProfileScaleEffect();
  useLetterHoverEffect();
  useEffect(() => {
    function updateHeroAlign() {
      if (typeof window === 'undefined') return;
      const heroContainer = document.querySelector<HTMLElement>('.header.container');
      if (!heroContainer) return;

      if (window.innerWidth < 768) {
        heroContainer.style.removeProperty('--hero-left-align');
        heroContainer.style.removeProperty('--hero-right-align');
        return;
      }

      const bannerWrap = document.querySelector('.banner-wrap');
      const textEl = document.querySelector('.hi-aashi-text');
      if (!bannerWrap || !textEl) return;

      const masks = textEl.querySelectorAll('.hi-letter-mask');
      if (masks.length === 0) return;

      const firstLetter = masks[0];
      const lastLetter = masks[masks.length - 1];

      const wrapRect = bannerWrap.getBoundingClientRect();
      const firstRect = firstLetter.getBoundingClientRect();
      const lastRect = lastLetter.getBoundingClientRect();

      const leftOffset = Math.max(0, firstRect.left - wrapRect.left);
      const rightOffset = Math.max(0, wrapRect.right - lastRect.right);

      heroContainer.style.setProperty('--hero-left-align', `${leftOffset.toFixed(2)}px`);
      heroContainer.style.setProperty('--hero-right-align', `${rightOffset.toFixed(2)}px`);
    }

    updateHeroAlign();

    const bannerWrap = document.querySelector('.banner-wrap');
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined' && bannerWrap) {
      ro = new ResizeObserver(updateHeroAlign);
      ro.observe(bannerWrap);
    }
    window.addEventListener('resize', updateHeroAlign);

    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateHeroAlign).catch(() => { });
    }

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateHeroAlign);
    };
  }, []);

  return (
    <div className="banner-wrap">
      <div className="hi-headline-group">
        <div className="banner-labels-row" aria-hidden="true">
          <div className="banner-label-left">
            /UI UX Designer/
          </div>

          <div className="banner-label-right">
            /Brand Strategist/
          </div>
        </div>

        <p
          className="hi-aashi-text"
          aria-label="Hi! I'm Aashi"
        >
          {LETTERS.map(({ ch, i }) => {
            if (ch === ' ') {
              return (
                <span key={i} className="hi-space" aria-hidden="true">
                  &nbsp;
                </span>
              );
            }
            return (
              <span
                key={i}
                className="hi-letter-mask"
                aria-hidden="true"
              >
                <span className="hi-phantom" aria-hidden="true">
                  {ch}
                </span>
                <span className="hi-letter">
                  {ch}
                </span>
              </span>
            );
          })}
        </p>
      </div>

      <div className="banner-sparkles" aria-hidden="true">
        <span className="banner-sparkle sp-1">
          <SparkleSvg />
        </span>
        <span className="banner-sparkle sp-2">
          <SparkleSvg />
        </span>
        <span className="banner-sparkle sp-3">
          <SparkleSvg />
        </span>
        <span className="banner-sparkle sp-4">
          <SparkleSvg />
        </span>
      </div>
    </div>
  );
}

export { HeroBanner };
