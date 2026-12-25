"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import EventImage from "./EventImage";
import { colorStyle, events } from "@/lib/events";

export default function IndexPreview() {
  const [current, setCurrent] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = events.length;
  const ev = events[current];

  const select = (i: number, focusTab: boolean) => {
    const next = (i + n) % n;
    setCurrent(next);
    if (focusTab) tabRefs.current[next]?.focus();
  };

  const onTabKey = (e: React.KeyboardEvent, k: number) => {
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown": e.preventDefault(); select(k + 1, true); break;
      case "ArrowLeft":
      case "ArrowUp": e.preventDefault(); select(k - 1, true); break;
      case "Home": e.preventDefault(); select(0, true); break;
      case "End": e.preventDefault(); select(n - 1, true); break;
    }
  };

  const onPanelKey = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).closest("a")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); select(current + 1, false); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); select(current - 1, false); }
  };

  return (
    <section className="chapter" id="index" aria-labelledby="index-title">
      <div className="container">
        <div className="chapter-head reveal">
          <div className="chapter-index">
            <span className="roman" aria-hidden="true">II</span>
            <span className="chapter-slug">exhibition-index/</span>
          </div>
          <div>
            <h2 className="chapter-title" id="index-title">展覽網站索引</h2>
            <p className="chapter-lead">
              透過鍵盤方向鍵或點擊列表快速切換檢視各屆展覽主視覺、簡介與官方子網域入口。
            </p>
          </div>
        </div>

        <div className="index-shell reveal">
          <div className="index-list" role="tablist" aria-label="東海大學工設系第35屆活動網站索引" aria-orientation="vertical">
            {events.map((e, k) => (
              <button
                key={e.id}
                ref={(el) => { tabRefs.current[k] = el; }}
                type="button"
                role="tab"
                id={`tab-${e.id}`}
                aria-selected={k === current}
                aria-controls="index-panel"
                tabIndex={k === current ? 0 : -1}
                style={colorStyle(e)}
                onClick={() => select(k, false)}
                onKeyDown={(evt) => onTabKey(evt, k)}
              >
                <span className="index-tab-text">
                  <span className="index-tab-host">{e.host}</span>
                  <span className="index-tab-name">{e.title}</span>
                </span>
                <span className="index-tab-year" aria-hidden="true">{e.id}</span>
              </button>
            ))}
          </div>

          <div
            className="preview"
            id="index-panel"
            role="tabpanel"
            aria-labelledby={`tab-${ev.id}`}
            data-year={ev.id}
            style={colorStyle(ev)}
            tabIndex={0}
            onKeyDown={onPanelKey}
          >
            <div className="preview-media">
              <EventImage
                key={ev.id}
                src={ev.image}
                title={ev.title}
                alt={`${ev.title}（${ev.id} 東海大學工設系${ev.typeZh}）索引預覽`}
                width={ev.imageWidth}
                height={ev.imageHeight}
              />
            </div>
            <div className="preview-body">
              <p className="mono muted">{ev.id} / {ev.type} · {ev.typeZh}</p>
              <p className="preview-title">
                <Link className="ev-title-link" href={ev.archivePath}>
                  {ev.title}
                  <span className="sr-only">（網站索引預覽）</span>
                </Link>
              </p>
              <p className="ev-sub">{ev.subtitle}</p>
              <p className="preview-summary">{ev.summary}</p>
              <p className="mono muted">
                <time dateTime={`${ev.dateISO}/${ev.endISO}`}>{ev.dateText}</time> / {ev.venue}
              </p>
            </div>
            <div className="preview-actions">
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => select(current - 1, false)}><span>← 上一檔</span></button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => select(current + 1, false)}><span>下一檔 →</span></button>
              <a className="btn btn-year" href={ev.url} target="_blank" rel="noopener">
                <span>{ev.host}</span>
                <span className="sr-only"> — 立即造訪 {ev.title} 展覽網站</span>
                <span className="arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
