import Link from "next/link";
import EventImage from "./EventImage";
import { colorStyle, type EventItem } from "@/lib/events";

export default function EventCard({ ev, total }: { ev: EventItem; total: number }) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <article className="card reveal" id={`card-${ev.id}`} data-year={ev.id} style={colorStyle(ev)} aria-labelledby={`card-${ev.id}-title`}>
      <div className="card-top">
        <div className="card-meta-left">
          <p className="big-year">{ev.id}</p>
          <span className="mono muted">{pad(ev.index)} / {pad(total)}</span>
          <span className="tag">{ev.type}</span>
        </div>
        <Link className="mono card-archive-link" href={ev.archivePath}>
          archive →<span className="sr-only"> 查看 {ev.id} 東海大學工設系{ev.typeZh}《{ev.title}》展覽檔案</span>
        </Link>
      </div>

      <div className="media">
        <EventImage
          src={ev.image}
          title={ev.title}
          alt={`${ev.title}（${ev.id} 東海大學工設系${ev.typeZh}）主視覺`}
          width={ev.imageWidth}
          height={ev.imageHeight}
        />
      </div>

      <div className="card-title-group">
        <h3 className="ev-title" id={`card-${ev.id}-title`}>
          <Link className="ev-title-link" href={ev.archivePath}>{ev.title}</Link>
        </h3>
        <p className="ev-sub">
          {ev.subtitle} <span className="ev-type-zh">· {ev.typeZh}</span>
        </p>
      </div>

      <p className="slogan">{ev.slogan}</p>

      <dl className="info">
        <div>
          <dt>date</dt>
          <dd>
            <time dateTime={`${ev.dateISO}/${ev.endISO}`}>{ev.dateText}</time>
          </dd>
        </div>
        <div><dt>venue</dt><dd>{ev.venue}</dd></div>
      </dl>

      <div className="card-footer-row">
        <a className="btn btn-year" href={ev.url} target="_blank" rel="noopener">
          <span>{ev.host}</span>
          <span className="sr-only"> — 開啟 {ev.id} {ev.typeZh}《{ev.title}》官網</span>
          <span className="arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
