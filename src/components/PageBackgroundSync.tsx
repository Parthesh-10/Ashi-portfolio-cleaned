'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const WHITE_FOOTER_SERVICE_ROUTES = [
  '/service/branding',
  '/service/digital-marketing',
  '/service/edits',
];

export default function PageBackgroundSync() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const isWhiteFooterService = WHITE_FOOTER_SERVICE_ROUTES.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`)
    );

    if (pathname === '/about' || pathname.startsWith('/about/')) {
      document.body.style.backgroundColor = '#F3EDFC';
      document.documentElement.style.backgroundColor = '#F3EDFC';
    } else if (
      pathname === '/casestudy/aashidesignz' ||
      pathname.startsWith('/casestudy/aashidesignz/')
    ) {
      document.body.style.backgroundColor = '#F7F1FF';
      document.documentElement.style.backgroundColor = '#F7F1FF';
    } else if (
      pathname === '/casestudy/dot-visible' ||
      pathname.startsWith('/casestudy/dot-visible/') ||
      pathname === '/casestudy/dotvisible' ||
      pathname.startsWith('/casestudy/dotvisible/')
    ) {
      document.body.style.backgroundColor = '#FDF7EC';
      document.documentElement.style.backgroundColor = '#FDF7EC';
    } else if (
      pathname === '/casestudy/designer-to-god' ||
      pathname.startsWith('/casestudy/designer-to-god/')
    ) {
      document.body.style.backgroundColor = '#3D2E22';
      document.documentElement.style.backgroundColor = '#3D2E22';
    } else if (pathname === '/contact' || pathname.startsWith('/contact/')) {
      document.body.style.backgroundColor = '#DECBF6';
      document.documentElement.style.backgroundColor = '#DECBF6';
    } else if (
      !isWhiteFooterService &&
      (pathname === '/service' ||
        pathname.startsWith('/service/') ||
        pathname === '/services' ||
        pathname.startsWith('/services/'))
    ) {
      document.body.style.backgroundColor = '#F7F3FD';
      document.documentElement.style.backgroundColor = '#F7F3FD';
    } else {
      document.body.style.backgroundColor = '';
      document.documentElement.style.backgroundColor = '';
    }
  }, [pathname]);

  return null;
}
