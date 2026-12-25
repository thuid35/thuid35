import { colorStyle, events } from "@/lib/events";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-frame">
          <div className="hero-topbar mono">
            <span>TUNGHAI UNIVERSITY · TAICHUNG, TAIWAN</span>
            <span>2023 → 2026 / FOUR EXHIBITIONS · ONE CLASS</span>
          </div>

          <div className="hero-body">
            <div className="hero-title-wrap">
              <h1 className="hero-h1" id="hero-title">
                <span>THUiD</span>
                <span className="hero-h1-num">35</span>
                <span className="hero-h1-zh">東海大學工設系第35屆 展覽回顧</span>
              </h1>
            </div>

            <div className="hero-aside">
              <p className="hero-intro">
                THUiD 35 是東海大學工設系第35屆（東海大學工業設計學系）的展覽回顧，從大一期末展到東海工設週，四年、四場展覽、一個班，一次攤開在同一張檔案面板上。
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
          </div>

          <div className="hero-strip" aria-label="2023 至 2026 四檔展覽一覽">
            {events.map((ev) => (
              <div className="hero-strip-cell" style={colorStyle(ev)} key={ev.id}>
                <span className="hero-strip-year">{ev.id}</span>
                <span className="hero-strip-meta">{ev.typeZh} · {ev.subtitle}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
