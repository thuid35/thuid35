const text =
  "thuid 35th — 2023 → 2026 — four exhibitions, one class — 東海大學工業設計學系 第35屆 — ";

function Row() {
  return (
    <div>
      {[0, 1, 2].map((i) => (
        <span className="ticker-group" data-text={text} key={i} />
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        <Row />
        <Row />
      </div>
    </div>
  );
}
