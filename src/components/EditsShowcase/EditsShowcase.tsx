'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import AnimatedHeading, { type AnimatedHeadingSegment } from '@/components/AnimatedHeading';
import ServiceIntro, { type RawStatInput } from '@/components/ServiceIntro/ServiceIntro';
import Reveal from '@/components/Reveal';
import LazyVideo from '@/components/LazyVideo';

export interface EditsDesignData {
  eyebrow: string;
  headlineSegments: AnimatedHeadingSegment[];
  stats: RawStatInput[];
  quote: string;
}

export interface EditsWorkCard {
  id: string;
  type: 'reel' | 'post' | 'brand kit';
  brand: string;
  views: string;
  background: string;
  poster?: string;
  video?: string;
  image?: string;
  alt?: string;
}

export interface EditsWorkData {
  eyebrow: string;
  headlineSegments: AnimatedHeadingSegment[];
  categories: string[];
  cards: EditsWorkCard[];
  cta: {
    label: string;
    href: string;
  };
}

export const DESIGN_EDIT_DATA: EditsDesignData = {
  eyebrow: 'DESIGN & EDIT',
  headlineSegments: [
    { text: 'Your ', fontClass: '', colorClass: '', hoverClass: 'ah-hover-purple' },
    { text: 'ideas', fontClass: 'edits-serif-accent', colorClass: 'edits-why-h2-accent', hoverClass: 'ah-hover-slate', breakAfter: true },
    { text: 'deserve', fontClass: '', colorClass: '', hoverClass: 'ah-hover-purple', breakAfter: true },
    { text: 'better ', fontClass: 'edits-serif-accent', colorClass: 'edits-why-h2-accent', hoverClass: 'ah-hover-slate' },
    { text: 'than a', fontClass: '', colorClass: '', hoverClass: 'ah-hover-purple', breakAfter: true },
    { text: 'boring', fontClass: '', colorClass: '', hoverClass: 'ah-hover-purple', breakAfter: true },
    { text: 'template.', fontClass: '', colorClass: '', hoverClass: 'ah-hover-purple' },
  ],
  stats: [
    {
      target: 10,
      unit: '+',
      unitClass: '',
      colorClass: '',
      label: '10+ categories served',
      captionLines: ['CATEGORIES', 'SERVED'],
      delay: 0,
    },
    {
      target: 360,
      unit: '°',
      unitClass: '',
      colorClass: '',
      label: '360° visual content, from concept to finish',
      captionLines: ['VISUAL CONTENT, FROM', 'CONCEPT TO FINISH'],
      delay: 160,
    },
    {
      target: 1,
      unit: '',
      unitClass: '',
      colorClass: '',
      label: '1 consistent creative direction',
      captionLines: ['CONSISTENT CREATIVE', 'DIRECTION'],
      delay: 320,
    },
  ],
  quote: '"Good design gets noticed. Great design gets remembered."',
};

export const OUR_WORK_DATA: EditsWorkData = {
  eyebrow: 'OUR WORK',
  headlineSegments: [
    { text: 'Work that ', fontClass: '', colorClass: '', hoverClass: 'ah-hover-purple' },
    { text: 'actually', fontClass: 'edits-serif-accent', colorClass: 'edits-why-h2-accent', hoverClass: 'ah-hover-slate' },
    { text: ' performs.', fontClass: '', colorClass: '', hoverClass: 'ah-hover-purple' },
  ],
  categories: ['All', 'Reels', 'Posts', 'Brand kits'],
  cards: [
    // Reels (8)
    {
      id: 'reel-01',
      type: 'reel',
      brand: 'Work 01',
      views: '',
      background: 'linear-gradient(180deg, #EDE3FA 0%, #AE88E8 100%)',
      poster: '/videos/work/reels/work-01-poster.jpg',
      video: '/videos/work/reels/work-01.mp4',
    },
    {
      id: 'reel-02',
      type: 'reel',
      brand: 'Work 02',
      views: '',
      background: 'linear-gradient(180deg, #EAF77F 0%, #C9B4DC 55%, #AE88E8 100%)',
      poster: '/videos/work/reels/work-02-poster.jpg',
      video: '/videos/work/reels/work-02.mp4',
    },
    {
      id: 'reel-03',
      type: 'reel',
      brand: 'Work 03',
      views: '',
      background: 'linear-gradient(180deg, #F8D6A8 0%, #F2B0AB 100%)',
      poster: '/videos/work/reels/work-03-poster.jpg',
      video: '/videos/work/reels/work-03.mp4',
    },
    {
      id: 'reel-04',
      type: 'reel',
      brand: 'Work 04',
      views: '',
      background: 'linear-gradient(160deg, #A8C4F8 0%, #AE88E8 100%)',
      poster: '/videos/work/reels/work-04-poster.jpg',
      video: '/videos/work/reels/work-04.mp4',
    },
    {
      id: 'reel-05',
      type: 'reel',
      brand: 'Work 05',
      views: '',
      background: 'linear-gradient(180deg, #F6DDEB 0%, #F8F0FA 100%)',
      poster: '/videos/work/reels/work-05-poster.jpg',
      video: '/videos/work/reels/work-05.mp4',
    },
    {
      id: 'reel-06',
      type: 'reel',
      brand: 'Work 06',
      views: '',
      background: 'linear-gradient(180deg, #E2CBFF 0%, #F2B0AB 100%)',
      poster: '/videos/work/reels/work-06-poster.jpg',
      video: '/videos/work/reels/work-06.mp4',
    },
    {
      id: 'reel-07',
      type: 'reel',
      brand: 'Work 07',
      views: '',
      background: 'linear-gradient(180deg, #EAF77F 0%, #A8C4F8 100%)',
      poster: '/videos/work/reels/work-07-poster.jpg',
      video: '/videos/work/reels/work-07.mp4',
    },
    {
      id: 'reel-08',
      type: 'reel',
      brand: 'Work 08',
      views: '',
      background: 'linear-gradient(180deg, #F8D6A8 0%, #AE88E8 100%)',
      poster: '/videos/work/reels/work-08-poster.jpg',
      video: '/videos/work/reels/work-08.mp4',
    },

    // Posts (13)
    {
      id: 'post-01',
      type: 'post',
      brand: 'Advertisement Right',
      views: '',
      background: 'linear-gradient(180deg, #EDE3FA 0%, #AE88E8 100%)',
      image: '/videos/work/posts/advertisement-right.webp',
      alt: 'Advertisement Right post design',
    },
    {
      id: 'post-02',
      type: 'post',
      brand: 'Article 3 Left',
      views: '',
      background: 'linear-gradient(180deg, #F6DDEB 0%, #F8F0FA 100%)',
      image: '/videos/work/posts/article-3-left.webp',
      alt: 'Article 3 Left post design',
    },
    {
      id: 'post-03',
      type: 'post',
      brand: 'Celebs In Printed Clothes',
      views: '',
      background: 'linear-gradient(180deg, #F8D6A8 0%, #F2B0AB 100%)',
      image: '/videos/work/posts/celebs-in-printed-clothes.webp',
      alt: 'Celebs in printed clothes post design',
    },
    {
      id: 'post-04',
      type: 'post',
      brand: 'Copy Of Fashion Sale',
      views: '',
      background: 'linear-gradient(160deg, #A8C4F8 0%, #AE88E8 100%)',
      image: '/videos/work/posts/copy-of-fashion-sale.webp',
      alt: 'Fashion sale post design',
    },
    {
      id: 'post-05',
      type: 'post',
      brand: 'Cover',
      views: '',
      background: 'linear-gradient(180deg, #E2CBFF 0%, #F2B0AB 100%)',
      image: '/videos/work/posts/cover-post.webp',
      alt: 'Editorial cover post design',
    },
    {
      id: 'post-06',
      type: 'post',
      brand: 'Cover 1',
      views: '',
      background: 'linear-gradient(180deg, #EAF77F 0%, #C9B4DC 55%, #AE88E8 100%)',
      image: '/videos/work/posts/cover-1.webp',
      alt: 'Editorial cover variant post design',
    },
    {
      id: 'post-07',
      type: 'post',
      brand: 'Dot Visible Brochure',
      views: '',
      background: 'linear-gradient(180deg, #EAF77F 0%, #A8C4F8 100%)',
      image: '/videos/work/posts/dot-visible-brochure.webp',
      alt: 'Dot Visible brochure post design',
    },
    {
      id: 'post-08',
      type: 'post',
      brand: 'Halloween Fashion',
      views: '',
      background: 'linear-gradient(180deg, #F8D6A8 0%, #AE88E8 100%)',
      image: '/videos/work/posts/get-ready-to-be-fearlessly-fashionable-this-halloween.webp',
      alt: 'Halloween fashion post design',
    },
    {
      id: 'post-09',
      type: 'post',
      brand: 'KMP Statics',
      views: '',
      background: 'linear-gradient(180deg, #EDE3FA 0%, #AE88E8 100%)',
      image: '/videos/work/posts/kmp-statics.webp',
      alt: 'KMP statics post design',
    },
    {
      id: 'post-10',
      type: 'post',
      brand: 'Kochhars Static',
      views: '',
      background: 'linear-gradient(180deg, #F6DDEB 0%, #F8F0FA 100%)',
      image: '/videos/work/posts/kochhars-static.webp',
      alt: 'Kochhars static post design',
    },
    {
      id: 'post-11',
      type: 'post',
      brand: 'Malai',
      views: '',
      background: 'linear-gradient(180deg, #F8D6A8 0%, #F2B0AB 100%)',
      image: '/videos/work/posts/malai-post.webp',
      alt: 'Malai static post design',
    },
    {
      id: 'post-12',
      type: 'post',
      brand: 'SyncTrip Adventure',
      views: '',
      background: 'linear-gradient(160deg, #A8C4F8 0%, #AE88E8 100%)',
      image: '/videos/work/posts/plan-your-adventure-together-on-synctrip.webp',
      alt: 'Plan your adventure together on SyncTrip post design',
    },
    {
      id: 'post-13',
      type: 'post',
      brand: 'SyncTrip Adventure 1',
      views: '',
      background: 'linear-gradient(180deg, #E2CBFF 0%, #F2B0AB 100%)',
      image: '/videos/work/posts/plan-your-adventure-together-on-synctrip-1.webp',
      alt: 'Plan your adventure together on SyncTrip variant post design',
    },

    // Brand kits (11)
    {
      id: 'brand-kit-01',
      type: 'brand kit',
      brand: 'Brand Kit 01',
      views: '',
      background: 'linear-gradient(180deg, #EDE3FA 0%, #AE88E8 100%)',
      image: '/videos/work/brands/1.webp',
      alt: 'Brand Kit 01 work sample',
    },
    {
      id: 'brand-kit-02',
      type: 'brand kit',
      brand: 'Brand Kit 02',
      views: '',
      background: 'linear-gradient(180deg, #EAF77F 0%, #C9B4DC 55%, #AE88E8 100%)',
      image: '/videos/work/brands/2.webp',
      alt: 'Brand Kit 02 work sample',
    },
    {
      id: 'brand-kit-03',
      type: 'brand kit',
      brand: 'Brand Kit 03',
      views: '',
      background: 'linear-gradient(180deg, #F8D6A8 0%, #F2B0AB 100%)',
      image: '/videos/work/brands/3.webp',
      alt: 'Brand Kit 03 work sample',
    },
    {
      id: 'brand-kit-04',
      type: 'brand kit',
      brand: 'Brand Kit 04',
      views: '',
      background: 'linear-gradient(160deg, #A8C4F8 0%, #AE88E8 100%)',
      image: '/videos/work/brands/4.webp',
      alt: 'Brand Kit 04 work sample',
    },
    {
      id: 'brand-kit-05',
      type: 'brand kit',
      brand: 'Brand Kit 05',
      views: '',
      background: 'linear-gradient(180deg, #F6DDEB 0%, #F8F0FA 100%)',
      image: '/videos/work/brands/5.webp',
      alt: 'Brand Kit 05 work sample',
    },
    {
      id: 'brand-kit-06',
      type: 'brand kit',
      brand: 'Brand Kit 06',
      views: '',
      background: 'linear-gradient(180deg, #E2CBFF 0%, #F2B0AB 100%)',
      image: '/videos/work/brands/6.webp',
      alt: 'Brand Kit 06 work sample',
    },
    {
      id: 'brand-kit-07',
      type: 'brand kit',
      brand: 'Brand Kit 07',
      views: '',
      background: 'linear-gradient(180deg, #EAF77F 0%, #A8C4F8 100%)',
      image: '/videos/work/brands/7.webp',
      alt: 'Brand Kit 07 work sample',
    },
    {
      id: 'brand-kit-08',
      type: 'brand kit',
      brand: 'Brand Kit 08',
      views: '',
      background: 'linear-gradient(180deg, #F8D6A8 0%, #AE88E8 100%)',
      image: '/videos/work/brands/8.webp',
      alt: 'Brand Kit 08 work sample',
    },
    {
      id: 'brand-kit-09',
      type: 'brand kit',
      brand: 'Brand Kit 09',
      views: '',
      background: 'linear-gradient(180deg, #EDE3FA 0%, #AE88E8 100%)',
      image: '/videos/work/brands/9.webp',
      alt: 'Brand Kit 09 work sample',
    },
    {
      id: 'brand-kit-10',
      type: 'brand kit',
      brand: 'Brand Kit 10',
      views: '',
      background: 'linear-gradient(180deg, #F6DDEB 0%, #F8F0FA 100%)',
      image: '/videos/work/brands/10.webp',
      alt: 'Brand Kit 10 work sample',
    },
    {
      id: 'brand-kit-11',
      type: 'brand kit',
      brand: 'Brand Kit 11',
      views: '',
      background: 'linear-gradient(180deg, #F8D6A8 0%, #F2B0AB 100%)',
      image: '/videos/work/brands/11.webp',
      alt: 'Brand Kit 11 work sample',
    },
  ],
  cta: {
    label: 'See full portfolio',
    href: '/contact',
  },
};

export interface EditsShowcaseProps {
  designData?: EditsDesignData;
  workData?: EditsWorkData;
}

export default function EditsShowcase({
  designData = DESIGN_EDIT_DATA,
  workData = OUR_WORK_DATA,
}: EditsShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [isFading, setIsFading] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const [canScroll, setCanScroll] = useState(true);

  const filteredCards = workData.cards.filter((card) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Reels') return card.type === 'reel';
    if (activeFilter === 'Posts') return card.type === 'post';
    if (activeFilter === 'Brand kits') return card.type === 'brand kit';
    return true;
  });

  const handleFilterClick = useCallback(
    (cat: string) => {
      if (cat === activeFilter) return;
      setIsFading(true);
      setTimeout(() => {
        setActiveFilter(cat);
        if (scrollerRef.current) {
          scrollerRef.current.scrollLeft = 0;
        }
        setIsAtEnd(false);
        setTimeout(() => {
          setIsFading(false);
        }, 50);
      }, 150);
    },
    [activeFilter]
  );

  const handleScrollerScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScroll(maxScroll > 10);
    setIsAtEnd(el.scrollLeft >= maxScroll - 24);
  }, []);

  useEffect(() => {
    handleScrollerScroll();
    window.addEventListener('resize', handleScrollerScroll);
    return () => window.removeEventListener('resize', handleScrollerScroll);
  }, [handleScrollerScroll, filteredCards]);

  const handleNextClick = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const isReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollBehavior: ScrollBehavior = isReduced ? 'auto' : 'smooth';

    if (isAtEnd) {
      el.scrollTo({ left: 0, behavior: scrollBehavior });
    } else {
      const firstCard = el.querySelector<HTMLElement>('.ow-card');
      const step = firstCard ? firstCard.offsetWidth + 20 : 280;
      el.scrollBy({ left: step, behavior: scrollBehavior });
    }
  }, [isAtEnd]);

  return (
    <section className="edits-showcase-section" aria-label="Design and Work Showcase">
      <div className="edits-showcase-inner edits-page-container">
        <ServiceIntro
          asBlock={true}
          eyebrow={designData.eyebrow}
          headline={designData.headlineSegments}
          stats={designData.stats}
          quote={designData.quote}
        />

        <div className="edits-ow-block">
          <div className="edits-ow-header">
            <Reveal delay={0}>
              <p className="edits-section-eyebrow edits-ow-eyebrow">{workData.eyebrow}</p>
            </Reveal>
            <Reveal delay={120}>
              <AnimatedHeading
                as="h2"
                segments={workData.headlineSegments}
                threshold={0.35}
                className="edits-ow-heading"
              />
            </Reveal>

            <Reveal delay={240}>
              <div className="ow-filters-group" role="group" aria-label="Filter work">
                {workData.categories.map((cat) => {
                  const isActive = activeFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={isActive}
                      className={`ow-filter-pill ${isActive ? 'is-active' : ''}`}
                      onClick={() => handleFilterClick(cat)}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <Reveal delay={360}>
            <div className="ow-carousel-outer" role="region" aria-label="Our work">
              <div
                ref={scrollerRef}
                className={`ow-carousel-scroller ${isFading ? 'is-fading' : ''}`}
                onScroll={handleScrollerScroll}
                tabIndex={0}
                aria-label="Scrollable cards gallery"
              >
                {filteredCards.map((card) => {
                  return (
                    <div
                      key={card.id}
                      className="ow-card"
                      style={{ background: card.background }}
                    >
                      {card.video ? (
                        <LazyVideo
                          src={card.video}
                          poster={card.poster || undefined}
                          ariaLabel={`${card.brand} ${card.type} video`}
                        />
                      ) : card.image ? (
                        <Image
                          src={card.image}
                          alt={card.alt ?? `${card.brand} work sample`}
                          fill
                          quality={85}
                          sizes="(min-width: 1024px) 222px, 190px"
                          className="ow-card-video object-cover"
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {canScroll ? (
                <button
                  type="button"
                  aria-label={isAtEnd ? 'Scroll back to beginning' : 'Next cards'}
                  className={`ow-next-btn ${isAtEnd ? 'is-rotated' : ''}`}
                  onClick={handleNextClick}
                >
                  <svg
                    className="ow-next-arrow"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
