'use client';

import { useEffect, useState } from 'react';

const WHATSAPP_NUMBER = '7015705130' as const;
const MESSAGE =
  'Hi Aashi, I found your website and would like to talk about a project.' as const;

type EntrancePhase = 'init' | 'entering' | 'ready';

export default function WhatsAppButton() {
  const [phase, setPhase] = useState<EntrancePhase>('init');

  useEffect(() => {
    const enterTimer = window.setTimeout(() => {
      setPhase('entering');
    }, 600);

    const readyTimer = window.setTimeout(() => {
      setPhase('ready');
    }, 1050);

    return () => {
      window.clearTimeout(enterTimer);
      window.clearTimeout(readyTimer);
    };
  }, []);

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`;

  const motionClasses =
    phase === 'init'
      ? 'opacity-0 scale-75 transition-[opacity,transform] duration-[400ms] ease-out'
      : phase === 'entering'
        ? 'opacity-100 scale-100 transition-[opacity,transform] duration-[400ms] ease-out'
        : 'opacity-100 scale-100 transition-transform duration-200 hover:scale-110 hover:-translate-y-0.5';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={`fixed right-4 bottom-[max(26px,env(safe-area-inset-bottom))] md:right-8 md:bottom-[42px] z-50 box-border flex size-14 items-center justify-center rounded-full border-0 bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/50 motion-reduce:opacity-100 motion-reduce:scale-100 motion-reduce:transition-none ${motionClasses}`}
    >
      <svg
        viewBox="0 0 32 32"
        className="h-[30px] w-[30px] fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.396L3.1 29.02l6.786-1.78a12.74 12.74 0 0 0 6.118 1.56h.005c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.634-3.75-9.052A12.716 12.716 0 0 0 16.004 3.2Zm7.46 18.18c-.315.888-1.832 1.698-2.55 1.805-.65.098-1.474.14-2.38-.148-.548-.174-1.252-.406-2.154-.796-3.79-1.636-6.266-5.45-6.456-5.702-.188-.252-1.54-2.05-1.54-3.91 0-1.86.976-2.774 1.322-3.152.346-.378.756-.472 1.008-.472.252 0 .504.002.724.014.232.012.544-.088.85.65.315.756 1.072 2.616 1.166 2.805.094.19.158.41.032.662-.126.252-.19.41-.378.63-.188.22-.398.492-.568.66-.188.188-.384.394-.164.772.22.378.978 1.614 2.1 2.614 1.444 1.286 2.66 1.686 3.038 1.874.378.19.598.158.818-.094.22-.252.946-1.102 1.198-1.48.252-.378.504-.315.85-.188.346.126 2.205 1.04 2.583 1.228.378.19.63.284.724.44.094.158.094.914-.22 1.802Z" />
      </svg>
    </a>
  );
}
