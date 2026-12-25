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
              THUiD<span className="px" aria-hidden="true"></span>35
              <span className="sr-only"> 返回首頁</span>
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
                    <span className="sr-only"> 檔案</span>
                  </Link>
                  {" · "}
                  <a href={ev.url} target="_blank" rel="noopener">
                    {ev.host} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> {ev.id} 子網域</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="東海大學與本站資訊連結">
            <p className="footer-heading">links</p>
            <ul>
              <li><Link href="/about">about<span className="sr-only"> 關於東海大學工設系第35屆</span></Link></li>
              <li><Link href="/contact">contact<span className="sr-only"> 聯絡與參觀資訊</span></Link></li>
              <li><Link href="/privacy">privacy<span className="sr-only"> 隱私權與資料使用聲明</span></Link></li>
              <li>
                <a href={UNIVERSITY_URL} target="_blank" rel="noopener">
                  thu.edu.tw <span aria-hidden="true">↗</span>
                  <span className="sr-only"> 東海大學網站</span>
                </a>
              </li>
              <li>
                <a href={DEPT_URL} target="_blank" rel="noopener">
                  id.thu.edu.tw <span aria-hidden="true">↗</span>
                  <span className="sr-only"> 東海大學工業設計學系系網</span>
                </a>
              </li>
              <li>
                <a href={IG_URL} target="_blank" rel="noopener">
                  instagram <span aria-hidden="true">↗</span>
                  <span className="sr-only"> @thuid.35 社群</span>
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
