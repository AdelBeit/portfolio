import Head from "next/head";
import type { CSSProperties, ReactNode } from "react";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../data/portfolio.data";
import { FavoritesFooter, StylePager } from "./StylePager";
import styles from "../../styles/Style20.module.css";

/* Style 20, photo doodle / second world, Path A.
   Each sheet is one trimmed picture: colour runs off the top and side
   trims and stops at a clean cut along its own lowest row of dark
   things. Below the cut is bare cream paper, where one tiny felt-tip
   person gives something in the picture a second job, beside one short
   handwritten aside. The printed matter of the portfolio sits lower on
   the same paper, clear of the drawing. */

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

function prettyTechName(name: string) {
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
    androidstudio: "Android Studio",
    mui: "MUI",
    tonejs: "Tone.js",
    airtable: "Airtable",
    playwright: "Playwright",
  };
  return names[name] || name.replace(/^\w/, (c) => c.toUpperCase());
}

function Contacts({ label }: { label: string }) {
  return (
    <nav className={styles.contacts} aria-label={label}>
      {contactLinks.map(([text, href]) => (
        <a
          key={text}
          href={href}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noreferrer" }
            : {})}>
          {text}
        </a>
      ))}
    </nav>
  );
}

/* The aside: one short handwritten sentence, set letter by letter so no
   two of the same letter sit quite alike, tilted up to the right, with
   a short pen stroke under it on some sheets. */
function Aside({
  text,
  tilt,
  seed,
  stroke,
  className,
}: {
  text: string;
  tilt: number;
  seed: number;
  stroke?: boolean;
  className?: string;
}) {
  let i = 0;
  return (
    <p
      className={`${styles.aside} ${className ?? ""}`}
      style={{ "--tilt": `${-tilt}deg` } as CSSProperties}>
      <span className={styles.asideWords} aria-hidden="true">
        {text.split(" ").map((word, w) => (
          <span key={w} className={styles.asideWord}>
            {word.split("").map((letter, l) => {
              const n = seed * 31 + i++ * 17;
              const dy = Math.sin(n) * 0.045;
              const rot = Math.sin(n * 1.7) * 2.4;
              return (
                <span
                  key={l}
                  className={styles.asideLetter}
                  style={{
                    transform: `translateY(${dy.toFixed(3)}em) rotate(${rot.toFixed(2)}deg)`,
                  }}>
                  {letter}
                </span>
              );
            })}
          </span>
        ))}
      </span>
      <span className={styles.srOnly}>{text}</span>
      {stroke ? (
        <svg
          className={styles.asideStroke}
          viewBox="0 0 120 10"
          aria-hidden="true">
          <path d="M3 7 Q 58 2 117 5" />
        </svg>
      ) : null}
    </p>
  );
}

/* One tiny person, drawn in one warm-black felt-tip line. The clothes
   are the paper itself; at most one small part is solid, and it changes
   from sheet to sheet. */
type Pose = "reach" | "push" | "sit" | "carry" | "wave" | "hold";
type Solid = "cap" | "shoes" | "hair" | "bag" | "none";

const POSES: Record<Pose, { arms: string; legs: string }> = {
  reach: {
    arms: "M0 -30 L15 -50 M0 -30 L-13 -22",
    legs: "M0 -10 L-8 8 L-10 22 M0 -10 L9 8 L13 22",
  },
  push: {
    arms: "M0 -30 L19 -36 M0 -30 L18 -24",
    legs: "M0 -10 L-14 6 L-20 20 M0 -10 L10 4 L18 16",
  },
  sit: {
    arms: "M0 -30 L14 -18 M0 -30 L-12 -18",
    legs: "M0 -10 L19 -8 L23 8 M0 -10 L13 -2 L25 0",
  },
  carry: {
    arms: "M0 -30 L14 -44 M0 -30 L-14 -42",
    legs: "M0 -10 L-9 8 L-12 22 M0 -10 L11 6 L16 20",
  },
  wave: {
    arms: "M0 -30 L15 -52 M0 -30 L-13 -20",
    legs: "M0 -10 L-9 8 L-11 22 M0 -10 L10 8 L14 22",
  },
  hold: {
    arms: "M0 -30 L16 -40 M0 -30 L-6 -14",
    legs: "M0 -10 L-8 8 L-10 22 M0 -10 L9 8 L13 22",
  },
};

function Person({
  pose,
  solid,
  flip,
}: {
  pose: Pose;
  solid: Solid;
  flip?: boolean;
}) {
  return (
    <g
      className={styles.person}
      transform={flip ? "scale(-1 1)" : undefined}>
      <circle cx="0" cy="-42" r="9.5" className={styles.paperFill} />
      <circle cx="3.4" cy="-43" r="1.15" className={styles.solidFill} />
      {solid === "hair" ? (
        <path d="M-9.5 -44 A9.5 9.5 0 0 1 9.5 -44 L9.5 -47 A9.5 9.5 0 0 0 -9.5 -47 Z" className={styles.solidFill} />
      ) : solid === "cap" ? (
        <path d="M-10 -46 A10 10 0 0 1 10 -46 L17 -44 L-10 -43 Z" className={styles.solidFill} />
      ) : (
        <path d="M-9 -47 Q0 -54 9 -47" />
      )}
      <path d="M0 -32 L0 -10" />
      <path d={POSES[pose].arms} />
      <path d={POSES[pose].legs} />
      {solid === "shoes" ? (
        <g className={styles.solidFill}>
          <ellipse cx="-11" cy="23" rx="5" ry="2.4" />
          <ellipse cx="15" cy="23" rx="5" ry="2.4" />
        </g>
      ) : null}
      {solid === "bag" ? (
        <path d="M-4 -26 L-17 -8 L-6 -4 L2 -20 Z" className={styles.solidFill} />
      ) : null}
    </g>
  );
}

/* The act: one verb, one prop, and the prop's line starts exactly on
   the picture's cut edge at the top of this drawing. */
type Act =
  | "hose"
  | "cable"
  | "boat"
  | "door"
  | "tile"
  | "swing"
  | "pencil"
  | "circle"
  | "scarf";

function ActFigure({
  act,
  pose,
  solid,
  flip,
}: {
  act: Act;
  pose: Pose;
  solid: Solid;
  flip?: boolean;
}) {
  const prop: Record<Act, ReactNode> = {
    hose: (
      <g>
        <path d="M120 2 C 96 44, 150 66, 128 104 C 116 124, 132 138, 142 150" />
        <path d="M142 150 L156 128" />
        <path d="M160 118 l10 -16 M150 112 l4 -19 M170 126 l16 -10" />
        <circle cx="178" cy="96" r="1.8" className={styles.solidFill} />
        <circle cx="158" cy="86" r="1.8" className={styles.solidFill} />
        <circle cx="192" cy="110" r="1.8" className={styles.solidFill} />
      </g>
    ),
    cable: (
      <g>
        <path d="M120 2 C 104 40, 142 58, 126 92 C 116 114, 130 128, 138 140" />
        <rect x="130" y="138" width="17" height="13" rx="3" className={styles.paperFill} />
        <path d="M135 151 v9 M143 151 v9" />
      </g>
    ),
    boat: (
      <g>
        <path d="M120 2 L120 96" />
        <path d="M74 132 L166 132 L146 158 L94 158 Z" className={styles.paperFill} />
        <path d="M120 96 L120 132 M120 96 L152 132 M120 96 L88 132" />
      </g>
    ),
    door: (
      <g>
        <path d="M84 2 L156 2 L166 96 L94 96 Z" className={styles.paperFill} />
        <circle cx="150" cy="52" r="2.4" className={styles.solidFill} />
        <path d="M104 96 L128 168" />
      </g>
    ),
    tile: (
      <g>
        <g transform="rotate(-7 120 62)">
          <rect x="66" y="4" width="108" height="108" rx="10" className={styles.paperFill} />
          <text x="120" y="92" textAnchor="middle" className={styles.tileLetter}>
            Q
          </text>
          <text x="158" y="104" textAnchor="middle" className={styles.tileScore}>
            10
          </text>
        </g>
        <path d="M96 118 L122 160" />
      </g>
    ),
    swing: (
      <g>
        <path d="M88 2 L104 140 M152 2 L136 140" />
        <path d="M92 142 L148 142" />
      </g>
    ),
    pencil: (
      <g>
        <path d="M96 2 L150 128 L136 138 L82 12 Z" className={styles.paperFill} />
        <path d="M150 128 L162 146 L136 138 M88 22 L102 14" />
        <rect x="128" y="150" width="52" height="52" rx="5" className={styles.paperFill} />
        <path d="M140 178 l10 11 l20 -24" />
      </g>
    ),
    circle: (
      <g>
        <path d="M120 2 C 84 30, 76 62, 92 92" strokeDasharray="2 8" />
        <circle cx="120" cy="112" r="27" className={styles.paperFill} />
        <circle cx="120" cy="112" r="4" />
      </g>
    ),
    scarf: (
      <g>
        <path d="M120 2 C 104 36, 138 54, 124 88 C 114 112, 128 126, 142 140 L176 168 L164 182 L128 152 C 108 134, 100 112, 110 88 C 120 64, 96 40, 104 8" className={styles.paperFill} />
        <path d="M116 34 h12 M112 66 h12 M120 100 h12 M140 140 l9 8 M158 158 l9 8" />
      </g>
    ),
  };
  return (
    <svg
      className={styles.actFigure}
      viewBox="0 0 240 252"
      aria-hidden="true"
      focusable="false">
      <g className={styles.pen}>{prop[act]}</g>
      <g transform={`translate(120 ${act === "swing" ? 150 : 196})`}>
        <Person pose={pose} solid={solid} flip={flip} />
      </g>
    </svg>
  );
}

/* Colour pictures for the sheets with no screenshot of their own: a
   place seen from a viewpoint, colour across the top, and one row of
   dark, uneven things across the bottom that the cut will follow.
   Shade goes near-black; nothing is framed and no word is drawn in. */
function Scene({ variant }: { variant: string }) {
  const id = `s20-${variant}`;
  const row = (shapes: ReactNode, fill: string) => (
    <g fill={fill}>
      <rect x="0" y="612" width="1440" height="148" />
      {shapes}
    </g>
  );
  const scenes: Record<string, ReactNode> = {
    hero: (
      <>
        <rect width="1440" height="760" fill={`url(#${id})`} />
        <circle cx="1148" cy="196" r="86" fill="#e8c98f" opacity="0.85" />
        <path d="M0 470 Q360 386 760 448 T1440 428 V760 H0 Z" fill="#5d6b57" />
        {row(
          <>
            {[0, 210, 430, 660, 900, 1130].map((x, i) => (
              <g key={x}>
                <rect x={x} y={512 + (i % 3) * 26} width="240" height="248" />
                <path d={`M${x - 18} ${512 + (i % 3) * 26} L${x + 120} ${438 + (i % 3) * 26} L${x + 258} ${512 + (i % 3) * 26} Z`} />
                <rect x={x + 158} y={416 + (i % 3) * 26} width="26" height="74" />
              </g>
            ))}
            <path d="M742 470 v-96 M706 398 h72 M718 374 h48" stroke="#241a10" strokeWidth="9" />
          </>,
          "#241a10",
        )}
        <g fill="#e9c46a" opacity="0.9">
          {[70, 300, 540, 790, 1010, 1240].map((x, i) => (
            <rect key={x} x={x} y={580 + (i % 2) * 44} width="26" height="36" />
          ))}
        </g>
      </>
    ),
    shelter: (
      <>
        <rect width="1440" height="760" fill={`url(#${id})`} />
        <circle cx="268" cy="172" r="70" fill="#f0d9a8" opacity="0.9" />
        <path d="M0 500 Q480 420 960 478 T1440 462 V760 H0 Z" fill="#7a7a52" />
        {row(
          <>
            {[40, 300, 560, 820, 1080].map((x, i) => (
              <g key={x}>
                <path d={`M${x} 760 V${548 + (i % 2) * 30} A95 95 0 0 1 ${x + 190} ${548 + (i % 2) * 30} V760 Z`} />
              </g>
            ))}
          </>,
          "#20160e",
        )}
        <g fill="#e9c46a" opacity="0.85">
          {[120, 380, 640, 900, 1160].map((x) => (
            <rect key={x} x={x} y="596" width="24" height="34" rx="12" />
          ))}
        </g>
      </>
    ),
    scrabble: (
      <>
        <rect width="1440" height="760" fill={`url(#${id})`} />
        <circle cx="1206" cy="158" r="62" fill="#e8dcc0" opacity="0.8" />
        <path d="M0 520 Q720 452 1440 516 V760 H0 Z" fill="#4c5b43" />
        {row(
          <>
            {[30, 268, 506, 744, 982, 1220].map((x, i) => (
              <rect
                key={x}
                x={x}
                y={486 + (i % 3) * 34}
                width="196"
                height="274"
                rx="16"
                transform={`rotate(${i % 2 ? 2.4 : -2} ${x + 98} 620)`}
              />
            ))}
          </>,
          "#1e1a12",
        )}
      </>
    ),
    audio: (
      <>
        <rect width="1440" height="760" fill={`url(#${id})`} />
        <circle cx="300" cy="168" r="58" fill="#e6d7b8" opacity="0.85" />
        <path d="M0 512 Q720 438 1440 506 V760 H0 Z" fill="#54455e" />
        {row(
          <>
            {Array.from({ length: 15 }, (_, i) => (
              <rect
                key={i}
                x={18 + i * 96}
                y={452 + ((i * 37) % 92)}
                width="72"
                height="308"
                rx="8"
              />
            ))}
          </>,
          "#1b1420",
        )}
        <g fill="#c9a86a" opacity="0.8">
          {Array.from({ length: 15 }, (_, i) => (
            <rect key={i} x={38 + i * 96} y={492 + ((i * 37) % 92)} width="32" height="7" />
          ))}
        </g>
      </>
    ),
    autofill: (
      <>
        <rect width="1440" height="760" fill={`url(#${id})`} />
        <circle cx="1150" cy="180" r="66" fill="#dfe4d8" opacity="0.75" />
        <path d="M0 516 Q720 448 1440 510 V760 H0 Z" fill="#5f7268" />
        {row(
          <>
            {[70, 360, 650, 940, 1230].map((x, i) => (
              <g key={x}>
                <rect x={x} y={500 + (i % 2) * 36} width="170" height="260" rx="14" />
                <rect x={x + 24} y={540 + (i % 2) * 36} width="122" height="20" rx="10" fill="#8fa398" />
              </g>
            ))}
          </>,
          "#161c18",
        )}
      </>
    ),
    ether: (
      <>
        <rect width="1440" height="760" fill={`url(#${id})`} />
        <g fill="#d8c9a3">
          {Array.from({ length: 26 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 173) % 1440}
              cy={60 + ((i * 97) % 300)}
              r={i % 5 === 0 ? 5 : 2.6}
              opacity="0.8"
            />
          ))}
        </g>
        <path d="M0 540 Q720 470 1440 534 V760 H0 Z" fill="#2c3548" />
        {row(
          <>
            {[120, 340, 560, 780, 1000, 1220].map((x, i) => (
              <circle key={x} cx={x} cy={560 + (i % 3) * 36} r={86 - (i % 3) * 12} />
            ))}
          </>,
          "#12141c",
        )}
      </>
    ),
    bord: (
      <>
        <rect width="1440" height="760" fill={`url(#${id})`} />
        <circle cx="720" cy="206" r="74" fill="#e3c188" opacity="0.8" />
        <path d="M0 524 Q720 456 1440 518 V760 H0 Z" fill="#5e4038" />
        {row(
          <>
            {[24, 264, 504, 744, 984, 1224].map((x, i) => (
              <g key={x}>
                <rect x={x} y={496 + (i % 2) * 32} width="200" height="264" rx="10" />
                <rect x={x + 26} y={540 + (i % 2) * 32} width="148" height="96" rx="6" fill="#7d5a48" />
              </g>
            ))}
          </>,
          "#1d110d",
        )}
      </>
    ),
  };
  const skies: Record<string, [string, string, string]> = {
    hero: ["#33566e", "#8a7a5c", "#d9a05f"],
    shelter: ["#7d97a3", "#c2b280", "#e0c184"],
    scrabble: ["#3d5a50", "#7d8a5c", "#c9b478"],
    audio: ["#3a3350", "#6e5570", "#b98a6e"],
    autofill: ["#6e8a94", "#a8b39a", "#d8c9a0"],
    ether: ["#1c2438", "#2e3a54", "#54627e"],
    bord: ["#4a2e35", "#7d4f42", "#c98d5f"],
  };
  const [top, mid, low] = skies[variant] ?? skies.hero;
  return (
    <svg
      className={styles.scene}
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.58" stopColor={mid} />
          <stop offset="1" stopColor={low} />
        </linearGradient>
      </defs>
      {scenes[variant] ?? scenes.hero}
    </svg>
  );
}

type SheetMeta = {
  clip: string;
  fibre: string;
  figX: number;
  figY: number;
  act: Act;
  pose: Pose;
  solid: Solid;
  flip?: boolean;
  aside: string;
  tilt: number;
  stroke?: boolean;
  asideSide: "left" | "right";
  textSide: "left" | "right" | "mid";
};

/* A set, not a template: the cut's form, the person's third, the solid
   part, the aside's rise and the text's side all change sheet to sheet.
   What holds is the paper, the pen, the hand and the person's scale. */
const HERO: SheetMeta = {
  clip: "clipContourA",
  fibre: "fibre0",
  figX: 68,
  figY: 0.905,
  act: "hose",
  pose: "reach",
  solid: "cap",
  aside: "Watered the rooftops, carefully .",
  tilt: 4,
  stroke: true,
  asideSide: "left",
  textSide: "left",
};

const SHEETS: SheetMeta[] = [
  {
    clip: "clipLevelA",
    fibre: "fibre1",
    figX: 34,
    figY: 0.93,
    act: "cable",
    pose: "hold",
    solid: "shoes",
    aside: "Sound check, from down here .",
    tilt: 6,
    asideSide: "right",
    textSide: "right",
  },
  {
    clip: "clipContourB",
    fibre: "fibre2",
    figX: 64,
    figY: 0.915,
    act: "boat",
    pose: "carry",
    solid: "none",
    aside: "Folded Tuesday into a boat .",
    tilt: 0.5,
    stroke: true,
    asideSide: "left",
    textSide: "left",
  },
  {
    clip: "clipContourC",
    fibre: "fibre3",
    figX: 42,
    figY: 0.925,
    act: "door",
    pose: "push",
    solid: "hair",
    aside: "Held the door, from below .",
    tilt: 11,
    asideSide: "right",
    textSide: "mid",
  },
  {
    clip: "clipLevelB",
    fibre: "fibre0",
    figX: 58,
    figY: 0.94,
    act: "tile",
    pose: "push",
    solid: "bag",
    flip: true,
    aside: "The Q needed a push .",
    tilt: 3,
    stroke: true,
    asideSide: "right",
    textSide: "left",
  },
  {
    clip: "clipContourA",
    fibre: "fibre1",
    figX: 38,
    figY: 0.945,
    act: "swing",
    pose: "sit",
    solid: "shoes",
    aside: "The bookmark makes a swing .",
    tilt: 7,
    asideSide: "right",
    textSide: "right",
  },
  {
    clip: "clipContourB",
    fibre: "fibre2",
    figX: 70,
    figY: 0.895,
    act: "pencil",
    pose: "reach",
    solid: "cap",
    aside: "Ticked it from the paper .",
    tilt: 14,
    asideSide: "left",
    textSide: "left",
  },
  {
    clip: "clipLevelA",
    fibre: "fibre3",
    figX: 48,
    figY: 0.945,
    act: "circle",
    pose: "reach",
    solid: "none",
    aside: "One got away, briefly .",
    tilt: 2,
    stroke: true,
    asideSide: "right",
    textSide: "mid",
  },
  {
    clip: "clipContourC",
    fibre: "fibre0",
    figX: 62,
    figY: 0.885,
    act: "scarf",
    pose: "wave",
    solid: "hair",
    aside: "Wore the trailer as a scarf .",
    tilt: 18,
    asideSide: "left",
    textSide: "right",
  },
];

const SCENE_BY_INDEX = [
  "",
  "",
  "shelter",
  "scrabble",
  "audio",
  "autofill",
  "ether",
  "bord",
];

function Sheet({
  meta,
  seed,
  picture,
  children,
}: {
  meta: SheetMeta;
  seed: number;
  picture: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      className={`${styles.sheet} ${styles[meta.fibre]}`}
      style={
        {
          "--fig-x": `${meta.figX}%`,
          "--fig-y": meta.figY,
        } as CSSProperties
      }>
      <div className={`${styles.picture} ${styles[meta.clip]}`}>{picture}</div>
      <div className={styles.drawing} aria-hidden="true">
        <ActFigure
          act={meta.act}
          pose={meta.pose}
          solid={meta.solid}
          flip={meta.flip}
        />
      </div>
      <Aside
        text={meta.aside}
        tilt={meta.tilt}
        seed={seed}
        stroke={meta.stroke}
        className={
          meta.asideSide === "right" ? styles.asideRight : styles.asideLeft
        }
      />
      <div
        className={`${styles.sheetText} ${
          meta.textSide === "right"
            ? styles.textRight
            : meta.textSide === "mid"
              ? styles.textMid
              : styles.textLeft
        }`}>
        {children}
      </div>
    </div>
  );
}

export function Style20() {
  const intro = `${LANDING.CONTENT} ${LANDING.KEYWORDS.join(", ")}.`;
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 20: Photo doodle`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=The+Girl+Next+Door&display=swap"
          rel="stylesheet"
        />
      </Head>
      <main className={styles.page}>
        <header>
          <Sheet meta={HERO} seed={3} picture={<Scene variant="hero" />}>
            <p className={styles.role}>{LANDING.ROLE}</p>
            <h1 className={styles.name}>
              {LANDING.NAME.split(" ").map((word) => (
                <span key={word}>{word}</span>
              ))}
            </h1>
            <p className={styles.intro}>{intro}</p>
            <p className={styles.body}>{LANDING.EXTRAS}</p>
            <Contacts label="Contact links" />
          </Sheet>
        </header>

        <section aria-labelledby="s20-work">
          <div className={`${styles.sectionHead} ${styles.fibre1}`}>
            <h2 id="s20-work">Work</h2>
            <p>
              {PRODUCTS.length} sheets, each trimmed along its own lowest
              row.
            </p>
          </div>
          {PRODUCTS.map((product, index) => {
            const thumb =
              "THUMBNAIL" in product.LINKS
                ? product.LINKS.THUMBNAIL
                : undefined;
            const links = [
              ["Live", product.LINKS.LINK],
              ["Code", product.LINKS.CODE],
              ["Video", product.LINKS.VIDEO],
            ].filter(([, href]) => href) as [string, string][];
            return (
              <article key={product.TITLE}>
                <Sheet
                  meta={SHEETS[index]}
                  seed={11 + index * 7}
                  picture={
                    thumb ? (
                      <div className={styles.photoWrap}>
                        <img
                          className={styles.photo}
                          src={thumb}
                          alt={`${product.TITLE} preview`}
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <Scene variant={SCENE_BY_INDEX[index]} />
                    )
                  }>
                  <p className={styles.sheetCount}>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(PRODUCTS.length).padStart(2, "0")}
                  </p>
                  <h3 className={styles.projectTitle}>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph} className={styles.body}>
                      {paragraph}
                    </p>
                  ))}
                  <p className={styles.stack}>
                    Built with{" "}
                    {product.STACK.map(prettyTechName).join(", ")}.
                  </p>
                  <div className={styles.projectLinks}>
                    {links.map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer">
                        {label}
                      </a>
                    ))}
                  </div>
                </Sheet>
              </article>
            );
          })}
        </section>

        <section aria-labelledby="s20-about" className={`${styles.paperSection} ${styles.fibre2}`}>
          <div className={styles.sectionHead}>
            <h2 id="s20-about">About</h2>
            <p>Three tellings, on bare paper.</p>
          </div>
          <div className={styles.aboutGrid}>
            {[
              ["Me, talking", ABOUT.CONTENT1],
              ["Other people, talking", ABOUT.CONTENT2],
              ["Not at work", ABOUT.CONTENT3],
            ].map(([title, body], i) => (
              <article
                key={title}
                className={`${styles.aboutEntry} ${styles[`about${i}`]}`}>
                <h3>{title}</h3>
                {body.split("\n\n").map((paragraph) => (
                  <p key={paragraph} className={styles.body}>
                    {paragraph.trim()}
                  </p>
                ))}
              </article>
            ))}
          </div>
          <div className={styles.education}>
            <p className={styles.role}>Education</p>
            <p className={styles.educationTitle}>{EDUCATION.TITLE}</p>
            <p className={styles.body}>{EDUCATION.DEGREE}</p>
          </div>
        </section>

        <section aria-labelledby="s20-tools" className={`${styles.paperSection} ${styles.fibre3}`}>
          <div className={styles.sectionHead}>
            <h2 id="s20-tools">Tools</h2>
            <p>{TECHSTACK.ICONS.length} of them, in no hurry.</p>
          </div>
          <p className={styles.toolList}>
            {TECHSTACK.ICONS.map(prettyTechName).join(" · ")}
          </p>
        </section>

        <section aria-labelledby="s20-writing" className={`${styles.paperSection} ${styles.fibre0}`}>
          <div className={styles.sectionHead}>
            <h2 id="s20-writing">Writing</h2>
            <p>{BLOGPOSTS.length} pieces, sent out.</p>
          </div>
          <div className={styles.writingList}>
            {BLOGPOSTS.map((post) => (
              <a
                key={post.LINK}
                href={post.LINK}
                target="_blank"
                rel="noreferrer">
                {post.TITLE}
              </a>
            ))}
          </div>
        </section>

        <footer className={styles.colophon}>
          <p>
            <strong>{LANDING.NAME}</strong>, {LANDING.ROLE}. The picture
            stops; the paper goes on.
          </p>
          <Contacts label="Contact links" />
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={20} />
    </>
  );
}
