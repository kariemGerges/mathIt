/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  generateEtags: true,
  // Optional: uncomment and add your domain when using next/image for external images
  // images: {
  //   remotePatterns: [
  //     { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
  //   ],
  // },
  // Ensure trailing slash behavior is explicit (default: false)
  trailingSlash: false,
};

module.exports = nextConfig;
