/** @type {import('next').NextConfig} */
const isGithubActions = process.env.GITHUB_ACTIONS || false

let repo = ''
if (isGithubActions) {
  const repoName = process.env.GITHUB_REPOSITORY.replace(/.*?\//, '')
  repo = `/${repoName}`
}

const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: repo,
  assetPrefix: repo,
};

export default nextConfig;
