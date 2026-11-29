'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import type { CSSPropertiesWithVars } from '@/types/css';

interface SlideItem {
  src: string;
  alt: string;
}

const SLIDES: SlideItem[] = [
  { src: '/About%20me/1.webp', alt: 'Project 1 that got out of hand' },
  { src: '/About%20me/2.webp', alt: 'Project 2 that got out of hand' },
  { src: '/About%20me/3.webp', alt: 'Project 3 that got out of hand' },
  { src: '/About%20me/4.webp', alt: 'Project 4 that got out of hand' },
  { src: '/About%20me/5.webp', alt: 'Project 5 that got out of hand' },
];

const PILE_TRANSFORMS = [
  { rotate: -4.2, x: -12, y: 12 },
  { rotate: 3.6, x: 14, y: 16 },
  { rotate: -2.8, x: -9, y: 18 },
  { rotate: 4.8, x: 11, y: 14 },
  { rotate: -3.5, x: 15, y: 11 },
] as const;

const PILE_SCALES = [1, 0.97, 0.94, 0.91] as const;

const AUTOPLAY_INTERVAL_MS = 2500;
const TRANSITION_DURATION_MS = 500;

interface AnimatingState {
  from: number;
  to: number;
  direction: 'next' | 'prev';
}

export default function HandCarouselSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animatingState, setAnimatingState] = useState<AnimatingState | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDocumentHidden, setIsDocumentHidden] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [timerToken, setTimerToken] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);
  const pointerStartXRef = useRef<number | null>(null);
  const pointerStartYRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const rafId = requestAnimationFrame(() => setPrefersReducedMotion(mq.matches));
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => {
      cancelAnimationFrame(rafId);
      mq.removeEventListener('change', handler);
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibilityChange = () => {
      setIsDocumentHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const resetTimer = useCallback(() => {
    setTimerToken((prev) => prev + 1);
  }, []);

  const goToNext = useCallback(
    (isManual = false) => {
      if (isManual) resetTimer();

      if (prefersReducedMotion) {
        setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
        return;
      }

      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;

      const from = currentIndex;
      const to = (currentIndex + 1) % SLIDES.length;

      setAnimatingState({ from, to, direction: 'next' });
      setCurrentIndex(to);
    },
    [currentIndex, prefersReducedMotion, resetTimer]
  );

  const goToPrev = useCallback(
    (isManual = false) => {
      if (isManual) resetTimer();

      if (prefersReducedMotion) {
        setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
        return;
      }

      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;

      const from = currentIndex;
      const to = (currentIndex - 1 + SLIDES.length) % SLIDES.length;

      setAnimatingState({ from, to, direction: 'prev' });
      setCurrentIndex(to);
    },
    [currentIndex, prefersReducedMotion, resetTimer]
  );

  useEffect(() => {
    if (!animatingState) return;

    const timer = setTimeout(() => {
      setAnimatingState(null);
      isTransitioningRef.current = false;
    }, TRANSITION_DURATION_MS);

    return () => clearTimeout(timer);
  }, [animatingState]);

  useEffect(() => {
    if (prefersReducedMotion || isHovered || isFocused || isDocumentHidden || !isInView) {
      return;
    }

    const intervalId = setInterval(() => {
      goToNext(false);
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [prefersReducedMotion, isHovered, isFocused, isDocumentHidden, isInView, timerToken, goToNext]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      goToPrev(true);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      goToNext(true);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    pointerStartXRef.current = e.clientX;
    pointerStartYRef.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null && pointerStartYRef.current === null) return;
    const diffX = e.clientX - (pointerStartXRef.current ?? e.clientX);
    const diffY = e.clientY - (pointerStartYRef.current ?? e.clientY);
    pointerStartXRef.current = null;
    pointerStartYRef.current = null;

    if (Math.abs(diffY) > 35 || Math.abs(diffX) > 40) {
      if (diffY < -30 || diffX < -40) {
        goToNext(true);
      } else if (diffY > 30 || diffX > 40) {
        goToPrev(true);
      }
    }
  };

  const handlePointerCancel = () => {
    pointerStartXRef.current = null;
    pointerStartYRef.current = null;
  };

  const goToSlide = useCallback(
    (targetIdx: number) => {
      if (targetIdx === currentIndex) return;
      resetTimer();
      setAnimatingState(null);
      isTransitioningRef.current = false;
      setCurrentIndex(targetIdx);
    },
    [currentIndex, resetTimer]
  );

  return (
    <section className="handcarousel-section container overflow-x-clip">
      <div className="handcarousel-header">
        <h2 className="handcarousel-heading max-md:!text-center">What got out of my hand?</h2>
        <p className="handcarousel-paragraph">
          The thing about having too many ideas is that, eventually, they leave your head and become actual things. Not always perfect things, but things that teach you something, take you somewhere, or occasionally make a difference to someone else. Here are a few that got out of hand in the best possible way.
        </p>
      </div>

      <div className="px-4 py-6 md:px-6 md:py-8">
        <div
          ref={containerRef}
          className="handcarousel-container mx-auto"
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects that got out of hand"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerEnter={() => setIsHovered(true)}
          onPointerLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsFocused(false);
            }
          }}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          <div className="handcarousel-track">
            {SLIDES.map((item, index) => {
              const offset = (index - currentIndex + SLIDES.length) % SLIDES.length;
              const isFront = offset === 0;
              const isInPile = offset >= 1 && offset <= 3;
              const pile = PILE_TRANSFORMS[index % PILE_TRANSFORMS.length];
              const scale = isFront ? 1 : isInPile ? PILE_SCALES[offset] : 0.91;

              const slideStyle: CSSPropertiesWithVars = isFront
                ? {
                    zIndex: 40,
                    transform: 'rotate(0deg) translate3d(0, 0, 0) scale(1)',
                  }
                : isInPile
                  ? {
                      zIndex: 40 - offset * 5,
                      '--pile-rot': `${pile.rotate}deg`,
                      '--pile-x': `${pile.x}px`,
                      '--pile-y': `${pile.y}px`,
                      '--pile-scale': String(scale),
                    }
                  : {
                      zIndex: 1,
                      '--pile-rot': `${pile.rotate}deg`,
                      '--pile-x': `${pile.x}px`,
                      '--pile-y': `${pile.y}px`,
                      '--pile-scale': String(scale),
                    };

              return (
                <div
                  key={item.src}
                  style={slideStyle}
                  className={`handcarousel-slide transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isFront
                      ? 'opacity-100 brightness-100 pointer-events-auto'
                      : isInPile
                        ? 'handcarousel-pile-behind opacity-100 brightness-95 pointer-events-none'
                        : 'handcarousel-pile-behind opacity-0 pointer-events-none'
                  }`}
                  aria-hidden={!isFront}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 1210px"
                    className="handcarousel-image"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    draggable={false}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div
        className="mt-2 flex items-center justify-center gap-2.5"
        role="tablist"
        aria-label="Carousel pagination"
      >
        {SLIDES.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full border-0 p-0 cursor-pointer transition-all duration-300 motion-reduce:transition-none ${
                isActive ? 'w-7 bg-[#A98BE6]' : 'w-2.5 bg-[#D4C4F5] hover:bg-[#BDA4EE]'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
