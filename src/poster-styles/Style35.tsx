import Head from "next/head";
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../data/portfolio.data";
import { FavoritesFooter, StylePager } from "./StylePager";
import styles from "../../styles/Style35.module.css";

/* Style 35, plush portfolio.
   Furry components over a procedural velvet ground. Design decisions,
   by the designated skills:
   - charles-create-graphics: no catalogue look fits a furry screen, and
     the skill says never fake one, so no look is claimed. Its one useful
     rule here is material honesty: fur is a material, not a costume.
   - charles-design-principles: one warm temperature, type by role, glass
     is blur plus saturate (principle 9), text at least 4.5:1 on its real
     surface, so no naked text ever sits on fur or velvet. Every word is
     on a glass or solid panel. Fur carries shape, edges and buttons.
   - charles-ux-animation: combing answers the pointer at once, springs
     back with follow-through, sleeps at idle, and stops entirely under
     prefers-reduced-motion, leaving still fur. Press scales to 0.97.
   - charles-polish: hit areas at least 44px, visible focus rings, one
     radius family, layered shadows tinted toward the ground hue.
   - charles-unreasonable-craft: the signature moment is petting the
     hero pelt and watching the pile part and settle.
   Backgrounds use the height-field technique: a noise field sets pile
   lean, shading is the height gradient dotted with the light, mapped
   through a dark to base to highlight ramp. Quilted gets puffy diamond
   cells, recessed seams, stitch dashes, button depressions at the
   intersections and per-cell variation. */

type BgType = "plain" | "brushed" | "striped" | "quilted";
type FurColors = { root: string; mid: string; tip: string };

const FUR_COLORWAYS: { name: string; colors: FurColors }[] = [
  { name: "Pink", colors: { root: "#8e2f52", mid: "#e56b9a", tip: "#ffc2d6" } },
  { name: "Green", colors: { root: "#14532d", mid: "#2f9e5f", tip: "#a7e8bd" } },
  { name: "Orange", colors: { root: "#8a3b12", mid: "#e8762c", tip: "#ffc79a" } },
  { name: "Beige", colors: { root: "#8a6f4d", mid: "#c9a876", tip: "#f0e0c2" } },
  { name: "Burgundy", colors: { root: "#3d0a1a", mid: "#7a1e3c", tip: "#c26a8a" } },
  { name: "Navy", colors: { root: "#101a3d", mid: "#2c3f7d", tip: "#8fa3d9" } },
];

const BG_SWATCHES = [
  "#5e1226",
  "#174a52",
  "#151f45",
  "#0f4a35",
  "#4a2c14",
  "#2b2b30",
  "#6d0f1c",
  "#3d2c4e",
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
  bgScale: number;
  shine: number;
};

const DEFAULT_CONFIG: Config = {
  bg: "quilted",
  bgColor: "#174a52",
  fur: 0,
  pile: 26,
  density: 1,
  comb: 1,
  glass: 0.72,
  glassDark: true,
  bgScale: 1,
  shine: 0.6,
};

/* ---------- small color and noise helpers ---------- */

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mixRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function rgba(c: [number, number, number], alpha: number): string {
  return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${alpha})`;
}

/* Seeded hash so every surface is stable between renders. */
function hash2(x: number, y: number, seed: number): number {
  let h = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  h = h - Math.floor(h);
  return h;
}

/* Wrapping value noise: the lattice wraps at the given period so the
   tile is mathematically seamless. */
function valueNoise(
  x: number,
  y: number,
  periodX: number,
  periodY: number,
  seed: number
): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const sx = xf * xf * (3 - 2 * xf);
  const sy = yf * yf * (3 - 2 * yf);
  const wrap = (v: number, p: number) => ((v % p) + p) % p;
  const a = hash2(wrap(xi, periodX), wrap(yi, periodY), seed);
  const b = hash2(wrap(xi + 1, periodX), wrap(yi, periodY), seed);
  const c = hash2(wrap(xi, periodX), wrap(yi + 1, periodY), seed);
  const d = hash2(wrap(xi + 1, periodX), wrap(yi + 1, periodY), seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

function fbm(
  x: number,
  y: number,
  period: number,
  seed: number,
  octaves: number
): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise(x * freq, y * freq, period * freq, period * freq, seed + i * 13);
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return sum / norm;
}

/* ---------- procedural velvet background ---------- */

/* Height field h(x,y) in tile space, 0..1-ish. One field per fabric;
   shading, seams and stitches all derive from it. */
function heightAt(
  bg: BgType,
  x: number,
  y: number,
  size: number,
  scale: number
): number {
  const u = x / size;
  const v = y / size;
  if (bg === "plain") {
    const lean = fbm(u * 4 * scale, v * 4 * scale, 4 * scale, 7, 4);
    const streak = valueNoise(u * 90 * scale, v * 6 * scale, 90 * scale, 6 * scale, 21);
    return lean * 0.85 + streak * 0.15;
  }
  if (bg === "brushed") {
    const bands = fbm(u * 3 * scale, v * 14 * scale, 3 * scale, 31, 3);
    const stroke = valueNoise(u * 160 * scale, v * 10 * scale, 160 * scale, 10 * scale, 47);
    return bands * 0.7 + stroke * 0.3;
  }
  if (bg === "striped") {
    const stripes = 8 * scale;
    const band = 0.5 + 0.5 * Math.sin(u * Math.PI * 2 * stripes);
    const lean = fbm(u * 5 * scale, v * 5 * scale, 5 * scale, 53, 4);
    const grain = valueNoise(u * 120 * scale, v * 8 * scale, 120 * scale, 8 * scale, 59);
    return band * 0.55 + lean * 0.35 + grain * 0.1;
  }
  /* Quilted: diamond lattice. Cells puff up between recessed seams,
     buttons pull the cloth down at intersections, each cell varies a
     little so no two cushions catch light the same way. */
  const cells = 4 * scale;
  const du = (u + v) * cells;
  const dv = (u - v) * cells;
  const fu = du - Math.floor(du);
  const fv = dv - Math.floor(dv);
  const seamDist = Math.min(fu, 1 - fu, fv, 1 - fv);
  const puff = Math.pow(Math.sin(Math.PI * Math.min(seamDist * 2, 1)), 0.65);
  const cellVar = 0.9 + hash2(Math.floor(du), Math.floor(dv), 97) * 0.2;
  const buttonDist = Math.hypot(
    Math.min(fu, 1 - fu),
    Math.min(fv, 1 - fv)
  );
  const button = Math.exp(-buttonDist * buttonDist * 90) * 0.55;
  const wrinkle =
    fbm(u * 10 * scale, v * 10 * scale, 10 * scale, 61, 3) * 0.12;
  return puff * cellVar - button + wrinkle;
}

/* Stitch dashes run parallel to the quilt seams, inset from them.
   Returns 1 on a stitch, 0 elsewhere. */
function stitchAt(x: number, y: number, size: number, scale: number): number {
  const u = x / size;
  const v = y / size;
  const cells = 4 * scale;
  const du = (u + v) * cells;
  const dv = (u - v) * cells;
  const fu = du - Math.floor(du);
  const fv = dv - Math.floor(dv);
  const inset = 0.07;
  const nearU = Math.abs(Math.min(fu, 1 - fu) - inset) < 0.012;
  const nearV = Math.abs(Math.min(fv, 1 - fv) - inset) < 0.012;
  if (!nearU && !nearV) return 0;
  const along = nearU ? dv : du;
  const dash = along * 14 - Math.floor(along * 14);
  return dash < 0.55 ? 1 : 0;
}

function generateBackground(config: Config): string {
  const size = 640;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(size, size);
  const base = hexToRgb(config.bgColor);
  const dark = mixRgb(base, [0, 0, 0], 0.62);
  const light = mixRgb(base, [255, 255, 255], 0.5);
  const lightDir: [number, number] = [-0.65, -0.76];
  const scale = Math.max(1, Math.round(config.bgScale));
  const eps = 1.5;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const h = heightAt(config.bg, x, y, size, scale);
      const hx =
        heightAt(config.bg, (x + eps) % size, y, size, scale) -
        heightAt(config.bg, (x - eps + size) % size, y, size, scale);
      const hy =
        heightAt(config.bg, x, (y + eps) % size, size, scale) -
        heightAt(config.bg, x, (y - eps + size) % size, size, scale);
      const slope = hx * lightDir[0] + hy * lightDir[1];
      let t = 0.5 + slope * (2.2 + config.shine * 3.4) + (h - 0.5) * 0.35;
      /* Fine pile grain, kept subtle so it never reads as speckle. */
      const grain =
        valueNoise(x * 0.9, y * 0.9, size, size, 113) - 0.5;
      t += grain * 0.07;
      t = Math.max(0, Math.min(1, t));
      let color =
        t < 0.5
          ? mixRgb(dark, base, t * 2)
          : mixRgb(base, light, (t - 0.5) * 2);
      if (config.bg === "quilted") {
        const stitch = stitchAt(x, y, size, scale);
        if (stitch > 0) {
          color = mixRgb(color, [255, 246, 230], 0.35);
        }
      }
      const i = (y * size + x) * 4;
      img.data[i] = color[0];
      img.data[i + 1] = color[1];
      img.data[i + 2] = color[2];
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

/* ---------- fur engine ----------
   Static bitmap on load. On hover the top layer wakes, combs with the
   pointer, springs back with follow-through, then sleeps. The baked
   undercoat never redraws strand by strand. Reduced motion leaves
   still fur. */

type Strand = {
  x: number;
  y: number;
  angle: number;
  length: number;
  shade: number;
  width: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  live: boolean;
};

type FurProps = {
  colors: FurColors;
  pile: number;
  density: number;
  comb: number;
  seed: number;
  radius: number;
  className?: string;
  children?: ReactNode;
};

function insideRoundedRect(
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): boolean {
  if (x < 0 || y < 0 || x > w || y > h) return false;
  const cx = Math.max(r, Math.min(w - r, x));
  const cy = Math.max(r, Math.min(h - r, y));
  return Math.hypot(x - cx, y - cy) <= r || (x >= r && x <= w - r) || (y >= r && y <= h - r);
}

export function FurFrame({
  colors,
  pile,
  density,
  comb,
  seed,
  radius,
  className,
  children,
}: FurProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<{
    strands: Strand[];
    undercoat: HTMLCanvasElement | null;
    w: number;
    h: number;
    raf: number;
    pointer: { x: number; y: number; vx: number; vy: number; active: boolean };
    reduced: boolean;
  }>({
    strands: [],
    undercoat: null,
    w: 0,
    h: 0,
    raf: 0,
    pointer: { x: -999, y: -999, vx: 0, vy: 0, active: false },
    reduced: false,
  });

  const drawStrand = useCallback(
    (ctx: CanvasRenderingContext2D, s: Strand, pad: number) => {
      const root = hexToRgb(colors.root);
      const mid = hexToRgb(colors.mid);
      const tip = hexToRgb(colors.tip);
      const baseColor =
        s.shade < 0.5
          ? mixRgb(root, mid, s.shade * 2)
          : mixRgb(mid, tip, (s.shade - 0.5) * 2);
      const bend = 0.35;
      const tipAngle = s.angle + bend;
      const x0 = s.x + pad;
      const y0 = s.y + pad;
      const x1 = x0 + Math.cos(s.angle) * s.length * 0.55 + s.ox * 0.4;
      const y1 = y0 + Math.sin(s.angle) * s.length * 0.55 + s.oy * 0.4;
      const x2 = x0 + Math.cos(tipAngle) * s.length + s.ox;
      const y2 = y0 + Math.sin(tipAngle) * s.length + s.oy;
      const grad = ctx.createLinearGradient(x0, y0, x2, y2);
      grad.addColorStop(0, rgba(mixRgb(baseColor, root, 0.55), 0.95));
      grad.addColorStop(1, rgba(mixRgb(baseColor, tip, 0.45), 0.95));
      ctx.strokeStyle = grad;
      ctx.lineWidth = s.width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(x1, y1, x2, y2);
      ctx.stroke();
    },
    [colors]
  );

  const build = useCallback(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const rect = wrap.getBoundingClientRect();
    const w = Math.max(40, Math.round(rect.width));
    const h = Math.max(40, Math.round(rect.height));
    const pad = Math.ceil(pile * 1.15) + 6;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = (w + pad * 2) * dpr;
    canvas.height = (h + pad * 2) * dpr;
    canvas.style.width = `${w + pad * 2}px`;
    canvas.style.height = `${h + pad * 2}px`;
    canvas.style.left = `${-pad}px`;
    canvas.style.top = `${-pad}px`;

    /* Clumped strands: clump centers set local lean and shade so the
       coat reads as tufts, not per-strand noise. */
    const area = w * h;
    const count = Math.round(
      Math.min(4200, Math.max(260, area / 95)) * density
    );
    const clumps = Array.from({ length: 90 }, (_, i) => ({
      x: hash2(i, seed, 3) * w,
      y: hash2(i, seed, 5) * h,
      lean: (hash2(i, seed, 7) - 0.5) * 0.9,
      shade: hash2(i, seed, 11),
    }));
    const strands: Strand[] = [];
    let guard = 0;
    while (strands.length < count && guard < count * 30) {
      guard++;
      const i = strands.length + guard;
      const x = hash2(i, seed, 17) * w;
      const y = hash2(i, seed, 19) * h;
      if (!insideRoundedRect(x, y, w, h, radius)) continue;
      let nearest = clumps[0];
      let best = Infinity;
      for (const c of clumps) {
        const d = (c.x - x) * (c.x - x) + (c.y - y) * (c.y - y);
        if (d < best) {
          best = d;
          nearest = c;
        }
      }
      /* Edge strands point outward so fringe spills past the silhouette.
         Interior strands lean down and sideways like brushed pile. */
      const edgeDist = Math.min(x, y, w - x, h - y);
      let angle: number;
      if (edgeDist < pile * 0.9) {
        const dx = x - w / 2;
        const dy = y - h / 2;
        angle = Math.atan2(dy, dx) + (hash2(i, seed, 23) - 0.5) * 0.7;
      } else {
        angle =
          Math.PI / 2 + nearest.lean + (hash2(i, seed, 29) - 0.5) * 0.55;
      }
      strands.push({
        x,
        y,
        angle,
        length: pile * (0.55 + hash2(i, seed, 31) * 0.75),
        shade: Math.max(
          0,
          Math.min(1, nearest.shade * 0.7 + hash2(i, seed, 37) * 0.45)
        ),
        width: 1.3 + hash2(i, seed, 41) * 1.5,
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
        live: hash2(i, seed, 43) < 0.42,
      });
    }
    strands.sort((a, b) => a.shade - b.shade);

    /* Bake the undercoat: solid core plus the non-live strands. */
    const under = document.createElement("canvas");
    under.width = canvas.width;
    under.height = canvas.height;
    const uctx = under.getContext("2d");
    if (!uctx) return;
    uctx.scale(dpr, dpr);
    uctx.fillStyle = colors.root;
    uctx.beginPath();
    const r = Math.min(radius, w / 2, h / 2);
    uctx.moveTo(pad + r, pad);
    uctx.arcTo(pad + w, pad, pad + w, pad + h, r);
    uctx.arcTo(pad + w, pad + h, pad, pad + h, r);
    uctx.arcTo(pad, pad + h, pad, pad, r);
    uctx.arcTo(pad, pad, pad + w, pad, r);
    uctx.closePath();
    uctx.fill();
    for (const s of strands) {
      if (!s.live) drawStrand(uctx, s, pad);
    }

    const st = stateRef.current;
    st.strands = strands;
    st.undercoat = under;
    st.w = w;
    st.h = h;
    st.reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w + pad * 2, h + pad * 2);
    ctx.drawImage(under, 0, 0, w + pad * 2, h + pad * 2);
    for (const s of strands) {
      if (s.live) drawStrand(ctx, s, pad);
    }
  }, [colors, density, drawStrand, pile, radius, seed]);

  useEffect(() => {
    build();
    const wrap = wrapRef.current;
    if (!wrap || typeof ResizeObserver === "undefined") return;
    let timer = 0;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(build, 160);
    });
    observer.observe(wrap);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(stateRef.current.raf);
    };
  }, [build]);

  const tick = useCallback(() => {
    const canvas = canvasRef.current;
    const st = stateRef.current;
    if (!canvas || !st.undercoat) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pad = Math.ceil(pile * 1.15) + 6;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, st.w + pad * 2, st.h + pad * 2);
    ctx.drawImage(st.undercoat, 0, 0, st.w + pad * 2, st.h + pad * 2);
    let energy = 0;
    const p = st.pointer;
    for (const s of st.strands) {
      if (!s.live) continue;
      if (p.active) {
        const dx = s.x - p.x;
        const dy = s.y - p.y;
        const dist = Math.hypot(dx, dy);
        const reach = 110;
        if (dist < reach) {
          const fall = (1 - dist / reach) * comb;
          s.vx += (p.vx * 0.55 + (dx / (dist + 1)) * 2.4) * fall;
          s.vy += (p.vy * 0.55 + (dy / (dist + 1)) * 2.4) * fall;
        }
      }
      /* Spring home with damping: follow-through, then sleep. */
      s.vx += -s.ox * 0.045;
      s.vy += -s.oy * 0.045;
      s.vx *= 0.86;
      s.vy *= 0.86;
      s.ox += s.vx;
      s.oy += s.vy;
      energy += Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.ox) * 0.02;
      drawStrand(ctx, s, pad);
    }
    p.vx *= 0.7;
    p.vy *= 0.7;
    if (p.active || energy > 0.6) {
      st.raf = requestAnimationFrame(tick);
    } else {
      st.raf = 0;
    }
  }, [comb, drawStrand, pile]);

  const wake = useCallback(() => {
    const st = stateRef.current;
    if (st.reduced || st.raf !== 0) return;
    st.raf = requestAnimationFrame(tick);
  }, [tick]);

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const st = stateRef.current;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    st.pointer.vx = x - st.pointer.x;
    st.pointer.vy = y - st.pointer.y;
    st.pointer.x = x;
    st.pointer.y = y;
    st.pointer.active = true;
    wake();
  };

  const onPointerLeave = () => {
    stateRef.current.pointer.active = false;
    wake();
  };

  return (
    <div
      ref={wrapRef}
      className={`${styles.furFrame} ${className || ""}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}>
      <canvas ref={canvasRef} className={styles.furCanvas} aria-hidden="true" />
      <div className={styles.furContent}>{children}</div>
    </div>
  );
}

/* ---------- page ---------- */

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

function prettyTechName(name: string): string {
  const names: Record<string, string> = {
    nextdotjs: "Next.js",
    nodedotjs: "Node.js",
    socketdotio: "Socket.IO",
    html5: "HTML5",
    css3: "CSS3",
    auth0: "Auth0",
    amazonaws: "AWS",
    d3dotjs: "D3.js",
    digitalocean: "DigitalOcean",
    mongodb: "MongoDB",
    postgresql: "PostgreSQL",
    microsoftazure: "Azure",
    googlecloud: "Google Cloud",
    visualstudiocode: "VS Code",
    mui: "MUI",
    tonejs: "Tone.js",
  };
  return names[name] || name.charAt(0).toUpperCase() + name.slice(1);
}

export function StyleThirtyFive() {
  const [config, setConfig] = useState<Config>(DEFAULT_CONFIG);
  const [panelOpen, setPanelOpen] = useState(true);
  const [bgImage, setBgImage] = useState("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("style35-config");
      if (raw) {
        setConfig({ ...DEFAULT_CONFIG, ...JSON.parse(raw) });
      }
    } catch {
      /* first visit */
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setBgImage(generateBackground(config));
      try {
        window.localStorage.setItem("style35-config", JSON.stringify(config));
      } catch {
        /* storage unavailable */
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [config]);

  const update = useCallback((patch: Partial<Config>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const furColors = FUR_COLORWAYS[config.fur].colors;
  const glassStyle = useMemo(
    () =>
      ({
        "--glass-alpha": String(config.glass),
      } as CSSProperties),
    [config.glass]
  );

  const furProps = {
    colors: furColors,
    pile: config.pile,
    density: config.density,
    comb: config.comb,
  };

  return (
    <div
      className={`${styles.page} ${config.glassDark ? styles.glassDark : styles.glassLight}`}
      style={{
        ...glassStyle,
        backgroundColor: config.bgColor,
        backgroundImage: bgImage ? `url(${bgImage})` : undefined,
      }}>
      <Head>
        <title>{LANDING.NAME} · Style 35</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
      </Head>

      <StylePager currentStyle={35} />

      <header className={styles.topbar}>
        <div className={styles.glassChip}>
          <strong>{LANDING.NAME}</strong>
          <span>{LANDING.ROLE}</span>
        </div>
        <nav className={styles.topLinks} aria-label="Contact links">
          {contactLinks.map(([label, href]) => (
            <a key={label} className={styles.glassLink} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={`${styles.glassPanel} ${styles.heroText}`}>
            <p className={styles.eyebrow}>Style 35 · Plush portfolio</p>
            <h1>{LANDING.NAME}</h1>
            <p className={styles.role}>{LANDING.ROLE}</p>
            <p className={styles.lede}>
              {LANDING.CONTENT} accessible, fast and thoughtfully written.
              The fur is real canvas pile. Pet it. Every word sits on glass,
              so nothing you read ever fights the fluff.
            </p>
            <div className={styles.heroActions}>
              <FurFrame {...furProps} seed={101} radius={999} className={styles.furButton}>
                <a className={styles.furButtonLabel} href={ABOUT.LINKS.EMAIL}>
                  Say hello
                </a>
              </FurFrame>
              <FurFrame {...furProps} seed={103} radius={999} className={styles.furButton}>
                <a className={styles.furButtonLabel} href="#work">
                  See the work
                </a>
              </FurFrame>
            </div>
          </div>
          <FurFrame {...furProps} seed={107} radius={180} className={styles.heroPelt}>
            <div className={styles.glassChip}>
              <strong>Pet the pelt</strong>
              <span>Static on load, alive on hover, asleep at idle.</span>
            </div>
          </FurFrame>
        </section>

        <section id="work" className={styles.section}>
          <div className={`${styles.glassPanel} ${styles.sectionHead}`}>
            <h2>Work</h2>
            <p>
              {PRODUCTS.length} products, each in its own fur frame. The
              words stay on glass. The edges do the showing off.
            </p>
          </div>
          <div className={styles.grid}>
            {PRODUCTS.map((product, index) => (
              <FurFrame
                key={product.TITLE}
                {...furProps}
                seed={200 + index * 7}
                radius={36}
                className={styles.cardFur}>
                <article className={`${styles.glassPanel} ${styles.card}`}>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                  <ul className={styles.chips} aria-label="Stack">
                    {product.STACK.map((tech) => (
                      <li key={tech} className={styles.chip}>
                        {prettyTechName(tech)}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.cardLinks}>
                    {product.LINKS.LINK ? (
                      <a className={styles.glassLink} href={product.LINKS.LINK}>
                        Live
                      </a>
                    ) : null}
                    {product.LINKS.CODE ? (
                      <a className={styles.glassLink} href={product.LINKS.CODE}>
                        Code
                      </a>
                    ) : null}
                  </div>
                </article>
              </FurFrame>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.twoCol}>
            <div className={`${styles.glassPanel} ${styles.prose}`}>
              <h2>About</h2>
              {ABOUT.CONTENT1.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
              <p className={styles.education}>
                {EDUCATION.TITLE}. {EDUCATION.DEGREE}.
              </p>
            </div>
            <div className={`${styles.glassPanel} ${styles.prose}`}>
              <h2>Toolbox</h2>
              <p>
                {TECHSTACK.ICONS.length} tools in regular rotation. The
                short version: TypeScript, React and Node in production,
                with the rest close at hand.
              </p>
              <ul className={styles.chips} aria-label="Tech stack">
                {TECHSTACK.ICONS.slice(0, 24).map((tech) => (
                  <li key={tech} className={styles.chip}>
                    {prettyTechName(tech)}
                  </li>
                ))}
              </ul>
              <h2 className={styles.subhead}>Writing</h2>
              {BLOGPOSTS.map((post) => (
                <p key={post.LINK}>
                  <a className={styles.textLink} href={post.LINK}>
                    {post.TITLE}
                  </a>
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <FurFrame {...furProps} seed={307} radius={44} className={styles.ctaFur}>
            <div className={`${styles.glassPanel} ${styles.cta}`}>
              <h2>Looking for a company where I am challenged every day.</h2>
              <p>If you are that company, let us talk.</p>
              <div className={styles.heroActions}>
                {contactLinks.map(([label, href]) => (
                  <a key={label} className={styles.glassLink} href={href}>
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </FurFrame>
        </section>
      </main>

      <aside
        className={`${styles.configPanel} ${panelOpen ? "" : styles.configClosed}`}
        aria-label="Style 35 configuration">
        <button
          type="button"
          className={styles.configToggle}
          aria-expanded={panelOpen}
          onClick={() => setPanelOpen((open) => !open)}>
          {panelOpen ? "Hide controls" : "Fur controls"}
        </button>
        {panelOpen ? (
          <div className={styles.configBody}>
            <h2>Find your look</h2>
            <fieldset>
              <legend>Background</legend>
              <div className={styles.optionRow}>
                {(
                  [
                    ["plain", "Plain velvet"],
                    ["brushed", "Brushed"],
                    ["striped", "Striped"],
                    ["quilted", "Quilted"],
                  ] as [BgType, string][]
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={config.bg === value}
                    className={config.bg === value ? styles.optionActive : styles.option}
                    onClick={() => update({ bg: value })}>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Background color</legend>
              <div className={styles.swatchRow}>
                {BG_SWATCHES.map((color) => (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Background ${color}`}
                    aria-pressed={config.bgColor === color}
                    className={styles.swatch}
                    style={{ backgroundColor: color }}
                    onClick={() => update({ bgColor: color })}
                  />
                ))}
                <input
                  type="color"
                  aria-label="Custom background color"
                  value={config.bgColor}
                  onChange={(event) => update({ bgColor: event.target.value })}
                />
              </div>
            </fieldset>
            <fieldset>
              <legend>Fur colorway</legend>
              <div className={styles.optionRow}>
                {FUR_COLORWAYS.map((way, index) => (
                  <button
                    key={way.name}
                    type="button"
                    aria-pressed={config.fur === index}
                    className={config.fur === index ? styles.optionActive : styles.option}
                    onClick={() => update({ fur: index })}>
                    <span
                      className={styles.furDot}
                      style={{ backgroundColor: way.colors.mid }}
                      aria-hidden="true"
                    />
                    {way.name}
                  </button>
                ))}
              </div>
            </fieldset>
            {(
              [
                ["pile", "Pile length", 12, 44, 1],
                ["density", "Fur density", 0.4, 1.8, 0.1],
                ["comb", "Comb strength", 0, 2, 0.1],
                ["glass", "Glass opacity", 0.35, 0.95, 0.01],
                ["shine", "Velvet shine", 0, 1, 0.05],
                ["bgScale", "Pattern scale", 1, 3, 1],
              ] as [keyof Config, string, number, number, number][]
            ).map(([key, label, min, max, step]) => (
              <label key={key} className={styles.sliderRow}>
                <span>{label}</span>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={config[key] as number}
                  onChange={(event) =>
                    update({ [key]: Number(event.target.value) } as Partial<Config>)
                  }
                />
              </label>
            ))}
            <label className={styles.sliderRow}>
              <span>Dark glass</span>
              <input
                type="checkbox"
                checked={config.glassDark}
                onChange={(event) => update({ glassDark: event.target.checked })}
              />
            </label>
            <button
              type="button"
              className={styles.option}
              onClick={() => setConfig(DEFAULT_CONFIG)}>
              Reset to quilted pink
            </button>
          </div>
        ) : null}
      </aside>

      <FavoritesFooter />
    </div>
  );
}
