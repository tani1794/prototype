/**
 * "Glass orbs" background — a code-only reproduction of the reference clip
 * (dark navy field, three stacked glowing glass spheres; over a 14 s loop the top
 * sphere rises and its inner ring centres like an iris, the bottom sphere sinks and
 * a smaller cyan sphere separates from it, halos breathe).
 *
 * Geometry was measured from three reference frames (0 s, 1 s, 5 s) in units of the
 * 9:16 frame height (y from the top, x = 0 at the centre column).
 * Motion: p = 0.5 - 0.5·cos(2πt/T) — a seamless ping-pong. Keyframe B is extrapolated
 * so that p(5 s) ≈ 0.81 lands on the 5 s reference frame.
 */

export const ORB_PERIOD = 14;

type K = { cy: number; r: number };
const lerpK = (a: K, frame5: K): [K, K] => {
  const p5 = 0.5 - 0.5 * Math.cos((2 * Math.PI * 5) / ORB_PERIOD); // ≈ 0.81
  return [a, { cy: a.cy + (frame5.cy - a.cy) / p5, r: a.r + (frame5.r - a.r) / p5 }];
};

// [keyframe A (0 s), keyframe B (extrapolated so 5 s matches)]
export const ORB_KEYS = {
  top: lerpK({ cy: 0.207, r: 0.159 }, { cy: 0.157, r: 0.179 }),
  topRing: lerpK({ cy: 0.244, r: 0.111 }, { cy: 0.161, r: 0.106 }),
  mid: lerpK({ cy: 0.402, r: 0.135 }, { cy: 0.402, r: 0.15 }),
  seed: lerpK({ cy: 0.67, r: 0.139 }, { cy: 0.545, r: 0.102 }),
  bottom: lerpK({ cy: 0.728, r: 0.173 }, { cy: 0.82, r: 0.185 }),
  bottomRing: lerpK({ cy: 0.69, r: 0.14 }, { cy: 0.82, r: 0.139 }),
};

/** Palette per light scene (reference = lagoon). */
export type OrbPalette = { bg: string; glow: string; top: string; mid: string; seed: string; bottom: string; accent: string };
export const ORB_PALETTES: Record<string, OrbPalette> = {
  lagoon: { bg: "#000514", glow: "#0A2FB8", top: "#2E8CFF", mid: "#1D3BFF", seed: "#12F2FF", bottom: "#0FB8FF", accent: "#1EE68E" },
  mint:   { bg: "#00100C", glow: "#0B6B5A", top: "#2EE0C0", mid: "#14A38A", seed: "#8CFFE0", bottom: "#1FD6A0", accent: "#C8FF6A" },
  sunset: { bg: "#140306", glow: "#B8340A", top: "#FF8A3A", mid: "#FF3F5E", seed: "#FFD36B", bottom: "#FF6A2A", accent: "#FFE08A" },
  violet: { bg: "#08031A", glow: "#4A1FC0", top: "#9A6BFF", mid: "#5B2BFF", seed: "#E08CFF", bottom: "#7A4DFF", accent: "#FF7AD8" },
  night:  { bg: "#00020A", glow: "#081E6E", top: "#2A5FD0", mid: "#1A2AA8", seed: "#5FB4FF", bottom: "#2A6FD8", accent: "#5AD0C0" },
  ember:  { bg: "#0C0402", glow: "#7A2A06", top: "#E0702A", mid: "#A8300E", seed: "#FFB04A", bottom: "#D8581A", accent: "#FFD06A" },
};

export const orbVert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;

export const orbFrag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes;          // render target px
uniform float uTime;
uniform float uPeriod;
uniform vec4 uCam;         // camera: x, y (frame units), dolly (- = closer), roll (rad)
uniform vec3 uBg, uGlow, uTop, uMid, uSeed, uBottom, uAccent;
// keyframes: (cyA, rA, cyB, rB) in frame-height units
uniform vec4 kTop, kTopRing, kMid, kSeed, kBottom, kBottomRing;

float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }

vec2 key(vec4 k, float p){ return vec2(mix(k.x, k.z, p), mix(k.y, k.w, p)); }

// glass sphere: tinted body, fresnel rim, crisp edge line, top/bottom caustic, halo
vec3 sphere(vec2 q, vec2 c, float r, vec3 col, float body, float halo, float px){
  float d = length(q - c);
  float inside = 1. - smoothstep(r - px, r + px, d);
  float x = clamp(d / r, 0., 1.);
  vec2 rel = (q - c) / r;
  vec3 o = vec3(0.);
  // body: denser toward the rim (looking through more glass), faint vertical gradient
  o += col * inside * body * (0.35 + 0.65 * pow(x, 3.0)) * (0.85 + 0.25 * rel.y);
  // fresnel rim glow inside the edge
  o += col * inside * pow(x, 14.) * 0.7;
  // crisp outline
  o += mix(col, vec3(1.), 0.3) * exp(-pow((d - r) / (px * 1.4), 2.)) * 0.38;
  // caustic crescents (light focused at the bottom & a thin cap at the top)
  float bottomCap = exp(-pow((rel.y - 0.78) / 0.09, 2.)) * smoothstep(0.75, 0.2, abs(rel.x));
  float topCap = exp(-pow((rel.y + 0.9) / 0.05, 2.)) * smoothstep(0.6, 0.1, abs(rel.x));
  o += mix(col, vec3(1.), 0.25) * inside * (bottomCap * 0.75 + topCap * 0.35);
  // outer halo
  o += col * halo * 0.6 * exp(-max(d - r, 0.) / (r * 0.3)) * (1. - inside);
  return o;
}

// glowing concentric ring + bright core (the iris)
vec3 iris(vec2 q, vec2 c, float r, vec2 core, vec3 col, float t, float px, float bias){
  float d = length(q - c);
  vec3 o = vec3(0.);
  // off-centre iris glows mostly on its lower arc; once centred (bias 0) it is uniform
  float arc = mix(1., 0.25 + 0.95 * smoothstep(-0.3, 0.9, (q.y - c.y) / r), bias);
  o += col * exp(-pow((d - r) / (r * 0.11), 2.)) * 0.9 * arc;                   // main ring
  o += col * (1. - smoothstep(0., r, d)) * 0.28;                           // filled lens
  o += mix(col, vec3(1.), 0.5) * exp(-length(q - core) / (r * 0.16)) * 1.3; // core
  // slow outward pulse ring
  float ph = fract(t / 3.5);
  float pr = r * (0.25 + ph * 1.1);
  o += col * exp(-pow((d - pr) / (r * 0.05), 2.)) * (1. - ph) * 0.35;
  return o;
}

// Each element lives at a depth z (+ toward the viewer). Positions/radii are the ones
// observed through the base camera (0, 0.5, dolly 0), so camera 01 reproduces the
// reference framing exactly; other cameras re-project them with perspective.
vec3 proj(vec2 obs, float r, float z){
  float d0 = 1. - z;                       // depth seen by the base camera
  vec2 w = vec2(obs.x, obs.y - 0.5) * d0;  // world position (relative to frame centre)
  float d = max(1. + uCam.z - z, 0.08);    // depth seen by the current camera
  vec2 s = (w - vec2(uCam.x, uCam.y - 0.5)) / d;
  return vec3(s + vec2(0., 0.5), r * d0 / d);
}

void main(){
  float H = uRes.y;
  // frame coordinates: y in frame heights from the top, x centred
  vec2 frag = vUv * uRes;
  vec2 q = vec2((frag.x - uRes.x * 0.5) / H, (uRes.y - frag.y) / H);
  // camera roll around the screen centre
  float cr = cos(-uCam.w), sr = sin(-uCam.w);
  vec2 qc = q - vec2(0., 0.5);
  q = vec2(cr * qc.x - sr * qc.y, sr * qc.x + cr * qc.y) + vec2(0., 0.5);
  float px = 1.2 / H;

  float t = uTime;
  float p = 0.5 - 0.5 * cos(6.2831853 * t / uPeriod);
  float breathe = 0.5 + 0.5 * sin(6.2831853 * t / (uPeriod * 0.5));

  vec2 kt = key(kTop, p), ktr = key(kTopRing, p), km = key(kMid, p);
  vec2 ks = key(kSeed, p), kb = key(kBottom, p), kbr = key(kBottomRing, p);
  // depths: top sphere is farthest, bottom sphere nearest
  vec3 T = proj(vec2(0., kt.x), kt.y, -0.30);
  vec3 TR = proj(vec2(0., ktr.x), ktr.y, -0.28);
  vec3 TC = proj(vec2(0., ktr.x + 0.02 * (1. - p)), 0., -0.28);
  vec3 M = proj(vec2(0., km.x), km.y, -0.08);
  vec3 S = proj(vec2(0., ks.x), ks.y, 0.06);
  vec3 B = proj(vec2(0., kb.x), kb.y, 0.18);
  vec3 BR = proj(vec2(0., kbr.x), kbr.y, 0.18);
  vec3 BC = proj(vec2(0., kbr.x - 0.03 * (1. - p)), 0., 0.18);
  vec3 G1 = proj(vec2(0., 0.5), 1., -0.9);                 // far light column
  vec3 G2 = proj(vec2(0., mix(0.78, 0.74, p)), 1., -0.2);  // halo behind the lower spheres

  // background: navy field with a column of light behind the spheres
  vec3 col = uBg;
  col += uGlow * 0.16 * exp(-pow((q.x - G1.x) / (0.2 * G1.z), 2.)) * smoothstep(0.9, 0.0, abs(q.y - G1.y));
  col += uGlow * 0.45 * exp(-length((q - G2.xy) / (vec2(0.24, 0.2) * G2.z)) * 2.2) * (0.85 + 0.3 * breathe);
  col += uGlow * 0.2 * exp(-length(q - T.xy) / (0.16 * T.z / max(kt.y, 1e-3) * kt.y));

  // spheres, back to front (additive light)
  col += sphere(q, B.xy, B.z, uBottom, 0.45, 0.5 + 0.15 * breathe, px);
  // bottom sphere is filled with light, strongest in its upper half
  float inB = 1. - smoothstep(B.z - px, B.z + px, length(q - B.xy));
  col += mix(uBottom, uSeed, 0.7) * inB * exp(-length((q - (B.xy - vec2(0., B.z * 0.3))) / vec2(B.z * 0.8, B.z * 0.6))) * 2.0;
  // broad green arc: the hidden seed sphere's lower rim glowing through the bottom sphere
  float seedRim = exp(-pow((length(q - S.xy) - S.z) / (S.z * 0.13), 2.)) * smoothstep(S.y - S.z * 0.35, S.y + S.z * 0.25, q.y);
  col += uAccent * inB * seedRim * (1.4 - 0.9 * p);
  col += iris(q, BR.xy, BR.z, BC.xy, mix(uSeed, uAccent, mix(0.45, 0.75, p)), t, px, 1. - p) * mix(0.22, 0.85, p);
  // seed sphere: green crescent when still inside the bottom sphere, bright cyan once free
  vec3 seedCol = mix(uAccent, uSeed, smoothstep(0.25, 0.9, p));
  col += sphere(q, S.xy, S.z, seedCol, 0.55 + 0.5 * p, 0.25 + 0.25 * p, px) * mix(0.3, 1.0, smoothstep(0.05, 0.6, p));
  col += sphere(q, M.xy, M.z, uMid, 1.7, 0.45, px);
  col += sphere(q, T.xy, T.z, uTop, 0.3, 0.3, px);
  col += iris(q, TR.xy, TR.z, TC.xy, mix(uTop, uSeed, 0.55), t + 1.7, px, 1. - p) * 1.5;

  // filmic shoulder so overlaps bloom instead of clipping, then vignette + dither
  // saturation-preserving tone map (keeps the neon blues/cyans vivid), a little white bloom on top
  float Lm = max(max(col.r, col.g), col.b);
  vec3 mapped = col * (1. - exp(-Lm * 1.6)) / max(Lm, 1e-4);
  col = mix(mapped, 1. - exp(-col * 1.6), 0.2);
  float vig = smoothstep(1.1, 0.25, length((vUv - 0.5) * vec2(uRes.x / uRes.y, 1.) * 1.4));
  col *= 0.35 + 0.65 * vig;
  col += (h21(frag + t) - 0.5) / 255.;
  gl_FragColor = vec4(col, 1.);
}`;
