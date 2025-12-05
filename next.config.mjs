/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'server18.mp3quran.net',
      },
    ],
  },
};

export default nextConfig;
