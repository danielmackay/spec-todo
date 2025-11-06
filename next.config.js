/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // Static export for hosting anywhere
  reactStrictMode: true,
  compress: true,    // Enable gzip compression
};

module.exports = nextConfig;
