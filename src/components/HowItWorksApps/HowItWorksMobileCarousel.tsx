'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, A11y } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
import type { StepScreenImage } from './HowItWorksApps';

export const AUTOPLAY_DELAY_MS = 2800;

export interface HowItWorksMobileCarouselProps {
  readonly images: readonly StepScreenImage[];
}

export default function HowItWorksMobileCarousel({
  images,
}: HowItWorksMobileCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const rafId = window.requestAnimationFrame(() =>
      setPrefersReducedMotion(mq.matches)
    );
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => {
      window.cancelAnimationFrame(rafId);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const swiper = swiperRef.current;
        if (!entry || !swiper?.autoplay) return;
        if (prefersReducedMotion) {
          swiper.autoplay.stop();
          return;
        }
        if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
          swiper.autoplay.start();
        } else {
          swiper.autoplay.stop();
        }
      },
      { threshold: [0, 0.3] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="w-full box-border"
      role="region"
      aria-roledescription="carousel"
      aria-label="How it works steps"
    >
      <div className="relative w-full aspect-[888/626] bg-white rounded-2xl overflow-hidden box-border">
        <Image
          src="/images/how-it-works-laptop.png"
          alt="Silver laptop mockup displaying the active process step"
          width={888}
          height={626}
          className="hiw-laptop-img"
          sizes="100vw"
        />

        <div className="absolute left-[16.8%] top-[17.61%] w-[64.84%] h-[57.98%] overflow-hidden rounded-[4px]">
          <Swiper
            onSwiper={(instance) => {
              swiperRef.current = instance;
            }}
            modules={[Autoplay, Pagination, A11y]}
            slidesPerView={1}
            loop={true}
            speed={prefersReducedMotion ? 0 : 200}
            autoplay={
              prefersReducedMotion
                ? false
                : {
                    delay: AUTOPLAY_DELAY_MS,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false,
                  }
            }
            pagination={{
              el: '.hiw-mobile-pagination',
              clickable: true,
            }}
            className="w-full h-full"
          >
            {images.map((img, idx) => (
              <SwiperSlide
                key={img.src}
                className="relative w-full h-full"
                aria-roledescription="slide"
                aria-label={`Step ${idx + 1} of ${images.length}`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    quality={85}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    sizes="100vw"
                    className="object-contain object-top"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <div className="hiw-mobile-pagination mt-4 flex items-center justify-center gap-2" />
    </div>
  );
}
