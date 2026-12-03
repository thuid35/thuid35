"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IG_URL } from "@/lib/seo";

const links = [
  ["#card-2023", "2023"],
  ["#card-2024", "2024"],
  ["#card-2025", "2025"],
  ["#card-2026", "2026"],
  ["#index", "index"],
  ["#timeline", "timeline"],
];

export default function Header() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const desktop = window.matchMedia("(min-width: 1100px)");
    const ratios: Record<string, number> = {};
    const targets = links
      .map(([h]) => document.getElementById(h.slice(1)))
      .filter((t): t is HTMLElement => !!t);

    const compute = () => {
      let best: string | null = null;
      let bestR = 0;
      targets.forEach((t) => {
        const r = ratios[t.id] || 0;
        if (r > bestR) { best = t.id; bestR = r; }
      });
      if (best && /^card-/.test(best) && desktop.matches) best = null; // all four cards visible at once
      setActive(best);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          ratios[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0;
        });
        compute();
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1], rootMargin: "-120px 0px -30% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    desktop.addEventListener("change", compute);
    return () => {
      io.disconnect();
      desktop.removeEventListener("change", compute);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="header-row">
        <Link className="logo" href="/" aria-label="THUiD 35 首頁">
          THUiD<span className="px" aria-hidden="true"></span>35
        </Link>
        <div className="header-actions">
          <a className="link-sub" href="https://id.thu.edu.tw/" target="_blank" rel="noopener">id.thu.edu.tw ↗</a>
          <a className="btn btn-primary btn-sm" href={IG_URL} target="_blank" rel="noopener">
            <span>instagram</span><span className="arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <nav className="subnav" aria-label="頁面導覽">
        <span className="subnav-spacer" aria-hidden="true"></span>
        <ul>
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href} aria-current={active === href.slice(1) ? "true" : undefined}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
