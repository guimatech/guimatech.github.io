/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  ...(isGitHubPages && {
    output: "export",
    images: { unoptimized: true },
  }),
};

export default nextConfig;
