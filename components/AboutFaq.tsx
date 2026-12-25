import Link from "next/link";
import { events } from "@/lib/events";
import { DEPT_URL, FAQ_ITEMS, IG_URL, UNIVERSITY_URL, VENUE_FULL_ADDRESS } from "@/lib/seo";

export default function AboutFaq() {
  return (
    <>
      <section className="chapter" id="about" aria-labelledby="about-title">
        <div className="container">
          <div className="chapter-head reveal">
            <div className="chapter-index">
              <span className="roman" aria-hidden="true">IV</span>
              <span className="chapter-slug">about-thuid-35/</span>
            </div>
            <div>
              <h2 className="chapter-title" id="about-title">關於東海大學工設系第35屆</h2>
            </div>
          </div>

          <div className="about-grid">
            <div className="about-copy reveal">
              <p>
                <strong>THUiD 35</strong> 是
                <a className="inline-link" href={UNIVERSITY_URL} target="_blank" rel="noopener">東海大學</a>
                <a className="inline-link" href={DEPT_URL} target="_blank" rel="noopener">工業設計學系（東海大學工設系）</a>
                第 35 屆的官方展覽回顧檔案。從大一基礎訓練到大型主題策展，完整保存本屆 2023 至 2026 年間在臺中東海大學工業設計系館舉辦的每一場展覽紀錄與作品網站。
              </p>
              <p className="about-secondary">
                四年來共推出四場代表性展覽：
                {events.map((ev, idx) => (
                  <span key={ev.id}>
                    {idx > 0 ? (idx === events.length - 1 ? "與 " : "、") : ""}
                    <Link className="inline-link" href={ev.archivePath}>
                      {ev.id} {ev.typeZh}《{ev.title}》
                    </Link>
                  </span>
                ))}
                ，涵蓋工業設計、產品設計、展場規劃、互動藝術與 3D 列印等多元創作領域。
              </p>
            </div>

            <div className="meta-card reveal">
              <dl className="meta-list">
                <div>
                  <dt>university</dt>
                  <dd>
                    <a className="inline-link" href={UNIVERSITY_URL} target="_blank" rel="noopener">
                      東海大學 Tunghai University&#160;↗
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>department</dt>
                  <dd>
                    <a className="inline-link" href={DEPT_URL} target="_blank" rel="noopener">
                      東海大學工業設計學系（東海大學工設系）&#160;↗
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>cohort</dt>
                  <dd>第 35 屆 / THUiD 35（2023 → 2026）</dd>
                </div>
                <div>
                  <dt>venue</dt>
                  <dd>{VENUE_FULL_ADDRESS}</dd>
                </div>
                <div>
                  <dt>community</dt>
                  <dd>
                    <a className="inline-link" href={IG_URL} target="_blank" rel="noopener">
                      Instagram @thuid.35&#160;↗
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="chapter" id="faq" aria-labelledby="faq-title">
        <div className="container">
          <div className="faq-layout">
            <div className="reveal">
              <div className="chapter-index">
                <span className="roman" aria-hidden="true">V</span>
                <span className="chapter-slug">frequently-asked/</span>
              </div>
              <h2 className="chapter-title" id="faq-title" style={{ marginTop: 14 }}>
                東海大學工設系展覽常見問題
              </h2>
              <p className="chapter-lead">
                關於 THUiD 35 展覽歷程、地點交通與官方網站入口的快速說明。
              </p>
            </div>

            <div className="faq-list reveal">
              {FAQ_ITEMS.map((item, idx) => (
                <details className="faq-item" key={item.question} open={idx === 0}>
                  <summary className="faq-q">
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">+</span>
                  </summary>
                  <p className="faq-a">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
