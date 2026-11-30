/**
 * 20 camera stations placed through the page.
 * Scroll progress walks the rig from CAM 01 (the reference framing) to CAM 20;
 * the pose between stations is a Catmull-Rom spline, so moving between cameras is smooth.
 * Pose = [x, y (frame units, 0.5 = centre), dolly (negative = closer), roll (rad)].
 */
export type Pose = [number, number, number, number];

export const CAMERA_COUNT = 20;

export const CAMERAS: Pose[] = Array.from({ length: CAMERA_COUNT }, (_, i) => {
  const a = i / (CAMERA_COUNT - 1);
  return [
    0.15 * Math.sin(i * 0.9),                                   // truck left / right
    0.5 + 0.1 * Math.sin(i * 0.7),                              // pedestal up / down the column
    -0.3 * Math.sin(a * Math.PI) * (i % 2 ? 1 : 0.65),          // dolly in toward the middle of the page
    0.07 * Math.sin(i * 1.3),                                   // dutch roll
  ];
});

export const CAMERA_NAMES = CAMERAS.map((_, i) => `CAM ${String(i + 1).padStart(2, "0")}`);

const cr = (p0: number, p1: number, p2: number, p3: number, t: number) =>
  0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);

/** Pose at a fractional station index u ∈ [0, 19]. */
export function poseAt(u: number): Pose {
  const n = CAMERA_COUNT - 1;
  const c = Math.min(Math.max(u, 0), n);
  const i = Math.min(Math.floor(c), n - 1);
  const t = c - i;
  const P = (k: number) => CAMERAS[Math.min(Math.max(k, 0), n)];
  return [0, 1, 2, 3].map((j) => cr(P(i - 1)[j], P(i)[j], P(i + 1)[j], P(i + 2)[j], t)) as Pose;
}

/** Events shared by the WebGL rig and the camera rail UI. */
export const CAMERA_EVENT = "lumen:camera";        // detail: { index, u }
export const CAMERA_GO_EVENT = "lumen:camera-go";  // detail: { index }
