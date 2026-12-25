export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-mark">
          <h1 className="wordmark" id="hero-title">
            <span aria-hidden="true">THUiD</span>
            <span className="colon" aria-hidden="true"><i></i><i></i></span>
            <span aria-hidden="true">35</span>
            <span className="sr-only">東海大學工設系第35屆 THUiD 35 — 東海大學工業設計學系 2023–2026 展覽回顧</span>
          </h1>
        </div>
        <div className="hero-grid">
          <div className="hero-cell hero-left">
            <p className="mono">2023 → 2026 / tunghai university, taichung</p>
            <p className="slash">thuid-35th/</p>
          </div>
          <div className="hero-cell">
            <p className="hero-intro">
              東海大學工業設計學系（東海大學工設系）第 35 屆，從大一期末展到東海工設週，四年、四場展覽、一個班。把我們走過的每一場活動，一次攤開在同一張面板上。
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#review"><span>瀏覽回顧面板</span><span className="arrow" aria-hidden="true">↓</span></a>
              <a className="btn btn-secondary" href="#timeline"><span>時間軸</span><span className="arrow" aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
