// SAR as a vault: an AI tries to push an update to production (your website and a plant line).
// Everything it writes lands in the SAR vault first. Only your answer, on your own phone, opens it.
// Wires light up: amber = request sent / waiting, green = approved and sent on, red = rejected and held.
// node build-vault.mjs  ->  sar-vault.html (light, Sage Study tones)
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
// Needs the Anatomy skill on disk: set ANATOMY_DIR, or it is looked for in ~/.claude/skills/anatomy
const ANATOMY = process.env.ANATOMY_DIR || `${process.env.HOME}/.claude/skills/anatomy`;
const k = await import(`${ANATOMY}/kit/iso-kit.mjs`);
const { kitScript } = await import(`${ANATOMY}/scripts/inline-kit.mjs`);

const HERE = dirname(fileURLToPath(import.meta.url));
const WIDTH = 680, HEIGHT = 330;

// front-facing row, left to right: AI -> vault -> your phone -> www (website) + plant line (production)
const PLATE = { x: -184, y: -38, w: 280, d: 74, r: 8 };
const PLATE_H = 8, FOOT_H = 4;
const AI = { x: -174, y: -26, w: 44, d: 40, r: 3 }, AI_H = 70;
const V = { x: -118, y: -28, w: 70, d: 46, r: 4 }, V_H = 64;
const DOOR = { x: -83, z: 29, r: 20 };
const PH = { x: -103, y: 4, w: 32, d: 2.4 }, PH_H = 48, PH_Z = 64; // your phone, docked on top of the vault
const LAP = { x: -36, y: -30, w: 76, d: 40 };                // web server screen: www (production)
const LID_H = 48;
const PL = { x: 50, y: -12, w: 36, d: 28, r: 2 }, PL_H = 52; // plant line controller (production)
const CZ = 1.2, TY = 28.5;   // a cable run along the front of the plate, in full view
const AX = AI.x + 30, VIN = V.x + 12, VOUT = V.x + V.w - 10, WX = LAP.x + 14, PX = PL.x + 10;
const VF = V.y + V.d, AF = AI.y + AI.d, LF = LAP.y + LAP.d, PF = PL.y + PL.d;
// the change's path: AI -> (tray) -> into the vault ... out of the vault -> (tray) -> plant; a branch feeds the www screen
const ROUTE = [[AX, AF, CZ], [AX, TY, CZ], [VIN, TY, CZ], [VIN, VF, CZ], [VOUT, VF, CZ], [VOUT, TY, CZ], [PX, TY, CZ], [PX, PF, CZ]];
const R_IN = 3, R_OUT = 4;   // ROUTE indices where the change enters and leaves the vault

const P = k.fitProjection(
  [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [AI.x, AI.y, AI_H + 2], [LAP.x + LAP.w, LAP.y, LID_H + 2], [V.x, V.y, V_H + 6], [PH.x, PH.y, PH_Z + PH_H + 2], [PL.x + PL.w, PL.y, PL_H + 14]],
  WIDTH, HEIGHT, { pad: 12, azimuth: 76, elevation: 22 },
);
const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (pts, style) => k.dotsSvg(pts, style);
const f2 = (v) => v.toFixed(2);
const poly = (pts) => "M" + pts.map((p) => at(p).map(f2).join(" ")).join("L") + "Z";
const path = (pts) => "M" + pts.map((p) => at(p).map(f2).join(" ")).join("L");
const rect = (x0, x1, y, z0, z1) => poly([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]]);
const ringY = (cx, y, cz, r, n = 48) => poly(Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * 2 * Math.PI), y, cz + r * Math.sin((i / n) * 2 * Math.PI)]));
const byDepth = (pts) => [...pts].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
// text on a +y face, reading along +x
const faceText = (x, y, z, txt, size, cls = "") => `<g class="${cls}">${k.faceTextSvg(k.sideMatrix([x, y], z, P, "left"), txt, { size, tone: "hi" })}</g>`;

function plate() {
  const out = [`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`];
  for (const [x, y] of byDepth(k.corners(PLATE, 20))) {
    out.push(S(k.cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
  }
  out.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: "lo" }));
  const screws = k.corners(PLATE, 10);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
  return out.join("");
}

// a wire: grey cable underneath, a thick coloured core on top that the page lights up
const wire = (pts, seg) => `<path d="${path(pts)}" class="cable"/><path d="${path(pts)}" class="wire" data-seg="${seg}"/>`;

function cables() {
  const out = [
    wire(ROUTE.slice(0, 4), "a"),                          // AI -> vault
    wire([[VOUT, VF, CZ], [VOUT, TY, CZ], [WX, TY, CZ]], "c"), // vault -> www branch
    wire([[WX, TY, CZ], [WX, LF, CZ]], "e"),               // branch up to the www screen
    wire([[WX, TY, CZ], [PX, TY, CZ], [PX, PF, CZ]], "d"), // on to the plant line
  ];
  for (const [x, y] of [[AX, AF + 1.6], [VIN, VF + 1.6], [VOUT, VF + 1.6], [WX, LF + 1.6], [PX, PF + 1.6]])
    out.push(S(k.cylinder(x, y, 2.2, 0, 2.6, P, 16), { tone: "mid" }));
  out.push(D([[WX, TY, CZ + 0.4]].map(at), { size: 1.1 }));
  // wireless request to your phone: signal arcs between the vault and the phone, lit like the wires
  const [sx, sy] = at([PH.x + 1, PH.y + 2.4, PH_Z + PH_H + 3]);
  out.push(`<g class="sig" data-seg="b" transform="translate(${f2(sx)} ${f2(sy)})">${[5, 9, 13].map((r) => `<path d="M${f2(-r * 0.94)} ${f2(-r * 0.34)}A${r} ${r} 0 0 1 ${f2(-r * 0.34)} ${f2(-r * 0.94)}"/>`).join("")}<circle r="1.4"/></g>`);
  // the "held" mark on the vault's exit, shown when you say no
  const [cx, cy] = at([VOUT, TY, CZ + 6]);
  out.push(`<g data-part="xmark" transform="translate(${f2(cx)} ${f2(cy)})"><circle r="5.2" class="xm-bg"/><path d="M-2.4 -2.4L2.4 2.4M2.4 -2.4L-2.4 2.4" class="xm"/></g>`);
  return out.join("");
}

function aiServer() {
  const out = [`<path class="iso-halo" d="${k.haloOf(AI, 0, 0.1, P)}" style="filter:blur(3px)"/>`];
  out.push(S(k.slabOf(AI, 0, AI_H, P, 3, 1), { tone: "mid" }));
  const fy = AI.y + AI.d + 0.2;
  for (let i = 0; i < 4; i++) {
    const z0 = 6 + i * 9.5;
    out.push(`<path d="${rect(AI.x + 4, AI.x + AI.w - 4, fy, z0, z0 + 7.5)}" fill="none" stroke="var(--anatomy-lo)" stroke-width=".6"/>`);
    out.push(`<path d="${path([[AI.x + 8, fy, z0 + 3.7], [AI.x + 24, fy, z0 + 3.7]])}" stroke="var(--anatomy-mid)" stroke-width=".6"/>`);
    out.push(`<g data-led="${i}">${D([at([AI.x + AI.w - 8, fy, z0 + 3.7])], { size: 0.9, tone: "hi" })}</g>`);
  }
  out.push(`<path d="${rect(AI.x + 4, AI.x + AI.w - 4, fy, 48, 64)}" fill="#26301F" stroke="var(--anatomy-hi)" stroke-width=".6"/>`);
  out.push(`<g class="screen">${faceText(AI.x + 6, fy + 0.1, 59, "AI agent", 4.2, "head")}${faceText(AI.x + 6, fy + 0.1, 52, "", 3.3, "ai-row")}</g>`);
  const vents = [];
  for (let i = 0; i < 5; i++) vents.push(k.planOutline({ x: AI.x + 7 + i * 6, y: AI.y + 8, w: 2.6, d: 26, r: 1.2 }, AI_H, P));
  out.push(L(vents.join(""), { tone: "lo" }));
  return out.join("");
}

function vault() {
  const out = [`<path class="iso-halo" d="${k.haloOf(V, 0, 0.1, P)}" style="filter:blur(3px)"/>`];
  out.push(S(k.slabOf({ x: V.x - 2, y: V.y - 2, w: V.w + 4, d: V.d + 4, r: 5 }, 0, 4, P, 4, 0.8), { tone: "lo" }));
  out.push(S(k.slabOf(V, 4, V_H - 4, P, 4, 1.4), { tone: "mid" }));
  const fy = V.y + V.d + 0.2;
  out.push(`<path d="${ringY(DOOR.x, fy, DOOR.z, DOOR.r + 3.5)}" fill="var(--anatomy-shade-1)" stroke="var(--anatomy-mid)" stroke-width=".6"/>`);
  out.push(`<path d="${ringY(DOOR.x, fy + 0.4, DOOR.z, DOOR.r)}" fill="var(--anatomy-face)" stroke="var(--anatomy-hi)" stroke-width=".7"/>`);
  out.push(`<path d="${ringY(DOOR.x, fy + 0.5, DOOR.z, DOOR.r - 4)}" fill="none" stroke="var(--anatomy-lo)" stroke-width=".6"/>`);
  for (const z of [DOOR.z - 11, DOOR.z + 11]) out.push(`<path d="${rect(DOOR.x - DOOR.r - 6, DOOR.x - DOOR.r + 1, fy + 0.5, z - 2.5, z + 2.5)}" fill="var(--anatomy-shade-2)" stroke="var(--anatomy-hi)" stroke-width=".6"/>`);
  const bolts = [];
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * Math.PI + Math.PI / 8; bolts.push(at([DOOR.x + (DOOR.r - 2) * Math.cos(a), fy + 0.5, DOOR.z + (DOOR.r - 2) * Math.sin(a)])); }
  out.push(D(bolts, { size: 0.55 }));
  out.push(`<path d="${ringY(DOOR.x, fy + 0.6, DOOR.z, 4)}" fill="var(--anatomy-shade-2)" stroke="var(--anatomy-hi)" stroke-width=".7"/>`);
  out.push(`<g data-part="handle"></g>`);
  out.push(`<path d="${ringY(DOOR.x + 10, fy + 0.6, DOOR.z + 8, 3)}" fill="var(--anatomy-face)" stroke="var(--anatomy-hi)" stroke-width=".6"/>`);
  const top = V_H;
  out.push(`<path d="${k.planOutline({ x: V.x + 6, y: V.y + 6, w: 4, d: 18, r: 1.5 }, top, P)}" fill="var(--anatomy-hi)" stroke="none"/>`);
  out.push(`<path d="${rect(V.x + 14, V.x + V.w - 14, fy + 0.3, 52.5, 59.5)}" fill="var(--anatomy-shade-2)" stroke="var(--anatomy-hi)" stroke-width=".6"/>`);
  out.push(`<g class="plate-text">${faceText(V.x + 17.5, fy + 0.4, 54, "SAR VAULT", 5.6)}</g>`);
  out.push(S(k.cylinder(V.x + V.w - 10, V.y + 10, 4, top, 1.6, P, 24), { tone: "mid" }));
  out.push(`<g data-part="lamp">${S(k.cylinder(V.x + V.w - 10, V.y + 10, 3, top + 1.6, 3.2, P, 24), { tone: "hi" })}</g>`);
  out.push(D([[V.x + 4, fy, 8], [V.x + V.w - 4, fy, 8], [V.x + 4, fy, V_H - 4], [V.x + V.w - 4, fy, V_H - 4]].map(at), { size: 0.5 }));
  return out.join("");
}

function phone(ph, h, cls, lines, z0 = 0) {
  const out = [S(k.slabOf({ x: ph.x - 2, y: ph.y - 4, w: ph.w + 4, d: 9, r: 2 }, z0, 3, P, 2, 0.5), { tone: "mid" })];
  out.push(S(k.slabOf({ x: ph.x, y: ph.y, w: ph.w, d: ph.d, r: 1.2 }, z0 + 3, h, P, 2, 0.4), { tone: "hi", crease: "lo" }));
  const fy = ph.y + ph.d + 0.2;
  out.push(`<path d="${rect(ph.x + 1.4, ph.x + ph.w - 1.4, fy, z0 + 6, z0 + h)}" fill="#26301F"/>`);
  out.push(`<g class="screen ${cls}">${lines.map(([z, t, s, c]) => faceText(ph.x + 2.2, fy + 0.1, z0 + z, t, s, c)).join("")}</g>`);
  return out.join("");
}

function approvePhone() {
  const fy = PH.y + PH.d + 0.3;
  const z0 = PH_Z;
  const out = phone(PH, PH_H, "you", [[44, "Your phone", 3.6, "head"], [36, "", 4.3, "ask1"], [29.5, "", 4, "ask2"], [23.5, "", 3.4, "ask3"]], z0);
  const btn = (x0, x1, part, label) => `<g data-part="${part}"><path d="${rect(x0, x1, fy, z0 + 8.5, z0 + 17.5)}" class="btn"/>${faceText(x0 + 2, fy + 0.1, z0 + 11, label, 4.6, "btn-label")}</g>`;
  return out + btn(PH.x + 2.6, PH.x + 15, "yes", "Yes") + btn(PH.x + 17, PH.x + 29.4, "no", "No");
}

function webScreen() {
  const out = [`<path class="iso-halo" d="${k.haloOf({ ...LAP, r: 2 }, 0, 0.1, P)}" style="filter:blur(3px)"/>`];
  out.push(S(k.slabOf({ ...LAP, r: 2 }, 0, 3, P, 2, 0.6), { tone: "mid" }));
  const keys = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++) keys.push(k.planOutline({ x: LAP.x + 7 + c * 4.6, y: LAP.y + 9 + r * 4.2, w: 3.4, d: 3.1, r: 0.6 }, 3, P));
  out.push(L(keys.join(""), { tone: "lo" }));
  out.push(L(k.planOutline({ x: LAP.x + 27, y: LAP.y + 28, w: 22, d: 9, r: 1 }, 3, P), { tone: "lo" }));
  const lid = { x: LAP.x, y: LAP.y - 2.2, w: LAP.w, d: 2.2, r: 0.8 };
  out.push(S(k.slabOf(lid, 3, LID_H, P, 1, 0.4), { tone: "mid" }));
  const fy = LAP.y + 0.2;
  out.push(`<path d="${rect(LAP.x + 3, LAP.x + LAP.w - 3, fy, 7, LID_H - 1)}" fill="#26301F"/>`);
  out.push(`<g class="screen prod">${faceText(LAP.x + 6, fy + 0.1, 41, "www · your website", 4.2, "head")}${faceText(LAP.x + 6, fy + 0.1, 29, "v1 live", 5.6, "live-old")}${faceText(LAP.x + 6, fy + 0.1, 29, "v2 ✓ published", 5.6, "live-new")}${faceText(LAP.x + 6, fy + 0.1, 17, "", 3.4, "web-note")}</g>`);
  return out.join("");
}

function plant() {
  // a plant line controller cabinet with a stack light: a real system the change would run on
  const out = [`<path class="iso-halo" d="${k.haloOf(PL, 0, 0.1, P)}" style="filter:blur(3px)"/>`];
  out.push(S(k.slabOf({ x: PL.x - 1.5, y: PL.y - 1.5, w: PL.w + 3, d: PL.d + 3, r: 3 }, 0, 3, P, 3, 0.6), { tone: "lo" }));
  out.push(S(k.slabOf(PL, 3, PL_H - 3, P, 2, 1), { tone: "mid" }));
  const fy = PL.y + PL.d + 0.2;
  out.push(`<path d="${rect(PL.x + 3, PL.x + PL.w - 3, fy, 27, PL_H - 4)}" fill="#26301F" stroke="var(--anatomy-hi)" stroke-width=".6"/>`);
  out.push(`<g class="screen prod">${faceText(PL.x + 5, fy + 0.1, 42, "Plant · line 2", 2.9, "head")}${faceText(PL.x + 5, fy + 0.1, 33, "v1 running", 3.4, "live-old")}${faceText(PL.x + 5, fy + 0.1, 33, "v2 ✓ running", 3.4, "live-new")}</g>`);
  // control buttons and an emergency stop
  out.push(`<path d="${ringY(PL.x + 8, fy + 0.3, 16, 3)}" fill="var(--anatomy-shade-2)" stroke="var(--anatomy-hi)" stroke-width=".6"/>`);
  out.push(`<path d="${ringY(PL.x + 17, fy + 0.3, 16, 3)}" fill="var(--anatomy-shade-2)" stroke="var(--anatomy-hi)" stroke-width=".6"/>`);
  out.push(`<path d="${ringY(PL.x + PL.w - 8, fy + 0.3, 16, 4.2)}" fill="#C1440E" stroke="var(--anatomy-hi)" stroke-width=".6"/>`);
  out.push(`<path d="${rect(PL.x + 4, PL.x + PL.w - 4, fy + 0.2, 7, 8)}" fill="var(--anatomy-lo)"/>`);
  out.push(D([[PL.x + 2.5, fy, 6], [PL.x + PL.w - 2.5, fy, 6], [PL.x + 2.5, fy, PL_H - 6], [PL.x + PL.w - 2.5, fy, PL_H - 6]].map(at), { size: 0.5 }));
  // stack light on top: red, amber, green
  const sx = PL.x + PL.w - 9, sy = PL.y + 9, top = PL_H - 3;
  out.push(S(k.cylinder(sx, sy, 2.6, top, 2, P, 20), { tone: "mid" }));
  out.push(`<g data-part="stack-r">${S(k.cylinder(sx, sy, 2.2, top + 2, 3.4, P, 20), { tone: "hi" })}</g>`);
  out.push(`<g data-part="stack-a">${S(k.cylinder(sx, sy, 2.2, top + 5.4, 3.4, P, 20), { tone: "hi" })}</g>`);
  out.push(`<g data-part="stack-g">${S(k.cylinder(sx, sy, 2.2, top + 8.8, 3.4, P, 20), { tone: "hi" })}</g>`);
  return out.join("");
}

const packet = () => `<g data-part="packet"><rect x="-4.5" y="-3.2" width="9" height="6.4" rx="1" fill="var(--anatomy-face)" stroke="var(--anatomy-hi)" stroke-width=".8"/><path d="M-4.5 -3.2L0 0.6L4.5 -3.2" fill="none" stroke="var(--anatomy-hi)" stroke-width=".7"/></g>`;

const svg = k.figureSvg({
  width: WIDTH, height: HEIGHT,
  label: "An AI server sends an update toward production: your website and a plant line. The wire runs through a steel SAR vault first. The update waits in the vault while a request goes to your own phone. If you press Yes the wires turn green, the vault opens and the update goes live on the website and the plant line. If you press No the phone shows it rejected, the wires turn red, and the vault keeps the update; nothing changes in production.",
  body: [plate(), aiServer(), vault(), approvePhone(), webScreen(), plant(), cables(), packet()]  // the cable run lies in front of every device,
});

const live = `
const P = ${JSON.stringify(P)};
const ROUTE = ${JSON.stringify(ROUTE)};
const DOOR = ${JSON.stringify(DOOR)}, DOOR_Y = ${V.y + V.d + 0.8};
const stage = document.querySelector(".iso-stage");
const svg = stage.querySelector("svg");
const q = (s) => svg.querySelector(s);
const pk = q('[data-part="packet"]'), lamp = q('[data-part="lamp"]'), handle = q('[data-part="handle"]');
const yes = q('[data-part="yes"]'), no = q('[data-part="no"]'), xmark = q('[data-part="xmark"]');
const W = { a: q('.wire[data-seg="a"]'), b: q('.sig[data-seg="b"]'), c: q('.wire[data-seg="c"]'), d: q('.wire[data-seg="d"]'), e: q('.wire[data-seg="e"]') };
const R_IN = ${R_IN}, R_OUT = ${R_OUT}, WX = ${WX};
const stack = { r: q('[data-part="stack-r"]'), a: q('[data-part="stack-a"]'), g: q('[data-part="stack-g"]') };
const T = (sel) => q(sel + " text");
const aiRow = T(".ai-row"), ask1 = T(".ask1"), ask2 = T(".ask2"), ask3 = T(".ask3"), webNote = T(".web-note");
const phoneScr = q(".screen.you");
const readout = document.querySelector("[data-readout]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
let approve = true, t = 0, last = 0, frame = 0, visible = false;
const LOOP = 11;
const ease = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const seg = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]));
const total = seg.reduce((a, b) => a + b, 0);
const upto = (n) => seg.slice(0, n).reduce((a, b) => a + b, 0) / total;
const IN = upto(R_IN), OUT = upto(R_OUT);
function worldAt(u) {
  let d = u * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) { const s = Math.min(1, d / seg[i]); const a = ROUTE[i], b = ROUTE[i + 1]; return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, 3.5]; }
    d -= seg[i];
  }
}
function setText(el, v) { if (el && el.textContent !== v) el.textContent = v; }
function pose(time) {
  const p = { u: 0, inside: false, ask: false, tapped: "", turn: 0, lamp: "off", live: false, held: false, answer: "", w: { a: "", b: "", c: "", d: "", e: "" }, text: "" };
  p.u = ease(time / 1.5) * IN;
  p.w.a = "send";
  p.text = "AI sends: update v2 to production";
  if (time > 1.5) { p.inside = true; p.lamp = "hold"; p.text = "Held in the vault. Request sent to your phone"; }
  if (time > 2.0) { p.ask = true; p.w.b = "send"; }
  if (time > 3.8) { p.tapped = approve ? "yes" : "no"; p.answer = approve ? "ok" : "no"; p.w.b = approve ? "pass" : "refuse"; p.text = approve ? "You approved on your phone. The vault opens" : "You rejected it on your phone"; }
  if (approve) {
    if (time > 3.8) p.w.a = "pass";
    p.turn = ease((time - 4.1) / 0.8);
    if (time > 4.6) p.lamp = "pass";
    if (time > 5.0) { p.inside = false; p.u = OUT + ease((time - 5.0) / 1.8) * (1 - OUT); p.w.c = "pass"; }
    if (time > 5.0 && worldAt(p.u)[0] >= WX - 0.5) { p.w.e = "pass"; p.w.d = "pass"; }
    if (time > 6.8) { p.live = true; p.inside = true; p.text = "Published to the website and the plant line, with a receipt"; }
  } else if (time > 4.4) {
    p.lamp = "refuse"; p.held = true; p.w.a = "refuse"; p.w.c = "held"; p.w.d = "held"; p.w.e = "held";
    p.text = "Rejected. The vault keeps it; nothing reaches production";
  }
  if (time > 10.3) { p.ask = false; p.tapped = ""; p.answer = ""; p.lamp = "off"; p.held = false; p.w = { a: "", b: "", c: "", d: "", e: "" }; }
  return p;
}
function draw(p) {
  const w = worldAt(p.u);
  const [x, y] = iso(w, P);
  pk.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
  pk.style.opacity = p.inside ? "0" : "1";
  lamp.dataset.state = p.lamp;
  for (const s in W) W[s].dataset.state = p.w[s];
  xmark.dataset.on = String(p.held);
  stack.g.dataset.on = String(p.live); stack.a.dataset.on = String(!p.live && p.lamp === "hold" && p.ask); stack.r.dataset.on = "false";
  const a0 = p.turn * Math.PI / 2;
  handle.innerHTML = [0, 1, 2].map((i) => { const a = a0 + i * 2 * Math.PI / 3 + Math.PI / 2; const s = iso([DOOR.x + 4 * Math.cos(a), DOOR_Y, DOOR.z + 4 * Math.sin(a)], P), e = iso([DOOR.x + 12 * Math.cos(a), DOOR_Y, DOOR.z + 12 * Math.sin(a)], P); return '<path d="M' + s.join(" ") + 'L' + e.join(" ") + '" class="spoke"/><circle cx="' + e[0].toFixed(1) + '" cy="' + e[1].toFixed(1) + '" r="1.6" class="knob"/>'; }).join("");
  setText(aiRow, p.u < IN && !p.inside ? "→ update v2" : p.held ? "blocked ✕" : p.live ? "done ✓" : "waiting…");
  setText(ask1, p.answer === "ok" ? "Approved ✓" : p.answer === "no" ? "Rejected ✕" : p.ask ? "Approve?" : "");
  setText(ask2, p.ask ? "update v2" : "");
  setText(ask3, p.ask ? (p.answer === "no" ? "kept in vault" : p.answer === "ok" ? "→ going live" : "→ production") : "");
  phoneScr.dataset.answer = p.answer;
  yes.dataset.on = String(p.ask && p.answer !== "no"); no.dataset.on = String(p.ask && p.answer !== "ok");
  yes.dataset.tap = String(p.tapped === "yes"); no.dataset.tap = String(p.tapped === "no");
  setText(webNote, p.live ? "approved by you · receipt kept" : p.held ? "no change · rejected" : "");
  svg.dataset.live = String(p.live);
  if (readout.textContent !== p.text) readout.textContent = p.text;
  stage.setAttribute("aria-valuetext", p.text);
}
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now; t = (t + dt) % LOOP;
  draw(pose(t));
  frame = visible ? requestAnimationFrame(tick) : 0;
}
const end = () => draw(pose(approve ? 8 : 6));
const run = () => { if (still.matches) { end(); return; } if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
const toggle = () => { approve = !approve; t = 0; document.querySelector('[data-corner="title"]').textContent = approve ? "You approve" : "You reject"; run(); if (still.matches) end(); };
new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: "80px 0px" }).observe(stage);
stage.addEventListener("click", toggle);
stage.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
still.matches ? end() : draw(pose(0));
`;

const SAGE = `
body.iso[data-theme="light"],.iso[data-theme="light"]{
  --anatomy-page:#F5F3E5;--anatomy-card:#FBFAF2;--anatomy-text:#4A4F40;--anatomy-strong:#2B3124;--anatomy-muted:#7C7A62;
  --anatomy-paper:#FBFAF2;--anatomy-face:#FFFDF6;--anatomy-top:#FFFEF8;
  --anatomy-shade-0:#D5DDC6;--anatomy-shade-1:#DFE6D2;--anatomy-shade-2:#E8EDDD;--anatomy-shade-3:#F1F3E8;
  --anatomy-lit-top:#FFFDF4;--anatomy-lit-shade:#F3EBD6;
  --anatomy-hi:#2B3124;--anatomy-mid:#7F8670;--anatomy-lo:#B3B99F;--anatomy-faint:#D3D8C3;--anatomy-lit:#2B3124;
  --anatomy-halo:#646046;--anatomy-halo-opacity:.26;--anatomy-dot:#3A4030;
}
.screen .iso-face-text{fill:#C4D0B0;font-family:var(--anatomy-mono)}.screen .head .iso-face-text{fill:#E89928}
.screen.you[data-answer="ok"] .ask1 .iso-face-text{fill:#9FD08F}.screen.you[data-answer="no"] .ask1 .iso-face-text{fill:#F08A64}
.screen.you[data-answer="no"] .ask2 .iso-face-text{text-decoration:line-through}
.spoke{stroke:var(--anatomy-hi);stroke-width:1.3;stroke-linecap:round}.knob{fill:var(--anatomy-hi)}
.cable{fill:none;stroke:var(--anatomy-mid);stroke-width:5.4;stroke-linecap:round;stroke-linejoin:round;opacity:.55}
.wire{fill:none;stroke:transparent;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;transition:stroke .35s}
.sig path{fill:none;stroke:var(--anatomy-lo);stroke-width:1.6;stroke-linecap:round;transition:stroke .35s}.sig circle{fill:var(--anatomy-lo)}
.sig[data-state="send"] path{stroke:#E89928}.sig[data-state="send"] circle{fill:#E89928}
.sig[data-state="pass"] path{stroke:#53824B}.sig[data-state="pass"] circle{fill:#53824B}
.sig[data-state="refuse"] path{stroke:#C1440E}.sig[data-state="refuse"] circle{fill:#C1440E}
.wire[data-state="send"]{stroke:#E89928}.wire[data-state="pass"]{stroke:#53824B}
.wire[data-state="refuse"]{stroke:#C1440E}.wire[data-state="held"]{stroke:#C1440E;stroke-dasharray:3 4;opacity:.75}
[data-part="xmark"]{opacity:0;transition:opacity .3s}[data-part="xmark"][data-on="true"]{opacity:1}
.xm-bg{fill:#FBFAF2;stroke:#C1440E;stroke-width:1.2}.xm{stroke:#C1440E;stroke-width:1.6;stroke-linecap:round}
[data-part="lamp"][data-state="hold"] .iso-top,[data-part="lamp"][data-state="hold"] .iso-shade{fill:#E89928}
[data-part="lamp"][data-state="pass"] .iso-top,[data-part="lamp"][data-state="pass"] .iso-shade{fill:#53824B}
[data-part="lamp"][data-state="refuse"] .iso-top,[data-part="lamp"][data-state="refuse"] .iso-shade{fill:#C1440E}
[data-part^="stack-"] .iso-top,[data-part^="stack-"] .iso-shade{opacity:.45}
[data-part="stack-r"] .iso-top,[data-part="stack-r"] .iso-shade{fill:#C1440E}
[data-part="stack-a"] .iso-top,[data-part="stack-a"] .iso-shade{fill:#E89928}
[data-part="stack-g"] .iso-top,[data-part="stack-g"] .iso-shade{fill:#53824B}
[data-part^="stack-"][data-on="true"] .iso-top,[data-part^="stack-"][data-on="true"] .iso-shade{opacity:1}
.btn{fill:#3A4434}[data-part="yes"][data-on="false"],[data-part="no"][data-on="false"]{opacity:0}
[data-part="yes"][data-tap="true"] .btn{fill:#53824B}[data-part="no"][data-tap="true"] .btn{fill:#C1440E}
.btn-label .iso-face-text{fill:#F5F3E5;font-family:var(--anatomy-mono)}.plate-text .iso-face-text{fill:var(--anatomy-hi);font-family:var(--anatomy-mono);letter-spacing:.08em}
[data-part="yes"],[data-part="no"]{transition:opacity .3s}
svg .live-new{display:none}svg[data-live="true"] .live-new{display:inline}svg[data-live="true"] .live-old{display:none}
svg[data-live="true"] .live-new .iso-face-text{fill:#9FD08F}
main.iso-page{min-height:0}@media(max-width:560px){[data-readout]{font-size:11px;white-space:normal;text-align:right}[data-corner="hint"]{display:none}}
.iso-stage{cursor:pointer;outline:none}.iso-stage:focus-visible{box-shadow:0 0 0 2px #E89928;border-radius:12px}
.wkey{display:inline-flex;align-items:center;gap:7px}.wkey i{display:inline-block;width:22px;height:4px;border-radius:2px}
`;

const body = k.plateHtml({
  fig: "Fig 1", title: "You approve",
  hint: "Click: approve or reject",
  readout: "AI sends: update v2 to production",
  keys: [{ mark: "raised", label: "x" }],
  caption: "An AI agent tries to push an update to production: your website and a plant line. With SAR nothing it writes reaches production directly. The update waits in the vault and the request goes to your own phone. Your yes opens the vault, and the yes is signed and kept with a receipt. Your no, or no answer at all, keeps the update in the vault. The AI has no key and cannot rewrite the vault's rules.",
  body: `<div class="iso-stage" tabindex="0" role="button" aria-label="SAR vault. Press Enter to switch between approving and rejecting." aria-valuetext="">${svg}</div>`,
});
const KEYS = `<span class="iso-keys"><span class="wkey"><i style="background:#E89928"></i>Request sent, waiting for you</span><span class="wkey"><i style="background:#53824B"></i>You approved: sent to production</span><span class="wkey"><i style="background:#C1440E"></i>You rejected: held in the vault</span></span>`;
const html = k.pageHtml({ title: "SAR vault: nothing goes live without your yes", theme: "light", body: body.replace(/<span class="iso-keys">[\s\S]*?<\/svg>x<\/span><\/span>/, KEYS), script: kitScript() + live }).replace("</style>", SAGE + "</style>");
if (!html.includes("Request sent, waiting")) throw new Error("legend not replaced");
writeFileSync(join(HERE, "sar-vault.html"), html);
console.log("wrote sar-vault.html", html.length);
