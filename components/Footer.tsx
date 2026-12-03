import Link from "next/link";
import { events } from "@/lib/events";
import { IG_URL } from "@/lib/seo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <Link className="logo" href="/">THUiD<span className="px" aria-hidden="true"></span>35</Link>
            <p>東海大學工業設計學系 第35屆</p>
          </div>
          <div>
            <h2>events</h2>
            <ul>
              {events.map((ev) => (
                <li key={ev.id}><a href={ev.url} target="_blank" rel="noopener">{ev.host} ↗</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>links</h2>
            <ul>
              <li><a href="https://id.thu.edu.tw/" target="_blank" rel="noopener">id.thu.edu.tw ↗</a></li>
              <li><a href={IG_URL} target="_blank" rel="noopener">instagram ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">© 2026 thuid.net — made by thuid35</div>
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
