import EventImage from "./EventImage";
import { colorStyle, type EventItem } from "@/lib/events";

export default function EventCard({ ev, total }: { ev: EventItem; total: number }) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <article className="card reveal" id={`card-${ev.id}`} data-year={ev.id} style={colorStyle(ev)} aria-labelledby={`card-${ev.id}-title`}>
      <div className="stripe"><span className="mono">{pad(ev.index)} / {pad(total)}</span></div>
      <p className="big-year">{ev.id}</p>
      <div className="media">
        <EventImage src={ev.image} title={ev.title} alt={`${ev.title}（${ev.id} ${ev.typeZh}）主視覺`} />
      </div>
      <p className="tag">{ev.type}</p>
      <div>
        <h3 className="ev-title" id={`card-${ev.id}-title`}>{ev.title}</h3>
        <p className="ev-sub">{ev.subtitle} · {ev.typeZh}</p>
      </div>
      <p className="slogan">{ev.slogan}</p>
      <dl className="info">
        <div><dt>date</dt><dd><time dateTime={ev.dateISO}>{ev.dateText}</time></dd></div>
        <div><dt>venue</dt><dd>{ev.venue}</dd></div>
      </dl>
      <a className="btn btn-year" href={ev.url} target="_blank" rel="noopener">
        <span>{ev.host}</span><span className="arrow" aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
