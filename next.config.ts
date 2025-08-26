/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  eslint: {
    // Build vaqtida ESLint xatolarini e'tiborsiz qoldirish
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Build vaqtida TypeScript xatolarini e'tiborsiz qoldirish
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
