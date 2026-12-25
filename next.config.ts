import type { NextConfig } from "next";
import { events } from "./lib/events";

// Event sub-sites whose key visuals are hot-linked on the page.
const imageHosts = events.map((ev) => new URL(ev.url).origin).join(" ");

// Google Tag Manager + GA4 endpoints.
const gtm = "https://www.googletagmanager.com";
const ga = "https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com";

const csp = [
  "default-src 'self'",
  // Next.js injects inline bootstrap scripts; nonces would force dynamic rendering.
  `script-src 'self' 'unsafe-inline' ${gtm}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  `img-src 'self' data: ${imageHosts} ${ga}`,
  `connect-src 'self' ${ga}`,
  `frame-src ${gtm}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The site uses plain <img>; turning the optimizer off removes /_next/image
  // (a DoS target and the entry point of 2026's image-related RCE/SSRF advisories).
  images: { unoptimized: true },
  // Inline the (small) global CSS into the HTML so it is not a render-blocking request.
  experimental: { inlineCss: true },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return events.map((ev) => ({
      source: `/${ev.id}`,
      destination: ev.archivePath,
      permanent: true,
    }));
  },
};

export default nextConfig;
