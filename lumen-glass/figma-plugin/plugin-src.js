// Lumen Home — Liquid Glass builder (Figma development plugin)
// Builds: variables (Primitives / Glass / Dimensions), a component page with
// variant sets that mirror the web app, and three app screens built from instances.
// TOKENS and IMAGES are prepended by tokens/build.mjs.

const FONT = "Inter";
const STYLES = ["Regular", "Medium", "Semi Bold", "Bold"];
const STATES = ["Default", "Hover", "Pressed", "Disabled", "Focus"];

const hex = (h) => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const solid = (h, opacity = 1) => ({ type: "SOLID", color: hex(h), opacity });
const lin = (stops, angle = 90) => {
  // angle 90 = left→right, 180 = top→bottom (rotation about the node center)
  const a = -((angle - 90) * Math.PI) / 180;
  const c = Math.cos(a), s = Math.sin(a);
  return {
    type: "GRADIENT_LINEAR",
    gradientTransform: [[c, -s, 0.5 - (c * 0.5 - s * 0.5)], [s, c, 0.5 - (s * 0.5 + c * 0.5)]],
    gradientStops: stops.map(([h, a2, p]) => ({ color: { ...hex(h), a: a2 }, position: p })),
  };
};
const shadow = (h, a, x, y, r, spread = 0, type = "DROP_SHADOW") => ({
  type, color: { ...hex(h), a }, offset: { x, y }, radius: r, spread, visible: true, blendMode: "NORMAL",
  ...(type === "DROP_SHADOW" ? { showShadowBehindNode: false } : {}),
});
const blur = (r) => ({ type: "BACKGROUND_BLUR", radius: r, visible: true });

async function fonts() {
  for (const s of STYLES) await figma.loadFontAsync({ family: FONT, style: s });
}
function text(chars, size, style = "Medium", color = "#FFFFFF", opacity = 1) {
  const t = figma.createText();
  t.fontName = { family: FONT, style };
  t.characters = chars;
  t.fontSize = size;
  t.fills = [solid(color, opacity)];
  t.letterSpacing = { unit: "PERCENT", value: -1 };
  return t;
}
function autoFrame(name, dir = "HORIZONTAL", props = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.primaryAxisSizingMode = "AUTO";
  f.counterAxisSizingMode = "AUTO";
  f.fills = [];
  Object.assign(f, props);
  return f;
}
function svgNode(svg, size, color = "#FFFFFF") {
  const n = figma.createNodeFromSvg(svg.replace(/currentColor/g, color));
  n.resize(size, size);
  n.fills = [];
  return n;
}
const ICON = {
  target: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="6.5" y="6.5" width="11" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 20.5 20.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5 12.5 10 17.5 19.5 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  rings: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
};

/* ------------------------------------------------------------------ variables */
async function buildVariables() {
  const have = await figma.variables.getLocalVariableCollectionsAsync();
  if (have.some((c) => c.name === "Glass")) {
    const all = await figma.variables.getLocalVariablesAsync();
    return Object.fromEntries(all.map((v) => [v.name, v]));
  }
  const rgba = (h, a = 1) => ({ ...hex(h), a });
  const out = {};
  const prim = figma.variables.createVariableCollection("Primitives");
  prim.renameMode(prim.modes[0].modeId, "Value");
  const pm = prim.modes[0].modeId;
  const P = {};
  for (const [k, v] of Object.entries(TOKENS.color)) {
    const x = figma.variables.createVariable(`base/${k}`, prim, "COLOR");
    x.setValueForMode(pm, rgba(v.value, v.alpha ?? 1));
    x.scopes = [];
    x.setVariableCodeSyntax("WEB", `var(--lg-${k})`);
    P[k] = x;
  }
  for (const [k, [a, b]] of Object.entries(TOKENS.swatch)) {
    for (const [i, h] of [["a", a], ["b", b]]) {
      const x = figma.variables.createVariable(`swatch/${k}-${i}`, prim, "COLOR");
      x.setValueForMode(pm, rgba(h));
      x.scopes = ["SHAPE_FILL", "FRAME_FILL"];
      x.setVariableCodeSyntax("WEB", `var(--lg-swatch-${k}-${i})`);
      out[x.name] = x;
    }
  }
  const sem = figma.variables.createVariableCollection("Glass");
  sem.renameMode(sem.modes[0].modeId, "Light");
  const sm = sem.modes[0].modeId;
  const FILL = ["FRAME_FILL", "SHAPE_FILL"];
  const map = [
    ["surface/canvas", "canvas", FILL], ["surface/ambient", "ambient", FILL],
    ["glass/dark", "glass-dark", FILL], ["glass/clear", "glass-clear", FILL], ["glass/frost", "glass-frost", FILL], ["glass/chip", "glass-chip", FILL],
    ["glass/rim", "rim-highlight", ["STROKE_COLOR", "EFFECT_COLOR"]], ["glass/rim-soft", "rim-soft", ["STROKE_COLOR", "EFFECT_COLOR"]],
    ["text/on-glass", "text-on-glass", ["TEXT_FILL"]], ["text/primary", "text-primary", ["TEXT_FILL"]], ["text/secondary", "text-secondary", ["TEXT_FILL"]],
    ["control/knob", "knob", FILL], ["control/track-a", "switch-track-a", FILL], ["control/track-b", "switch-track-b", FILL],
  ];
  for (const k of ["primary", "primary-2", "magenta", "orange", "pink", "cyan", "blue", "green", "yellow"])
    map.push([`accent/${k}`, `accent-${k}`, ["FRAME_FILL", "SHAPE_FILL", "STROKE_COLOR", "EFFECT_COLOR"]]);
  for (const [name, key, scopes] of map) {
    const x = figma.variables.createVariable(name, sem, "COLOR");
    x.setValueForMode(sm, { type: "VARIABLE_ALIAS", id: P[key].id });
    x.scopes = scopes;
    x.setVariableCodeSyntax("WEB", `var(--lg-${key})`);
    out[name] = x;
  }
  const dim = figma.variables.createVariableCollection("Dimensions");
  dim.renameMode(dim.modes[0].modeId, "Value");
  const dm = dim.modes[0].modeId;
  const nums = [
    ...Object.entries(TOKENS.radius).map(([k, v]) => [`radius/${k}`, v, ["CORNER_RADIUS"]]),
    ...Object.entries(TOKENS.space).map(([k, v]) => [`space/${k}`, v, ["GAP"]]),
    ...Object.entries(TOKENS.blur).map(([k, v]) => [`blur/${k}`, v, ["EFFECT_FLOAT"]]),
  ];
  for (const [name, val, scopes] of nums) {
    const x = figma.variables.createVariable(name, dim, "FLOAT");
    x.setValueForMode(dm, val);
    x.scopes = scopes;
    x.setVariableCodeSyntax("WEB", `var(--lg-${name.replace("/", "-")})`);
    out[name] = x;
  }
  return out;
}

function bindFill(node, v) {
  if (!v || !node.fills || !node.fills.length) return;
  const f = node.fills.slice();
  f[0] = figma.variables.setBoundVariableForPaint(f[0], "color", v);
  node.fills = f;
}
function bindRadius(node, v) {
  if (!v) return;
  for (const k of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) node.setBoundVariable(k, v);
}

/* ------------------------------------------------------------------ glass pill */
const PILL = {
  Primary:   { g1: "#2F4BFF", g2: "#9A4DFF", core: "#05060C" },
  Secondary: { g1: "#FF8A2A", g2: "#E03BC8", core: "#3B0A30" },
  Icon:      { g1: "#2EC5FF", g2: "#2F6BFF", core: "#06203F" },
  Field:     { g1: "#FFFFFF", g2: "#C7D2E8", core: "#2A2C33" },
  Select:    { g1: "#E8D43A", g2: "#2BD67B", core: "#08170F" },
  Switch:    { g1: "#2F6BFF", g2: "#B04DFF", core: "#07081A" },
};

/** shell (thick clear glass) > core (tinted dark glass with colored rim) > content */
function glassPill(kind, state, V, width = 300, height = 76) {
  const c = PILL[kind];
  const glow = state === "Hover" ? 0.95 : state === "Disabled" ? 0.15 : 0.7;
  const shell = figma.createFrame();
  shell.name = "Shell";
  shell.resize(width, height);
  shell.layoutMode = "HORIZONTAL";
  shell.primaryAxisSizingMode = "FIXED";
  shell.counterAxisSizingMode = "FIXED";
  shell.paddingLeft = shell.paddingRight = shell.paddingTop = shell.paddingBottom = 7;
  shell.cornerRadius = 999;
  shell.fills = [
    solid("#FFFFFF", 0.16),
    lin([["#FFFFFF", 0.6, 0], ["#FFFFFF", 0, 0.45], ["#FFFFFF", 0.25, 1]], 180),
  ];
  shell.strokes = [solid("#FFFFFF", 0.85)];
  shell.strokeWeight = 1.5;
  shell.strokeAlign = "INSIDE";
  const effects = [
    shadow(c.g1, glow * 0.75, -14, 26, 30, -4),
    shadow(c.g2, glow * 0.6, 6, 30, 34, -6),
    shadow("#0F1428", 0.24, -8, 14, 18),
    shadow("#FFFFFF", 0.7, 0, 2, 0, 0, "INNER_SHADOW"),
    blur(24),
  ];
  if (state === "Focus") effects.unshift(shadow("#FFFFFF", 1, 0, 0, 0, 3), shadow(c.g2, 0.9, 0, 0, 10, 4));
  shell.effects = effects;
  bindRadius(shell, V["radius/pill"]);

  const core = figma.createFrame();
  core.name = "Core";
  core.layoutMode = "HORIZONTAL";
  core.counterAxisAlignItems = "CENTER";
  core.primaryAxisAlignItems = "CENTER";
  core.itemSpacing = 12;
  core.paddingLeft = core.paddingRight = 18;
  core.cornerRadius = 999;
  core.fills = [
    solid(c.core, state === "Pressed" ? 1 : 0.94),
    lin([["#FFFFFF", 0.12, 0], ["#FFFFFF", 0, 0.5]], 180),
  ];
  core.strokes = [lin([[c.g1, 1, 0], [c.g2, 1, 1]], 90)];
  core.strokeWeight = 2;
  core.strokeAlign = "INSIDE";
  core.effects = [shadow(c.g2, 0.55, 0, -6, 12, 0, "INNER_SHADOW"), shadow("#000000", 0.4, 0, 2, 4, 0, "INNER_SHADOW")];
  shell.appendChild(core);
  core.layoutSizingHorizontal = "FILL";
  core.layoutSizingVertical = "FILL";
  bindRadius(core, V["radius/pill"]);
  if (state === "Disabled") shell.opacity = 0.45;
  return { shell, core };
}

function label(chars, V, grow = true) {
  const t = text(chars, 19, "Medium", "#FFFFFF");
  bindFill(t, V["text/on-glass"]);
  t.name = "Label";
  return t;
}

/* ------------------------------------------------------------------ components */
function componentFrom(node, name) {
  const comp = figma.createComponent();
  comp.name = name;
  comp.resize(node.width, node.height);
  comp.fills = [];
  comp.clipsContent = false;
  comp.appendChild(node);
  node.x = 0;
  node.y = 0;
  node.constraints = { horizontal: "STRETCH", vertical: "STRETCH" };
  return comp;
}

function layoutSet(set, cols, gapX = 40, gapY = 56) {
  const kids = set.children;
  let w = 0, h = 0;
  kids.forEach((k) => { w = Math.max(w, k.width); h = Math.max(h, k.height); });
  kids.forEach((k, i) => { k.x = 32 + (i % cols) * (w + gapX); k.y = 40 + Math.floor(i / cols) * (h + gapY); });
  const rows = Math.ceil(kids.length / cols);
  set.resizeWithoutConstraints(64 + cols * w + (cols - 1) * gapX, 80 + rows * h + (rows - 1) * gapY);
  set.fills = [solid("#E9EAEE")];
  set.cornerRadius = 24;
  set.clipsContent = false;
}

function buildComponents(V, page) {
  const sets = {};
  const place = (set, x, y) => { page.appendChild(set); set.x = x; set.y = y; };

  // Button
  let comps = [];
  for (const kind of ["Primary", "Secondary"]) for (const st of STATES) {
    const { shell, core } = glassPill(kind, st, V, 300);
    const l = label(kind === "Primary" ? "Start scene" : "Schedule", V);
    core.appendChild(l);
    comps.push(componentFrom(shell, `Variant=${kind}, State=${st}`));
  }
  sets.Button = figma.combineAsVariants(comps, page);
  sets.Button.name = "Button";
  layoutSet(sets.Button, 5);
  place(sets.Button, 0, 120);

  // Icon Button
  comps = [];
  for (const st of STATES) {
    const { shell, core } = glassPill("Icon", st, V, 300);
    core.primaryAxisAlignItems = "MIN";
    core.paddingLeft = 6;
    const bubble = autoFrame("Bubble", "HORIZONTAL", { primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER" });
    bubble.primaryAxisSizingMode = "FIXED"; bubble.counterAxisSizingMode = "FIXED";
    bubble.resize(48, 48);
    bubble.cornerRadius = 24;
    bubble.fills = [lin([["#FFFFFF", 0.28, 0], ["#FFFFFF", 0.06, 1]], 135)];
    bubble.strokes = [solid("#FFFFFF", 0.4)];
    bubble.strokeWeight = 1.5;
    bubble.effects = [shadow("#2EC5FF", 0.35, 0, -6, 12, 0, "INNER_SHADOW"), shadow("#000000", 0.3, 0, 4, 10)];
    bubble.appendChild(svgNode(ICON.target, 22));
    core.appendChild(bubble);
    const l = label("Locate", V);
    core.appendChild(l);
    l.layoutGrow = 1;
    l.textAlignHorizontal = "CENTER";
    comps.push(componentFrom(shell, `State=${st}`));
  }
  sets.IconButton = figma.combineAsVariants(comps, page);
  sets.IconButton.name = "Icon Button";
  layoutSet(sets.IconButton, 5);
  place(sets.IconButton, 0, 520);

  // Text Field
  comps = [];
  for (const st of STATES) {
    const { shell, core } = glassPill("Field", st, V, 300);
    core.primaryAxisAlignItems = "SPACE_BETWEEN";
    const l = text("Find device", 19, "Medium", "#FFFFFF", st === "Focus" ? 1 : 0.85);
    l.name = "Placeholder";
    core.appendChild(l);
    core.appendChild(svgNode(ICON.search, 24));
    comps.push(componentFrom(shell, `State=${st}`));
  }
  sets.TextField = figma.combineAsVariants(comps, page);
  sets.TextField.name = "Text Field";
  layoutSet(sets.TextField, 5);
  place(sets.TextField, 0, 760);

  // Select
  comps = [];
  for (const checked of ["True", "False"]) for (const st of STATES) {
    const { shell, core } = glassPill("Select", checked === "False" && st === "Default" ? "Default" : st, V, 300);
    core.primaryAxisAlignItems = "SPACE_BETWEEN";
    core.paddingRight = 10;
    core.appendChild(label("Away mode", V));
    const box = autoFrame("Check", "HORIZONTAL", { primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER" });
    box.primaryAxisSizingMode = "FIXED"; box.counterAxisSizingMode = "FIXED";
    box.resize(40, 40);
    box.cornerRadius = TOKENS.radius.inner - 2;
    box.fills = [solid("#FFFFFF", checked === "True" ? 0.16 : 0.08)];
    box.strokes = [solid("#FFFFFF", 0.25)];
    box.strokeWeight = 1.5;
    if (checked === "True") {
      box.effects = [shadow("#2BD67B", 0.45, 0, 0, 18)];
      box.appendChild(svgNode(ICON.check, 24));
    }
    core.appendChild(box);
    const comp = componentFrom(shell, `Checked=${checked}, State=${st}`);
    if (checked === "False") shell.effects = shell.effects.map((e) => (e.type === "DROP_SHADOW" && e.color.a > 0.3 && e.radius >= 30 ? { ...e, color: { ...e.color, a: e.color.a * 0.35 } } : e));
    comps.push(comp);
  }
  sets.Select = figma.combineAsVariants(comps, page);
  sets.Select.name = "Select";
  layoutSet(sets.Select, 5);
  place(sets.Select, 0, 1000);

  // Switch
  comps = [];
  for (const on of ["True", "False"]) for (const st of STATES) {
    const { shell, core } = glassPill("Switch", st, V, 300);
    core.primaryAxisAlignItems = "SPACE_BETWEEN";
    core.paddingRight = 6;
    core.appendChild(label("All lights", V));
    const track = figma.createFrame();
    track.name = "Track";
    track.resize(96, 42);
    track.cornerRadius = 21;
    track.fills = on === "True" ? [lin([[TOKENS.color["switch-track-a"].value, 1, 0], [TOKENS.color["switch-track-b"].value, 1, 1]], 90)] : [solid("#FFFFFF", 0.08)];
    track.strokes = [solid("#FFFFFF", on === "True" ? 0.35 : 0.18)];
    track.strokeWeight = 1;
    track.effects = on === "True" ? [shadow("#8A4DFF", 0.45, 0, 0, 22), shadow("#000000", 0.25, 0, -4, 8, 0, "INNER_SHADOW")] : [shadow("#000000", 0.45, 0, 2, 6, 0, "INNER_SHADOW")];
    const knob = figma.createEllipse();
    knob.name = "Knob";
    knob.resize(36, 36);
    knob.fills = [{ type: "GRADIENT_RADIAL", gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: [{ color: { r: 1, g: 1, b: 1, a: 1 }, position: 0 }, { color: { ...hex("#D9DCE6"), a: 1 }, position: 1 }] }];
    knob.effects = [shadow("#000000", 0.35, 0, 4, 10)];
    track.appendChild(knob);
    knob.x = on === "True" ? 57 : 3;
    knob.y = 3;
    core.appendChild(track);
    const comp = componentFrom(shell, `On=${on}, State=${st}`);
    if (on === "False") shell.effects = shell.effects.map((e) => (e.type === "DROP_SHADOW" && e.radius >= 30 ? { ...e, color: { ...e.color, a: e.color.a * 0.3 } } : e));
    comps.push(comp);
  }
  sets.Switch = figma.combineAsVariants(comps, page);
  sets.Switch.name = "Switch";
  layoutSet(sets.Switch, 5);
  place(sets.Switch, 0, 1400);

  // Swatch
  comps = [];
  for (const [k, [a, b]] of Object.entries(TOKENS.swatch)) for (const sel of ["False", "True"]) {
    const sw = figma.createFrame();
    sw.name = "Swatch";
    sw.resize(120, 120);
    sw.cornerRadius = TOKENS.radius.card;
    bindRadius(sw, V["radius/card"]);
    sw.clipsContent = true;
    sw.fills = [lin([[a, 1, 0], [b, 1, 1]], 160), lin([["#FFFFFF", 0.35, 0], ["#FFFFFF", 0, 0.3]], 180)];
    sw.strokes = [solid("#FFFFFF", sel === "True" ? 1 : 0.85)];
    sw.strokeWeight = sel === "True" ? 3 : 1;
    sw.effects = [shadow(b, sel === "True" ? 0.85 : 0.6, 0, sel === "True" ? 20 : 14, 28, -12)];
    const band = figma.createFrame();
    band.name = "Label band";
    band.resize(120, 34);
    band.fills = [solid("#FFFFFF", 0.72)];
    band.effects = [blur(14)];
    sw.appendChild(band);
    band.y = 86;
    const t = text(k[0].toUpperCase() + k.slice(1), 13, "Semi Bold", TOKENS.color["text-primary"].value);
    bindFill(t, V["text/primary"]);
    band.appendChild(t);
    t.x = 12; t.y = 9;
    comps.push(componentFrom(sw, `Scene=${k}, Selected=${sel}`));
  }
  sets.Swatch = figma.combineAsVariants(comps, page);
  sets.Swatch.name = "Swatch";
  layoutSet(sets.Swatch, 6, 28, 40);
  place(sets.Swatch, 0, 1800);

  // Circle chip
  comps = [];
  for (const act of ["False", "True"]) {
    const d = figma.createFrame();
    d.name = "Disc";
    d.resize(60, 60);
    d.cornerRadius = 30;
    d.layoutMode = "HORIZONTAL";
    d.primaryAxisAlignItems = "CENTER";
    d.counterAxisAlignItems = "CENTER";
    d.primaryAxisSizingMode = "FIXED"; d.counterAxisSizingMode = "FIXED";
    d.fills = [solid("#FFFFFF", act === "True" ? 1 : 0.32)];
    d.strokes = [solid("#FFFFFF", 0.85)];
    d.strokeWeight = 1.5;
    d.effects = act === "True" ? [shadow("#192850", 0.45, 0, 10, 20, -8)] : [shadow("#FFFFFF", 1, 0, 1, 0, 0, "INNER_SHADOW")];
    const t = text("10", 20, "Bold", act === "True" ? "#0E1116" : "#3B4556");
    t.name = "Value";
    d.appendChild(t);
    comps.push(componentFrom(d, `Active=${act}`));
  }
  sets.Circle = figma.combineAsVariants(comps, page);
  sets.Circle.name = "Circle Chip";
  layoutSet(sets.Circle, 2, 28, 28);
  place(sets.Circle, 0, 2200);

  // Hex chip
  comps = [];
  for (const act of ["False", "True"]) {
    const holder = figma.createFrame();
    holder.name = "Hex";
    holder.resize(78, 78);
    holder.fills = [];
    const hexv = figma.createNodeFromSvg(`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 5 89 27.5v45L50 95 11 72.5v-45Z" fill="#FFFFFF" fill-opacity="${act === "True" ? 0.65 : 0.3}" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round"/></svg>`);
    hexv.resize(78, 78);
    hexv.fills = [];
    holder.appendChild(hexv);
    const t = text("50", 22, "Bold", act === "True" ? "#0E1116" : "#3B4556");
    t.name = "Value";
    holder.appendChild(t);
    t.textAlignHorizontal = "CENTER";
    t.resize(78, t.height);
    t.y = (78 - t.height) / 2;
    comps.push(componentFrom(holder, `Active=${act}`));
  }
  sets.Hex = figma.combineAsVariants(comps, page);
  sets.Hex.name = "Hex Chip";
  layoutSet(sets.Hex, 2, 28, 28);
  place(sets.Hex, 320, 2200);

  // Frost panel (single component used as panel background)
  const panel = figma.createComponent();
  panel.name = "Frost Panel";
  panel.resize(560, 420);
  panel.cornerRadius = TOKENS.radius.panel;
  bindRadius(panel, V["radius/panel"]);
  panel.fills = [lin([["#FFFFFF", 0.62, 0], ["#F4F7FB", 0.32, 1]], 160)];
  panel.strokes = [solid("#FFFFFF", 0.8)];
  panel.strokeWeight = 1;
  panel.effects = [shadow("#1E2D50", 0.38, 0, 30, 60, -22), shadow("#FFFFFF", 1, 0, 1, 0, 0, "INNER_SHADOW"), blur(TOKENS.blur.frost)];
  panel.description = "Frosted glass panel (reference B). backdrop blur 40, white rim, soft blue shadow.";
  page.appendChild(panel);
  panel.x = 640; panel.y = 2200;
  sets.Panel = panel;

  sets.Button.description = "Thick dark glass pill with colored rim and caustic shadow (reference A). Hover = stronger glow, Pressed = denser core, Focus = white + accent ring.";
  sets.Switch.description = "Pill with glossy blue→violet track and white knob. Knob uses a spring ease in code.";
  return sets;
}

/* ------------------------------------------------------------------ screens */
function img(name, key, w, h) {
  const r = figma.createRectangle();
  r.name = name;
  r.resize(w, h);
  const image = figma.createImage(figma.base64Decode(IMAGES[key]));
  r.fills = [{ type: "IMAGE", imageHash: image.hash, scaleMode: "FIT" }];
  return r;
}
function variant(set, props) {
  const want = Object.entries(props).map(([k, v]) => `${k}=${v}`);
  const c = set.children.find((n) => want.every((w) => n.name.split(", ").includes(w)));
  if (!c) throw new Error(`variant not found: ${set.name} ${want.join(",")}`);
  return c.createInstance();
}
function setLabel(inst, value) {
  const t = inst.findOne((n) => n.type === "TEXT");
  if (t) t.characters = value;
  return inst;
}
function backdrop(frame) {
  frame.fills = [
    lin([["#D6E0EA", 1, 0], ["#C7D3E0", 1, 0.6], ["#B9C8D8", 1, 1]], 180),
    lin([["#FFFFFF", 0.6, 0], ["#FFFFFF", 0, 0.28], ["#FFFFFF", 0, 0.62], ["#FFFFFF", 0.35, 0.75], ["#FFFFFF", 0, 0.9]], 118),
  ];
  // diagonal light grid
  for (let i = -6; i < 14; i++) {
    for (const dir of [1, -1]) {
      const l = figma.createLine();
      l.name = "grid";
      l.resize(1800, 0);
      l.strokes = [solid("#FFFFFF", dir === 1 ? 0.45 : 0.3)];
      l.strokeWeight = 2;
      l.rotation = dir * 45;
      frame.appendChild(l);
      l.x = i * 226;
      l.y = dir === 1 ? 1100 : -200;
      l.locked = true;
    }
  }
}
function header(frame, sets, activeTab) {
  const h = text("Lumen Home", 40, "Bold", "#0E1116");
  frame.appendChild(h); h.x = 82; h.y = 40;
  const sub = text("Liquid Glass control kit · 4 devices on", 15, "Regular", "#5B6473");
  frame.appendChild(sub); sub.x = 82; sub.y = 92;
  const tabs = autoFrame("Tabs", "HORIZONTAL", { itemSpacing: 4, paddingLeft: 5, paddingRight: 5, paddingTop: 5, paddingBottom: 5, cornerRadius: 999 });
  tabs.fills = [solid("#FFFFFF", 0.45)];
  tabs.strokes = [solid("#FFFFFF", 0.8)];
  tabs.effects = [blur(24), shadow("#14203C", 0.28, 0, 18, 40, -12)];
  for (const t of ["Home", "Climate", "Devices"]) {
    const b = autoFrame(`Tab ${t}`, "HORIZONTAL", { paddingLeft: 20, paddingRight: 20, paddingTop: 10, paddingBottom: 10, cornerRadius: 999 });
    if (t === activeTab) { b.fills = [solid("#FFFFFF")]; b.effects = [shadow("#141E3C", 0.35, 0, 6, 16, -6)]; }
    b.appendChild(text(t, 15, "Semi Bold", t === activeTab ? "#0E1116" : "#5B6473"));
    tabs.appendChild(b);
  }
  frame.appendChild(tabs);
  tabs.x = 1198 - tabs.width; tabs.y = 62;
}
function panelAt(frame, sets, x, y, w, h, title, note) {
  const p = sets.Panel.createInstance();
  frame.appendChild(p);
  p.resize(w, h); p.x = x; p.y = y;
  const t = text(title, 22, "Semi Bold", "#0E1116");
  frame.appendChild(t); t.x = x + 28; t.y = y + 28;
  if (note) { const n = text(note, 14, "Regular", "#5B6473"); frame.appendChild(n); n.x = x + w - 28 - n.width; n.y = y + 34; }
  const line = figma.createLine(); line.resize(w - 56, 0); line.strokes = [solid("#0E1116", 0.1)];
  frame.appendChild(line); line.x = x + 28; line.y = y + 72;
}

function buildScreens(sets, page) {
  const mk = (name, x) => {
    const f = figma.createFrame();
    f.name = name;
    f.resize(1280, 900);
    f.clipsContent = true;
    page.appendChild(f);
    f.x = x; f.y = 0;
    backdrop(f);
    return f;
  };

  // Home
  const home = mk("Home — Desktop", 0);
  header(home, sets, "Home");
  const stage = figma.createFrame();
  stage.name = "Stage";
  stage.resize(518, 432);
  stage.cornerRadius = 32;
  stage.fills = [lin([["#F5F6F8", 1, 0], ["#E9EAEE", 1, 0.55], ["#E1E3E8", 1, 1]], 180)];
  stage.effects = [shadow("#19233C", 0.35, 0, 30, 60, -24), shadow("#FFFFFF", 1, 0, 1, 0, 0, "INNER_SHADOW")];
  stage.clipsContent = false;
  home.appendChild(stage); stage.x = 82; stage.y = 140;
  const st = text("Quick controls", 22, "Semi Bold", "#0E1116");
  stage.appendChild(st); st.x = 28; st.y = 28;
  const grid = [
    [setLabel(variant(sets.Button, { Variant: "Primary", State: "Default" }), "Start scene"), 0, 0],
    [setLabel(variant(sets.Button, { Variant: "Secondary", State: "Default" }), "Schedule"), 1, 0],
    [variant(sets.IconButton, { State: "Default" }), 0, 1],
    [variant(sets.TextField, { State: "Default" }), 1, 1],
    [variant(sets.Select, { Checked: "True", State: "Default" }), 0, 2],
    [variant(sets.Switch, { On: "True", State: "Default" }), 1, 2],
  ];
  for (const [inst, cx, cy] of grid) {
    stage.appendChild(inst);
    inst.resize(220, 76);
    inst.x = 28 + cx * 242; inst.y = 82 + cy * 116;
  }
  panelAt(home, sets, 628, 140, 570, 522, "Light scenes", "Pick, then Start scene");
  Object.keys(TOKENS.swatch).forEach((k, i) => {
    const s = variant(sets.Swatch, { Scene: k, Selected: k === "lagoon" ? "True" : "False" });
    home.appendChild(s);
    s.x = 657 + (i % 2) * 138; s.y = 236 + Math.floor(i / 2) * 138;
  });
  const block = img("Glass block (Blender)", "glass_block", 300, 224);
  home.appendChild(block); block.x = 900; block.y = 290;
  const cap = text("Lagoon", 18, "Bold", "#0E1116"); home.appendChild(cap); cap.x = 1020; cap.y = 526;

  // Climate
  const cl = mk("Climate — Desktop", 1400);
  header(cl, sets, "Climate");
  panelAt(cl, sets, 82, 140, 634, 610, "Climate", "Living room");
  [16, 20, 24, 28].forEach((v, i) => {
    const t = text(`${v}°`, 22, "Bold", v === 20 ? "#2F6BFF" : "#5B6473");
    cl.appendChild(t); t.x = 112 + i * 172; t.y = 236;
    const s = text(["Sleep", "Eco", "Comfort", "Warm"][i], 12, "Regular", "#5B6473");
    cl.appendChild(s); s.x = 112 + i * 172; s.y = 266;
    if (i) { const l = figma.createLine(); l.resize(100, 0); l.strokes = [solid("#0E1116", 0.25)]; cl.appendChild(l); l.x = 160 + (i - 1) * 172 + 4; l.y = 250; }
  });
  const big = autoFrame("Target chip", "HORIZONTAL", { itemSpacing: 14, paddingLeft: 20, paddingRight: 20, counterAxisAlignItems: "CENTER", cornerRadius: 22 });
  big.fills = [solid("#FFFFFF", 0.78)]; big.strokes = [solid("#FFFFFF")]; big.effects = [shadow("#192850", 0.35, 0, 16, 30, -14)];
  big.appendChild(text("−", 22, "Regular", "#0E1116")); big.appendChild(text("22°", 44, "Bold", "#0E1116")); big.appendChild(text("+", 22, "Regular", "#0E1116"));
  big.resize(big.width, 92); big.counterAxisSizingMode = "FIXED"; big.primaryAxisSizingMode = "AUTO";
  cl.appendChild(big); big.x = 112; big.y = 344;
  const sl = figma.createFrame(); sl.name = "Fan slider chip"; sl.resize(356, 92); sl.cornerRadius = 22;
  sl.fills = [solid("#FFFFFF", 0.78)]; sl.strokes = [solid("#FFFFFF")]; sl.effects = [shadow("#192850", 0.35, 0, 16, 30, -14)];
  const tr = figma.createRectangle(); tr.resize(316, 10); tr.cornerRadius = 5; tr.fills = [lin([["#2F6BFF", 1, 0], ["#4AA8FF", 1, 0.35], ["#E5E7EC", 1, 0.351], ["#E5E7EC", 1, 1]], 90)];
  sl.appendChild(tr); tr.x = 20; tr.y = 28;
  const th = figma.createEllipse(); th.resize(22, 22); th.fills = [solid("#FFFFFF")]; th.effects = [shadow("#000000", 0.3, 0, 2, 8)]; sl.appendChild(th); th.x = 120; th.y = 22;
  const fl = text("Fan medium", 15, "Semi Bold", "#0E1116"); sl.appendChild(fl); fl.x = 20; fl.y = 52;
  cl.appendChild(sl); sl.x = 332; sl.y = 344;
  [6, 10, 14].forEach((v, i) => { const c = variant(sets.Circle, { Active: v === 10 ? "True" : "False" }); setLabel(c, String(v)); cl.appendChild(c); c.x = 112 + i * 84; c.y = 496; });
  [40, 50, 60].forEach((v, i) => { const c = variant(sets.Hex, { Active: v === 50 ? "True" : "False" }); setLabel(c, String(v)); cl.appendChild(c); c.x = 112 + i * 100; c.y = 620; });
  panelAt(cl, sets, 746, 140, 452, 356, "Energy this week", "kWh");
  [["chip_16", "Mon"], ["chip_12", "Tue"], ["chip_24", "Wed"]].forEach(([k, d], i) => {
    const r = img(`Poker chip ${d} (Blender)`, k, 118, 110); cl.appendChild(r); r.x = 774 + i * 140; r.y = 236;
    const t = text(d, 13, "Semi Bold", "#5B6473"); cl.appendChild(t); t.x = 820 + i * 140; t.y = 352;
  });
  const eco = setLabel(variant(sets.Button, { Variant: "Secondary", State: "Default" }), "Eco plan");
  cl.appendChild(eco); eco.resize(396, 72); eco.x = 774; eco.y = 396;

  // Devices
  const dv = mk("Devices — Desktop", 2800);
  header(dv, sets, "Devices");
  const search = variant(sets.TextField, { State: "Focus" }); dv.appendChild(search); search.resize(820, 76); search.x = 82; search.y = 140;
  const only = variant(sets.Select, { Checked: "False", State: "Default" }); dv.appendChild(only); setLabel(only, "Only on"); only.resize(276, 76); only.x = 922; only.y = 140;
  panelAt(dv, sets, 82, 250, 1116, 560, "Devices", "7 total");
  const rows = [["Ceiling light", "Living", true], ["Floor lamp", "Living", false], ["Air purifier", "Bedroom", true], ["Desk light", "Studio", true], ["Speaker", "Studio", false], ["Kettle", "Kitchen", false]];
  rows.forEach(([n, r, on], i) => {
    const y = 300 + i * 82;
    const t = text(n, 17, "Semi Bold", "#0E1116"); dv.appendChild(t); t.x = 114; t.y = y + 12;
    const s = text(r, 13, "Regular", "#5B6473"); dv.appendChild(s); s.x = 114; s.y = y + 36;
    const sw = variant(sets.Switch, { On: on ? "True" : "False", State: "Default" }); setLabel(sw, on ? "On" : "Off");
    dv.appendChild(sw); sw.resize(220, 64); sw.x = 946; sw.y = y + 2;
  });
  return [home, cl, dv];
}

/* ------------------------------------------------------------------ main */
(async () => {
  try {
    await fonts();
    const V = await buildVariables();
    let compPage = figma.root.children.find((p) => p.name === "Components");
    if (!compPage) { compPage = figma.createPage(); compPage.name = "Components"; }
    await figma.setCurrentPageAsync(compPage);
    const title = text("Lumen Home — Liquid Glass components", 32, "Bold", "#0E1116");
    compPage.appendChild(title);
    const sets = buildComponents(V, compPage);

    let screenPage = figma.root.children.find((p) => p.name === "Lumen Home");
    if (!screenPage) { screenPage = figma.createPage(); screenPage.name = "Lumen Home"; }
    await figma.setCurrentPageAsync(screenPage);
    const screens = buildScreens(sets, screenPage);
    figma.viewport.scrollAndZoomIntoView(screens);
    figma.closePlugin(`Built ${Object.keys(V).length} variables, ${Object.keys(sets).length} components/sets, ${screens.length} screens.`);
  } catch (e) {
    figma.closePlugin(`Lumen builder failed: ${e && e.message ? e.message : e}`);
  }
})();
