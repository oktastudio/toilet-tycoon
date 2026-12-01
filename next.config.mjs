/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // ESLint belum dipasang di Tahap 01. Pengecekan tipe memakai "npm run typecheck".
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
