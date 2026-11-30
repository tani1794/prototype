import {
  useRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type InputHTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from "react";

export type PillVariant = "primary" | "secondary" | "icon" | "field" | "select" | "switch";

/** Moves the specular sheen toward the pointer (--mx / --my in %). */
function useSheen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const onPointerMove = (e: PointerEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return { ref, onPointerMove };
}

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

/* ------------------------------------------------------------------ icons */
export const Icon = {
  Target: () => (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="6.5" y="6.5" width="11" height="11" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Search: () => (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M15.5 15.5 20.5 20.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  Check: () => (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5 10 17.5 19.5 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Rings: () => (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
};

/* ------------------------------------------------------------------ pills */
type PillButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: PillVariant };

export function GlassButton({ variant = "primary", className, children, ...rest }: PillButtonProps) {
  const sheen = useSheen<HTMLButtonElement>();
  return (
    <button {...rest} {...sheen} className={cx("pill", `pill--${variant}`, className)}>
      <span className="pill__sheen" aria-hidden="true" />
      <span className="pill__label">{children}</span>
    </button>
  );
}

export function GlassIconButton({ icon, children, className, ...rest }: PillButtonProps & { icon: ReactNode }) {
  const sheen = useSheen<HTMLButtonElement>();
  return (
    <button {...rest} {...sheen} className={cx("pill", "pill--icon", className)}>
      <span className="pill__sheen" aria-hidden="true" />
      <span className="pill__bubble">{icon}</span>
      <span className="pill__label">{children}</span>
    </button>
  );
}

export function GlassField({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  const sheen = useSheen<HTMLLabelElement>();
  return (
    <label {...sheen} className={cx("pill", "pill--field", className)}>
      <span className="pill__sheen" aria-hidden="true" />
      <span className="pill__well">
        <input {...rest} className="pill__input" />
      </span>
      <span className="pill__trail" aria-hidden="true">
        <Icon.Search />
      </span>
    </label>
  );
}

export function GlassSelect({
  checked,
  onChange,
  children,
  className,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: ReactNode;
  className?: string;
}) {
  const sheen = useSheen<HTMLButtonElement>();
  return (
    <button
      {...sheen}
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cx("pill", "pill--select", checked && "is-on", className)}
    >
      <span className="pill__sheen" aria-hidden="true" />
      <span className="pill__label">{children}</span>
      <span className="pill__check">{checked && <Icon.Check />}</span>
    </button>
  );
}

export function GlassSwitch({
  checked,
  onChange,
  children,
  className,
  size,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: ReactNode;
  className?: string;
  size?: "sm";
}) {
  const sheen = useSheen<HTMLButtonElement>();
  return (
    <button
      {...sheen}
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cx("pill", "pill--switch", checked && "is-on", size === "sm" && "pill--sm", className)}
    >
      <span className="pill__sheen" aria-hidden="true" />
      <span className="pill__label">{children}</span>
      <span className="pill__track">
        <span className="pill__knob" />
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ panel pieces (reference B) */
export function FrostPanel({ children, className, style, glass }: { children: ReactNode; className?: string; style?: CSSProperties; glass?: string }) {
  return (
    <section className={cx("frost", className)} style={style} data-glass={glass}>
      {children}
    </section>
  );
}

export function Swatch({
  name,
  a,
  b,
  selected,
  onSelect,
}: {
  name: string;
  a: string;
  b: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={cx("swatch", selected && "is-selected")}
      style={{ "--a": a, "--b": b } as CSSProperties}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="swatch__fill" />
      <span className="swatch__label">{name}</span>
    </button>
  );
}

export function Stepper({
  values,
  value,
  onChange,
  unit,
  sub,
}: {
  values: number[];
  value: number;
  onChange: (v: number) => void;
  unit?: string;
  sub?: (v: number) => string;
}) {
  return (
    <div className="stepper" role="radiogroup">
      {values.map((v, i) => (
        <div className="stepper__cell" key={v}>
          {i > 0 && <span className="stepper__line" aria-hidden="true" />}
          <button
            type="button"
            role="radio"
            aria-checked={v === value}
            className={cx("stepper__value", v === value && "is-active")}
            onClick={() => onChange(v)}
          >
            <b>
              {v}
              {unit}
            </b>
            {sub && <small>{sub(v)}</small>}
          </button>
        </div>
      ))}
    </div>
  );
}

export function CircleChip({ active, onClick, children, label }: { active: boolean; onClick: () => void; children: ReactNode; label: string }) {
  return (
    <button type="button" className={cx("circle-chip", active && "is-active")} aria-pressed={active} onClick={onClick}>
      <span className="circle-chip__disc">{children}</span>
      <small>{label}</small>
    </button>
  );
}

export function HexChip({ active, onClick, value, unit }: { active: boolean; onClick: () => void; value: number; unit: string }) {
  return (
    <button type="button" className={cx("hex-chip", active && "is-active")} aria-pressed={active} onClick={onClick} aria-label={`${value}${unit}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d="M50 5 89 27.5v45L50 95 11 72.5v-45Z" />
      </svg>
      <span>{value}</span>
    </button>
  );
}

export function PokerChip({ src, value, label }: { src: string; value: string; label: string }) {
  return (
    <figure className="poker">
      <img src={src} alt={`${label}: ${value}`} width={140} height={131} />
      <figcaption>{label}</figcaption>
    </figure>
  );
}
