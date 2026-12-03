import EventCard from "./EventCard";
import { events } from "@/lib/events";

export default function ReviewPanel() {
  return (
    <section className="section" id="review" aria-labelledby="review-title">
      <div className="wrap">
        <div className="section-head reveal">
          <h2 className="slash" id="review-title">four-years-in-review/</h2>
          <p className="sub-zh">四年活動回顧</p>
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
