import { useEffect, useState } from "react";
import { CAMERA_COUNT, CAMERA_EVENT, CAMERA_GO_EVENT, CAMERA_NAMES } from "./scene/cameras";

/** Glass rail listing the 20 cameras; follows scroll and lets you jump to a camera. */
export function CameraRail() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const on = (e: Event) => setActive((e as CustomEvent<{ index: number }>).detail.index);
    window.addEventListener(CAMERA_EVENT, on);
    return () => window.removeEventListener(CAMERA_EVENT, on);
  }, []);
  const go = (index: number) => window.dispatchEvent(new CustomEvent(CAMERA_GO_EVENT, { detail: { index } }));

  return (
    <nav className="cam-rail" data-glass="10 18 3 1.5" aria-label="Cameras">
      <span className="cam-rail__label" aria-live="polite">{CAMERA_NAMES[active]}</span>
      <ol>
        {Array.from({ length: CAMERA_COUNT }, (_, i) => (
          <li key={i}>
            <button
              className={i === active ? "is-active" : ""}
              aria-label={CAMERA_NAMES[i]}
              aria-current={i === active ? "true" : undefined}
              onClick={() => go(i)}
            />
          </li>
        ))}
      </ol>
    </nav>
  );
}
