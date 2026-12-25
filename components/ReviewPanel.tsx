import EventCard from "./EventCard";
import { events } from "@/lib/events";

export default function ReviewPanel() {
  return (
    <section className="chapter" id="review" aria-labelledby="review-title">
      <div className="container">
        <div className="chapter-head reveal">
          <div className="chapter-index">
            <span className="roman" aria-hidden="true">I</span>
            <span className="chapter-slug">four-years-in-review/</span>
          </div>
          <div>
            <h2 className="chapter-title" id="review-title">東海大學工設系第35屆 四年展覽回顧</h2>
            <p className="chapter-lead">
              四場橫跨大一至工設週的實體策展紀錄，點擊展名可進入完整檔案頁，或直接前往各展覽獨立官方網站。
            </p>
          </div>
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
