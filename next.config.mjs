/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // One root layout per language, so the 404 for unknown URLs needs its own <html>.
  experimental: { globalNotFound: true, agentUpgrade: false },
  // No generated AGENTS.md in the repo.
  agentRules: false,
  turbopack: { root: import.meta.dirname },
}

export default nextConfig
