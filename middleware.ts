import { NextResponse, type NextRequest } from "next/server";
import { getEventById } from "@/lib/events";
import {
  renderAboutMarkdown,
  renderContactMarkdown,
  renderEventMarkdown,
  renderHomeMarkdown,
  renderNotFoundMarkdown,
  renderPrivacyMarkdown,
} from "@/lib/markdown";
import { AI_CONTENT_SIGNAL, AI_LINK_HEADER } from "@/lib/seo";

function parseQ(accept: string, mediaType: string): number | null {
  const parts = accept.toLowerCase().split(",");
  for (const part of parts) {
    const [type, ...params] = part.trim().split(";");
    if (type.trim() === mediaType) {
      for (const p of params) {
        const [k, v] = p.trim().split("=");
        if (k === "q") {
          const parsed = Number.parseFloat(v);
          return Number.isNaN(parsed) ? 1 : parsed;
        }
      }
      return 1;
    }
  }
  return null;
}

function wantsMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const mdQ = parseQ(acceptHeader, "text/markdown");
  if (mdQ === null || mdQ <= 0) return false;
  const htmlQ = parseQ(acceptHeader, "text/html");
  if (htmlQ === null) return true;
  return mdQ >= htmlQ;
}

function isStaticOrMetadataRoute(pathname: string): boolean {
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/_vercel") ||
    pathname.startsWith("/images/") ||
    pathname === "/apple-icon" ||
    pathname === "/opengraph-image" ||
    pathname === "/twitter-image" ||
    /^\/events\/[^/]+\/(opengraph-image|twitter-image)$/.test(pathname)
  ) {
    return true;
  }
  return /\.[a-z0-9]{2,12}$/i.test(pathname);
}

function resolveMarkdown(pathname: string): { status: number; body: string } | { redirect: string } {
  const clean = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;

  if (clean === "/") return { status: 200, body: renderHomeMarkdown() };
  if (clean === "/about") return { status: 200, body: renderAboutMarkdown() };
  if (clean === "/contact") return { status: 200, body: renderContactMarkdown() };
  if (clean === "/privacy") return { status: 200, body: renderPrivacyMarkdown() };

  const shortMatch = clean.match(/^\/(\d{4})$/);
  if (shortMatch) {
    const ev = getEventById(shortMatch[1]);
    if (ev) return { redirect: ev.archivePath };
  }

  const eventMatch = clean.match(/^\/events\/([^/]+)$/);
  if (eventMatch) {
    const ev = getEventById(eventMatch[1]);
    if (ev) return { status: 200, body: renderEventMarkdown(ev) };
  }

  return { status: 404, body: renderNotFoundMarkdown(pathname) };
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isStaticOrMetadataRoute(pathname)) {
    return NextResponse.next();
  }

  const isGetOrHead = request.method === "GET" || request.method === "HEAD";
  if (isGetOrHead && wantsMarkdown(request.headers.get("accept"))) {
    const resolved = resolveMarkdown(pathname);

    if ("redirect" in resolved) {
      return NextResponse.redirect(new URL(resolved.redirect, request.url), 308);
    }

    const headers = new Headers({
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Content-Signal": AI_CONTENT_SIGNAL,
      Link: AI_LINK_HEADER,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control":
        resolved.status === 200
          ? "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400"
          : "no-store",
    });

    if (resolved.status === 404) {
      headers.set("X-Robots-Tag", "noindex");
    }

    return new NextResponse(request.method === "HEAD" ? null : resolved.body, {
      status: resolved.status,
      headers,
    });
  }

  const response = NextResponse.next();
  const existingVary = response.headers.get("Vary");
  if (!existingVary) {
    response.headers.set("Vary", "Accept");
  } else if (!existingVary.toLowerCase().includes("accept")) {
    response.headers.set("Vary", `${existingVary}, Accept`);
  }
  response.headers.set("Content-Signal", AI_CONTENT_SIGNAL);
  response.headers.set("Link", AI_LINK_HEADER);
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|_vercel|images/|favicon\\.ico|icon\\.svg|robots\\.txt|sitemap\\.xml|llms\\.txt|llms-full\\.txt|manifest\\.webmanifest).*)",
  ],
};
