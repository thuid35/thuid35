"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { colorStyle, events } from "@/lib/events";
import { DEPT_URL, IG_URL } from "@/lib/seo";

const sectionLinks = [
  ["#review", "回顧"],
  ["#index", "索引"],
  ["#timeline", "時間軸"],
  ["#about", "關於"],
  ["#faq", "FAQ"],
];

export default function Header({ isSubpage = false }: { isSubpage?: boolean }) {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (isSubpage || !("IntersectionObserver" in window)) return;
    const ratios: Record<string, number> = {};
    const targets = sectionLinks
      .map(([h]) => document.getElementById(h.slice(1)))
      .filter((t): t is HTMLElement => !!t);

    const compute = () => {
      let best: string | null = null;
      let bestR = 0;
      targets.forEach((t) => {
        const r = ratios[t.id] || 0;
        if (r > bestR) { best = t.id; bestR = r; }
      });
      setActive(best);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          ratios[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0;
        });
        compute();
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1], rootMargin: "-100px 0px -30% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => {
      io.disconnect();
    };
  }, [isSubpage]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="logo" href="/" aria-label="東海大學工設系第35屆 THUiD 35 首頁">
          <span className="brand-bars" aria-hidden="true">
            <i /><i /><i />
          </span>
          <span>THUiD</span>
          <span className="logo-num">35</span>
          <span className="sr-only"> 首頁</span>
        </Link>

        <nav className="header-nav" aria-label="東海大學工設系第35屆網站導覽">
          <ul>
            {events.map((ev) => (
              <li key={ev.id} style={colorStyle(ev)}>
                <Link
                  href={ev.archivePath}
                  aria-current={pathname === ev.archivePath ? "page" : undefined}
                >
                  <span className="nav-dot" aria-hidden="true" />
                  <span>{ev.id}</span>
                  <span className="sr-only"> {ev.typeZh}《{ev.title}》回顧網站</span>
                </Link>
              </li>
            ))}
            <li className="nav-sep" aria-hidden="true" />
            {sectionLinks.map(([href, label]) => (
              <li key={href}>
                {isSubpage ? (
                  <Link href={`/${href}`}>{label}</Link>
                ) : (
                  <a href={href} aria-current={active === href.slice(1) ? "true" : undefined}>{label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a className="link-sub" href={DEPT_URL} target="_blank" rel="noopener">
            id.thu.edu.tw&#160;<span aria-hidden="true">↗</span>
            <span className="sr-only"> 東海大學工設系官網</span>
          </a>
          <a className="btn btn-primary btn-sm" href={IG_URL} target="_blank" rel="noopener">
            <span>Instagram</span>
            <span className="sr-only"> THUiD 35 官方 IG</span>
            <span className="arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
