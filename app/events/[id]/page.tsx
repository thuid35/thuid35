import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EventImage from "@/components/EventImage";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Ticker from "@/components/Ticker";
import { colorStyle, events, getEventById } from "@/lib/events";
import { buildEventJsonLd, serializeJsonLd } from "@/lib/jsonld";
import { DEPT_URL, SITE_NAME, UNIVERSITY_URL, VENUE_FULL_ADDRESS } from "@/lib/seo";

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
      title: `${title} — ${SITE_NAME}`,
      description,
      type: "article",
      url: ev.archivePath,
      locale: "zh_TW",
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${SITE_NAME}`,
      description,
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
      <main id="event-main">
        <article className="section" data-year={ev.id} style={colorStyle(ev)}>
          <div className="wrap">
            <nav className="breadcrumb" aria-label="麵包屑導覽">
              <ol>
                <li><Link href="/">東海大學工設系第35屆 THUiD 35</Link></li>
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
                  eager
                />
              </div>

              <div className="event-panel">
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

            <nav className="event-nav" aria-label="其他東海大學工設系第35屆展覽">
              <Link className="event-nav-link" href={prev.archivePath}>
                <span className="mono muted">← previous / {prev.id} {prev.typeZh}</span>
                <span className="event-nav-title">{prev.title}</span>
              </Link>
              <Link className="event-nav-link" href={next.archivePath}>
                <span className="mono muted">next / {next.id} {next.typeZh} →</span>
                <span className="event-nav-title">{next.title}</span>
              </Link>
            </nav>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
