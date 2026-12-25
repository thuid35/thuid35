import Link from "next/link";
import { events } from "@/lib/events";
import { DEPT_URL, IG_URL, UNIVERSITY_URL } from "@/lib/seo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <Link className="logo" href="/" aria-label="THUiD 35 返回首頁">
              <span className="brand-bars" aria-hidden="true">
                <i /><i /><i />
              </span>
              <span>THUiD</span>
              <span className="logo-num">35</span>
              <span className="sr-only"> 返回首頁</span>
            </Link>
            <p>東海大學工業設計學系（東海大學工設系）第35屆官方展覽回顧檔案</p>
          </div>
          <nav aria-label="東海大學工設系第35屆展覽檔案與網站">
            <p className="footer-heading">Exhibitions</p>
            <ul>
              {events.map((ev) => (
                <li key={ev.id}>
                  <Link href={ev.archivePath}>
                    {ev.id} {ev.title}
                    <span className="sr-only"> 檔案</span>
                  </Link>
                  {" · "}
                  <a className="footer-ext" href={ev.url} target="_blank" rel="noopener">
                    {ev.host}&#160;<span aria-hidden="true">↗</span>
                    <span className="sr-only"> {ev.id} 子網域</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="東海大學與系所相關連結">
            <p className="footer-heading">Directory</p>
            <ul>
              <li>
                <a className="footer-ext" href={UNIVERSITY_URL} target="_blank" rel="noopener">
                  thu.edu.tw&#160;<span aria-hidden="true">↗</span>
                  <span className="sr-only"> 東海大學網站</span>
                </a>
              </li>
              <li>
                <a className="footer-ext" href={DEPT_URL} target="_blank" rel="noopener">
                  id.thu.edu.tw&#160;<span aria-hidden="true">↗</span>
                  <span className="sr-only"> 東海大學工業設計學系系網</span>
                </a>
              </li>
              <li>
                <a className="footer-ext" href={IG_URL} target="_blank" rel="noopener">
                  instagram&#160;<span aria-hidden="true">↗</span>
                  <span className="sr-only"> @thuid.35 社群</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer-colophon">
          <span>© 2026 thuid.net — 東海大學工業設計學系第35屆 made by thuid35</span>
          <span>Tunghai University · Taichung, Taiwan</span>
        </div>

        <div className="footer-giant" aria-hidden="true">
          <svg viewBox="0 0 1000 188" width="100%" preserveAspectRatio="xMidYMax meet" focusable="false">
            <text x="0" y="192" textLength="690" lengthAdjust="spacingAndGlyphs">THUiD</text>
            <text className="giant-serif" x="720" y="192" textLength="280" lengthAdjust="spacingAndGlyphs">35</text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
