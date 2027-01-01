import Head from "next/head";
import type React from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
} from "../data/portfolio.data";
import { FavoritesFooter, StylePager } from "./StylePager";
import styles from "../../styles/Style35.module.css";

/* Style 35 v10. Three reusable fur components (FurPane, FurPill,
   FurChip) reused at different sizes, plus the hero pelt.
   Live hover strands are fringe-only: roots on the component edge,
   direction outward or tangential, clipped outside the glass rect,
   so fibers part around the label and never cross the face.
   Press compresses the fringe outward, face gets cleaner.
   - Shared baked fur sprites with alpha fringe (pane, pill, strip),
     generated once per colorway. Fur layer is larger than the
     component (negative inset), overflow visible, pointer-events
     none, strands thin and fade at tips, never cut at a straight
     line. No flat tan frame band: fur starts under the glass and
     spills out.
   - One reusable live canvas overlay moves to whichever button or
     pane is hovered. Fibers part and comb away from the pointer,
     press flattens, springs back on leave. Only the hovered
     component animates; the loop sleeps after settle. Strand sets
     are cached per element, so re-hovering is free.
   - Performance: 3 canvases total (hero pelt base plus live layer,
     one hover overlay), nothing runs per frame at idle, zero
     backdrop-filter (translucent solid glass), capped DPR, cached
     backgrounds, sprite and background generation deferred past
     first paint and debounced.
   - No naked text on fur or velvet: labels sit on glass chips. */

type BgType = "plain" | "brushed" | "striped" | "quilted";
type FurColors = { root: string; mid: string; tip: string };

const FUR_COLORWAYS: { name: string; colors: FurColors }[] = [
  { name: "Cream", colors: { root: "#6e5233", mid: "#b28c5c", tip: "#ecd9b8" } },
  { name: "Pink", colors: { root: "#8e2f52", mid: "#e56b9a", tip: "#ffc2d6" } },
  { name: "Green", colors: { root: "#14532d", mid: "#2f9e5f", tip: "#a7e8bd" } },
  { name: "Orange", colors: { root: "#8a3b12", mid: "#e8762c", tip: "#ffc79a" } },
  { name: "Burgundy", colors: { root: "#3d0a1a", mid: "#7a1e3c", tip: "#c26a8a" } },
  { name: "Navy", colors: { root: "#101a3d", mid: "#2c3f7d", tip: "#8fa3d9" } },
];

const BG_SWATCHES = ["#5a1226", "#3d0a1a", "#174a52", "#151f45", "#0f4a35", "#4a2c14", "#2a2a30"];
const BG_TYPES: { id: BgType; label: string }[] = [
  { id: "plain", label: "Plain velvet" },
  { id: "brushed", label: "Brushed" },
  { id: "striped", label: "Striped" },
  { id: "quilted", label: "Quilted" },
];

type Config = {
  bg: BgType;
  bgColor: string;
  fur: number;
  pile: number;
  density: number;
  comb: number;
  glass: number;
  glassDark: boolean;
  shine: number;
  scale: number;
};

const DEFAULTS: Config = {
  bg: "plain",
  bgColor: "#5a1226",
  fur: 0,
  pile: 1,
  density: 1,
  comb: 1,
  glass: 0.86,
  glassDark: false,
  shine: 0.55,
  scale: 1,
};

/* ---------- small utilities ---------- */

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mix(a: [number, number, number], b: [number, number, number], t: number): [number, number, number] {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/* Wrapping value noise: lattice indices wrap, so tiles are seamless. */
function makeNoise(seed: number, periodX: number, periodY: number = periodX) {
  const rand = mulberry(seed);
  const grid = new Float32Array(periodX * periodY);
  for (let i = 0; i < grid.length; i++) grid[i] = rand();
  return (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const wx = (i: number) => ((i % periodX) + periodX) % periodX;
    const wy = (i: number) => ((i % periodY) + periodY) % periodY;
    const v00 = grid[wy(yi) * periodX + wx(xi)];
    const v10 = grid[wy(yi) * periodX + wx(xi + 1)];
    const v01 = grid[wy(yi + 1) * periodX + wx(xi)];
    const v11 = grid[wy(yi + 1) * periodX + wx(xi + 1)];
    const u = smooth(xf), v = smooth(yf);
    return v00 + (v10 - v00) * u + (v01 - v00) * v + (v00 - v10 - v01 + v11) * u * v;
  };
}

/* Periodic fbm with noise functions built once, not per pixel. */
function fbmFn(seed: number, cycles: number, octaves: number, stretchY = 1) {
  const layers: { noise: (x: number, y: number) => number; cyc: number; cycY: number; amp: number }[] = [];
  let amp = 0.5, norm = 0;
  for (let o = 0; o < octaves; o++) {
    const cyc = Math.max(1, Math.round(cycles * Math.pow(2, o)));
    const cycY = Math.max(1, Math.round(cycles * stretchY * Math.pow(2, o)));
    layers.push({ noise: makeNoise(seed + o * 131, cyc, cycY), cyc, cycY, amp });
    norm += amp; amp *= 0.5;
  }
  return (u: number, v: number) => {
    let sum = 0;
    for (const l of layers) sum += l.amp * l.noise(u * l.cyc, v * l.cycY);
    return sum / norm;
  };
}

/* ---------- velvet background generator ---------- */

function generateBackground(cfg: Config): string {
  const S = 640; /* generated soft, displayed at 1024 tile: velvet is soft */
  const canvas = document.createElement("canvas");
  canvas.width = S; canvas.height = S;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(S, S);
  const base = hexRgb(cfg.bgColor);
  const dark = mix(base, [8, 2, 5], 0.55);
  const light = mix(base, [255, 225, 215], 0.34);
  const sc = cfg.scale;
  const shine = cfg.shine;

  const mottle = fbmFn(1234, Math.round(4 * sc), 4);
  const streakSoft = fbmFn(987, Math.round(16 * sc), 2, 0.55);
  const band = fbmFn(1234, Math.round(3 * sc), 3, 7);
  const streakHard = fbmFn(987, Math.round(4 * sc), 2, 30);
  const pileFine = fbmFn(987, Math.round(56 * sc), 2, 0.14);
  const wrinkle = fbmFn(1234, Math.round(11 * sc), 3);
  const grainNoise = makeNoise(555, 220, 187);

  const height = (u: number, v: number): number => {
    if (cfg.bg === "plain") return mottle(u, v) * 0.96 + streakSoft(u, v) * 0.04;
    if (cfg.bg === "brushed") return band(u, v) * 0.42 + streakHard(u, v) * 0.34 + mottle(u, v) * 0.24;
    if (cfg.bg === "striped") {
      const stripes = Math.max(2, Math.round(7 * sc));
      const s = 0.5 + 0.5 * Math.cos(u * Math.PI * 2 * stripes);
      return Math.pow(s, 1.4) * 0.6 + pileFine(u, v) * 0.16 + mottle(u, v) * 0.24;
    }
    const cells = Math.max(3, Math.round(8 * sc));
    const du = (u + v) * cells, dv = (u - v) * cells;
    const fu = Math.abs(((du % 1) + 1) % 1 - 0.5) * 2;
    const fv = Math.abs(((dv % 1) + 1) % 1 - 0.5) * 2;
    const puff = Math.cos(fu * Math.PI * 0.5) * Math.cos(fv * Math.PI * 0.5);
    const cellId = Math.floor(du) * 31 + Math.floor(dv) * 17;
    const cellVar = 0.92 + mulberry(cellId * 7919 + 13)() * 0.16;
    let h = Math.pow(Math.max(puff, 0), 0.65) * cellVar;
    h = h * 0.82 + wrinkle(u, v) * 0.12 + pileFine(u, v) * 0.06;
    const bd = Math.sqrt((1 - fu) * (1 - fu) + (1 - fv) * (1 - fv));
    h -= Math.exp(-bd * bd * 60) * 0.35;
    return h;
  };

  const heights = new Float32Array(S * S);
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) heights[y * S + x] = height(x / S, y / S);
  const at = (x: number, y: number) => heights[((y + S) % S) * S + ((x + S) % S)];
  const gradGain = cfg.bg === "quilted" ? 0.9 + shine * 1.1 : 0.55 + shine * 0.8;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const h = at(x, y);
      const hx = (at(x + 2, y) - at(x - 2, y)) * 0.5;
      const hy = (at(x, y + 2) - at(x, y - 2)) * 0.5;
      let shade = clamp01(0.5 + (hx * -0.9 + hy * -0.9) * gradGain + (h - 0.5) * (0.34 + shine * 0.36));
      if (cfg.bg === "plain") shade = 0.5 + (shade - 0.5) * 0.34;
      let col = shade < 0.5 ? mix(dark, base, shade * 2) : mix(base, light, (shade - 0.5) * 2);
      const grain = (grainNoise(u * 220, v * 187) - 0.5) * 5;
      if (cfg.bg === "quilted") {
        const cells = Math.max(3, Math.round(8 * sc));
        const du = (u + v) * cells, dv = (u - v) * cells;
        const fu = Math.abs(((du % 1) + 1) % 1 - 0.5) * 2;
        const fv = Math.abs(((dv % 1) + 1) % 1 - 0.5) * 2;
        const inset = 0.86;
        const onStitch =
          (Math.abs(fu - inset) < 0.035 && Math.floor(dv * 14) % 2 === 0) ||
          (Math.abs(fv - inset) < 0.035 && Math.floor(du * 14) % 2 === 0);
        if (onStitch) col = mix(col, [255, 240, 225], 0.16);
      }
      const i = (y * S + x) * 4;
      img.data[i] = clamp01((col[0] + grain) / 255) * 255;
      img.data[i + 1] = clamp01((col[1] + grain) / 255) * 255;
      img.data[i + 2] = clamp01((col[2] + grain) / 255) * 255;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

/* ---------- fur engine ----------
   Hero pelt: live canvas, the look the user approved.
   Components: shared baked sprites with alpha fringe. Strands are
   sampled inside an expanded rounded rect, point outward near the
   edge, spill past the core, thin and fade at tips. The sprite edge
   itself stays transparent, so no straight cut can show. */

type Strand = {
  x: number; y: number;
  dx: number; dy: number;
  len: number; curl: number; width: number; tone: number;
  ox: number; oy: number; vx: number; vy: number;
  /* outward edge normal, set on live fringe strands only */
  nx?: number; ny?: number;
};

function blobRadius(angle: number, seed: number) {
  const n = makeNoise(seed, 16);
  const t = (angle / (Math.PI * 2)) * 8;
  return 0.86 + n(t, 3.7) * 0.22;
}

/* Signed distance to a rounded rect centered in w x h, inset by `inset`. */
function rrectSdf(x: number, y: number, w: number, h: number, inset: number, radius: number) {
  const cx = w / 2, cy = h / 2;
  const hx = w / 2 - inset - radius, hy = h / 2 - inset - radius;
  const qx = Math.abs(x - cx) - hx, qy = Math.abs(y - cy) - hy;
  const ax = Math.max(qx, 0), ay = Math.max(qy, 0);
  return Math.hypot(ax, ay) + Math.min(Math.max(qx, qy), 0) - radius;
}

function buildBlobStrands(w: number, h: number, count: number, pile: number, seed: number): Strand[] {
  const rand = mulberry(seed);
  const strands: Strand[] = [];
  const cx = w / 2, cy = h / 2;
  const clumps: { x: number; y: number; ang: number; len: number; tone: number }[] = [];
  const clumpCount = Math.max(24, Math.floor(count / 26));
  for (let i = 0; i < clumpCount; i++) {
    let x = 0, y = 0, ok = false;
    for (let tries = 0; tries < 40 && !ok; tries++) {
      x = rand() * w; y = rand() * h;
      const dx = (x - cx) / (w / 2), dy = (y - cy) / (h / 2);
      const r = Math.sqrt(dx * dx + dy * dy);
      ok = r < blobRadius(Math.atan2(dy, dx), seed) * 0.96;
    }
    if (!ok) continue;
    const outward = Math.atan2(y - cy, x - cx);
    const ang = outward * 0.45 + (Math.PI / 2) * 0.55 + (rand() - 0.5) * 0.7;
    clumps.push({ x, y, ang, len: (0.55 + Math.pow(rand(), 1.6) * 1.15) * pile, tone: rand() });
  }
  for (let i = 0; i < count; i++) {
    const c = clumps[Math.floor(rand() * clumps.length)];
    if (!c) break;
    const x = c.x + (rand() - 0.5) * 26;
    const y = c.y + (rand() - 0.5) * 26;
    const ang = c.ang + (rand() - 0.5) * 0.55;
    strands.push({
      x, y, dx: Math.cos(ang), dy: Math.sin(ang),
      len: 12.5 * c.len * (0.5 + rand() * 0.9),
      curl: (rand() - 0.5) * 0.8,
      width: 0.75 + rand() * 0.95,
      tone: clamp01(c.tone + (rand() - 0.5) * 0.35),
      ox: 0, oy: 0, vx: 0, vy: 0,
    });
  }
  for (let i = 0; i < 560; i++) {
    const a = rand() * Math.PI * 2;
    const r = blobRadius(a, seed) * (0.9 + rand() * 0.08);
    const x = cx + Math.cos(a) * (w / 2) * r;
    const y = cy + Math.sin(a) * (h / 2) * r;
    const ang = a * 0.55 + (Math.PI / 2) * 0.45 + (rand() - 0.5) * 0.6;
    strands.push({
      x, y, dx: Math.cos(ang), dy: Math.sin(ang),
      len: 11 * pile * (0.55 + rand() * 0.8),
      curl: (rand() - 0.5) * 0.45,
      width: 0.7 + rand() * 0.9,
      tone: rand(), ox: 0, oy: 0, vx: 0, vy: 0,
    });
  }
  strands.sort((a, b) => a.tone - b.tone);
  return strands;
}

/* Frame strands for a rounded-rect sprite. `spill` is the transparent
   margin between sprite edge and core edge. Roots sample from deep
   inside to just past the core edge; near the edge strands point
   outward along the SDF gradient and spill into the margin, tips
   fading. Nothing reaches the sprite boundary. */
function buildFrameStrands(
  w: number, h: number, radius: number, spill: number,
  count: number, pile: number, seed: number,
  opts?: { band?: number; lenScale?: number }
): Strand[] {
  const band = opts?.band ?? 54;
  const lenScale = opts?.lenScale ?? 1;
  const rand = mulberry(seed);
  const strands: Strand[] = [];
  const coreInset = spill + 6;
  const clumps: { x: number; y: number; ang: number; len: number; tone: number }[] = [];
  const clumpCount = Math.max(40, Math.floor(count / 22));
  for (let i = 0; i < clumpCount; i++) {
    let x = 0, y = 0, d = 0, ok = false;
    for (let tries = 0; tries < 50 && !ok; tries++) {
      x = rand() * w; y = rand() * h;
      d = rrectSdf(x, y, w, h, coreInset, radius);
      /* bias clumps toward the edge band, some interior for fuzz
         showing through glass */
      ok = d < 4 && (d > -band || (band >= 54 && rand() < 0.3));
    }
    if (!ok) continue;
    const e = 2;
    const gx = rrectSdf(x + e, y, w, h, coreInset, radius) - rrectSdf(x - e, y, w, h, coreInset, radius);
    const gy = rrectSdf(x, y + e, w, h, coreInset, radius) - rrectSdf(x, y - e, w, h, coreInset, radius);
    const outward = Math.atan2(gy, gx);
    const edgeWeight = clamp01(1 + d / 46); /* 1 at edge, 0 deep inside */
    const down = Math.PI / 2;
    let ang = down + (rand() - 0.5) * 1.0;
    /* blend down-combed interior to outward fringe */
    let diff = outward - ang;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    ang += diff * edgeWeight * 0.85;
    clumps.push({
      x, y, ang,
      len: (0.6 + Math.pow(rand(), 1.5) * 1.1) * pile * (0.8 + edgeWeight * 0.55),
      tone: rand(),
    });
  }
  for (let i = 0; i < count; i++) {
    const c = clumps[Math.floor(rand() * clumps.length)];
    if (!c) break;
    const x = c.x + (rand() - 0.5) * 20;
    const y = c.y + (rand() - 0.5) * 20;
    const sd = rrectSdf(x, y, w, h, coreInset, radius);
    if (sd > 7 || sd < -band - 6) continue;
    const ang = c.ang + (rand() - 0.5) * 0.55;
    const dx = Math.cos(ang), dy = Math.sin(ang);
    let len = 13 * c.len * (0.5 + rand() * 0.9) * lenScale;
    /* tip must stay inside the sprite: no strand ever reaches the
       boundary, so no straight cut can show */
    const maxLen = Math.min(
      dx > 0.01 ? (w - 4 - x) / dx : dx < -0.01 ? (4 - x) / dx : len,
      dy > 0.01 ? (h - 4 - y) / dy : dy < -0.01 ? (4 - y) / dy : len
    );
    len = Math.max(3, Math.min(len, maxLen));
    strands.push({
      x, y, dx, dy,
      len,
      curl: (rand() - 0.5) * 0.75,
      width: 0.75 + rand() * 0.95,
      tone: clamp01(c.tone + (rand() - 0.5) * 0.35),
      ox: 0, oy: 0, vx: 0, vy: 0,
    });
  }
  strands.sort((a, b) => a.tone - b.tone);
  return strands;
}


/* Live hover strands: fringe only. Roots sit on the component edge
   (the rounded rect inset by `margin` in a w x h overlay), direction
   is the outward edge normal with tangential jitter, tips point away
   from the face. Nothing is sampled inside the glass rect, so hover
   can never draw strands over the label. Perimeter sampling keeps
   density even on pills and large panes alike. */
function buildFringeStrands(
  w: number, h: number, radius: number, margin: number,
  count: number, pile: number, seed: number, lenScale: number
): Strand[] {
  const rand = mulberry(seed);
  const strands: Strand[] = [];
  const x0 = margin, y0 = margin, x1 = w - margin, y1 = h - margin;
  const r = Math.max(4, Math.min(radius, (x1 - x0) / 2, (y1 - y0) / 2));
  const lx = Math.max(0, (x1 - x0) - 2 * r);
  const ly = Math.max(0, (y1 - y0) - 2 * r);
  const arc = (Math.PI * r) / 2;
  const per = 2 * lx + 2 * ly + 4 * arc;
  if (per <= 0) return strands;
  /* clump tones along the perimeter so fringe reads in tufts */
  const clumpTones: number[] = [];
  const clumpCount = Math.max(16, Math.floor(per / 26));
  for (let i = 0; i < clumpCount; i++) clumpTones.push(rand());
  const pointAt = (t: number) => {
    let d = t * per;
    if (d < lx) return { x: x0 + r + d, y: y0, nx: 0, ny: -1 };
    d -= lx;
    if (d < arc) { const a = -Math.PI / 2 + d / r; return { x: x1 - r + Math.cos(a) * r, y: y0 + r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) }; }
    d -= arc;
    if (d < ly) return { x: x1, y: y0 + r + d, nx: 1, ny: 0 };
    d -= ly;
    if (d < arc) { const a = d / r; return { x: x1 - r + Math.cos(a) * r, y: y1 - r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) }; }
    d -= arc;
    if (d < lx) return { x: x1 - r - d, y: y1, nx: 0, ny: 1 };
    d -= lx;
    if (d < arc) { const a = Math.PI / 2 + d / r; return { x: x0 + r + Math.cos(a) * r, y: y1 - r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) }; }
    d -= arc;
    if (d < ly) return { x: x0, y: y1 - r - d, nx: -1, ny: 0 };
    d -= ly;
    const a = Math.PI + d / r;
    return { x: x0 + r + Math.cos(a) * r, y: y0 + r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) };
  };
  for (let i = 0; i < count; i++) {
    const t = rand();
    const pt = pointAt(t);
    /* root just outside the glass edge */
    const rootOut = 0.5 + rand() * 3;
    const x = pt.x + pt.nx * rootOut;
    const y = pt.y + pt.ny * rootOut;
    /* direction: outward normal rotated by tangential jitter only,
       dot with normal stays positive, never inward */
    const jitter = (rand() - 0.5) * 0.7;
    const cos = Math.cos(jitter), sin = Math.sin(jitter);
    const dx = pt.nx * cos - pt.ny * sin;
    const dy = pt.nx * sin + pt.ny * cos;
    let len = 13 * pile * lenScale * (0.55 + rand() * 0.85);
    const maxLen = Math.min(
      dx > 0.01 ? (w - 3 - x) / dx : dx < -0.01 ? (3 - x) / dx : len,
      dy > 0.01 ? (h - 3 - y) / dy : dy < -0.01 ? (3 - y) / dy : len
    );
    len = Math.max(3, Math.min(len, maxLen));
    const tone = clamp01(
      clumpTones[Math.floor(t * clumpCount) % clumpCount] + (rand() - 0.5) * 0.3
    );
    strands.push({
      x, y, dx, dy, len,
      curl: (rand() - 0.5) * 0.5,
      width: 0.75 + rand() * 0.9,
      tone, ox: 0, oy: 0, vx: 0, vy: 0,
      nx: pt.nx, ny: pt.ny,
    });
  }
  strands.sort((a, b) => a.tone - b.tone);
  return strands;
}

/* Tone palettes: solid colors, no per-strand gradient creation. */
type Palette = string[];
function makePalette(colors: FurColors, darkening: number): Palette {
  const root = hexRgb(colors.root), mid = hexRgb(colors.mid), tip = hexRgb(colors.tip);
  const out: Palette = [];
  for (let i = 0; i < 24; i++) {
    const t = i / 23;
    const c = t < 0.5 ? mix(root, mid, 0.3 + t * 0.9) : mix(mid, tip, (t - 0.5) * 1.5);
    out.push(`rgb(${Math.round(c[0] * darkening)},${Math.round(c[1] * darkening)},${Math.round(c[2] * darkening)})`);
  }
  return out;
}

function strandPath(ctx: CanvasRenderingContext2D, s: Strand) {
  const ex = s.x + s.dx * s.len + s.ox;
  const ey = s.y + s.dy * s.len + s.oy;
  const px = -s.dy, py = s.dx;
  const mx = s.x + s.dx * s.len * 0.5 + px * s.curl * s.len * 0.22 + s.ox * 0.45;
  const my = s.y + s.dy * s.len * 0.5 + py * s.curl * s.len * 0.22 + s.oy * 0.45;
  return { ex, ey, mx, my };
}

/* Solid strand with a faded, thinner tip segment: soft silhouette. */
function drawStrand(ctx: CanvasRenderingContext2D, s: Strand, palette: Palette, alpha: number) {
  const { ex, ey, mx, my } = strandPath(ctx, s);
  ctx.strokeStyle = palette[Math.min(23, Math.floor(s.tone * 24))];
  ctx.lineCap = "round";
  /* full strand, translucent: tip reads faded */
  ctx.globalAlpha = alpha * 0.5;
  ctx.lineWidth = s.width * 0.8;
  ctx.beginPath();
  ctx.moveTo(s.x, s.y);
  ctx.quadraticCurveTo(mx, my, ex, ey);
  ctx.stroke();
  /* root two-thirds, opaque and full width */
  const t = 0.68;
  const qx = (1 - t) * (1 - t) * s.x + 2 * (1 - t) * t * mx + t * t * ex;
  const qy = (1 - t) * (1 - t) * s.y + 2 * (1 - t) * t * my + t * t * ey;
  const cxp = (1 - t) * s.x + t * mx;
  const cyp = (1 - t) * s.y + t * my;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = s.width;
  ctx.beginPath();
  ctx.moveTo(s.x, s.y);
  ctx.quadraticCurveTo(cxp, cyp, qx, qy);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

/* Hero pelt keeps root-to-tip gradients, the approved look, with
   color stops cached per tone bucket. */
function makeGradientStops(colors: FurColors, darkening: number): [string, string, string][] {
  const root = hexRgb(colors.root), mid = hexRgb(colors.mid), tip = hexRgb(colors.tip);
  const rgba = (c: [number, number, number]) =>
    `rgb(${Math.round(c[0] * darkening)},${Math.round(c[1] * darkening)},${Math.round(c[2] * darkening)})`;
  const out: [string, string, string][] = [];
  for (let i = 0; i < 16; i++) {
    const t = i / 15;
    out.push([
      rgba(mix(root, mid, 0.25 + t * 0.3)),
      rgba(mix(mid, tip, 0.3 + t * 0.35)),
      rgba(mix(tip, [255, 255, 255], t * 0.14)),
    ]);
  }
  return out;
}

function drawStrandGradient(
  ctx: CanvasRenderingContext2D, s: Strand,
  stops: [string, string, string][], alpha: number
) {
  const { ex, ey, mx, my } = strandPath(ctx, s);
  const grad = ctx.createLinearGradient(s.x, s.y, ex, ey);
  const c = stops[Math.min(15, Math.floor(s.tone * 16))];
  grad.addColorStop(0, c[0]);
  grad.addColorStop(0.55, c[1]);
  grad.addColorStop(1, c[2]);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = grad;
  ctx.lineWidth = s.width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(s.x, s.y);
  ctx.quadraticCurveTo(mx, my, ex, ey);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

/* ---------- shared fur sprites ---------- */

type FurSprites = { pane: string; pill: string; strip: string };
const spriteCache = new Map<string, FurSprites>();

function bakeSprite(
  w: number, h: number, radius: number, spill: number,
  count: number, colors: FurColors, pile: number, seed: number
): string {
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const coreInset = spill + 6;
  /* shadowed core, smaller than the fur extent, edge buried in pile */
  ctx.fillStyle = colors.root;
  ctx.beginPath();
  ctx.roundRect(coreInset, coreInset, w - coreInset * 2, h - coreInset * 2, radius);
  ctx.fill();
  const underPal = makePalette(colors, 0.78);
  const mainPal = makePalette(colors, 0.97);
  const guardPal = makePalette(colors, 1.05);
  const under = buildFrameStrands(w, h, radius, spill, Math.floor(count * 0.8), pile * 0.55, seed + 41);
  for (const s of under) drawStrand(ctx, s, underPal, 0.9);
  const main = buildFrameStrands(w, h, radius, spill, count, pile, seed);
  for (const s of main) drawStrand(ctx, s, mainPal, 0.92);
  const guard = main.filter((_, i) => i % 7 === 0);
  for (const s of guard) {
    const maxLen = Math.min(
      s.dx > 0.01 ? (w - 4 - s.x) / s.dx : s.dx < -0.01 ? (4 - s.x) / s.dx : s.len,
      s.dy > 0.01 ? (h - 4 - s.y) / s.dy : s.dy < -0.01 ? (4 - s.y) / s.dy : s.len
    );
    drawStrand(ctx, { ...s, len: Math.min(s.len * 1.15, Math.max(3, maxLen)), width: s.width * 0.6 }, guardPal, 0.9);
  }
  return canvas.toDataURL("image/png");
}

function generateSprites(colors: FurColors, pile: number, density: number): FurSprites {
  const key = `${colors.root}|${colors.mid}|${colors.tip}|${pile.toFixed(2)}|${density.toFixed(2)}`;
  const hit = spriteCache.get(key);
  if (hit) return hit;
  const sprites: FurSprites = {
    pane: bakeSprite(880, 640, 44, 30, Math.floor(21000 * density), colors, pile, 7101),
    pill: bakeSprite(520, 190, 82, 26, Math.floor(8200 * density), colors, pile, 7202),
    strip: bakeSprite(1120, 110, 42, 24, Math.floor(7600 * density), colors, pile, 7303),
  };
  spriteCache.set(key, sprites);
  return sprites;
}

const bgCache = new Map<string, string>();
/* Sprites: generateSprites caches by colorway + pile + density;
   one set of three sprites reused by every component instance. */

/* ---------- hero pelt, the only live canvases on the page ---------- */

function HeroPelt(props: {
  colors: FurColors;
  pile: number;
  density: number;
  comb: number;
}) {
  const W = 440, H = 440, SEED = 35;
  const baseRef = useRef<HTMLCanvasElement>(null);
  const liveRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(true);
  const stateRef = useRef<{ strands: Strand[]; raf: number; pointer: { x: number; y: number; vx: number; vy: number } | null }>({
    strands: [], raf: 0, pointer: null,
  });
  const { colors, pile, density, comb } = props;
  const count = useMemo(() => Math.floor((W * H) / 9 * density), [density]);

  useEffect(() => {
    let cancelled = false;
    const bake = () => {
      if (cancelled) return;
      const base = baseRef.current;
      if (!base) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      for (const c of [baseRef.current, liveRef.current]) {
        if (c) { c.width = W * dpr; c.height = H * dpr; }
      }
      const ctx = base.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const strands = buildBlobStrands(W, H, count, pile, SEED);
      stateRef.current.strands = strands;
      ctx.save();
      ctx.shadowColor = "rgba(20,4,10,0.55)";
      ctx.shadowBlur = 34;
      ctx.shadowOffsetY = 16;
      ctx.fillStyle = colors.root;
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const r = blobRadius(a, SEED) * 0.93;
        const x = W / 2 + Math.cos(a) * (W / 2) * r;
        const y = H / 2 + Math.sin(a) * (H / 2) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      const underStops = makeGradientStops(colors, 0.78);
      const mainStops = makeGradientStops(colors, 0.97);
      const guardStops = makeGradientStops(colors, 1.03);
      const under = buildBlobStrands(W, H, Math.floor(count * 0.8), pile * 0.5, SEED + 41);
      for (const s of under) drawStrandGradient(ctx, s, underStops, 0.85);
      for (const s of strands) drawStrandGradient(ctx, s, mainStops, 0.82);
      const guard = strands.filter((_, i) => i % 7 === 0);
      for (const s of guard) drawStrandGradient(ctx, { ...s, len: s.len * 1.12, width: s.width * 0.6 }, guardStops, 0.85);
    };
    const t = window.setTimeout(bake, 0);
    return () => { cancelled = true; window.clearTimeout(t); };
  }, [count, pile, colors]);

  const animate = useCallback(() => {
    const live = liveRef.current;
    const st = stateRef.current;
    if (!live) return;
    const ctx = live.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    let energy = 0;
    const p = st.pointer;
    for (const s of st.strands) {
      if (p) {
        const dx = s.x - p.x, dy = s.y - p.y;
        const d2 = dx * dx + dy * dy;
        const radius = 138;
        if (d2 < radius * radius) {
          const fall = Math.exp(-d2 / (radius * radius * 0.42));
          s.vx += p.vx * fall * 0.24 * comb;
          s.vy += p.vy * fall * 0.24 * comb;
          const d = Math.sqrt(d2) || 1;
          s.vx += (dx / d) * fall * 1.2 * comb;
          s.vy += (dy / d) * fall * 1.2 * comb;
        }
      }
      s.vx += -s.ox * 0.04; s.vy += -s.oy * 0.04;
      s.vx *= 0.9; s.vy *= 0.9;
      s.ox += s.vx; s.oy += s.vy;
      energy += Math.abs(s.ox) + Math.abs(s.oy) + Math.abs(s.vx) + Math.abs(s.vy);
    }
    const palette = makePalette(colors, 1);
    const top = st.strands.filter((_, i) => i % 9 === 0);
    for (const s of top) drawStrand(ctx, s, palette, 0.96);
    if (energy > 6 || p) {
      st.raf = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, W, H);
      st.raf = 0;
    }
  }, [colors, comb]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => { visibleRef.current = entries[0].isIntersecting; },
      { rootMargin: "80px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!visibleRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    const st = stateRef.current;
    const prev = st.pointer;
    st.pointer = {
      x, y,
      vx: prev ? Math.max(-18, Math.min(18, x - prev.x)) : 0,
      vy: prev ? Math.max(-18, Math.min(18, y - prev.y)) : 0,
    };
    if (!st.raf) st.raf = requestAnimationFrame(animate);
  };

  const onPointerLeave = () => {
    stateRef.current.pointer = null;
    if (!stateRef.current.raf) stateRef.current.raf = requestAnimationFrame(animate);
  };

  useEffect(() => () => cancelAnimationFrame(stateRef.current.raf), []);

  return (
    <div
      ref={wrapRef}
      style={{ position: "relative", width: W, height: H, maxWidth: "100%" }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      role="img"
      aria-label="A cream plush pelt that parts under your pointer"
    >
      <canvas ref={baseRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <canvas ref={liveRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />
    </div>
  );
}

/* ---------- hover overlay: one live canvas for every component ----------
   Static baked sprites at rest. On hover, this single fixed canvas
   positions over the hovered button or pane and draws live fringe
   strands outside the glass rect only: roots on the edge, tips
   outward, clipped out of the label area. Pointer parts the fringe
   tangentially, press compresses it outward, leave springs back
   and fades out. Loop sleeps when settled. */

/* margin is per size tier, see tierFor */

function drawStrandFast(
  ctx: CanvasRenderingContext2D, s: Strand, palette: Palette,
  alpha: number, flatten: number
) {
  /* press: fringe compresses and shifts outward, width and alpha
     drop, so the face gets cleaner while pressed, never covered */
  const len = s.len * (1 - flatten * 0.45);
  const outX = (s.nx ?? s.dx) * flatten * 2.5;
  const outY = (s.ny ?? s.dy) * flatten * 2.5;
  const rx = s.x + outX, ry = s.y + outY;
  const ex = rx + s.dx * len + s.ox * (1 - flatten * 0.6);
  const ey = ry + s.dy * len + s.oy * (1 - flatten * 0.6);
  const px = -s.dy, py = s.dx;
  const mx = rx + s.dx * len * 0.5 + px * s.curl * len * 0.22 + s.ox * 0.45;
  const my = ry + s.dy * len * 0.5 + py * s.curl * len * 0.22 + s.oy * 0.45;
  ctx.strokeStyle = palette[Math.min(23, Math.floor(s.tone * 24))];
  ctx.globalAlpha = alpha * (0.92 - flatten * 0.25);
  ctx.lineWidth = s.width * (1 - flatten * 0.2);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(rx, ry);
  ctx.quadraticCurveTo(mx, my, ex, ey);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

type HoverState = {
  target: Element | null;
  strands: Strand[];
  raf: number;
  pointer: { x: number; y: number; vx: number; vy: number } | null;
  pressed: boolean;
  flatten: number;
  alpha: number;
  w: number;
  h: number;
  margin: number;
  radius: number;
  coreRadius: number;
  maxDisp: number;
  force: number;
  sweep: number;
};

function FurHoverOverlay(props: {
  colors: FurColors;
  pile: number;
  density: number;
  comb: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<HoverState>({
    target: null, strands: [], raf: 0, pointer: null,
    pressed: false, flatten: 0, alpha: 0, w: 0, h: 0,
    margin: 24, radius: 48, coreRadius: 30, maxDisp: 9, force: 0.5, sweep: 0.14,
  });
  /* Hover strand sets shared by size class: key is tier plus
     size bucket plus fur config. Every pill, chip or card in the
     same bucket reuses one set; nothing regenerates per element. */
  const cacheRef = useRef(new Map<string, Strand[]>());
  const propsRef = useRef(props);
  propsRef.current = props;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const selector = [
      styles.furFrame, styles.furPill, styles.furPillLink, styles.furButton,
      styles.stackChip, styles.seg, styles.segActive, styles.configToggle,
      styles.configReset, styles.divider, styles.configPanel,
    ].map((c) => `.${c}`).join(",");

    const st = stateRef.current;

    const place = () => {
      if (!st.target) return false;
      const rect = st.target.getBoundingClientRect();
      if (rect.width < 8 || rect.height < 8) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = Math.ceil(rect.width) + st.margin * 2;
      const h = Math.ceil(rect.height) + st.margin * 2;
      if (w !== st.w || h !== st.h) {
        st.w = w; st.h = h;
        canvas.width = Math.ceil(w * dpr);
        canvas.height = Math.ceil(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }
      const left = `${Math.round(rect.left - st.margin)}px`;
      const top = `${Math.round(rect.top - st.margin)}px`;
      if (canvas.style.left !== left) canvas.style.left = left;
      if (canvas.style.top !== top) canvas.style.top = top;
      return true;
    };

    /* Size tiers: displacement, radius, strand length and margin
       scale with the component. Small elements part gently inside
       neighbor distance and live strands stay in the edge band, so
       labels are never covered. Large panes comb the fringe. */
    const tierFor = (rect: DOMRect) => {
      if (rect.height < 40) return { margin: 16, radius: 32, maxDisp: 5, force: 0.32, sweep: 0.08, band: 10, lenScale: 0.5 };
      if (rect.height < 90) return { margin: 22, radius: 46, maxDisp: 8, force: 0.45, sweep: 0.12, band: 13, lenScale: 0.65 };
      return { margin: 38, radius: 112, maxDisp: 20, force: 1.35, sweep: 0.4, band: 26, lenScale: 1 };
    };

    const buildFor = (el: Element) => {
      const { colors, pile, density } = propsRef.current;
      const rect = el.getBoundingClientRect();
      const tier = tierFor(rect);
      st.margin = tier.margin; st.radius = tier.radius;
      st.maxDisp = tier.maxDisp; st.force = tier.force; st.sweep = tier.sweep;
      const w = Math.ceil(rect.width) + tier.margin * 2;
      const h = Math.ceil(rect.height) + tier.margin * 2;
      const bucket = (n: number) => Math.round(n / 16) * 16;
      const key = `v10|${bucket(w)}x${bucket(h)}|${colors.root}|${pile.toFixed(2)}|${density.toFixed(2)}`;
      const hit = cacheRef.current.get(key);
      if (hit) {
        st.coreRadius = rect.height < 90 ? Math.max(14, rect.height / 2) : 30;
        for (const s of hit) { s.ox = 0; s.oy = 0; s.vx = 0; s.vy = 0; }
        return hit;
      }
      const isPill = rect.height < 90;
      const radius = isPill ? Math.max(14, rect.height / 2) : 30;
      st.coreRadius = radius;
      const perimeter = 2 * (rect.width + rect.height);
      const count = Math.floor(
        Math.min(2400, Math.max(300, perimeter * (isPill ? 2.6 : 1.9))) * density
      );
      const strands = buildFringeStrands(
        w, h, radius, tier.margin, count, pile,
        10100 + Math.floor(rect.width) * 7 + Math.floor(rect.height),
        tier.lenScale
      );
      cacheRef.current.set(key, strands);
      return strands;
    };

    const animate = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) { st.raf = 0; return; }
      const { colors, comb } = propsRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const alive = st.target ? place() : false;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, st.w, st.h);
      st.alpha += ((st.target ? 1 : 0) - st.alpha) * 0.22;
      st.flatten += ((st.pressed && st.target ? 1 : 0) - st.flatten) * 0.3;
      let energy = 0;
      const p = st.pointer;
      for (const s of st.strands) {
        if (p && st.target) {
          const dx = s.x - p.x, dy = s.y - p.y;
          const d2 = dx * dx + dy * dy;
          const radius = st.radius;
          if (d2 < radius * radius) {
            const fall = Math.exp(-d2 / (radius * radius * 0.42));
            const nx = s.nx ?? s.dx, ny = s.ny ?? s.dy;
            /* sweep: tangential component only, fringe parts along
               the edge instead of being pushed over the face */
            const pvN = p.vx * nx + p.vy * ny;
            s.vx += (p.vx - pvN * nx) * fall * st.sweep * comb;
            s.vy += (p.vy - pvN * ny) * fall * st.sweep * comb;
            /* parting: radial away from pointer, inward component
               removed so strands only move outward or sideways */
            const d = Math.sqrt(d2) || 1;
            let fx = (dx / d) * fall * st.force * comb;
            let fy = (dy / d) * fall * st.force * comb;
            const fN = fx * nx + fy * ny;
            if (fN < 0) { fx -= fN * nx; fy -= fN * ny; }
            s.vx += fx;
            s.vy += fy;
          }
        }
        s.vx += -s.ox * 0.045; s.vy += -s.oy * 0.045;
        s.vx *= 0.89; s.vy *= 0.89;
        s.ox += s.vx; s.oy += s.vy;
        const od = Math.hypot(s.ox, s.oy);
        if (od > st.maxDisp) { s.ox *= st.maxDisp / od; s.oy *= st.maxDisp / od; }
        /* never displaced inward over the glass */
        const inN = s.ox * (s.nx ?? s.dx) + s.oy * (s.ny ?? s.dy);
        if (inN < -0.5) {
          s.ox -= (inN + 0.5) * (s.nx ?? s.dx);
          s.oy -= (inN + 0.5) * (s.ny ?? s.dy);
        }
        energy += Math.abs(s.ox) + Math.abs(s.oy) + Math.abs(s.vx) + Math.abs(s.vy);
      }
      if (st.alpha > 0.02 && alive) {
        const palette = makePalette(colors, 1.02);
        /* clip live strands out of the glass rect entirely: fringe
           band only, label face stays clean at every size */
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, st.w, st.h);
        ctx.roundRect(
          st.margin + 1, st.margin + 1,
          st.w - st.margin * 2 - 2, st.h - st.margin * 2 - 2,
          st.coreRadius
        );
        ctx.clip("evenodd");
        for (const s of st.strands) drawStrandFast(ctx, s, palette, st.alpha, st.flatten);
        ctx.restore();
      }
      const settled = !st.target && st.alpha <= 0.02 && energy < 4;
      if (settled) {
        ctx.clearRect(0, 0, st.w, st.h);
        canvas.style.display = "none";
        st.strands = [];
        st.raf = 0;
        return;
      }
      st.raf = requestAnimationFrame(animate);
    };

    const wake = () => {
      canvas.style.display = "block";
      if (!st.raf) st.raf = requestAnimationFrame(animate);
    };

    const setTarget = (el: Element | null, clientX: number, clientY: number) => {
      if (el === st.target) return;
      st.target = el;
      st.pressed = false;
      if (el) {
        st.strands = buildFor(el);
        st.w = 0; st.h = 0; /* force canvas resize in place() */
        const rect = el.getBoundingClientRect();
        st.pointer = {
          x: clientX - rect.left + st.margin,
          y: clientY - rect.top + st.margin,
          vx: 0, vy: 0,
        };
        wake();
      } else if (st.strands.length) {
        wake(); /* spring back and fade */
      }
    };

    const onMove = (e: PointerEvent) => {
      if (reduced()) return;
      const el = (e.target as Element | null)?.closest?.(selector) ?? null;
      if (el !== st.target) {
        setTarget(el, e.clientX, e.clientY);
        return;
      }
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left + st.margin;
      const y = e.clientY - rect.top + st.margin;
      const prev = st.pointer;
      st.pointer = {
        x, y,
        vx: prev ? Math.max(-18, Math.min(18, x - prev.x)) : 0,
        vy: prev ? Math.max(-18, Math.min(18, y - prev.y)) : 0,
      };
      wake();
    };

    const onDown = (e: PointerEvent) => {
      if (!st.target || reduced()) return;
      const el = (e.target as Element | null)?.closest?.(selector) ?? null;
      if (el === st.target) { st.pressed = true; wake(); }
    };
    const onUp = () => {
      if (st.pressed) { st.pressed = false; wake(); }
    };
    const onLeaveWindow = () => setTarget(null, 0, 0);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={styles.furOverlay}
      style={{ display: "none" }}
      aria-hidden="true"
    />
  );
}

/* ---------- three reusable fur components ----------
   FurPane: glass pane in a fur frame. Sizes: hero, card, panel.
   FurPill: glass label in a fur pill. Sizes: md, sm, lg, title, name.
   FurChip: small fur chip. Variants: chip, seg, segActive.
   All share the baked sprites and the one hover overlay; size
   variants only pick existing classes, so visuals are unchanged. */

type FurPaneProps = {
  key?: string;
  as?: "div" | "article" | "aside";
  size?: "hero" | "card" | "panel";
  className?: string;
  innerClassName?: string;
  ariaLabel?: string;
  children: ReactNode;
};

function FurPane({ as = "div", size = "card", className, innerClassName, ariaLabel, children }: FurPaneProps) {
  const Tag = as as "div";
  const outer = size === "panel"
    ? `${styles.configPanel} ${className ?? ""}`
    : styles.furFrame;
  const inner = size === "panel"
    ? styles.configScroll
    : `${styles.glassPanel} ${innerClassName ?? ""}`;
  return (
    <Tag className={outer} aria-label={ariaLabel}>
      <div className={inner}>{children}</div>
    </Tag>
  );
}

type FurPillProps = {
  as?: "div" | "a" | "button" | "h2" | "p" | "figcaption";
  size?: "md" | "sm" | "lg" | "title" | "name" | "toggle" | "reset";
  href?: string;
  target?: string;
  rel?: string;
  type?: "button";
  ariaExpanded?: boolean;
  onClick?: () => void;
  children: ReactNode;
};

function FurPill({ as = "div", size = "md", href, target, rel, type, ariaExpanded, onClick, children }: FurPillProps) {
  const Tag = as as "div";
  const outer = {
    md: styles.furPillLink, sm: styles.furPillLink, lg: styles.furButton,
    title: styles.furPill, name: styles.furPill, toggle: styles.configToggle,
    reset: styles.configReset,
  }[size];
  const label = {
    md: styles.pillLabel, sm: styles.pillLabelSmall, lg: styles.furButtonLabel,
    title: styles.glassTitle, name: styles.glassChip, toggle: styles.pillLabel,
    reset: styles.pillLabelSmall,
  }[size];
  const plain = size === "title" || size === "name";
  const tagProps = {
    className: plain ? styles.furPill : outer,
    href, target, rel, type,
    "aria-expanded": ariaExpanded, onClick,
  } as React.HTMLAttributes<HTMLDivElement>;
  return (
    <Tag {...tagProps}>
      <span className={label}>{children}</span>
    </Tag>
  );
}

type FurChipProps = {
  key?: string;
  variant?: "chip" | "seg" | "segActive";
  ariaPressed?: boolean;
  onClick?: () => void;
  children: ReactNode;
};

function FurChip({ variant = "chip", ariaPressed, onClick, children }: FurChipProps) {
  if (variant === "chip") {
    return <li className={styles.stackChip}><span>{children}</span></li>;
  }
  return (
    <button
      type="button"
      className={variant === "segActive" ? styles.segActive : styles.seg}
      aria-pressed={ariaPressed} onClick={onClick}
    >{children}</button>
  );
}

/* ---------- page ---------- */

const STACK_LABELS: Record<string, string> = {
  nextdotjs: "Next.js", react: "React", typescript: "TypeScript", javascript: "JavaScript",
  tonejs: "Tone.js", socketdotio: "Socket.IO", docker: "Docker", digitalocean: "DigitalOcean",
  figma: "Figma", github: "GitHub", css3: "CSS", postgresql: "PostgreSQL", express: "Express",
  python: "Python", playwright: "Playwright", bootstrap: "Bootstrap", auth0: "Auth0", airtable: "Airtable", netlify: "Netlify",
};

export function StyleThirtyFive() {
  const [cfg, setCfg] = useState<Config>(DEFAULTS);
  const [panelOpen, setPanelOpen] = useState(false);
  const [bgUrl, setBgUrl] = useState("");
  const [sprites, setSprites] = useState<FurSprites | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("style35-v6-config");
      if (saved) setCfg({ ...DEFAULTS, ...JSON.parse(saved) });
    } catch { /* fresh defaults */ }
  }, []);

  const update = useCallback((patch: Partial<Config>) => {
    setCfg((prev) => {
      const next = { ...prev, ...patch };
      try { window.localStorage.setItem("style35-v6-config", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  useEffect(() => {
    const key = `${cfg.bg}|${cfg.bgColor}|${cfg.shine.toFixed(2)}|${cfg.scale.toFixed(2)}`;
    const hit = bgCache.get(key);
    if (hit) { setBgUrl(hit); return; }
    const t = window.setTimeout(() => {
      const url = generateBackground(cfg);
      bgCache.set(key, url);
      setBgUrl(url);
    }, 180);
    return () => window.clearTimeout(t);
  }, [cfg.bg, cfg.bgColor, cfg.shine, cfg.scale]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const t = window.setTimeout(
      () => setSprites(generateSprites(FUR_COLORWAYS[cfg.fur].colors, cfg.pile, cfg.density)),
      60
    );
    return () => window.clearTimeout(t);
  }, [cfg.fur, cfg.pile, cfg.density]);

  const fur = FUR_COLORWAYS[cfg.fur].colors;
  const pageStyle = {
    backgroundColor: cfg.bgColor,
    backgroundImage: bgUrl ? `url(${bgUrl})` : undefined,
    ["--glass-alpha" as string]: cfg.glass,
    ["--fur-pane" as string]: sprites ? `url(${sprites.pane})` : undefined,
    ["--fur-pill" as string]: sprites ? `url(${sprites.pill})` : undefined,
    ["--fur-strip" as string]: sprites ? `url(${sprites.strip})` : undefined,
  } as CSSProperties;
  const glassClass = cfg.glassDark ? styles.glassDark : styles.glassLight;
  const aboutFirst = ABOUT.CONTENT1.split("\n\n")[0];

  return (
    <div className={`${styles.page} ${glassClass}`} style={pageStyle}>
      <Head>
        <title>{LANDING.NAME} · {LANDING.ROLE}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
      </Head>
      <StylePager currentStyle={35} />

      <header className={styles.topbar}>
        <FurPill size="name"><strong>{LANDING.NAME}</strong>
          <span>{LANDING.ROLE}</span></FurPill>
        <nav className={styles.topLinks} aria-label="Primary">
          <FurPill as="a" href="#work">Work</FurPill>
          <FurPill as="a" href="#about">About</FurPill>
          <FurPill as="a" href={ABOUT.LINKS.GITHUB} target="_blank" rel="noreferrer">GitHub</FurPill>
          <FurPill as="a" href={ABOUT.LINKS.LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</FurPill>
          <FurPill as="a" href={ABOUT.LINKS.RESUME}>Resume</FurPill>
        </nav>
      </header>

      <main className={styles.shell}>
        <section className={styles.hero}>
          <FurPane size="hero" innerClassName={styles.heroText}>
            <p className={styles.eyebrow}>Senior software engineer · Fintech and AI</p>
            <h1 className={styles.heroName}>{LANDING.NAME}</h1>
            <p className={styles.heroLead}>{LANDING.META_DESCRIPTION}</p>
            <div className={styles.heroActions}>
              <FurPill as="a" size="lg" href="#work">See the work</FurPill>
              <FurPill as="a" size="lg" href={ABOUT.LINKS.EMAIL}>Email me</FurPill>
            </div>
            <p className={styles.heroNote}>TypeScript, React and Node in production. The pelt is real code, pet it.</p>
          </FurPane>
          <figure className={styles.peltWrap}>
            <HeroPelt colors={fur} pile={cfg.pile} density={cfg.density} comb={cfg.comb} />
<FurPill as="figcaption" size="sm">Pet the pelt</FurPill>
          </figure>
        </section>

        <div className={styles.divider} aria-hidden="true" />

        <section id="work" className={styles.section}>
          <div className={styles.sectionHead}>
            <FurPill as="h2" size="title">Selected work</FurPill>
            <FurPill as="p" size="sm">{PRODUCTS.length} products, shipped and live</FurPill>
          </div>
          <div className={styles.grid}>
            {PRODUCTS.map((p) => (
              <FurPane as="article" key={p.TITLE} innerClassName={styles.card}>
                <h3 className={styles.cardTitle}>{p.TITLE}</h3>
                <p className={styles.cardBody}>{p.CONTENT[0]}</p>
                {p.CONTENT[1] ? <p className={styles.cardBodySoft}>{p.CONTENT[1]}</p> : null}
                <ul className={styles.stack} aria-label={`${p.TITLE} stack`}>
                  {p.STACK.slice(0, 6).map((s) => (
                    <FurChip key={s}>{STACK_LABELS[s] ?? s}</FurChip>
                  ))}
                </ul>
                <div className={styles.cardLinks}>
                  {p.LINKS.LINK ? <FurPill as="a" size="sm" href={p.LINKS.LINK} target="_blank" rel="noreferrer">Live site</FurPill> : null}
                  {p.LINKS.CODE ? <FurPill as="a" size="sm" href={p.LINKS.CODE} target="_blank" rel="noreferrer">Code</FurPill> : null}
                </div>
              </FurPane>
            ))}
          </div>
        </section>

        <section id="about" className={styles.section}>
          <div className={styles.aboutGrid}>
            <FurPane as="article" innerClassName={styles.card}>
              <p className={styles.eyebrow}>About</p>
              <p className={styles.cardBody}>{aboutFirst}</p>
              <p className={styles.cardBodySoft}>{EDUCATION.DEGREE}, {EDUCATION.TITLE}.</p>
            </FurPane>
            <FurPane as="article" innerClassName={styles.card}>
              <p className={styles.eyebrow}>Writing</p>
              {BLOGPOSTS.map((b) => (
                <p key={b.LINK} className={styles.cardBody}>
                  <a className={styles.inlineLink} href={b.LINK} target="_blank" rel="noreferrer">{b.TITLE}</a>
                </p>
              ))}
            </FurPane>
            <FurPane as="article" innerClassName={`${styles.card} ${styles.contactCard}`}>
              <p className={styles.eyebrow}>Contact</p>
              <h3 className={styles.cardTitle}>Let us talk</h3>
              <p className={styles.cardBody}>Open to senior roles and interesting builds.</p>
              <div className={styles.cardLinks}>
                <FurPill as="a" size="sm" href={ABOUT.LINKS.EMAIL}>Email</FurPill>
                <FurPill as="a" size="sm" href={ABOUT.LINKS.LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</FurPill>
                <FurPill as="a" size="sm" href={ABOUT.LINKS.GITHUB} target="_blank" rel="noreferrer">GitHub</FurPill>
                <FurPill as="a" size="sm" href={ABOUT.LINKS.RESUME}>Resume</FurPill>
              </div>
            </FurPane>
          </div>
        </section>
      </main>

      {!panelOpen ? (
<FurPill as="button" size="toggle" type="button" ariaExpanded={false} onClick={() => setPanelOpen(true)}>Tune it</FurPill>
      ) : null}

      {panelOpen ? (
<FurPane as="aside" size="panel" className={glassClass} ariaLabel="Style 35 configuration">
          <div className={styles.configHead}>
            <strong>Style 35</strong>
            <span>
              <FurPill as="button" size="reset" type="button" onClick={() => update(DEFAULTS)}>Reset</FurPill>
              <FurPill as="button" size="reset" type="button" onClick={() => setPanelOpen(false)}>Close</FurPill>
            </span>
          </div>

          <fieldset className={styles.configGroup}>
            <legend>Background</legend>
            <div className={styles.segRow}>
              {BG_TYPES.map((t) => (
                <FurChip
                  key={t.id}
                  variant={cfg.bg === t.id ? "segActive" : "seg"}
                  ariaPressed={cfg.bg === t.id}
                  onClick={() => update({ bg: t.id })}
                >{t.label}</FurChip>
              ))}
            </div>
            <div className={styles.swatchRow}>
              {BG_SWATCHES.map((c) => (
                <button
                  key={c} type="button" aria-label={`Background ${c}`}
                  className={cfg.bgColor === c ? styles.swatchActive : styles.swatch}
                  style={{ background: c }}
                  onClick={() => update({ bgColor: c })}
                />
              ))}
              <label className={styles.swatchCustom} style={{ background: cfg.bgColor }} aria-label="Custom background color">
                <input type="color" value={cfg.bgColor} onChange={(e) => update({ bgColor: e.target.value })} />
              </label>
            </div>
          </fieldset>

          <fieldset className={styles.configGroup}>
            <legend>Fur</legend>
            <div className={styles.swatchRow}>
              {FUR_COLORWAYS.map((f, i) => (
                <button
                  key={f.name} type="button" aria-label={`${f.name} fur`}
                  title={f.name}
                  className={cfg.fur === i ? styles.swatchActive : styles.swatch}
                  style={{ background: `linear-gradient(135deg, ${f.colors.root}, ${f.colors.mid} 55%, ${f.colors.tip})` }}
                  onClick={() => update({ fur: i })}
                />
              ))}
            </div>
            <p className={styles.configValue}>{FUR_COLORWAYS[cfg.fur].name}</p>
          </fieldset>

          {([
            ["Pile length", "pile", 0.5, 1.8, 0.05],
            ["Fur density", "density", 0.5, 1.7, 0.05],
            ["Comb strength", "comb", 0, 2, 0.05],
            ["Velvet shine", "shine", 0, 1, 0.05],
            ["Pattern scale", "scale", 0.6, 1.8, 0.05],
            ["Glass opacity", "glass", 0.45, 0.95, 0.01],
          ] as const).map(([label, key, min, max, step]) => (
            <label key={key} className={styles.sliderRow}>
              <span>{label}</span>
              <input
                type="range" min={min} max={max} step={step} value={cfg[key]}
                onChange={(e) => update({ [key]: Number(e.target.value) } as Partial<Config>)}
              />
            </label>
          ))}

          <div className={styles.segRow}>
            <FurChip variant={!cfg.glassDark ? "segActive" : "seg"} ariaPressed={!cfg.glassDark} onClick={() => update({ glassDark: false })}>Light glass</FurChip>
            <FurChip variant={cfg.glassDark ? "segActive" : "seg"} ariaPressed={cfg.glassDark} onClick={() => update({ glassDark: true })}>Dark glass</FurChip>
          </div>
        </FurPane>
      ) : null}

      <FurHoverOverlay colors={fur} pile={cfg.pile} density={cfg.density} comb={cfg.comb} />
      <FavoritesFooter />
    </div>
  );
}
