'use client';
import { useEffect, useRef } from 'react';

const RADIUS_FONT_RATIO = 0.9;
const LERP_ALPHA = 0.18;
const IDLE_STOP_EPS = 0.001;

function useHeadlineProximityEffect(headingRef: React.RefObject<HTMLParagraphElement | null>) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    const headingEl = headingRef.current;
    const heroContainer = document.querySelector<HTMLElement>('.header.container');
    if (!headingEl) return undefined;

    const letterEls = Array.from(headingEl.querySelectorAll<HTMLElement>('.hi-letter'));
    if (letterEls.length === 0) return undefined;

    interface CachedLetter {
      el: HTMLElement;
      left: number;
      right: number;
      top: number;
      bottom: number;
      t: number;
      lastWritten: number;
    }

    const letters: CachedLetter[] = letterEls.map((el) => ({
      el,
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      t: 0,
      lastWritten: 0,
    }));

    let radius = 125 * RADIUS_FONT_RATIO;

    function measureLetters() {
      if (!headingEl || window.innerWidth < 768) return;
      const fontSize = parseFloat(window.getComputedStyle(headingEl).fontSize) || 125;
      radius = fontSize * RADIUS_FONT_RATIO;
      const sx = window.scrollX;
      const sy = window.scrollY;
      for (const item of letters) {
        const r = item.el.getBoundingClientRect();
        item.left = r.left + sx;
        item.right = r.right + sx;
        item.top = r.top + sy;
        item.bottom = r.bottom + sy;
      }
    }

    measureLetters();

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measureLetters);
      ro.observe(headingEl);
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
      document.fonts.ready.then(measureLetters).catch(() => {});
    }

    let pointerInside = false;
    let pointerX = 0;
    let pointerY = 0;
    let rafId = 0;

    function startLoop() {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(tick);
    }

    function tick() {
      rafId = 0;
      if (window.innerWidth < 768 || heroContainer?.getAttribute('data-intro') === 'playing') {
        for (const item of letters) {
          item.t = 0;
          item.lastWritten = 0;
          item.el.style.removeProperty('--ah-t');
        }
        return;
      }

      let anyActive = false;

      for (const item of letters) {
        let target = 0;
        if (pointerInside) {
          const nx = Math.max(item.left, Math.min(pointerX, item.right));
          const ny = Math.max(item.top, Math.min(pointerY, item.bottom));
          const d = Math.hypot(pointerX - nx, pointerY - ny);
          const u = Math.max(0, Math.min(1, 1 - d / radius));
          target = u * u * (3 - 2 * u);
        }

        item.t += (target - item.t) * LERP_ALPHA;
        if (!pointerInside && item.t < IDLE_STOP_EPS) {
          item.t = 0;
        } else if (item.t >= IDLE_STOP_EPS || target >= IDLE_STOP_EPS) {
          anyActive = true;
        }

        if (Math.abs(item.t - item.lastWritten) > 0.0005 || (item.t === 0 && item.lastWritten !== 0)) {
          if (item.t === 0) {
            item.el.style.removeProperty('--ah-t');
          } else {
            item.el.style.setProperty('--ah-t', item.t.toFixed(4));
          }
          item.lastWritten = item.t;
        }
      }

      if (pointerInside || anyActive) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function onPointerMove(e: PointerEvent) {
      if (e.pointerType !== 'mouse' || window.innerWidth < 768) return;
      if (heroContainer?.getAttribute('data-intro') === 'playing') return;
      pointerInside = true;
      pointerX = e.pageX;
      pointerY = e.pageY;
      startLoop();
    }

    function onPointerLeave() {
      pointerInside = false;
      startLoop();
    }

    headingEl.addEventListener('pointermove', onPointerMove, { passive: true });
    headingEl.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      if (ro) ro.disconnect();
      if (mo) mo.disconnect();
      window.removeEventListener('resize', measureLetters);
      headingEl.removeEventListener('pointermove', onPointerMove);
      headingEl.removeEventListener('pointerleave', onPointerLeave);
      for (const item of letters) {
        item.el.style.removeProperty('--ah-t');
      }
    };
  }, [headingRef]);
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
const HI_WORDS = HI_TEXT.split(' ');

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
  const headingRef = useRef<HTMLParagraphElement>(null);
  useProfileScaleEffect();
  useHeadlineProximityEffect(headingRef);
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
          ref={headingRef}
          className="hi-aashi-text"
          aria-label="Hi! I'm Aashi"
        >
          {HI_WORDS.map((word, wordIdx) => (
            <span key={wordIdx} className="inline-flex items-baseline whitespace-nowrap" aria-hidden="true">
              {wordIdx > 0 && (
                <span className="hi-space" aria-hidden="true">
                  {' '}
                </span>
              )}
              {word.split('').map((ch, charIdx) => (
                <span
                  key={`${wordIdx}-${charIdx}`}
                  className="hi-letter-mask relative inline-block"
                  aria-hidden="true"
                >
                  <span className="hi-phantom invisible font-bold" aria-hidden="true">
                    {ch}
                  </span>
                  <span
                    className="hi-letter absolute inset-0 flex items-center justify-center text-center font-bold"
                    aria-hidden="true"
                  >
                    {ch}
                  </span>
                </span>
              ))}
            </span>
          ))}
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
