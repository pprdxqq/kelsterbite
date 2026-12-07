const isGitHubPages = process.env.GITHUB_PAGES === "true";
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? "/kelsterbite" : "",
  images: { unoptimized: true }
};
export default nextConfig;
