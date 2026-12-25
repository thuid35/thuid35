import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EventImage from "@/components/EventImage";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Ticker from "@/components/Ticker";
import { colorStyle, events, getEventById } from "@/lib/events";
import { buildEventJsonLd, serializeJsonLd } from "@/lib/jsonld";
import {
  DEPT_URL,
  SITE_LAST_MODIFIED_ISO,
  SITE_NAME,
  SITE_URL,
  UNIVERSITY_URL,
  VENUE_FULL_ADDRESS,
} from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return events.map((ev) => ({ id: ev.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const ev = getEventById(id);
  if (!ev) return {};

  const title = ev.sitelinkTitle;
  const description = ev.sitelinkDescription;
  const ogImageAlt = `${ev.sitelinkTitle}｜${SITE_NAME}主視覺`;
  const ogImageUrl = `${SITE_URL}${ev.archivePath}/opengraph-image`;
  const twitterImageUrl = `${SITE_URL}${ev.archivePath}/twitter-image`;

  return {
    title,
    description,
    keywords: ev.keywords,
    alternates: {
      canonical: ev.archivePath,
      languages: {
        "zh-Hant-TW": ev.archivePath,
        "x-default": ev.archivePath,
      },
    },
    openGraph: {
      title: `${title}｜${SITE_NAME}`,
      description,
      type: "article",
      publishedTime: ev.dateISO,
      modifiedTime: SITE_LAST_MODIFIED_ISO,
      section: ev.typeZh,
      tags: ev.keywords,
      url: ev.archivePath,
      locale: "zh_TW",
      siteName: SITE_NAME,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title}｜${SITE_NAME}`,
      description,
      images: [
        {
          url: twitterImageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
  };
}

export default async function EventArchivePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ev = getEventById(id);
  if (!ev) notFound();

  const idx = events.findIndex((item) => item.id === ev.id);
  const prev = events[(idx - 1 + events.length) % events.length];
  const next = events[(idx + 1) % events.length];
  const jsonLd = serializeJsonLd(buildEventJsonLd(ev));
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <a className="skip" href="#event-main">跳到主要內容</a>
      <Ticker />
      <Header isSubpage />
      <main id="event-main" className="archive-page">
        <article className="container" data-year={ev.id} style={colorStyle(ev)}>
          <div className="archive-frame">
            <nav className="breadcrumb" aria-label="麵包屑導覽">
              <ol>
                <li><Link href="/">東海大學工設系第35屆</Link></li>
                <li><Link href="/#review">四年活動回顧</Link></li>
                <li aria-current="page">{ev.id} {ev.typeZh}：{ev.title}</li>
              </ol>
            </nav>

            <div className="event-stripe" aria-hidden="true" />

            <header className="event-hero">
              <div className="event-hero-top">
                <span className="tag">{ev.type} · {ev.typeZh}</span>
                <span className="mono muted">
                  archive {pad(ev.index)} / {pad(events.length)} · {ev.id}
                </span>
              </div>
              <h1 className="event-h1">
                {ev.title}
                <span className="sr-only"> — {ev.id} 東海大學工設系（東海大學工業設計學系）第35屆{ev.typeZh}</span>
              </h1>
              <p className="event-subtitle">{ev.subtitle} · 東海大學工業設計學系第35屆 {ev.typeZh}</p>
            </header>

            <div className="event-layout">
              <div className="event-visual">
                <EventImage
                  src={ev.image}
                  title={ev.title}
                  alt={`${ev.title}（${ev.id} 東海大學工設系${ev.typeZh}）主視覺`}
                  width={ev.imageWidth}
                  height={ev.imageHeight}
                  eager
                />
              </div>

              <div className="event-panel">
                <h2 className="event-subhead">exhibition-overview / 展覽簡介與基本資訊</h2>
                <p className="event-slogan">{ev.slogan}</p>
                <p className="event-summary">{ev.summary}</p>

                <dl className="meta-list" style={{ padding: 0 }}>
                  <div>
                    <dt>exhibition</dt>
                    <dd>{ev.id} {ev.typeZh}（{ev.subtitle}）</dd>
                  </div>
                  <div>
                    <dt>date</dt>
                    <dd>
                      <time dateTime={`${ev.dateISO}/${ev.endISO}`}>{ev.dateText}</time>
                    </dd>
                  </div>
                  <div>
                    <dt>venue</dt>
                    <dd>{ev.venue}</dd>
                  </div>
                  <div>
                    <dt>address</dt>
                    <dd>{VENUE_FULL_ADDRESS}</dd>
                  </div>
                  <div>
                    <dt>organizer</dt>
                    <dd>
                      <a className="inline-link" href={UNIVERSITY_URL} target="_blank" rel="noopener">東海大學</a>
                      {" "}
                      <a className="inline-link" href={DEPT_URL} target="_blank" rel="noopener">工業設計學系（東海大學工設系）</a>
                      第35屆
                    </dd>
                  </div>
                  <div>
                    <dt>admission</dt>
                    <dd>免費開放參觀</dd>
                  </div>
                </dl>

                <div className="event-cta">
                  <a className="btn btn-year" href={ev.url} target="_blank" rel="noopener">
                    <span>前往 {ev.host}</span>
                    <span className="sr-only"> — {ev.title}官方網站</span>
                    <span className="arrow" aria-hidden="true">↗</span>
                  </a>
                  <Link className="btn btn-secondary" href="/#review">
                    <span>回到全部展覽回顧</span>
                    <span className="arrow" aria-hidden="true">←</span>
                  </Link>
                </div>
              </div>
            </div>

            <nav className="event-nav" aria-label="前後檔展覽導覽">
              <Link className="event-nav-link" href={prev.archivePath}>
                <span className="mono muted">← previous / {prev.id} {prev.typeZh}</span>
                <span className="event-nav-title">{prev.title}</span>
              </Link>
              <Link className="event-nav-link" href={next.archivePath}>
                <span className="mono muted">next / {next.id} {next.typeZh} →</span>
                <span className="event-nav-title">{next.title}</span>
              </Link>
            </nav>

            <section className="event-siblings" aria-labelledby="all-exhibitions-title">
              <div className="event-siblings-head">
                <h2 id="all-exhibitions-title">東海大學工設系第35屆 2023–2026 四年展覽檔案</h2>
                <Link className="mono inline-link" href="/">thuid.net 首頁 →</Link>
              </div>
              <div className="event-siblings-grid">
                {events.map((item) => (
                  <Link
                    key={item.id}
                    href={item.archivePath}
                    className="event-sibling"
                    style={colorStyle(item)}
                    aria-current={item.id === ev.id ? "page" : undefined}
                  >
                    <span className="mono muted">{item.id} · {item.typeZh}</span>
                    <strong>{item.title}</strong>
                    <span className="mono muted">{item.host}</span>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
