import Link from "next/link";
import { events } from "@/lib/events";
import { DEPT_URL, FAQ_ITEMS, IG_URL, UNIVERSITY_URL, VENUE_FULL_ADDRESS } from "@/lib/seo";

export default function AboutFaq() {
  return (
    <>
      <section className="section" id="about" aria-labelledby="about-title">
        <div className="wrap">
          <div className="section-head reveal">
            <h2 id="about-title">
              <span className="slash">about/</span>
              <span className="sub-zh">關於東海大學工設系第35屆</span>
            </h2>
          </div>
          <div className="about-grid">
            <div className="about-copy reveal">
              <p>
                <strong>THUiD 35</strong> 是
                <a className="inline-link" href={UNIVERSITY_URL} target="_blank" rel="noopener">東海大學</a>
                <a className="inline-link" href={DEPT_URL} target="_blank" rel="noopener">工業設計學系（東海大學工設系）</a>
                第 35 屆的官方展覽回顧入口。從大一基礎訓練到大型主題策展，完整保存本屆 2023 至 2026 年間在臺中東海大學工業設計系館舉辦的每一場展覽紀錄與作品網站。
              </p>
              <p>
                四年來共推出四場代表性展覽：
                {events.map((ev, idx) => (
                  <span key={ev.id}>
                    {idx > 0 ? (idx === events.length - 1 ? "與" : "、") : ""}
                    <Link className="inline-link" href={ev.archivePath}>
                      {ev.id} {ev.typeZh}《{ev.title}》
                    </Link>
                  </span>
                ))}
                ，涵蓋工業設計、產品設計、展場規劃、互動藝術與 3D 列印等多元面向。
              </p>
            </div>
            <dl className="meta-list reveal">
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
                    Instagram @thuid.35 ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section-head reveal">
            <h2 id="faq-title">
              <span className="slash">faq/</span>
              <span className="sub-zh">東海大學工設系展覽常見問題</span>
            </h2>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => (
              <details className="faq-item reveal" key={item.question} open={idx === 0}>
                <summary className="faq-q">
                  <span>{item.question}</span>
                  <span className="faq-icon mono" aria-hidden="true">+</span>
                </summary>
                <p className="faq-a">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
