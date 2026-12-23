/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Foto ras anjing dari TheDogAPI.
    remotePatterns: [{ protocol: 'https', hostname: 'cdn2.thedogapi.com' }],
  },
};

export default nextConfig;