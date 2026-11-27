import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400,
    qualities: [80, 85, 88, 90],
  },
  async headers() {
    const cacheHeaders = [
      {
        key: 'Cache-Control',
        value: 'public, max-age=31536000, immutable',
      },
    ];
    return [
      { source: '/img/:path*', headers: cacheHeaders },
      { source: '/images/:path*', headers: cacheHeaders },
      { source: '/video/:path*', headers: cacheHeaders },
      { source: '/videos/:path*', headers: cacheHeaders },
      { source: '/tunnel/:path*', headers: cacheHeaders },
      { source: '/About%20me/:path*', headers: cacheHeaders },
      { source: '/hero/:path*', headers: cacheHeaders },
      { source: '/folder-content/:path*', headers: cacheHeaders },
      { source: '/edits/:path*', headers: cacheHeaders },
      { source: '/services/:path*', headers: cacheHeaders },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/service/ui-ux',
        destination: '/service/uiuxdesign',
      },
    ];
  },
};

export default nextConfig;
