'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Keyboard } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import Reveal from '@/components/Reveal';
import { HOME_TESTIMONIALS } from '@/components/Slider';

export interface ClientFeedbackItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  tilt: number;
  offsetY: number;
}

export const TESTIMONIALS_DATA: ClientFeedbackItem[] = HOME_TESTIMONIALS.map((item, index) => ({
  id: `feedback-${index + 1}`,
  quote: item.text,
  name: item.name,
  role: item.role,
  avatar: '',
  rating: 5,
  tilt: 0,
  offsetY: 0,
}));

export interface ClientFeedbackAppsProps {
  showEyebrow?: boolean;
  className?: string;
  asBlock?: boolean;
  items?: ClientFeedbackItem[];
  animateReveal?: boolean;
  usePageContainer?: boolean;
  children?: React.ReactNode;
}

export default function ClientFeedbackApps({
  showEyebrow = true,
  className = '',
  asBlock = false,
  items = TESTIMONIALS_DATA,
  children,
}: ClientFeedbackAppsProps) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const prevClass = `cfa-prev-${safeId}`;
  const nextClass = `cfa-next-${safeId}`;
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const rafId = window.requestAnimationFrame(() => setPrefersReducedMotion(mq.matches));
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => {
      window.cancelAnimationFrame(rafId);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  const canLoop = items.length >= 4;

  const content = (
    <div className="w-full box-border">
      <Reveal delay={0}>
        <div className="w-full text-center md:text-left box-border">
          {showEyebrow && (
            <div className="dotContainer mb-1 justify-center md:justify-start">
              <div className="dot" aria-hidden="true" />
              <span className="text-[16px] font-bold text-[#313944]">Client feedback</span>
            </div>
          )}

          <h2 className="m-0 mb-4 text-[34px] md:text-[54px] font-normal leading-[1.15] text-[#313944] text-center md:text-left">
            Don’t take it from me, take it from them.
          </h2>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div
          className="relative mt-10 md:mt-16 w-full overflow-x-clip box-border group"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onFocus={() => swiperRef.current?.autoplay?.stop()}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget) && !prefersReducedMotion) {
              swiperRef.current?.autoplay?.start();
            }
          }}
        >
          <Swiper
            onSwiper={(instance) => {
              swiperRef.current = instance;
            }}
            modules={[Navigation, Autoplay, Keyboard]}
            slidesPerView={3}
            centeredSlides={true}
            centeredSlidesBounds={true}
            direction="horizontal"
            loop={canLoop}
            speed={prefersReducedMotion ? 0 : 450}
            keyboard={{ enabled: true, onlyInViewport: true }}
            autoplay={
              prefersReducedMotion
                ? false
                : {
                    delay: 2000,
                    pauseOnMouseEnter: true,
                    disableOnInteraction: false,
                  }
            }
            navigation={{
              prevEl: `.${prevClass}`,
              nextEl: `.${nextClass}`,
            }}
            breakpoints={{
              0: {
                slidesPerView: 1.15,
                spaceBetween: 12,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="w-full py-4"
          >
            {items.map((t) => (
              <SwiperSlide key={t.id} className="h-auto flex py-3">
                <figure className="m-0 w-full min-h-[300px] flex flex-col justify-between rounded-[10px] p-8 text-white box-border bg-[#2d3047] transition-[transform,opacity,background-color] duration-300 ease-out motion-reduce:transition-none [.swiper-slide-active_&]:bg-[#222435] [.swiper-slide-active_&]:md:scale-[1.06] [.swiper-slide-active_&]:z-10">
                  <div className="w-8 h-8 mb-4 shrink-0" aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/img/quotes.svg" alt="" className="w-full h-full object-contain" />
                  </div>

                  <blockquote className="m-0 p-0 text-white text-[15px] md:text-[16px] font-normal leading-relaxed text-left">
                    {t.quote}
                  </blockquote>

                  <figcaption className="flex flex-col text-left mt-6">
                    <cite className="not-italic text-white text-[17px] md:text-[18px] font-semibold leading-snug">
                      {t.name}
                    </cite>
                    <span className="text-white/80 text-[13px] md:text-[14px] font-normal leading-snug mt-0.5">
                      {t.role}
                    </span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            type="button"
            aria-label="Previous testimonial"
            className={`${prevClass} absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/80 text-white border-0 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-[#ad89e8] focus-visible:outline-offset-2 transition-opacity duration-200 motion-reduce:transition-none`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10 3L5 8L10 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Next testimonial"
            className={`${nextClass} absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/80 text-white border-0 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-[#ad89e8] focus-visible:outline-offset-2 transition-opacity duration-200 motion-reduce:transition-none`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3L11 8L6 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </Reveal>

      {children}
    </div>
  );

  if (asBlock) {
    return (
      <div
        className={`w-full px-6 md:px-12 xl:px-[min(10.4vw,200px)] box-border ${className}`.trim()}
      >
        {content}
      </div>
    );
  }

  return (
    <section
      id="client-feedback"
      className={`w-full bg-white py-12 md:py-16 px-6 md:px-12 xl:px-[min(10.4vw,200px)] box-border overflow-hidden ${className}`.trim()}
      aria-label="Client feedback"
    >
      {content}
    </section>
  );
}
