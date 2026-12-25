import Link from "next/link";
import { colorStyle, events } from "@/lib/events";

const stats: [string, string][] = [
  ["04", "exhibitions / 四場展覽"],
  ["03", "years (2024.01 → 2025.12)"],
  ["01", "class / 同班策展"],
  ["35", "th / 東海工設第35屆"],
];

export default function Timeline() {
  return (
    <section className="chapter" id="timeline" aria-labelledby="timeline-title">
      <div className="container">
        <div className="chapter-head reveal">
          <div className="chapter-index">
            <span className="roman" aria-hidden="true">III</span>
            <span className="chapter-slug">chronology/</span>
          </div>
          <div>
            <h2 className="chapter-title" id="timeline-title">活動時間軸</h2>
            <p className="chapter-lead">
              從 2024 年初的大一期末展到 2025 年底的東海工設週，依序紀錄每一場展覽的時間節點。
            </p>
          </div>
        </div>

        <div className="timeline-card reveal">
          <ol className="timeline">
            {events.map((ev) => (
              <li className="tl-item" style={colorStyle(ev)} key={ev.id}>
                <span className="tl-node" aria-hidden="true" />
                <p className="mono muted">
                  <time dateTime={`${ev.dateISO}/${ev.endISO}`}>{ev.dateText}</time>
                </p>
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

          <dl className="stats">
            {stats.map(([num, label]) => (
              <div className="stat" key={label}>
                <dt className="stat-num">{num}</dt>
                <dd className="mono" style={{ margin: 0 }}>{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
