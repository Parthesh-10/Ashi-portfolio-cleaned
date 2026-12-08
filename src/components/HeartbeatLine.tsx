'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSPropertiesWithVars } from '@/types/css';

const HEARTBEAT_PATH =
  'M0,34 L77,34 L82,29 L87,29 L91,34 L110,34 L115,37 L120,8 L127,38 L135,34 L169,34 L173,30 L178,30 L182,34 L218,34 L222,30 L227,30 L231,34 L251,34 L256,37 L261,8 L268,38 L276,34 L383,34';

export default function HeartbeatLine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsPlaying(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const lineStyle: CSSPropertiesWithVars = {
    '--hb-duration': '1.5s',
  };

  return (
    <div
      ref={containerRef}
      data-playing={isPlaying ? 'true' : 'false'}
      style={lineStyle}
      className="box-border w-full"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 383 50"
        className="block h-auto w-full overflow-visible"
        aria-hidden="true"
      >
        <path
          d={HEARTBEAT_PATH}
          pathLength={1}
          fill="none"
          stroke="#E2854B"
          strokeWidth={1.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="hb-trace-path"
        />
      </svg>
    </div>
  );
}
