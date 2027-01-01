import Head from "next/head";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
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

/* Style 35 v2, plush portfolio, full redo after v1 rejection.
   V1 failed on excess: fur everywhere, garish teal and pink, opaque
   slabs, weak hierarchy. V2 is restraint, designed against the
   screenshot critique point by point:
   - charles-create-graphics: no catalogue look is claimed for a furry
     screen. Material honesty only: fur is a material, not a costume.
   - charles-design-principles: one warm temperature (burgundy, cream,
     tan), few alignment lines, type by role (serif display, sans body,
     tracked caps labels), glass is blur plus saturate with a visible
     edge highlight, text at least 4.5:1 on its real surface. No naked
     text on fur or velvet, ever.
   - charles-ux-animation: one signature motion, petting the hero pelt.
     Combing answers at once, springs back, sleeps at idle, stops under
     prefers-reduced-motion. Press scales to 0.97. Config panel is
     closed by default and never crowds the hero.
   - charles-polish: weakest thing named first (the fur), then fixed:
     clumped strands, varied length, dense shadowed undercoat, soft
     volume, irregular silhouette. Hit areas 44px, focus rings, one
     radius family, shadows tinted toward burgundy.
   - charles-unreasonable-craft: one moment people screenshot, a cream
     pelt on burgundy velvet that parts under the hand. Everything else
     is quiet so that moment lands.
   Backgrounds: height-field generation. A noise field sets pile lean,
   shading is the height gradient dotted with the light, mapped through
   a dark to base to highlight ramp, seamless by wrapping noise. */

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
  glass: 0.8,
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

/* Periodic fbm: each octave lattice wraps at its own cycle count, so
   u=0 and u=1 meet exactly and tiles are truly seamless. */
const noiseCache = new Map<string, (x: number, y: number) => number>();
function cachedNoise(seed: number, periodX: number, periodY: number) {
  const key = `${seed}:${periodX}x${periodY}`;
  let n = noiseCache.get(key);
  if (!n) { n = makeNoise(seed, periodX, periodY); noiseCache.set(key, n); }
  return n;
}

function fbm(seed: number, u: number, v: number, cycles: number, octaves: number, stretchY = 1) {
  let sum = 0, amp = 0.5, norm = 0;
  for (let o = 0; o < octaves; o++) {
    const cyc = Math.max(1, Math.round(cycles * Math.pow(2, o)));
    const cycY = Math.max(1, Math.round(cycles * stretchY * Math.pow(2, o)));
    const noise = cachedNoise(seed + o * 131, cyc, cycY);
    sum += amp * noise(u * cyc, v * cycY);
    norm += amp; amp *= 0.5;
  }
  return sum / norm;
}

/* ---------- velvet background generator ---------- */

function generateBackground(cfg: Config): string {
  const S = 1024;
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

  const height = (u: number, v: number): number => {
    if (cfg.bg === "plain") {
      const mottle = fbm(1234, u, v, Math.round(4 * sc), 4);
      const streak = fbm(987, u, v, Math.round(16 * sc), 2, 0.55);
      return mottle * 0.96 + streak * 0.04;
    }
    if (cfg.bg === "brushed") {
      const band = fbm(1234, u, v, Math.round(3 * sc), 3, 7);
      const streak = fbm(987, u, v, Math.round(4 * sc), 2, 30);
      const mottle = fbm(555, u, v, Math.round(4 * sc), 3);
      return band * 0.42 + streak * 0.34 + mottle * 0.24;
    }
    if (cfg.bg === "striped") {
      const stripes = Math.max(2, Math.round(7 * sc));
      const s = 0.5 + 0.5 * Math.cos(u * Math.PI * 2 * stripes);
      const pile = fbm(987, u, v, Math.round(56 * sc), 2, 0.14);
      const mottle = fbm(1234, u, v, Math.round(4 * sc), 3);
      return Math.pow(s, 1.4) * 0.6 + pile * 0.16 + mottle * 0.24;
    }
    /* quilted: small soft diamonds, gentle puff, subtle seams */
    const cells = Math.max(3, Math.round(8 * sc));
    const du = (u + v) * cells, dv = (u - v) * cells;
    const fu = Math.abs(((du % 1) + 1) % 1 - 0.5) * 2;
    const fv = Math.abs(((dv % 1) + 1) % 1 - 0.5) * 2;
    const puff = Math.cos(fu * Math.PI * 0.5) * Math.cos(fv * Math.PI * 0.5);
    const cellId = Math.floor(du) * 31 + Math.floor(dv) * 17;
    const cellVar = 0.92 + mulberry(cellId * 7919 + 13)() * 0.16;
    const wrinkle = fbm(1234, u, v, Math.round(11 * sc), 3);
    const pile = fbm(987, u, v, Math.round(60 * sc), 2, 0.16);
    let h = Math.pow(Math.max(puff, 0), 0.65) * cellVar;
    h = h * 0.82 + wrinkle * 0.12 + pile * 0.06;
    const bd = Math.sqrt((1 - fu) * (1 - fu) + (1 - fv) * (1 - fv));
    h -= Math.exp(-bd * bd * 60) * 0.35;
    return h;
  };

  const heights = new Float32Array(S * S);
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) heights[y * S + x] = height(x / S, y / S);
  const at = (x: number, y: number) => heights[((y + S) % S) * S + ((x + S) % S)];
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const h = at(x, y);
      const hx = (at(x + 2, y) - at(x - 2, y)) * 0.5;
      const hy = (at(x, y + 2) - at(x, y - 2)) * 0.5;
      const gradGain = cfg.bg === "quilted" ? 0.9 + shine * 1.1 : 0.55 + shine * 0.8;
      let shade = clamp01(0.5 + (hx * -0.9 + hy * -0.9) * gradGain + (h - 0.5) * (0.34 + shine * 0.36));
      if (cfg.bg === "plain") shade = 0.5 + (shade - 0.5) * 0.34;
      let col = shade < 0.5 ? mix(dark, base, shade * 2) : mix(base, light, (shade - 0.5) * 2);
      const grain = (fbm(555, u, v, 220, 1, 0.85) - 0.5) * 5;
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
   Clumped strands over a dense shadowed undercoat. Static bitmap on
   load, live combing layer on hover, springs back, sleeps at idle. */

type Strand = {
  x: number; y: number;
  dx: number; dy: number;
  len: number; curl: number; width: number; tone: number;
  ox: number; oy: number; vx: number; vy: number;
};

type FurShape = "blob" | "pill" | "strip";

function blobRadius(angle: number, seed: number) {
  const n = makeNoise(seed, 16);
  const t = (angle / (Math.PI * 2)) * 8;
  return 0.86 + n(t, 3.7) * 0.22;
}

function buildStrands(
  w: number, h: number, shape: FurShape, count: number, pile: number, seed: number
): Strand[] {
  const rand = mulberry(seed);
  const strands: Strand[] = [];
  const cx = w / 2, cy = h / 2;
  const clumps: { x: number; y: number; ang: number; len: number; tone: number }[] = [];
  const clumpCount = Math.max(24, Math.floor(count / 26));
  for (let i = 0; i < clumpCount; i++) {
    let x = 0, y = 0, ok = false;
    for (let tries = 0; tries < 40 && !ok; tries++) {
      x = rand() * w; y = rand() * h;
      if (shape === "blob") {
        const dx = (x - cx) / (w / 2), dy = (y - cy) / (h / 2);
        const r = Math.sqrt(dx * dx + dy * dy);
        ok = r < blobRadius(Math.atan2(dy, dx), seed) * 0.96;
      } else if (shape === "pill") {
        const r = h / 2;
        const qx = Math.max(r, Math.min(w - r, x));
        ok = Math.hypot(x - qx, y - cy) < r * 0.94;
      } else {
        ok = y > h * 0.14 && y < h * 0.86;
      }
    }
    if (!ok) continue;
    const outward = Math.atan2(y - cy, x - cx);
    const down = Math.PI / 2;
    const ang = shape === "blob"
      ? outward * 0.45 + down * 0.55 + (rand() - 0.5) * 0.7
      : down + (rand() - 0.5) * 1.1;
    clumps.push({
      x, y, ang,
      len: (0.55 + Math.pow(rand(), 1.6) * 1.15) * pile,
      tone: rand(),
    });
  }
  for (let i = 0; i < count; i++) {
    const c = clumps[Math.floor(rand() * clumps.length)];
    if (!c) break;
    const spread = shape === "blob" ? 26 : 12;
    const x = c.x + (rand() - 0.5) * spread;
    const y = c.y + (rand() - 0.5) * spread;
    const ang = c.ang + (rand() - 0.5) * 0.55;
    const baseLen = shape === "blob" ? 12.5 : shape === "pill" ? 8 : 10;
    strands.push({
      x, y,
      dx: Math.cos(ang), dy: Math.sin(ang),
      len: baseLen * c.len * (0.5 + rand() * 0.9),
      curl: (rand() - 0.5) * 0.8,
      width: 0.75 + rand() * 0.95,
      tone: clamp01(c.tone + (rand() - 0.5) * 0.35),
      ox: 0, oy: 0, vx: 0, vy: 0,
    });
  }
  if (shape === "blob") {
    /* fringe along the silhouette so no smooth core arc shows */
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
        tone: rand(),
        ox: 0, oy: 0, vx: 0, vy: 0,
      });
    }
  }
  /* sort by tone so darker strands sit under brighter ones */
  strands.sort((a, b) => a.tone - b.tone);
  return strands;
}

function drawStrand(
  ctx: CanvasRenderingContext2D, s: Strand, colors: FurColors,
  alpha: number, darkening: number
) {
  const ex = s.x + s.dx * s.len + s.ox;
  const ey = s.y + s.dy * s.len + s.oy;
  const px = -s.dy, py = s.dx;
  const mx = s.x + s.dx * s.len * 0.5 + px * s.curl * s.len * 0.22 + s.ox * 0.45;
  const my = s.y + s.dy * s.len * 0.5 + py * s.curl * s.len * 0.22 + s.oy * 0.45;
  const grad = ctx.createLinearGradient(s.x, s.y, ex, ey);
  const root = hexRgb(colors.root), mid = hexRgb(colors.mid), tip = hexRgb(colors.tip);
  const t = s.tone;
  const c0 = mix(root, mid, 0.25 + t * 0.3);
  const c1 = mix(mid, tip, 0.3 + t * 0.35);
  const c2 = mix(tip, [255, 255, 255], t * 0.14);
  const rgba = (c: [number, number, number], a: number) =>
    `rgba(${Math.round(c[0] * darkening)},${Math.round(c[1] * darkening)},${Math.round(c[2] * darkening)},${a})`;
  grad.addColorStop(0, rgba(c0, alpha));
  grad.addColorStop(0.55, rgba(c1, alpha));
  grad.addColorStop(1, rgba(c2, alpha * 0.92));
  ctx.strokeStyle = grad;
  ctx.lineWidth = s.width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(s.x, s.y);
  ctx.quadraticCurveTo(mx, my, ex, ey);
  ctx.stroke();
}

function FurCanvas(props: {
  shape: FurShape;
  width: number;
  height: number;
  colors: FurColors;
  pile: number;
  density: number;
  comb: number;
  seed: number;
  className?: string;
  ariaLabel?: string;
  live?: boolean;
}) {
  const baseRef = useRef<HTMLCanvasElement>(null);
  const liveRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<{ strands: Strand[]; raf: number; pointer: { x: number; y: number; vx: number; vy: number } | null }>({
    strands: [], raf: 0, pointer: null,
  });
  const { shape, width, height, colors, pile, density, comb, seed, live } = props;
  const wrapRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(true);

  const count = useMemo(() => {
    const area = width * height;
    const base = shape === "blob" ? area / 8 : area / 11;
    return Math.floor(base * density);
  }, [width, height, shape, density]);

  useEffect(() => {
    const base = baseRef.current;
    if (!base) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    for (const c of [baseRef.current, liveRef.current]) {
      if (c) { c.width = width * dpr; c.height = height * dpr; }
    }
    const ctx = base.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const strands = buildStrands(width, height, shape, count, pile, seed);
    stateRef.current.strands = strands;

    /* solid shadowed core under the pile */
    ctx.save();
    ctx.shadowColor = "rgba(20,4,10,0.55)";
    ctx.shadowBlur = shape === "blob" ? 34 : 16;
    ctx.shadowOffsetY = shape === "blob" ? 16 : 7;
    const coreGrad = ctx.createRadialGradient(
      width * 0.42, height * 0.36, 10, width / 2, height / 2, Math.max(width, height) * 0.62
    );
    coreGrad.addColorStop(0, colors.root);
    coreGrad.addColorStop(0.65, colors.root);
    coreGrad.addColorStop(1, colors.root);
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    if (shape === "blob") {
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const r = blobRadius(a, seed) * 0.93;
        const x = width / 2 + Math.cos(a) * (width / 2) * r;
        const y = height / 2 + Math.sin(a) * (height / 2) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
    } else if (shape === "pill") {
      ctx.roundRect(6, 6, width - 12, height - 12, (height - 12) / 2);
    } else {
      ctx.roundRect(2, height * 0.2, width - 4, height * 0.6, height * 0.3);
    }
    ctx.fill();
    ctx.restore();

    /* dense short undercoat, dark */
    const under = buildStrands(width, height, shape, Math.floor(count * 1.15), pile * 0.5, seed + 41);
    for (const s of under) drawStrand(ctx, s, colors, 0.85, 0.78);
    /* main coat */
    for (const s of strands) drawStrand(ctx, s, colors, 0.82, 0.97);
    /* bright guard hairs on top */
    const guard = strands.filter((_, i) => i % 7 === 0);
    for (const s of guard) drawStrand(ctx, { ...s, len: s.len * 1.12, width: s.width * 0.6 }, colors, 0.85, 1.03);
  }, [width, height, shape, count, pile, seed, colors]);

  const animate = useCallback(() => {
    const live = liveRef.current;
    const st = stateRef.current;
    if (!live) return;
    const ctx = live.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    let energy = 0;
    const p = st.pointer;
    for (const s of st.strands) {
      if (p) {
        const dx = s.x - p.x, dy = s.y - p.y;
        const d2 = dx * dx + dy * dy;
        const radius = shape === "blob" ? 138 : 70;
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
    const top = st.strands.filter((_, i) => i % 5 === 0);
    for (const s of top) drawStrand(ctx, s, colors, 0.96, 1);
    if (energy > 6 || p) {
      st.raf = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, width, height);
      st.raf = 0;
    }
  }, [width, height, shape, colors, comb]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !live) return;
    const io = new IntersectionObserver(
      (entries) => { visibleRef.current = entries[0].isIntersecting; },
      { rootMargin: "80px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [live]);

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!live || !visibleRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * width;
    const y = ((e.clientY - rect.top) / rect.height) * height;
    const st = stateRef.current;
    const prev = st.pointer;
    st.pointer = {
      x, y,
      vx: prev ? Math.max(-26, Math.min(26, x - prev.x)) : 0,
      vy: prev ? Math.max(-26, Math.min(26, y - prev.y)) : 0,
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
      className={props.className}
      style={{ position: "relative", width, height, maxWidth: "100%" }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      role={props.ariaLabel ? "img" : undefined}
      aria-label={props.ariaLabel}
    >
      <canvas ref={baseRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {live ? <canvas ref={liveRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} /> : null}
    </div>
  );
}


/* One baked fur tile, reused as the material for frames, badges and
   strips across the page. Coverage up, live cost flat. */
const furTileCache = new Map<string, string>();
function generateFurTile(colors: FurColors, pile: number, density: number): string {
  const key = `${colors.root}|${colors.mid}|${colors.tip}|${pile.toFixed(2)}|${density.toFixed(2)}`;
  const hit = furTileCache.get(key);
  if (hit) return hit;
  const S = 256;
  const canvas = document.createElement("canvas");
  canvas.width = S; canvas.height = S;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.fillStyle = colors.mid;
  ctx.fillRect(0, 0, S, S);
  const strands = buildStrands(S, S, "strip", Math.floor(5400 * density), pile, 4242);
  const under = buildStrands(S, S, "strip", Math.floor(3800 * density), pile * 0.5, 4283);
  for (const s of under) drawStrand(ctx, s, colors, 0.9, 0.86);
  for (const s of strands) drawStrand(ctx, s, colors, 0.94, 1);
  const url = canvas.toDataURL("image/png");
  furTileCache.set(key, url);
  return url;
}

const bgCache = new Map<string, string>();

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

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("style35-v5-config");
      if (saved) setCfg({ ...DEFAULTS, ...JSON.parse(saved) });
    } catch { /* fresh defaults */ }
  }, []);

  const update = useCallback((patch: Partial<Config>) => {
    setCfg((prev) => {
      const next = { ...prev, ...patch };
      try { window.localStorage.setItem("style35-v5-config", JSON.stringify(next)); } catch { /* ignore */ }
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

  const [furTile, setFurTile] = useState("");
  useEffect(() => {
    const t = window.setTimeout(
      () => setFurTile(generateFurTile(FUR_COLORWAYS[cfg.fur].colors, cfg.pile, cfg.density)),
      120
    );
    return () => window.clearTimeout(t);
  }, [cfg.fur, cfg.pile, cfg.density]);

  const fur = FUR_COLORWAYS[cfg.fur].colors;
  const pageStyle = {
    backgroundColor: cfg.bgColor,
    backgroundImage: bgUrl ? `url(${bgUrl})` : undefined,
    ["--glass-alpha" as string]: cfg.glass,
    ["--fur-tile" as string]: furTile ? `url(${furTile})` : undefined,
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
        <div className={styles.furChip}>
          <span className={styles.glassChip}><strong>{LANDING.NAME}</strong>
          <span>{LANDING.ROLE}</span></span>
        </div>
        <nav className={styles.topLinks} aria-label="Primary">
          <a className={styles.glassLink} href="#work">Work</a>
          <a className={styles.glassLink} href="#about">About</a>
          <a className={styles.glassLink} href={ABOUT.LINKS.GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          <a className={styles.glassLink} href={ABOUT.LINKS.LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className={styles.glassLink} href={ABOUT.LINKS.RESUME}>Resume</a>
        </nav>
      </header>

      <main className={styles.shell}>
        <section className={styles.hero}>
          <div className={`${styles.furFrame} ${styles.heroFrame}`}><div className={`${styles.glassPanel} ${styles.heroText}`}>
            <p className={styles.eyebrow}>Senior software engineer · Fintech and AI</p>
            <h1 className={styles.heroName}>{LANDING.NAME}</h1>
            <p className={styles.heroLead}>{LANDING.META_DESCRIPTION}</p>
            <div className={styles.heroActions}>
              <a className={styles.furButton} href="#work">
                <FurCanvas shape="pill" width={196} height={64} colors={fur} pile={cfg.pile} density={cfg.density} comb={cfg.comb} seed={77} />
                <span className={styles.furButtonLabel}>See the work</span>
              </a>
              <a className={styles.glassButton} href={ABOUT.LINKS.EMAIL}>Email me</a>
            </div>
            <p className={styles.heroNote}>TypeScript, React and Node in production. The pelt is real code, pet it.</p>
          </div></div>
          <figure className={styles.peltWrap}>
            <FurCanvas
              shape="blob" width={440} height={440} colors={fur}
              pile={cfg.pile} density={cfg.density} comb={cfg.comb} seed={35} live
              ariaLabel="A cream plush pelt that parts under your pointer"
            />
            <figcaption className={styles.glassChipSmall}>Pet the pelt</figcaption>
          </figure>
        </section>

        <div className={styles.divider} aria-hidden="true">
          <FurCanvas shape="strip" width={1120} height={54} colors={fur} pile={cfg.pile * 0.8} density={cfg.density * 0.8} comb={cfg.comb} seed={99} />
        </div>

        <section id="work" className={styles.section}>
          <div className={styles.sectionHead}>
            <h2 className={styles.furTitle}><span className={styles.glassTitle}>Selected work</span></h2>
            <p className={styles.glassChipSmall}>{PRODUCTS.length} products, shipped and live</p>
          </div>
          <div className={styles.grid}>
            {PRODUCTS.map((p) => (
              <article key={p.TITLE} className={styles.furFrame}><div className={`${styles.glassPanel} ${styles.card}`}>
                <h3 className={styles.cardTitle}>{p.TITLE}</h3>
                <p className={styles.cardBody}>{p.CONTENT[0]}</p>
                {p.CONTENT[1] ? <p className={styles.cardBodySoft}>{p.CONTENT[1]}</p> : null}
                <ul className={styles.stack} aria-label={`${p.TITLE} stack`}>
                  {p.STACK.slice(0, 6).map((s) => (
                    <li key={s} className={styles.stackChip}>{STACK_LABELS[s] ?? s}</li>
                  ))}
                </ul>
                <div className={styles.cardLinks}>
                  {p.LINKS.LINK ? <a className={styles.cardLink} href={p.LINKS.LINK} target="_blank" rel="noreferrer">Live site</a> : null}
                  {p.LINKS.CODE ? <a className={styles.cardLink} href={p.LINKS.CODE} target="_blank" rel="noreferrer">Code</a> : null}
                </div>
              </div></article>
            ))}
          </div>
        </section>

        <section id="about" className={styles.section}>
          <div className={styles.aboutGrid}>
            <article className={styles.furFrame}><div className={`${styles.glassPanel} ${styles.card}`}>
              <p className={styles.eyebrow}>About</p>
              <p className={styles.cardBody}>{aboutFirst}</p>
              <p className={styles.cardBodySoft}>{EDUCATION.DEGREE}, {EDUCATION.TITLE}.</p>
            </div></article>
            <article className={styles.furFrame}><div className={`${styles.glassPanel} ${styles.card}`}>
              <p className={styles.eyebrow}>Writing</p>
              {BLOGPOSTS.map((b) => (
                <p key={b.LINK} className={styles.cardBody}>
                  <a className={styles.inlineLink} href={b.LINK} target="_blank" rel="noreferrer">{b.TITLE}</a>
                </p>
              ))}
            </div></article>
            <article className={styles.furFrame}><div className={`${styles.glassPanel} ${styles.card} ${styles.contactCard}`}>
              <p className={styles.eyebrow}>Contact</p>
              <h3 className={styles.cardTitle}>Let us talk</h3>
              <p className={styles.cardBody}>Open to senior roles and interesting builds.</p>
              <div className={styles.cardLinks}>
                <a className={styles.cardLink} href={ABOUT.LINKS.EMAIL}>Email</a>
                <a className={styles.cardLink} href={ABOUT.LINKS.LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className={styles.cardLink} href={ABOUT.LINKS.GITHUB} target="_blank" rel="noreferrer">GitHub</a>
                <a className={styles.cardLink} href={ABOUT.LINKS.RESUME}>Resume</a>
              </div>
            </div></article>
          </div>
        </section>
      </main>

      {!panelOpen ? (
        <button
          type="button"
          className={styles.configToggle}
          aria-expanded={false}
          onClick={() => setPanelOpen(true)}
        >
          Tune it
        </button>
      ) : null}

      {panelOpen ? (
        <aside className={`${styles.configPanel} ${glassClass}`} aria-label="Style 35 configuration">
          <div className={styles.configHead}>
            <strong>Style 35</strong>
            <span>
              <button type="button" className={styles.configReset} onClick={() => update(DEFAULTS)}>Reset</button>
              <button type="button" className={styles.configReset} onClick={() => setPanelOpen(false)}>Close</button>
            </span>
          </div>

          <fieldset className={styles.configGroup}>
            <legend>Background</legend>
            <div className={styles.segRow}>
              {BG_TYPES.map((t) => (
                <button
                  key={t.id} type="button"
                  className={cfg.bg === t.id ? styles.segActive : styles.seg}
                  aria-pressed={cfg.bg === t.id}
                  onClick={() => update({ bg: t.id })}
                >{t.label}</button>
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
            <button type="button" className={!cfg.glassDark ? styles.segActive : styles.seg} aria-pressed={!cfg.glassDark} onClick={() => update({ glassDark: false })}>Light glass</button>
            <button type="button" className={cfg.glassDark ? styles.segActive : styles.seg} aria-pressed={cfg.glassDark} onClick={() => update({ glassDark: true })}>Dark glass</button>
          </div>
        </aside>
      ) : null}

      <FavoritesFooter />
    </div>
  );
}
