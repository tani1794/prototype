import { useMemo, useState, type CSSProperties } from "react";
import {
  CircleChip,
  FrostPanel,
  GlassButton,
  GlassField,
  GlassIconButton,
  GlassSelect,
  GlassSwitch,
  HexChip,
  Icon,
  PokerChip,
  Stepper,
  Swatch,
} from "./glass";
import { GlassBackground } from "./scene/GlassBackground";
import { WeatherCard } from "./weather";
import { CameraRail } from "./CameraRail";
import "./App.css";

const A = (p: string) => `${import.meta.env.BASE_URL}assets/${p}`;

const SCENES = [
  { id: "sunset", name: "Sunset", a: "#FFC04D", b: "#FF5A4E" },
  { id: "lagoon", name: "Lagoon", a: "#6E7BFF", b: "#5FD3FF" },
  { id: "mint", name: "Mint", a: "#3EE0B0", b: "#2FBF7F" },
  { id: "violet", name: "Violet", a: "#5B3BFF", b: "#A98BFF" },
  { id: "night", name: "Night", a: "#0E1A3A", b: "#3C8DFF" },
  { id: "ember", name: "Ember", a: "#0A0A0A", b: "#F2913A" },
];

type Device = { id: number; name: string; room: string; on: boolean };
const DEVICES: Device[] = [
  { id: 1, name: "Ceiling light", room: "Living", on: true },
  { id: 2, name: "Floor lamp", room: "Living", on: false },
  { id: 3, name: "Air purifier", room: "Bedroom", on: true },
  { id: 4, name: "Desk light", room: "Studio", on: true },
  { id: 5, name: "Speaker", room: "Studio", on: false },
  { id: 6, name: "Kettle", room: "Kitchen", on: false },
  { id: 7, name: "Under-cabinet strip", room: "Kitchen", on: true },
];

type Tab = "home" | "climate" | "devices";

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [scene, setScene] = useState("lagoon");
  const [applied, setApplied] = useState("lagoon");
  const [away, setAway] = useState(true);
  const [allLights, setAllLights] = useState(true);
  const [query, setQuery] = useState("");
  const [devices, setDevices] = useState(DEVICES);
  const [onlyOn, setOnlyOn] = useState(false);
  const [locating, setLocating] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  // climate
  const [target, setTarget] = useState(22);
  const [preset, setPreset] = useState(20);
  const [fan, setFan] = useState(35);
  const [timer, setTimer] = useState<number | null>(10);
  const [humidity, setHumidity] = useState(50);

  const s = SCENES.find((x) => x.id === applied)!;
  const notify = (msg: string) => {
    setToast(msg);
    window.clearTimeout((notify as unknown as { t?: number }).t);
    (notify as unknown as { t?: number }).t = window.setTimeout(() => setToast(null), 2200);
  };

  const visible = useMemo(
    () =>
      devices.filter(
        (d) => (!onlyOn || d.on) && `${d.name} ${d.room}`.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [devices, query, onlyOn],
  );
  const onCount = devices.filter((d) => d.on).length;

  const setAll = (v: boolean) => {
    setAllLights(v);
    setDevices((ds) => ds.map((d) => (/light|lamp|strip/i.test(d.name) ? { ...d, on: v } : d)));
  };

  return (
    <div className="app" style={{ "--scene-a": s.a, "--scene-b": s.b } as CSSProperties}>
      <div className="backdrop" aria-hidden="true" />
      <GlassBackground scene={applied} />
      <CameraRail />

      <header className="top">
        <div>
          <h1>Lumen Home</h1>
          <p className="muted">Liquid Glass control kit · {onCount} {onCount === 1 ? "device" : "devices"} on</p>
        </div>
        <nav className="tabs" aria-label="Sections" data-glass="8 16 5 1">
          {(["home", "climate", "devices"] as Tab[]).map((t) => (
            <button key={t} className={tab === t ? "is-active" : ""} aria-current={tab === t ? "page" : undefined} onClick={() => setTab(t)}>
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </nav>
      </header>

      {tab === "home" && (
        <main className="home">
          <WeatherCard />
          <section className="stage" aria-label="Quick controls">
            <h2 className="eyebrow">Quick controls</h2>
            <div className="pill-grid">
              <GlassButton variant="primary" onClick={() => { setApplied(scene); notify(`Scene “${SCENES.find((x) => x.id === scene)!.name}” started`); }}>
                Start scene
              </GlassButton>
              <GlassButton variant="secondary" onClick={() => notify("Schedule saved for 19:00")}>
                Schedule
              </GlassButton>
              <GlassIconButton icon={<Icon.Target />} onClick={() => { setLocating(true); notify("Pinging hub devices…"); setTimeout(() => setLocating(false), 1600); }} className={locating ? "is-busy" : ""}>
                {locating ? "Locating…" : "Locate"}
              </GlassIconButton>
              <GlassField placeholder="Find device" aria-label="Find device" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && setTab("devices")} />
              <GlassSelect checked={away} onChange={setAway}>Away mode</GlassSelect>
              <GlassSwitch checked={allLights} onChange={setAll}>All lights</GlassSwitch>
            </div>
          </section>

          <FrostPanel className="scenes" glass="20 56 9 1.5">
            <div className="panel-head">
              <h2>Light scenes</h2>
              <span className="muted">Pick, then Start scene</span>
            </div>
            <div className="scenes__body">
              <div className="swatch-grid">
                {SCENES.map((x) => (
                  <Swatch key={x.id} name={x.name} a={x.a} b={x.b} selected={scene === x.id} onSelect={() => setScene(x.id)} />
                ))}
              </div>
              <div className="hero">
                <div className="hero__glow" aria-hidden="true" />
                <img className="hero__block" src={A("glass_block.png")} alt="" width={453} height={338} />
                <p className="hero__caption">
                  <b>{s.name}</b>
                  <span className="muted">active scene</span>
                </p>
              </div>
            </div>
          </FrostPanel>
        </main>
      )}

      {tab === "climate" && (
        <main className="climate">
          <FrostPanel glass="20 56 9 1.5">
            <div className="panel-head">
              <h2>Climate</h2>
              <span className="muted">Living room</span>
            </div>
            <Stepper values={[16, 20, 24, 28]} value={preset} onChange={(v) => { setPreset(v); setTarget(v); }} unit="°" sub={(v) => ({ 16: "Sleep", 20: "Eco", 24: "Comfort", 28: "Warm" })[v] ?? ""} />

            <h3 className="section">Target</h3>
            <div className="chip-row">
              <div className="big-chip" aria-live="polite">
                <button aria-label="Lower temperature" onClick={() => setTarget((t) => Math.max(12, t - 1))}>−</button>
                <span className="big-chip__num">{target}°</span>
                <button aria-label="Raise temperature" onClick={() => setTarget((t) => Math.min(30, t + 1))}>+</button>
              </div>
              <label className="slider-chip">
                <input type="range" min={0} max={100} value={fan} onChange={(e) => setFan(+e.target.value)} style={{ "--v": `${fan}%` } as CSSProperties} aria-label="Fan strength" />
                <span>Fan {fan < 34 ? "soft" : fan < 67 ? "medium" : "strong"}</span>
              </label>
            </div>

            <h3 className="section">Sleep timer · hours</h3>
            <div className="circle-row">
              {[6, 10, 14].map((h) => (
                <CircleChip key={h} active={timer === h} onClick={() => setTimer(h)} label={`${h}h`}>
                  {h}
                </CircleChip>
              ))}
              <CircleChip active={timer === null} onClick={() => setTimer(null)} label="Off">
                <Icon.Rings />
              </CircleChip>
            </div>

            <h3 className="section">Humidity · %</h3>
            <div className="hex-row">
              {[40, 50, 60].map((h) => (
                <HexChip key={h} value={h} unit="%" active={humidity === h} onClick={() => setHumidity(h)} />
              ))}
            </div>
          </FrostPanel>

          <FrostPanel className="energy" glass="20 56 9 1.5">
            <div className="panel-head">
              <h2>Energy this week</h2>
              <span className="muted">kWh</span>
            </div>
            <div className="poker-row">
              <PokerChip src={A("chip_16.png")} value="16 kWh" label="Mon" />
              <PokerChip src={A("chip_12.png")} value="12 kWh" label="Tue" />
              <PokerChip src={A("chip_24.png")} value="24 kWh" label="Wed" />
            </div>
            <GlassButton variant="secondary" onClick={() => notify("Eco plan applied: −8% this week")}>Eco plan</GlassButton>
          </FrostPanel>
        </main>
      )}

      {tab === "devices" && (
        <main className="devices">
          <div className="devices__bar">
            <GlassField placeholder="Search devices or rooms" aria-label="Search devices" value={query} onChange={(e) => setQuery(e.target.value)} />
            <GlassSelect checked={onlyOn} onChange={setOnlyOn}>Only on</GlassSelect>
          </div>
          <FrostPanel glass="20 56 9 1.5">
            <ul className="device-list">
              {visible.map((d) => (
                <li key={d.id}>
                  <div>
                    <b>{d.name}</b>
                    <span className="muted">{d.room}</span>
                  </div>
                  <GlassSwitch size="sm" checked={d.on} onChange={(v) => setDevices((ds) => ds.map((x) => (x.id === d.id ? { ...x, on: v } : x)))}>
                    {d.on ? "On" : "Off"}
                  </GlassSwitch>
                </li>
              ))}
              {visible.length === 0 && <li className="empty muted">No devices match “{query}”.</li>}
            </ul>
          </FrostPanel>
        </main>
      )}

      <div className={`toast ${toast ? "is-shown" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
