/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // All imagery is served locally from /public/images — no remote
  // image domains are required. Add a remotePatterns entry here only
  // if you later pull photos from an external CMS or CDN.
};

module.exports = nextConfig;
