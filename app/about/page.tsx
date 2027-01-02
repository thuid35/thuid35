import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Ticker from "@/components/Ticker";
import { events } from "@/lib/events";
import { buildInfoPageJsonLd, serializeJsonLd } from "@/lib/jsonld";
import { DEPT_URL, IG_URL, SITE_NAME, UNIVERSITY_URL, VENUE_FULL_ADDRESS } from "@/lib/seo";

const title = "關於我們";
const description =
  "認識東海大學工設系第35屆（THUiD 35）2023–2026 四年策展歷程、四場代表性設計展覽與東海大學工業設計學系介紹。";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/about",
    languages: { "zh-Hant-TW": "/about", "x-default": "/about" },
  },
  openGraph: {
    title: `${title}｜${SITE_NAME}`,
    description,
    type: "website",
    url: "/about",
    locale: "zh_TW",
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: `${title}｜${SITE_NAME}`,
    description,
  },
};

const jsonLd = serializeJsonLd(
  buildInfoPageJsonLd({ type: "AboutPage", path: "/about", title, description }),
);

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <a className="skip" href="#about-main">跳到主要內容</a>
      <Ticker />
      <Header isSubpage />
      <main id="about-main">
        <article className="section">
          <div className="wrap">
            <nav className="breadcrumb" aria-label="麵包屑導覽">
              <ol>
                <li><Link href="/">東海大學工設系第35屆</Link></li>
                <li aria-current="page">關於我們</li>
              </ol>
            </nav>

            <header className="event-hero">
              <p className="mono muted">about / thuid-35th</p>
              <h1 className="event-h1">關於東海大學工設系第35屆（THUiD 35）</h1>
              <p className="event-subtitle">東海大學工業設計學系第 35 屆 2023–2026 四年策展歷程與官方回顧檔案</p>
            </header>

            <div className="about-grid">
              <div className="about-copy">
                <h2>網站定位與策展理念</h2>
                <p>
                  <strong>THUiD 35</strong> 是
                  <a className="inline-link" href={UNIVERSITY_URL} target="_blank" rel="noopener">東海大學</a>
                  <a className="inline-link" href={DEPT_URL} target="_blank" rel="noopener">工業設計學系（東海大學工設系）</a>
                  第 35 屆全班共同建立的官方活動回顧網站。自 2023 學年度入學起，我們在臺中大肚山上的東海大學工業設計系館內，從基礎造形實作一路走到大型主題策展，將四年四場實體展覽的完整紀錄濃縮在同一個永久入口中。
                </p>
                <p>
                  由於每一場展覽各自擁有獨立的視覺風格與專屬子網域，為了讓師長、親友、學弟妹以及對台灣工業設計教育感興趣的觀展者能夠一次回顧完整脈絡，我們建立了 <code>thuid.net</code> 作為統一總覽，同時提供清晰的展覽檔案頁、時間軸、常見問題以及支援搜尋引擎與 AI 代理人的結構化資料（JSON-LD、<code>llms.txt</code> 與 <code>Accept: text/markdown</code>）。
                </p>
                <h2>四年四場代表性展覽</h2>
                <p>
                  本屆四場展覽各自代表大學不同階段的設計探索：從記錄大一新生沒日沒夜投入實作的大一期末展《你說的今天，是昨天還是明天？》（Today, Yesterday, Tomorrow），到挑戰未來想像邊界的期末展《綺想 fantasy》、以工業設計視角重新詮釋居住與生活的期中展《大厝特厝 Home, Redefined》，再到整合工業設計、展場規劃、互動藝術、產品設計與 3D 列印能量的東海工設週《孵化 INKUBATION》（IDWeek - INKUBATION）。
                </p>
                <ul className="nf-links">
                  {events.map((ev) => (
                    <li key={ev.id}>
                      <Link className="inline-link" href={ev.archivePath}>
                        {ev.sitelinkTitle}（{ev.dateText} · {ev.venue}）
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="meta-list">
                <div>
                  <dt>organization</dt>
                  <dd>東海大學工業設計學系第 35 屆（THUiD 35）</dd>
                </div>
                <div>
                  <dt>university</dt>
                  <dd>
                    <a className="inline-link" href={UNIVERSITY_URL} target="_blank" rel="noopener">
                      東海大學 Tunghai University ↗
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>department</dt>
                  <dd>
                    <a className="inline-link" href={DEPT_URL} target="_blank" rel="noopener">
                      東海大學工業設計學系（東海大學工設系）↗
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>period</dt>
                  <dd>2023 → 2026（共 4 場實體展覽，全面免費參觀）</dd>
                </div>
                <div>
                  <dt>venue</dt>
                  <dd>{VENUE_FULL_ADDRESS}</dd>
                </div>
                <div>
                  <dt>instagram</dt>
                  <dd>
                    <a className="inline-link" href={IG_URL} target="_blank" rel="noopener">
                      @thuid.35 ↗
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>pages</dt>
                  <dd>
                    <Link className="inline-link" href="/contact">聯絡與參觀資訊</Link>
                    {" · "}
                    <Link className="inline-link" href="/privacy">隱私權聲明</Link>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
