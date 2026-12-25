import Link from "next/link";
import { events } from "@/lib/events";
import { DEPT_URL, IG_URL, UNIVERSITY_URL } from "@/lib/seo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <Link className="logo" href="/" aria-label="THUiD 35 東海大學工設系第35屆 首頁">
              THUiD<span className="px" aria-hidden="true"></span>35
            </Link>
            <p>東海大學工業設計學系（東海大學工設系）第35屆</p>
          </div>
          <nav aria-label="東海大學工設系第35屆展覽檔案與網站">
            <p className="footer-heading">events</p>
            <ul>
              {events.map((ev) => (
                <li key={ev.id}>
                  <Link href={ev.archivePath}>
                    {ev.id} {ev.title}
                  </Link>
                  {" · "}
                  <a href={ev.url} target="_blank" rel="noopener">
                    {ev.host} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> 東海大學工設系{ev.typeZh}《{ev.title}》官方網站</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="東海大學與系所相關連結">
            <p className="footer-heading">links</p>
            <ul>
              <li>
                <a href={UNIVERSITY_URL} target="_blank" rel="noopener">
                  thu.edu.tw <span aria-hidden="true">↗</span>
                  <span className="sr-only"> 東海大學官方網站</span>
                </a>
              </li>
              <li>
                <a href={DEPT_URL} target="_blank" rel="noopener">
                  id.thu.edu.tw <span aria-hidden="true">↗</span>
                  <span className="sr-only"> 東海大學工業設計學系（東海大學工設系）官方網站</span>
                </a>
              </li>
              <li>
                <a href={IG_URL} target="_blank" rel="noopener">
                  instagram <span aria-hidden="true">↗</span>
                  <span className="sr-only"> THUiD 35 官方 Instagram</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">© 2026 thuid.net — 東海大學工業設計學系第35屆 made by thuid35</div>
        <div className="footer-giant" aria-hidden="true">
          <svg viewBox="0 0 1000 188" width="100%" preserveAspectRatio="xMidYMax meet" focusable="false">
            <text x="0" y="196" textLength="668" lengthAdjust="spacingAndGlyphs">THUiD</text>
            <rect className="giant-px" x="684" y="152" width="44" height="44" />
            <text x="744" y="196" textLength="256" lengthAdjust="spacingAndGlyphs">35</text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
