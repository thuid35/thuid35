import { colorStyle, events } from "@/lib/events";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-eyebrow mono">
          <span>TUNGHAI UNIVERSITY · INDUSTRIAL DESIGN · TAICHUNG</span>
          <span>2023 — 2026 / FOUR EXHIBITIONS</span>
        </div>

        <h1 className="hero-h1" id="hero-title">
          <span className="hero-wordmark">
            <span>THUiD</span>
            <span className="hero-wordmark-num">35</span>
          </span>
          <span className="hero-h1-zh">東海大學工設系第35屆 展覽回顧</span>
        </h1>

        <div className="hero-split">
          <div className="hero-manifesto">
            <p className="hero-intro">
              THUiD 35 是東海大學工設系第35屆（東海大學工業設計學系）的展覽回顧，從大一期末展到東海工設週，四年、四場展覽、一個班，完整典藏每一段設計軌跡。
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#review">
                <span>瀏覽四年展覽</span>
                <span className="arrow" aria-hidden="true">↓</span>
              </a>
              <a className="btn btn-secondary" href="#timeline">
                <span>查看活動時間軸</span>
                <span className="arrow" aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <ul className="hero-roster" aria-label="2023 至 2026 四檔展覽一覽">
            {events.map((ev) => (
              <li className="hero-roster-item" style={colorStyle(ev)} key={ev.id}>
                <span className="roster-dot" aria-hidden="true" />
                <span className="roster-year">{ev.id}</span>
                <span className="roster-detail">
                  <span className="roster-name">{ev.typeZh} · {ev.title}</span>
                  <span className="roster-sub">{ev.subtitle}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
