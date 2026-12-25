import EventCard from "./EventCard";
import { events } from "@/lib/events";

export default function ReviewPanel() {
  return (
    <section className="section" id="review" aria-labelledby="review-title">
      <div className="wrap">
        <div className="section-head reveal">
          <h2 id="review-title">
            <span className="slash">four-years-in-review/</span>
            <span className="sub-zh">東海大學工設系第35屆 四年活動回顧</span>
          </h2>
        </div>
        <div className="cards">
          {events.map((ev) => (
            <EventCard key={ev.id} ev={ev} total={events.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
