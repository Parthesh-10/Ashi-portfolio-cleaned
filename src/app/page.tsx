'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import LogoSlider from '@/components/LogoSlider';
import WorkFan from '@/components/WorkFan/WorkFan';
import Category from '@/components/Category';
import WhatIfSection from '@/components/WhatIfSection/WhatIfSection';
import Slider from '@/components/Slider';
import Faq from '@/components/Faq';
import ResultsSection from '@/components/ResultsSection/ResultsSection';
import EmployeeSection from '@/components/EmployeeSection/EmployeeSection';
import categoryDesc from '@/constant/categoryData';
import resultsData from '@/constant/resultsData';
import HeroIntro from '@/components/HeroIntro/HeroIntro';
import HeroBanner from '@/components/HeroBanner/HeroBanner';
import PageContainer from '@/components/PageContainer';
import Reveal from '@/components/Reveal';

export default function Home() {
  // Ported from public/js/index.js: animate .borderAnimate underline when fully in view
  useEffect(() => {
    const elements = document.querySelectorAll('.borderAnimate');
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Intro overlay — mounts once, unmounts itself after animation */}
      <HeroIntro />
      <PageContainer as="div" className="header container" data-intro="playing">
        <div className="nameHeading">
          <HeroBanner />
        </div>
        <div className="homeBanner">
          <div className="headerContainer1">
            <div className="dotContainer">
              <div className="dot">
                <div className="innerDot"></div>
              </div>
              <h6>Available For Work</h6>
            </div>

            <h1 className="heroHeading">
              <span className="heroHeadingLine">
                <span className="heroHeadingInner">Brand &amp; Digital</span>
              </span>
              <span className="heroHeadingLine">
                <span className="heroHeadingInner">Experience</span>
              </span>
              <span className="heroHeadingLine">
                <span className="heroHeadingInner">Designer</span>
              </span>
            </h1>
          </div>
          <div className="desktopHeroPortrait" aria-hidden="true">
            <img
              src="/img/hero-portrait.webp"
              alt="Aashi"
              className="desktopHeroPortraitImg"
            />
          </div>
          <div className="headerContainer2">
            <p>
              I work with startups and growing brands to create digital experiences
              that feel human and effortless.
            </p>
            <Link
              href="/contact"
              className="contact clickable group relative isolate box-border !inline-flex !h-auto min-h-[44px] !w-fit !items-center !justify-center gap-2 overflow-hidden !rounded-full !border-0 !bg-[#A987E8] !px-6 !py-2.5 text-white no-underline shadow-[0_4px_14px_rgba(0,0,0,0.25)] transition-[transform,box-shadow] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.35)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9375D7] max-md:!mt-5 max-md:!h-auto max-md:!min-h-[44px] max-md:!px-5 max-md:!py-2.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <video
                className="pointer-events-none absolute inset-0 z-[1] m-0 block h-full w-full rounded-full border-0 object-cover object-center p-0 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] motion-reduce:hidden"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
              >
                <source src="/videos/comp.mp4" type="video/mp4" />
              </video>
              <span
                className="pointer-events-none absolute inset-0 z-[2] m-0 h-full w-full rounded-full border-0 bg-black/35 p-0 transition-colors duration-250 ease-in-out group-hover:bg-black/22 motion-reduce:hidden"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute inset-0 z-[3] box-border rounded-full border-2 border-solid border-white"
                aria-hidden="true"
              />
              <span className="pointer-events-none relative z-[4] inline-flex items-center gap-2">
                <h5 className="m-0 whitespace-nowrap font-[family-name:var(--font-outfit),sans-serif] text-[15px] font-bold !text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.6)]">
                  Work With Me
                </h5>
                <div className="arrowDiv">
                  <img src="/img/icon/arrowWhite.svg" alt="" className="arrow" />
                  <img src="/img/icon/arrowWhite.svg" alt="" className="arrow2" />
                </div>
              </span>
            </Link>
          </div>
        </div>
      </PageContainer>

      <div className="box-border w-full px-6 md:px-10">
        <LogoSlider />
      </div>
      <WorkFan />
      <PageContainer className="container">
        <Category categoryDesc={categoryDesc} />
      </PageContainer>
      <EmployeeSection />
      <ResultsSection resultsData={resultsData} />
      <WhatIfSection />
      <PageContainer
        as="section"
        aria-label="Impact that speaks for itself"
        className="py-10 md:py-16 lg:pt-0 lg:pb-16"
      >
        <Reveal>
          <div className="mx-auto flex w-full max-w-[1140px] flex-col items-center text-center">
            <div className="pointer-events-none relative z-0 w-full lg:-mt-[clamp(2.5rem,4.35vw,4.5rem)]">
              <Image
                src="/images/impact-speaks.jpg"
                alt="IMPACT displayed across mobile, laptop, print, billboard, signage, packaging, and book mockups"
                width={1024}
                height={438}
                quality={85}
                sizes="(min-width: 1280px) 1140px, 92vw"
                className="block h-auto w-full object-contain"
              />
            </div>
            <h2 className="relative z-10 -mt-1 mb-0 font-[family-name:var(--font-outfit),sans-serif] text-[clamp(1.75rem,3.4vw,3.125rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#313944]">
              that speaks for itself.
            </h2>
          </div>
        </Reveal>
      </PageContainer>
      <PageContainer className="container4 container">
        <div className="banner">
          <div className="bannerText">
            <h1>
              Join the brands that have transformed their visuals and growth
              strategies with me.
            </h1>
            <p>
              I help brands from startups to established businesses elevate their
              visuals, refine their strategy and stand out. Ready to grow Fill out the
              form below and let’s start your transformation.
            </p>

            <Link className="contactLink clickable" href="/contact">
              <button className="hireMeBtn">
                <h3>Let&apos;s Connect</h3>
              </button>
            </Link>
          </div>
        </div>
      </PageContainer>
      <PageContainer className="container5 container">
        <div className="dotContainer">
          <div className="dot"></div>
          <h6>Testimonial</h6>
        </div>
        <h1>Trusted by Brands, Loved by Clients</h1>
        <p>
          Hear directly from my
          <span className="borderAnimate highLightedText"> Clients </span>
          about the difference it made.
        </p>

        <Slider />
      </PageContainer>
      <PageContainer className="container6 container">
        <Faq />
      </PageContainer>
    </>
  );
}
