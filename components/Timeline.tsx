import Link from "next/link";
import { colorStyle, events } from "@/lib/events";

const stats: [string, string][] = [
  ["04", "exhibitions"],
  ["03", "years (2024.01 → 2025.12)"],
  ["01", "class"],
  ["35", "th"],
];

export default function Timeline() {
  return (
    <section className="section" id="timeline" aria-labelledby="timeline-title">
      <div className="wrap">
        <div className="section-head reveal">
          <h2 id="timeline-title">
            <span className="slash">timeline/</span>
            <span className="sub-zh">活動時間軸</span>
          </h2>
        </div>
        <ol className="timeline">
          {events.map((ev) => (
            <li className="tl-item reveal" style={colorStyle(ev)} key={ev.id}>
              <span className="tl-node" aria-hidden="true"></span>
              <p className="mono"><time dateTime={`${ev.dateISO}/${ev.endISO}`}>{ev.dateText}</time></p>
              <p className="tl-title">
                <Link className="ev-title-link" href={ev.archivePath}>
                  {ev.title}
                  <span className="sr-only">（{ev.id} 時間軸紀錄）</span>
                </Link>
              </p>
              <p className="mono muted">{ev.type} · {ev.typeZh}</p>
            </li>
          ))}
        </ol>
        <dl className="stats" style={{ margin: 0 }}>
          {stats.map(([num, label]) => (
            <div className="stat reveal" key={label}>
              <dt className="stat-num">{num}</dt>
              <dd className="mono" style={{ margin: 0 }}>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
