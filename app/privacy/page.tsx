import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Ticker from "@/components/Ticker";
import { buildInfoPageJsonLd, serializeJsonLd } from "@/lib/jsonld";
import { SITE_LAST_MODIFIED_ISO, SITE_NAME } from "@/lib/seo";

const title = "隱私權與資料使用聲明";
const description =
  "thuid.net 隱私權政策、匿名網站流量與效能分析工具說明、外部展覽子網域連結聲明與搜尋引擎／AI 爬蟲存取指引。";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/privacy",
    languages: { "zh-Hant-TW": "/privacy", "x-default": "/privacy" },
  },
  openGraph: {
    title: `${title}｜${SITE_NAME}`,
    description,
    type: "website",
    url: "/privacy",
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
  buildInfoPageJsonLd({ type: "WebPage", path: "/privacy", title, description }),
);

export default function PrivacyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <a className="skip" href="#privacy-main">跳到主要內容</a>
      <Ticker />
      <Header isSubpage />
      <main id="privacy-main">
        <article className="section">
          <div className="wrap">
            <nav className="breadcrumb" aria-label="麵包屑導覽">
              <ol>
                <li><Link href="/">東海大學工設系第35屆</Link></li>
                <li aria-current="page">隱私權與資料使用聲明</li>
              </ol>
            </nav>

            <header className="event-hero">
              <p className="mono muted">privacy / policy · updated {SITE_LAST_MODIFIED_ISO}</p>
              <h1 className="event-h1">隱私權與資料使用聲明</h1>
              <p className="event-subtitle">thuid.net 的個人資料保護、分析工具與 AI 爬蟲存取政策</p>
            </header>

            <div className="about-grid">
              <div className="about-copy">
                <h2>一、個人資料蒐集範圍</h2>
                <p>
                  本站（<code>thuid.net</code>）為東海大學工業設計學系第 35 屆（THUiD 35）建置之公開靜態展覽回顧入口網站。本站不提供會員註冊、登入、留言板、線上交易或表單上傳服務，亦不會主動蒐集、儲存或販售訪客的姓名、電子郵件、電話或其他可直接識別個人的敏感資訊。
                </p>
                <h2>二、匿名流量統計與效能監測</h2>
                <p>
                  為了評估各檔展覽介紹頁的瀏覽狀況並持續最佳化載入速度與 Core Web Vitals 指標，本站於正式部署環境使用 Vercel Web Analytics、Vercel Speed Insights 與 Google Tag Manager（GA4）收集彙總層級之匿名造訪與效能數據。訪客可隨時透過瀏覽器的 Cookie 管理或防追蹤設定停用第三方分析腳本，不影響本站任何公開內容的瀏覽。
                </p>
                <h2>三、外部網站與展覽子網域連結</h2>
                <p>
                  本站提供前往四個獨立展覽子網域（<code>2023ex.thuid.net</code>、<code>2024ex.thuid.net</code>、<code>2025ex.thuid.net</code>、<code>idweek.thuid.net</code>）以及東海大學官網、工設系網與 Instagram 的外部連結。當您離開本站前往外部網站時，將適用各該網站之隱私權與使用條款。
                </p>
                <h2>四、搜尋引擎與 AI 爬蟲存取授權</h2>
                <p>
                  本站所有公開頁面與結構化資料（JSON-LD、<code>/sitemap.xml</code>、<code>/llms.txt</code>、<code>/llms-full.txt</code> 及 <code>Accept: text/markdown</code> 回應）均明確歡迎搜尋引擎與 AI 代理人進行索引、檢索摘要與引用（HTTP 標頭宣告 <code>Content-Signal: search=yes, ai-input=yes, ai-train=yes</code>）。若對隱私權或內容權利有任何疑問，請透過{" "}
                  <Link className="inline-link" href="/contact">聯絡與參觀資訊頁</Link> 與我們聯繫。
                </p>
              </div>

              <dl className="meta-list">
                <div>
                  <dt>domain</dt>
                  <dd>thuid.net</dd>
                </div>
                <div>
                  <dt>updated</dt>
                  <dd>{SITE_LAST_MODIFIED_ISO}</dd>
                </div>
                <div>
                  <dt>analytics</dt>
                  <dd>Vercel Web Analytics、Vercel Speed Insights、Google Tag Manager（GA4）</dd>
                </div>
                <div>
                  <dt>ai signal</dt>
                  <dd>search=yes, ai-input=yes, ai-train=yes</dd>
                </div>
                <div>
                  <dt>machine index</dt>
                  <dd>
                    <a className="inline-link" href="/llms.txt">/llms.txt</a>
                    {" · "}
                    <a className="inline-link" href="/llms-full.txt">/llms-full.txt</a>
                    {" · "}
                    <a className="inline-link" href="/sitemap.xml">/sitemap.xml</a>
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
