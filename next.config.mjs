// Security headers live here (not in vercel.json) so `next start` serves them too and they can be tested locally.
const dev = process.env.NODE_ENV !== 'production'
// Vercel's toolbar on preview deployments loads from vercel.live; production never does.
const preview = process.env.VERCEL_ENV === 'preview'
const live = preview ? ' https://vercel.live https://*.pusher.com wss://*.pusher.com' : ''

// Content Security Policy: only our own files, Sanity (images and content API) and Cloudflare Turnstile.
// 'unsafe-inline' scripts are needed by the statically generated pages (Next's inline data and the
// theme script); no nonce is possible without rendering every request on the server.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''} https://challenges.cloudflare.com${live}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.sanity.io" + (preview ? ' https://vercel.live https://vercel.com' : ''),
  "font-src 'self'" + (preview ? ' https://vercel.live' : ''),
  "media-src 'self' https://cdn.sanity.io",
  `connect-src 'self' https://*.apicdn.sanity.io https://*.api.sanity.io https://challenges.cloudflare.com${dev ? ' ws:' : ''}${live}`,
  `frame-src https://challenges.cloudflare.com${live}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(dev ? [] : ['upgrade-insecure-requests']),
].join('; ')

const security = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // One root layout per language, so the 404 for unknown URLs needs its own <html>.
  experimental: { globalNotFound: true, agentUpgrade: false },
  // No generated AGENTS.md in the repo.
  agentRules: false,
  turbopack: { root: import.meta.dirname },
  async headers() {
    return [{ source: '/:path*', headers: security }]
  },
}

export default nextConfig
