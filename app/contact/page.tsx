import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Ticker from "@/components/Ticker";
import { buildInfoPageJsonLd, serializeJsonLd } from "@/lib/jsonld";
import {
  DEPT_EMAIL,
  DEPT_PHONE,
  DEPT_PHONE_DISPLAY,
  DEPT_URL,
  IG_URL,
  SITE_NAME,
  UNIVERSITY_URL,
  VENUE_FULL_ADDRESS,
} from "@/lib/seo";

const title = "聯絡與參觀資訊";
const description =
  "東海大學工設系第35屆（THUiD 35）展場地址、免費參觀說明、官方 Instagram 與東海大學工業設計學系系辦公開聯繫窗口。";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/contact",
    languages: { "zh-Hant-TW": "/contact", "x-default": "/contact" },
  },
  openGraph: {
    title: `${title}｜${SITE_NAME}`,
    description,
    type: "website",
    url: "/contact",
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
  buildInfoPageJsonLd({ type: "ContactPage", path: "/contact", title, description }),
);

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <a className="skip" href="#contact-main">跳到主要內容</a>
      <Ticker />
      <Header isSubpage />
      <main id="contact-main">
        <article className="section">
          <div className="wrap">
            <nav className="breadcrumb" aria-label="麵包屑導覽">
              <ol>
                <li><Link href="/">東海大學工設系第35屆</Link></li>
                <li aria-current="page">聯絡與參觀資訊</li>
              </ol>
            </nav>

            <header className="event-hero">
              <p className="mono muted">contact / visitor-information</p>
              <h1 className="event-h1">聯絡與參觀資訊</h1>
              <p className="event-subtitle">東海大學工業設計系館地址、官方社群與系辦公開聯繫方式</p>
            </header>

            <div className="about-grid">
              <div className="about-copy">
                <h2>展場位置與免費參觀說明</h2>
                <p>
                  東海大學工設系第 35 屆所舉辦的大一期末展《你說的今天，是昨天還是明天？》（Today, Yesterday, Tomorrow）、期末展《綺想 fantasy》、期中展《大厝特厝 Home, Redefined》與東海工設週《孵化 INKUBATION》（IDWeek - INKUBATION），皆於臺中市西屯區東海大學第一教學區內的<strong>東海大學工業設計系館</strong>（含 ID101、102 教室、ID105 等展演空間）舉辦。所有展覽均採免費開放參觀，歡迎校內師生、設計產業夥伴、高中學生與社會大眾前來交流。
                </p>
                <h2>如何聯繫 THUiD 35 第 35 屆團隊</h2>
                <p>
                  若您想詢問第 35 屆各場展覽紀錄、合作提案、媒體報導或追蹤最新設計活動，歡迎透過官方 Instagram{" "}
                  <a className="inline-link" href={IG_URL} target="_blank" rel="noopener">@thuid.35</a>{" "}
                  私訊聯繫，我們將由第 35 屆策展與公關同學儘速回覆。
                </p>
                <h2>東海大學工業設計學系系辦窗口</h2>
                <p>
                  若您的需求涉及系所正式行政公務、大學部／研究所招生、產學合作或校方公告查詢，請直接洽詢東海大學工業設計學系辦公室（右側提供系辦公開電子郵件與電話），或造訪{" "}
                  <a className="inline-link" href={DEPT_URL} target="_blank" rel="noopener">東海大學工業設計學系官方網站</a>。
                </p>
              </div>

              <dl className="meta-list">
                <div>
                  <dt>venue</dt>
                  <dd>{VENUE_FULL_ADDRESS}</dd>
                </div>
                <div>
                  <dt>admission</dt>
                  <dd>全面免費開放參觀</dd>
                </div>
                <div>
                  <dt>instagram</dt>
                  <dd>
                    <a className="inline-link" href={IG_URL} target="_blank" rel="noopener">
                      @thuid.35（第35屆官方社群）↗
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>dept email</dt>
                  <dd>
                    <a className="inline-link" href={`mailto:${DEPT_EMAIL}`}>{DEPT_EMAIL}</a>
                  </dd>
                </div>
                <div>
                  <dt>dept phone</dt>
                  <dd>
                    <a className="inline-link" href={`tel:${DEPT_PHONE}`}>{DEPT_PHONE_DISPLAY}</a>
                  </dd>
                </div>
                <div>
                  <dt>official</dt>
                  <dd>
                    <a className="inline-link" href={DEPT_URL} target="_blank" rel="noopener">id.thu.edu.tw ↗</a>
                    {" · "}
                    <a className="inline-link" href={UNIVERSITY_URL} target="_blank" rel="noopener">thu.edu.tw ↗</a>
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
