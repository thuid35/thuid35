import type { NextConfig } from "next";
import { events } from "./lib/events";
import { AI_CONTENT_SIGNAL, AI_LINK_HEADER } from "./lib/seo";

// Google Tag Manager + GA4 endpoints.
const gtm = "https://www.googletagmanager.com";
const ga = "https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com";

const csp = [
  "default-src 'self'",
  // Next.js injects inline bootstrap scripts; nonces would force dynamic rendering.
  `script-src 'self' 'unsafe-inline' ${gtm}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  `img-src 'self' data: ${ga}`,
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
  { key: "Content-Signal", value: AI_CONTENT_SIGNAL },
  { key: "Link", value: AI_LINK_HEADER },
];

const immutableCache = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The site uses pre-optimized static WebP/SVG assets with plain <img>; turning the optimizer
  // off removes /_next/image (a DoS/SSRF attack surface) while preserving fast local delivery.
  images: { unoptimized: true },
  // Inline the (small) global CSS into the HTML so it is not a render-blocking request.
  experimental: { inlineCss: true },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/images/:path*", headers: immutableCache },
      { source: "/icon.svg", headers: immutableCache },
      { source: "/favicon.ico", headers: immutableCache },
      { source: "/apple-touch-icon.png", headers: immutableCache },
      { source: "/opengraph-image", headers: immutableCache },
      { source: "/twitter-image", headers: immutableCache },
      { source: "/events/:id/opengraph-image", headers: immutableCache },
      { source: "/events/:id/twitter-image", headers: immutableCache },
    ];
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
