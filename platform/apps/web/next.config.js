/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/images/**',
      },
    ],
  },
  // این بخش برای فعال کردن ویژگی‌های جدید و آزمایشی Next.js است
  experimental: {
    typedRoutes: true,
  },
};

module.exports = nextConfig;