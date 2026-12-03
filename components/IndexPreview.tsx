"use client";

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
    <section className="section" id="index" aria-labelledby="index-title">
      <div className="wrap">
        <div className="section-head reveal">
          <h2 className="slash" id="index-title">index/</h2>
          <p className="sub-zh">網站索引</p>
        </div>
        <div className="index-grid">
          <div className="index-list" role="tablist" aria-label="活動網站索引" aria-orientation="vertical">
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
                <span className="host">{e.host}</span>
                <span className="name">{e.title}</span>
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
              <EventImage key={ev.id} src={ev.image} title={ev.title} alt={`${ev.title}（${ev.id} ${ev.typeZh}）主視覺`} />
            </div>
            <div className="preview-body">
              <p className="mono">{ev.id} / {ev.type} <span className="px" aria-hidden="true"></span></p>
              <h3 className="preview-title">{ev.title}</h3>
              <p className="muted">{ev.subtitle} · {ev.typeZh}</p>
              <p className="muted">{ev.slogan}</p>
              <p className="mono small"><time dateTime={ev.dateISO}>{ev.dateText}</time> / {ev.venue}</p>
            </div>
            <div className="preview-actions">
              <button type="button" className="btn btn-secondary" onClick={() => select(current - 1, false)}><span>← prev</span></button>
              <button type="button" className="btn btn-secondary" onClick={() => select(current + 1, false)}><span>Next →</span></button>
              <a className="btn btn-primary" href={ev.url} target="_blank" rel="noopener">
                <span>{ev.host}</span><span className="arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
