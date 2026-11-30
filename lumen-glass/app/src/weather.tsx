import { useMemo, useState } from "react";

type Cond = "sun" | "cloud" | "rain";
const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"] as const;
// mock 7-day forecast (high, low, feels, condition)
const FORECAST: Record<(typeof DAYS)[number], [number, number, number, Cond]> = {
  MON: [24, 17, 23, "cloud"],
  TUE: [21, 15, 19, "rain"],
  WED: [25, 18, 24, "cloud"],
  THU: [28, 23, 26, "sun"],
  FRI: [30, 22, 31, "sun"],
  SAT: [26, 19, 25, "cloud"],
  SUN: [22, 16, 20, "rain"],
};

function CondIcon({ c }: { c: Cond }) {
  if (c === "sun")
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="8" fill="none" stroke="currentColor" strokeWidth="2.6" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return <line key={i} x1={24 + Math.cos(a) * 13} y1={24 + Math.sin(a) * 13} x2={24 + Math.cos(a) * 18} y2={24 + Math.sin(a) * 18} stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />;
        })}
      </svg>
    );
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M15 32h19a7 7 0 0 0 0-14 10 10 0 0 0-19-2 8 8 0 0 0 0 16Z" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
      {c === "rain" && [17, 24, 31].map((x) => <line key={x} x1={x} y1="37" x2={x - 2} y2="43" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />)}
    </svg>
  );
}

/** Weather card after the reference: refraction of the 3D meadow is done in the WebGL pass via data-glass. */
export function WeatherCard() {
  const todayIdx = (new Date().getDay() + 6) % 7;
  const [day, setDay] = useState<(typeof DAYS)[number]>(DAYS[todayIdx]);
  const [hi, lo, feels, cond] = FORECAST[day];
  const date = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + (DAYS.indexOf(day) - todayIdx));
    const wd = d.toLocaleDateString("en-US", { weekday: "long" });
    const mon = d.toLocaleDateString("en-US", { month: "short" });
    return `${wd} ${d.getDate()}, ${mon} ${d.getFullYear()}`;
  }, [day, todayIdx]);

  return (
    <section className="weather" data-glass="48 120 1.4 5.5" aria-label="Weather">
      <div className="weather__top">
        <div>
          <p className="weather__date">{date}</p>
          <p className="weather__temp" aria-live="polite">
            <span className="weather__num">{hi}°</span>
            <span className="weather__unit">C</span>
          </p>
        </div>
        <div className="weather__side">
          <span className="weather__icon">
            <CondIcon c={cond} />
          </span>
          <p>Feels like {feels}°</p>
          <div className="weather__chips">
            <span aria-label={`High ${hi} degrees`}>↑ {hi}°</span>
            <span aria-label={`Low ${lo} degrees`}>↓ {lo}°</span>
          </div>
        </div>
      </div>
      <div className="weather__days" role="tablist" aria-label="Day">
        {DAYS.map((d) => (
          <button key={d} role="tab" aria-selected={d === day} className={d === day ? "is-active" : ""} onClick={() => setDay(d)}>
            {d}
          </button>
        ))}
      </div>
    </section>
  );
}
