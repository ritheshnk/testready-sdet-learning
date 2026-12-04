/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  ...(isGitHubPages
    ? {
        output: 'export',
        trailingSlash: true,
        basePath: '/testready-sdet-learning',
        distDir: '.next-pages-build',
        images: { unoptimized: true },
      }
    : {}),
};
export default nextConfig;
