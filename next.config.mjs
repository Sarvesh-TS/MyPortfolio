const studies = "saaranj|neo-heights|snip-dark|samagra-interiors|bangalore-gastro|antara-studios"

// Inline scripts are needed because the pages are prebuilt; everything else is locked to this site.
const dev = process.env.NODE_ENV === "development"
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ")

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: csp },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
      ],
    },
    { source: "/ball/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
  ],
  // Addresses from the previous version of the site.
  redirects: async () => [
    { source: `/portfolio/:slug(${studies})`, destination: "/work/:slug", permanent: true },
    { source: "/portfolio/:path*", destination: "/work", permanent: true },
    { source: "/web-development/:path*", destination: "/work", permanent: true },
    { source: "/cybersecurity", destination: "/about", permanent: true },
    { source: "/accomplishments", destination: "/about", permanent: true },
    { source: "/certifications", destination: "/about", permanent: true },
  ],
}

export default nextConfig
