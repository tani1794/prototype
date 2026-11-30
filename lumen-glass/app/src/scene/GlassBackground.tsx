/**
 * Three.js meadow background + code-driven liquid-glass refraction.
 *
 * Pass 1  renders the 3D scene (sky dome, rolling terrain, instanced wind-blown grass)
 *         into an offscreen render target.
 * Pass 2  draws that texture full-screen. Wherever a DOM element marked with
 *         `data-glass="strength band blur chroma"` sits, the shader treats it as a
 *         rounded slab of glass: pixels near the rim are bent inward (refraction),
 *         split per RGB channel (chromatic aberration) and softly frosted.
 *         Rects are re-read every frame, so scrolling / layout changes stay in sync.
 */
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ORB_KEYS, ORB_PALETTES, ORB_PERIOD, orbFrag, orbVert } from "./orbs";
import { CAMERA_COUNT, CAMERA_EVENT, CAMERA_GO_EVENT, poseAt } from "./cameras";

// Shaders blend colors in display (sRGB) space, so keep hex values untouched.
THREE.ColorManagement.enabled = false;

export type SkyPreset = {
  zenith: string;
  horizon: string;
  sun: string;
  grassLight: string;
  grassDark: string;
  sunDir: [number, number, number];
  stars: number;
  exposure: number;
};

export const SKY: Record<string, SkyPreset> = {
  lagoon: { zenith: "#5B9DB8", horizon: "#C3DCDD", sun: "#FFF4DE", grassLight: "#7DB443", grassDark: "#1F5C22", sunDir: [0.45, 0.55, -0.7], stars: 0, exposure: 1 },
  mint:   { zenith: "#78C2C4", horizon: "#DDF1E8", sun: "#F4FFF4", grassLight: "#8CC651", grassDark: "#24672C", sunDir: [-0.3, 0.6, -0.75], stars: 0, exposure: 1.05 },
  sunset: { zenith: "#4C6EA6", horizon: "#F5B57A", sun: "#FFB46E", grassLight: "#A3A440", grassDark: "#2F4A1C", sunDir: [0.5, 0.08, -0.86], stars: 0, exposure: 0.95 },
  violet: { zenith: "#4E46A8", horizon: "#D7B3E6", sun: "#F7D2FF", grassLight: "#6E8F5C", grassDark: "#1D3A2E", sunDir: [-0.45, 0.12, -0.88], stars: 0.25, exposure: 0.85 },
  night:  { zenith: "#070E24", horizon: "#243A66", sun: "#BFD3FF", grassLight: "#2F5A55", grassDark: "#08201E", sunDir: [0.35, 0.4, -0.85], stars: 1, exposure: 0.6 },
  ember:  { zenith: "#2A1B17", horizon: "#E08A4C", sun: "#FF9A52", grassLight: "#7E6A2C", grassDark: "#211D0E", sunDir: [-0.55, 0.04, -0.84], stars: 0.35, exposure: 0.8 },
};

const MAX_GLASS = 8;

/* ------------------------------------------------------------------ terrain height (JS, shared by mesh + grass) */
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function vnoise(x: number, y: number) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}
function fbm(x: number, y: number, oct = 4) {
  let v = 0, amp = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { v += amp * vnoise(x * f, y * f); f *= 2.03; amp *= 0.5; }
  return v;
}
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Composition after the reference: flat meadow in front, a big dark hill rising on the right, softer hills to the left. */
export function terrainHeight(x: number, z: number) {
  const far = smooth(6, 140, -z);
  let h = (fbm(x * 0.0065 + 3.1, z * 0.0065 + 1.7) - 0.35) * 46 * Math.pow(far, 1.25);
  h += 22 * Math.exp(-((x - 70) ** 2) / (2 * 55 ** 2)) * smooth(25, 120, -z);   // right ridge
  h += 7 * Math.exp(-((x + 60) ** 2) / (2 * 70 ** 2)) * smooth(40, 160, -z);    // soft left swell
  h += (fbm(x * 0.045, z * 0.045, 3) - 0.5) * 1.1;                                // meadow undulation
  h += 0.012 * x;                                                                   // slight tilt up to the right
  return h;
}

/* ------------------------------------------------------------------ GLSL */
const NOISE = /* glsl */ `
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),u.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x), u.y); }
float fbm2(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*vn(p); p*=2.02; a*=.5; } return v; }
`;

const FOG = /* glsl */ `
uniform vec3 uHorizon; uniform vec3 uZenith; uniform float uFog; uniform float uExposure;
vec3 applyFog(vec3 col, vec3 wp){
  float d = length(wp - cameraPosition);
  float f = 1. - exp(-pow(d * uFog, 1.35));
  // aerial perspective: distant ground picks up the horizon/zenith blend
  vec3 air = mix(uHorizon, uZenith, 0.18);
  return mix(col, air, clamp(f, 0., 1.));
}
`;

const skyVert = /* glsl */ `
varying vec3 vDir;
void main(){ vec4 wp = modelMatrix * vec4(position,1.); vDir = normalize(wp.xyz - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * wp; gl_Position.z = gl_Position.w; }`;
const skyFrag = /* glsl */ `
varying vec3 vDir;
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunDir; uniform float uStars; uniform float uExposure; uniform float uTime;
${NOISE}
void main(){
  vec3 d = normalize(vDir);
  float y = max(d.y, 0.);
  vec3 col = mix(uHorizon, uZenith, smoothstep(0.0, 0.6, pow(y, 0.8)));
  float s = max(dot(d, normalize(uSunDir)), 0.);
  col += uSun * (pow(s, 900.) * 1.5 + pow(s, 24.) * 0.22 + pow(s, 4.) * 0.08);
  // faint high haze bands
  col += vec3(1.) * 0.035 * smoothstep(0.55, 1.0, fbm2(vec2(atan(d.x, d.z) * 3., y * 9.) + uTime * 0.004)) * (1. - y);
  if (uStars > 0.) {
    vec2 g = floor(vec2(atan(d.x, d.z), d.y) * 420.);
    float st = step(0.9975, h21(g)) * smoothstep(0.05, 0.4, y);
    col += st * uStars * (0.6 + 0.4 * sin(uTime * 2. + h21(g + 3.) * 30.));
  }
  gl_FragColor = vec4(col * uExposure, 1.);
}`;

const groundVert = /* glsl */ `
varying vec3 vWp; varying vec3 vN;
void main(){ vec4 wp = modelMatrix * vec4(position,1.); vWp = wp.xyz; vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp; }`;
const groundFrag = /* glsl */ `
varying vec3 vWp; varying vec3 vN;
uniform vec3 uGrassLight; uniform vec3 uGrassDark; uniform vec3 uSun; uniform vec3 uSunDir;
${NOISE}
${FOG}
void main(){
  vec3 n = normalize(vN);
  float diff = clamp(dot(n, normalize(uSunDir)) * 0.75 + 0.35, 0., 1.);
  // grass streaks: stretched noise, stronger up close
  float streak = fbm2(vWp.xz * vec2(1.6, 0.35));
  float patches = fbm2(vWp.xz * 0.03);
  vec3 col = mix(uGrassDark, uGrassLight, clamp(diff * 0.85 + (patches - 0.5) * 0.35, 0., 1.));
  col *= 0.86 + streak * 0.28;
  col += uSun * pow(diff, 6.) * 0.06;
  col = applyFog(col, vWp);
  gl_FragColor = vec4(col * uExposure, 1.);
}`;

const grassVert = /* glsl */ `
attribute vec3 aOffset; attribute vec4 aParams; // rot, width, height, shade
uniform float uTime; uniform vec2 uWind;
varying float vY; varying float vShade; varying vec3 vWp;
void main(){
  float rot = aParams.x; float w = aParams.y; float h = aParams.z;
  vec3 p = vec3(position.x * w * (1. - position.y * 0.85), position.y * h, 0.);
  float c = cos(rot), s = sin(rot);
  p = vec3(p.x * c, p.y, p.x * s);
  float gust = sin(uTime * 1.3 + aOffset.x * 0.18 + aOffset.z * 0.27) * 0.6 + sin(uTime * 2.7 + aOffset.z * 0.9) * 0.25;
  float bend = position.y * position.y * h * 0.42 * (0.55 + gust);
  p.xz += uWind * bend;
  p.y -= bend * 0.18;
  vec4 wp = modelMatrix * vec4(p + aOffset, 1.);
  vWp = wp.xyz; vY = position.y; vShade = aParams.w;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const grassFrag = /* glsl */ `
varying float vY; varying float vShade; varying vec3 vWp;
uniform vec3 uGrassLight; uniform vec3 uGrassDark; uniform vec3 uSun;
${FOG}
void main(){
  vec3 col = mix(uGrassDark * 0.7, uGrassLight * 1.12, pow(vY, 1.3)) * vShade;
  col += uSun * pow(vY, 6.) * 0.12;
  col = applyFog(col, vWp);
  gl_FragColor = vec4(col * uExposure, 1.);
}`;

const compVert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const compFrag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uScene; uniform vec2 uRes; uniform int uCount;
uniform vec4 uRect[${MAX_GLASS}];   // x, y (bottom-left, px), w, h
uniform vec4 uGlass[${MAX_GLASS}];  // strength px, edge band px, frost px, chroma px
uniform float uRadius[${MAX_GLASS}];
uniform vec3 uSunDir2;
uniform vec2 uTilt;    // camera / cursor tilt (-1..1): shifts what the glass bends
uniform float uSpeed;  // camera speed: more dispersion while moving

float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }

vec3 frost(vec2 uv, float r){
  if (r < 0.5) return texture2D(uScene, uv).rgb;
  vec2 px = r / uRes;
  vec3 c = texture2D(uScene, uv).rgb * 0.2;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    c += texture2D(uScene, uv + vec2(cos(a), sin(a)) * px).rgb * 0.06;
    c += texture2D(uScene, uv + vec2(cos(a + 0.39), sin(a + 0.39)) * px * 0.5).rgb * 0.04;
  }
  return c;
}

void main(){
  vec2 frag = vUv * uRes;
  vec3 col = texture2D(uScene, vUv).rgb;
  for (int i = 0; i < ${MAX_GLASS}; i++) {
    if (i >= uCount) break;
    vec4 R = uRect[i]; vec4 G = uGlass[i];
    vec2 half_ = R.zw * 0.5; vec2 c = R.xy + half_; vec2 p = frag - c;
    float rad = min(uRadius[i], min(half_.x, half_.y));
    float d = sdRound(p, half_, rad);
    if (d < 0.) {
      float depth = -d;
      // outward normal from the SDF gradient
      float e = 1.0;
      vec2 n = normalize(vec2(sdRound(p + vec2(e, 0.), half_, rad) - sdRound(p - vec2(e, 0.), half_, rad),
                              sdRound(p + vec2(0., e), half_, rad) - sdRound(p - vec2(0., e), half_, rad)) + 1e-5);
      float t = clamp(1. - depth / G.y, 0., 1.);
      float bend = t * t * (3. - 2. * t);
      bend = pow(bend, 1.6);
      // thick-glass refraction: rim pixels look inward, centre is very slightly magnified
      vec2 off = -n * bend * G.x - p * 0.035;
      // viewing angle follows the active camera + cursor: the bent image slides and the lens
      // shifts toward the tilt, stronger at the rim (thick glass)
      off += uTilt * G.x * (0.35 + 0.9 * bend);
      float disp = 1. + uSpeed * 2.5;
      vec2 ch = (-n * bend * G.w + (p / max(half_, vec2(1.))) * G.w * 0.25 + uTilt * G.w * 0.6) * disp;
      float fr = G.z * (0.6 + bend * 0.8);
      vec3 g;
      g.r = frost((frag + off - ch) / uRes, fr).r;
      g.g = frost((frag + off) / uRes, fr).g;
      g.b = frost((frag + off + ch * 1.6) / uRes, fr).b;
      // glass body: lift + faint cool tint, brighter where it bends
      g = mix(g, vec3(1.), 0.05 + bend * 0.10);
      g *= vec3(0.99, 1.0, 1.02);
      // specular rim facing the sun, thin inner line on every edge
      vec2 L = normalize(vec2(uSunDir2.x * 0.4 + uTilt.x * 1.4, 0.8 + uTilt.y * 1.1));
      float spec = pow(max(dot(n, L), 0.), 6.) * bend;
      g += spec * 0.35;
      g += (1. - smoothstep(0., 2.5, depth)) * 0.18;
      col = g;
      break;
    }
  }
  gl_FragColor = vec4(col, 1.);
}`;

/* ------------------------------------------------------------------ component */
export type BgMode = "orbs" | "meadow";
export const bgMode = (): BgMode => (new URLSearchParams(location.search).get("bg") === "meadow" ? "meadow" : "orbs");

export function GlassBackground({ scene }: { scene: string }) {
  const host = useRef<HTMLDivElement>(null);
  const target = useRef(scene);
  target.current = scene;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    } catch {
      return; // CSS backdrop stays as the fallback
    }
    const mode = bgMode();
    const qs = new URLSearchParams(location.search);
    const fixedTime = qs.has("bgTime") ? Number(qs.get("bgTime")) : null; // verification: freeze the loop
    const fixedCam = qs.has("cam") ? Number(qs.get("cam")) - 1 : null;    // verification: pin a camera
    document.documentElement.classList.add("webgl-glass");
    document.documentElement.dataset.bg = mode;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 700;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.25));
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // shaders work in display space
    el.appendChild(renderer.domElement);
    const col = (h: string) => new THREE.Color(h);
    const disposables: { dispose(): void }[] = [];

    /* ---------- scene A: glass orbs (default) */
    const orbScene = new THREE.Scene();
    const OP = ORB_PALETTES[target.current] ?? ORB_PALETTES.lagoon;
    const k4 = (k: [{ cy: number; r: number }, { cy: number; r: number }]) => new THREE.Vector4(k[0].cy, k[0].r, k[1].cy, k[1].r);
    const orbU = {
      uRes: { value: new THREE.Vector2(1, 1) },
      uTime: { value: fixedTime ?? 0 },
      uPeriod: { value: ORB_PERIOD },
      uCam: { value: new THREE.Vector4(0, 0.5, 0, 0) },
      uBg: { value: col(OP.bg) }, uGlow: { value: col(OP.glow) }, uTop: { value: col(OP.top) }, uMid: { value: col(OP.mid) },
      uSeed: { value: col(OP.seed) }, uBottom: { value: col(OP.bottom) }, uAccent: { value: col(OP.accent) },
      kTop: { value: k4(ORB_KEYS.top) }, kTopRing: { value: k4(ORB_KEYS.topRing) }, kMid: { value: k4(ORB_KEYS.mid) },
      kSeed: { value: k4(ORB_KEYS.seed) }, kBottom: { value: k4(ORB_KEYS.bottom) }, kBottomRing: { value: k4(ORB_KEYS.bottomRing) },
    };
    if (mode === "orbs") {
      const g = new THREE.PlaneGeometry(2, 2);
      disposables.push(g);
      orbScene.add(new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: orbVert, fragmentShader: orbFrag, uniforms: orbU, depthTest: false, depthWrite: false })));
    }

    /* ---------- scene B: procedural meadow (?bg=meadow) */
    const scene3 = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 3000);
    const base = new THREE.Vector3(0, 2.4, 10);
    const lookAt = new THREE.Vector3(6, 6, -120);
    camera.position.copy(base);
    const P = SKY[target.current] ?? SKY.lagoon;
    const shared = {
      uZenith: { value: col(P.zenith) },
      uHorizon: { value: col(P.horizon) },
      uSun: { value: col(P.sun) },
      uSunDir: { value: new THREE.Vector3(...P.sunDir) },
      uGrassLight: { value: col(P.grassLight) },
      uGrassDark: { value: col(P.grassDark) },
      uStars: { value: P.stars },
      uExposure: { value: P.exposure },
      uFog: { value: 0.0042 },
      uTime: { value: 0 },
      uWind: { value: new THREE.Vector2(0.8, -0.35) },
    };
    if (mode === "meadow") {
      const skyGeo = new THREE.SphereGeometry(1500, 48, 24);
      const sky = new THREE.Mesh(skyGeo, new THREE.ShaderMaterial({ vertexShader: skyVert, fragmentShader: skyFrag, uniforms: shared, side: THREE.BackSide, depthWrite: false }));
      sky.frustumCulled = false;
      scene3.add(sky);
      const TW = 900, TD = 700, SX = 220, SZ = 260;
      const tg = new THREE.PlaneGeometry(TW, TD, SX, SZ);
      tg.rotateX(-Math.PI / 2);
      tg.translate(0, 0, -TD / 2 + 20);
      const pos = tg.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) pos.setY(i, terrainHeight(pos.getX(i), pos.getZ(i)));
      tg.computeVertexNormals();
      scene3.add(new THREE.Mesh(tg, new THREE.ShaderMaterial({ vertexShader: groundVert, fragmentShader: groundFrag, uniforms: shared })));
      const COUNT = small ? 22000 : 52000;
      const blade = new THREE.BufferGeometry();
      blade.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, -0.5, 0.5, 0, 0.5, 0.5, 0, 0, 1, 0], 3));
      blade.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4]);
      const ig = new THREE.InstancedBufferGeometry();
      ig.index = blade.index;
      ig.attributes.position = blade.attributes.position;
      const off = new Float32Array(COUNT * 3), prm = new Float32Array(COUNT * 4);
      let rnd = 1234567;
      const r = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < COUNT; i++) {
        const z = 9 - 70 * Math.pow(r(), 1.7);
        const spread = 14 + (9 - z) * 0.75;
        const x = (r() * 2 - 1) * spread;
        off.set([x, terrainHeight(x, z) - 0.02, z], i * 3);
        prm.set([r() * Math.PI, 0.05 + r() * 0.05, 0.35 + r() * 0.55, 0.75 + r() * 0.4], i * 4);
      }
      ig.setAttribute("aOffset", new THREE.InstancedBufferAttribute(off, 3));
      ig.setAttribute("aParams", new THREE.InstancedBufferAttribute(prm, 4));
      ig.instanceCount = COUNT;
      const grass = new THREE.Mesh(ig, new THREE.ShaderMaterial({ vertexShader: grassVert, fragmentShader: grassFrag, uniforms: shared, side: THREE.DoubleSide }));
      grass.frustumCulled = false;
      scene3.add(grass);
      disposables.push(skyGeo, tg, ig, blade);
    }

    /* ---------- composite pass (glass refraction) */
    const rt = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: mode === "meadow", samples: mode === "meadow" ? 4 : 0 });
    const comp = new THREE.ShaderMaterial({
      vertexShader: compVert,
      fragmentShader: compFrag,
      uniforms: {
        uScene: { value: rt.texture },
        uRes: { value: new THREE.Vector2(1, 1) },
        uCount: { value: 0 },
        uRect: { value: Array.from({ length: MAX_GLASS }, () => new THREE.Vector4()) },
        uGlass: { value: Array.from({ length: MAX_GLASS }, () => new THREE.Vector4()) },
        uRadius: { value: new Array(MAX_GLASS).fill(0) },
        uSunDir2: { value: shared.uSunDir.value },
        uTilt: { value: new THREE.Vector2() },
        uSpeed: { value: 0 },
      },
      depthTest: false,
      depthWrite: false,
    });
    const quadScene = new THREE.Scene();
    const quadGeo = new THREE.PlaneGeometry(2, 2);
    disposables.push(quadGeo, rt);
    quadScene.add(new THREE.Mesh(quadGeo, comp));
    const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.fov = w < 700 ? 58 : 42;
      camera.updateProjectionMatrix();
      const pr = renderer.getPixelRatio();
      const W = Math.floor(w * pr), H = Math.floor(h * pr);
      rt.setSize(W, H);
      comp.uniforms.uRes.value.set(W, H);
      orbU.uRes.value.set(W, H);
    };
    resize();
    window.addEventListener("resize", resize);

    /* ---------- 20-camera rig: scroll walks the stations, cursor orbits locally */
    const pointer = new THREE.Vector2(0, 0), eased = new THREE.Vector2(0, 0);
    const onMove = (e: PointerEvent) => pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    window.addEventListener("pointermove", onMove, { passive: true });
    const scrollMax = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    let u = fixedCam ?? 0, manualU = fixedCam ?? 0, lastIdx = -1;
    const prevPose = new THREE.Vector4(...poseAt(u));
    const onGo = (e: Event) => {
      const idx = Math.min(CAMERA_COUNT - 1, Math.max(0, (e as CustomEvent<{ index: number }>).detail.index));
      const sm = scrollMax();
      if (sm > 150) window.scrollTo({ top: (idx / (CAMERA_COUNT - 1)) * sm, behavior: reduced ? "auto" : "smooth" });
      manualU = idx;
    };
    window.addEventListener(CAMERA_GO_EVENT, onGo);

    const radiusCache = new WeakMap<Element, number>();
    const syncGlass = () => {
      const pr = renderer.getPixelRatio();
      const H = window.innerHeight;
      const nodes = document.querySelectorAll<HTMLElement>("[data-glass]");
      let n = 0;
      for (const node of nodes) {
        if (n >= MAX_GLASS) break;
        const b = node.getBoundingClientRect();
        if (b.bottom < 0 || b.top > H || b.width === 0) continue;
        let rad = radiusCache.get(node);
        if (rad === undefined) { rad = parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0; radiusCache.set(node, rad); }
        const [s, band, fr, ch] = (node.dataset.glass || "24 60 6 2").split(/\s+/).map(Number);
        comp.uniforms.uRect.value[n].set(b.left * pr, (H - b.bottom) * pr, b.width * pr, b.height * pr);
        comp.uniforms.uGlass.value[n].set(s * pr, band * pr, fr * pr, ch * pr);
        comp.uniforms.uRadius.value[n] = Math.min(rad, b.height / 2, b.width / 2) * pr;
        n++;
      }
      comp.uniforms.uCount.value = n;
    };

    // palette / sky blending (frame-rate independent)
    const blendTo = (dt: number) => {
      const k = reduced ? 1 : 1 - Math.exp(-dt * 2.6);
      if (mode === "orbs") {
        const T = ORB_PALETTES[target.current] ?? ORB_PALETTES.lagoon;
        orbU.uBg.value.lerp(col(T.bg), k); orbU.uGlow.value.lerp(col(T.glow), k); orbU.uTop.value.lerp(col(T.top), k);
        orbU.uMid.value.lerp(col(T.mid), k); orbU.uSeed.value.lerp(col(T.seed), k); orbU.uBottom.value.lerp(col(T.bottom), k);
        orbU.uAccent.value.lerp(col(T.accent), k);
        return;
      }
      const T = SKY[target.current] ?? SKY.lagoon;
      shared.uZenith.value.lerp(col(T.zenith), k);
      shared.uHorizon.value.lerp(col(T.horizon), k);
      shared.uSun.value.lerp(col(T.sun), k);
      shared.uGrassLight.value.lerp(col(T.grassLight), k);
      shared.uGrassDark.value.lerp(col(T.grassDark), k);
      shared.uSunDir.value.lerp(new THREE.Vector3(...T.sunDir), k);
      shared.uStars.value += (T.stars - shared.uStars.value) * k;
      shared.uExposure.value += (T.exposure - shared.uExposure.value) * k;
    };

    let raf = 0, last = performance.now(), running = true, slow = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduced && fixedTime === null) { shared.uTime.value += dt; orbU.uTime.value += dt; }
      blendTo(dt);
      eased.lerp(pointer, reduced ? 0 : 1 - Math.exp(-dt * 2.5));
      // adaptive quality: drop resolution on slow GPUs
      slow = slow * 0.95 + (dt > 0.045 ? 1 : 0) * 0.05;
      if (slow > 0.6 && renderer.getPixelRatio() > 0.6) {
        renderer.setPixelRatio(Math.max(0.6, renderer.getPixelRatio() * 0.75));
        resize();
        slow = 0;
      }

      // which camera: scroll progress when the page scrolls, otherwise the rail selection
      const sm = scrollMax();
      let targetU = manualU;
      if (fixedCam === null && sm > 150) { targetU = (window.scrollY / sm) * (CAMERA_COUNT - 1); manualU = targetU; }
      u += (targetU - u) * (reduced ? 1 : 1 - Math.exp(-dt * 3.2));
      const idx = Math.round(u);
      if (idx !== lastIdx) { lastIdx = idx; window.dispatchEvent(new CustomEvent(CAMERA_EVENT, { detail: { index: idx, u } })); }
      const [cx, cy, cz, roll] = poseAt(u);
      const pose = new THREE.Vector4(cx + eased.x * 0.06, cy + eased.y * 0.04, cz, roll + eased.x * 0.02);
      const vel = Math.hypot(pose.x - prevPose.x, pose.y - prevPose.y, pose.z - prevPose.z) / Math.max(dt, 1e-3);
      comp.uniforms.uSpeed.value += (Math.min(vel * 0.6, 1) - comp.uniforms.uSpeed.value) * 0.2;
      // glass tilt: where the camera looks from (pose offset) + cursor
      comp.uniforms.uTilt.value.set(
        THREE.MathUtils.clamp((pose.x) * 2.2 + Math.sin(pose.w) * 1.5, -1, 1),
        THREE.MathUtils.clamp(-(pose.y - 0.5) * 2.6 - pose.z * 0.8, -1, 1),
      );
      prevPose.copy(pose);

      if (mode === "orbs") {
        orbU.uCam.value.copy(pose);
        renderer.setRenderTarget(rt);
        renderer.render(orbScene, quadCam);
      } else {
        camera.position.set(base.x + pose.x * 18, base.y - (pose.y - 0.5) * 12, base.z + pose.z * 22);
        camera.up.set(Math.sin(pose.w), Math.cos(pose.w), 0);
        camera.lookAt(lookAt.x + pose.x * 40, lookAt.y - (pose.y - 0.5) * 40, lookAt.z);
        renderer.setRenderTarget(rt);
        renderer.render(scene3, camera);
      }
      renderer.setRenderTarget(null);
      syncGlass();
      renderer.render(quadScene, quadCam);
    };
    raf = requestAnimationFrame(frame);
    const onVis = () => { running = !document.hidden; last = performance.now(); };
    document.addEventListener("visibilitychange", onVis);
    // if the GPU drops the context, fall back to the CSS backdrop + backdrop-filter glass
    const onLost = (e: Event) => {
      e.preventDefault();
      running = false;
      document.documentElement.classList.remove("webgl-glass");
      renderer.domElement.style.display = "none";
    };
    renderer.domElement.addEventListener("webglcontextlost", onLost);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener(CAMERA_GO_EVENT, onGo);
      document.removeEventListener("visibilitychange", onVis);
      document.documentElement.classList.remove("webgl-glass");
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="gl-bg" aria-hidden="true" />;
}
