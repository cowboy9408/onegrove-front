import createNextIntlPlugin from 'next-intl/plugin';
const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },
  images: {
    minimumCacheTTL: 60,
  },
  async headers() {
    return [
      {
        source: "/images/:path*", // /public/images 폴더 내 모든 이미지 대상
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache", // 캐시 무효화
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/',
        destination: `/ko/`
      }
    ];
  },
};

export default withNextIntl(nextConfig);
