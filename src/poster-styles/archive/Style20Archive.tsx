import Head from "next/head";
import type { ReactNode } from "react";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../../data/portfolio.data";
import { FavoritesFooter, StylePager } from "../StylePager";
import styles from "../../../styles/archive/Style20Archive.module.css";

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

/* ---- the tiny felt-tip builder: one person, many second jobs ---- */
type Pose = "climb" | "push" | "carry" | "sit" | "reach" | "wave" | "sleep" | "pull";

function Builder({ pose = "wave", flip = false }: { pose?: Pose; flip?: boolean }) {
  const arms: Record<Pose, ReactNode> = {
    climb: <path d="M0 -34 L14 -52 M0 -34 L-12 -18" />,
    push: <path d="M0 -34 L20 -40 M0 -34 L19 -28" />,
    carry: <path d="M0 -34 L16 -48 M0 -34 L-15 -46" />,
    sit: <path d="M0 -34 L16 -22 M0 -34 L-10 -20" />,
    reach: <path d="M0 -34 L18 -54 M0 -34 L-13 -26" />,
    wave: <path d="M0 -34 L16 -56 M0 -34 L-14 -24" />,
    sleep: <path d="M0 -34 L14 -26 M0 -34 L-12 -28" />,
    pull: <path d="M0 -34 L-20 -44 M0 -34 L-19 -32" />,
  };
  const legs: Record<Pose, ReactNode> = {
    climb: <path d="M0 -12 L13 2 L13 16 M0 -12 L-11 4 L-4 18" />,
    push: <path d="M0 -12 L-14 6 L-20 20 M0 -12 L10 4 L18 16" />,
    carry: <path d="M0 -12 L-9 8 L-12 22 M0 -12 L11 6 L16 20" />,
    sit: <path d="M0 -12 L20 -10 L24 6 M0 -12 L14 -4 L26 -2" />,
    reach: <path d="M0 -12 L-8 8 L-10 22 M0 -12 L9 8 L13 22" />,
    wave: <path d="M0 -12 L-9 8 L-11 22 M0 -12 L10 8 L14 22" />,
    sleep: <path d="M0 -12 L18 -6 L30 -8 M0 -12 L16 0 L28 2" />,
    pull: <path d="M0 -12 L14 4 L24 12 M0 -12 L8 10 L6 24" />,
  };
  return (
    <g
      className={styles.builder}
      transform={flip ? "scale(-1 1)" : undefined}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round">
      <circle cx="0" cy="-46" r="10" fill="#f6efdd" />
      <path d="M-10 -50 Q0 -60 10 -50" />
      <path d="M0 -36 L0 -12" />
      {arms[pose]}
      {legs[pose]}
    </g>
  );
}

/* ---- hero colour scene: drawn, cropped by one clean cut ---- */
function HeroScene() {
  return (
    <svg viewBox="0 0 1200 540" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={styles.sceneSvg}>
      <defs>
        <linearGradient id="s20sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2e7f96" />
          <stop offset="0.55" stopColor="#7fb8a4" />
          <stop offset="1" stopColor="#e8c98a" />
        </linearGradient>
      </defs>
      <rect width="1200" height="540" fill="url(#s20sky)" />
      <circle cx="965" cy="128" r="74" fill="#e9a13b" />
      <circle cx="965" cy="128" r="98" fill="#e9a13b" opacity="0.25" />
      <g fill="#f4ead2" opacity="0.9">
        <ellipse cx="210" cy="110" rx="120" ry="26" />
        <ellipse cx="300" cy="92" rx="80" ry="22" />
        <ellipse cx="640" cy="76" rx="100" ry="20" />
      </g>
      <path d="M0 330 Q220 240 460 316 T1200 300 V540 H0 Z" fill="#4d7c5f" />
      <path d="M0 400 Q300 320 620 392 T1200 384 V540 H0 Z" fill="#33573f" />
      {/* rooftops: lowest row, all bottoms on the cut */}
      <g>
        <rect x="0" y="420" width="170" height="120" fill="#b5533c" />
        <path d="M-10 420 L85 366 L180 420 Z" fill="#7c3524" />
        <rect x="170" y="448" width="150" height="92" fill="#d98e4a" />
        <path d="M160 448 L245 398 L330 448 Z" fill="#8a4b2a" />
        <rect x="820" y="436" width="180" height="104" fill="#c96f4a" />
        <path d="M808 436 L910 380 L1012 436 Z" fill="#7c3524" />
        <rect x="1000" y="460" width="200" height="80" fill="#a44a38" />
        <path d="M990 460 L1100 408 L1210 460 Z" fill="#6e2f20" />
        <rect x="320" y="470" width="130" height="70" fill="#e0aa5e" />
        <path d="M312 470 L385 428 L458 470 Z" fill="#8a4b2a" />
        <rect x="700" y="472" width="120" height="68" fill="#b5533c" />
        <path d="M692 472 L760 432 L828 472 Z" fill="#7c3524" />
      </g>
      <g fill="#f7d774">
        {[40, 95, 205, 262, 352, 398, 736, 776, 862, 922, 1044, 1112].map((x, i) => (
          <rect key={x} x={x} y={i % 2 ? 492 : 470} width="22" height="30" rx="2" />
        ))}
      </g>
      {/* the giant bracket, standing among the houses like a structure */}
      <path
        d="M600 150 q-58 10 -58 78 q0 52 -34 66 q34 14 34 66 q0 68 58 78"
        fill="none"
        stroke="#1d2433"
        strokeWidth="34"
        strokeLinecap="round"
      />
      <path
        d="M600 150 q-58 10 -58 78 q0 52 -34 66 q34 14 34 66 q0 68 58 78"
        fill="none"
        stroke="#f2e3bd"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.55"
      />
      <g stroke="#274435" strokeWidth="7" strokeLinecap="round">
        <path d="M120 420 v-52 M120 392 l-26 -22 M120 384 l24 -26" />
        <path d="M1076 460 v-46 M1076 436 l-22 -20 M1076 430 l20 -22" />
      </g>
      <circle cx="120" cy="352" r="30" fill="#3f6b4c" />
      <circle cx="1076" cy="398" r="26" fill="#3f6b4c" />
      <g stroke="#1d2433" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7">
        <path d="M430 140 q10 -10 20 0 q10 -10 20 0" />
        <path d="M500 104 q8 -8 16 0 q8 -8 16 0" />
      </g>
    </svg>
  );
}

/* pen continuation below the cut: bracket outline + builder + ladder */
function HeroDoodle() {
  return (
    <svg viewBox="0 0 1200 170" preserveAspectRatio="xMidYMin meet" aria-hidden="true" className={styles.doodleSvg}>
      <g fill="none" strokeLinecap="round">
        <path
          d="M600 4 q-40 6 -40 52 q0 36 -24 46 q24 10 24 46 q0 10 4 16"
          className={styles.penStroke}
          strokeDasharray="1 0"
        />
        <path d="M470 164 L548 18 M512 164 L590 18" className={styles.penStroke} />
        {[140, 112, 84, 56, 30].map((y, i) => (
          <path key={y} d={`M${482 + i * 13} ${y} L${524 + i * 13} ${y}`} className={styles.penStroke} />
        ))}
        <path d="M640 164 h120 M640 164 q60 -14 120 0" className={styles.penStroke} />
        <rect x="676" y="118" width="44" height="46" className={styles.penStroke} fill="#f6efdd" />
        <path d="M698 118 v46 M676 141 h44" className={styles.penStroke} />
        <path d="M60 164 h300 M840 164 h300" className={styles.penStroke} strokeDasharray="2 9" />
      </g>
      <g transform="translate(540 78)">
        <Builder pose="climb" />
      </g>
      <g transform="translate(806 140)">
        <Builder pose="push" flip />
      </g>
    </svg>
  );
}

/* ---- individual drawn colour scenes for projects without prints ---- */
function ProjectScene({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 1200 380",
    preserveAspectRatio: "xMidYMax slice",
    "aria-hidden": true as const,
    className: styles.sceneSvg,
  };
  switch (index) {
    case 0:
      return (
        <svg {...common}>
          <rect width="1200" height="380" fill="#31456e" />
          <circle cx="180" cy="90" r="52" fill="#e9a13b" />
          <path d="M0 300 Q300 220 600 290 T1200 280 V380 H0Z" fill="#22304f" />
          <g fill="#f2e3bd">
            {[140, 320, 520, 740, 950].map((x, i) => (
              <g key={x}>
                <rect x={x} y={120 + (i % 3) * 36} width="10" height="86" rx="4" />
                <ellipse cx={x - 8} cy={206 + (i % 3) * 36} rx="20" ry="14" transform={`rotate(-18 ${x - 8} ${206 + (i % 3) * 36})`} />
              </g>
            ))}
          </g>
          <g fill="#b5533c">
            <rect x="60" y="286" width="120" height="94" />
            <rect x="1020" y="286" width="120" height="94" />
          </g>
          <g fill="#1d2433">
            <circle cx="120" cy="322" r="26" /><circle cx="120" cy="362" r="14" />
            <circle cx="1080" cy="322" r="26" /><circle cx="1080" cy="362" r="14" />
          </g>
        </svg>
      );
    case 1:
      return (
        <svg {...common}>
          <rect width="1200" height="380" fill="#7fb8a4" />
          <path d="M0 320 Q400 260 1200 316 V380 H0Z" fill="#4d7c5f" />
          <g>
            {Array.from({ length: 7 }, (_, c) =>
              Array.from({ length: 3 }, (_, r) => (
                <rect
                  key={`${c}-${r}`}
                  x={190 + c * 118}
                  y={56 + r * 92}
                  width="98"
                  height="76"
                  rx="6"
                  fill={(c + r) % 5 === 0 ? "#e9a13b" : "#f4ead2"}
                />
              )),
            )}
          </g>
          <path d="M160 40 h880" stroke="#b5533c" strokeWidth="16" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg {...common}>
          <rect width="1200" height="380" fill="#a8c8b8" />
          <circle cx="1040" cy="80" r="48" fill="#e9a13b" />
          <path d="M0 330 Q600 280 1200 330 V380 H0Z" fill="#5d8a68" />
          {[
            [80, "#b5533c"], [330, "#d98e4a"], [580, "#c96f4a"], [830, "#a44a38"],
          ].map(([x, fill]) => (
            <g key={String(x)}>
              <rect x={Number(x)} y="238" width="210" height="142" fill={String(fill)} />
              <path d={`M${Number(x) - 14} 238 L${Number(x) + 105} 162 L${Number(x) + 224} 238Z`} fill="#6e2f20" />
              <rect x={Number(x) + 82} y="300" width="46" height="80" fill="#f7d774" />
            </g>
          ))}
        </svg>
      );
    case 3:
      return (
        <svg {...common}>
          <rect width="1200" height="380" fill="#e8c98a" />
          <path d="M0 330 Q600 286 1200 330 V380 H0Z" fill="#c98d4a" />
          {[
            [110, "S", -6], [300, "C", 4], [490, "R", -3], [680, "A", 5], [870, "B", -5],
          ].map(([x, letter, rot]) => (
            <g key={String(letter)} transform={`rotate(${rot} ${Number(x) + 80} 250)`}>
              <rect x={Number(x)} y="170" width="160" height="160" rx="14" fill="#f4ead2" stroke="#8a4b2a" strokeWidth="6" />
              <text x={Number(x) + 80} y="292" textAnchor="middle" fontSize="110" fontWeight="800" fill="#31456e" fontFamily="Archivo, sans-serif">
                {letter}
              </text>
              <text x={Number(x) + 132} y="322" textAnchor="middle" fontSize="30" fill="#8a4b2a" fontFamily="Archivo, sans-serif">
                {String(letter) === "A" ? "1" : "3"}
              </text>
            </g>
          ))}
        </svg>
      );
    case 4:
      return (
        <svg {...common}>
          <rect width="1200" height="380" fill="#31456e" />
          <circle cx="150" cy="84" r="44" fill="#f4ead2" />
          <g fill="#7fb8a4">
            {Array.from({ length: 28 }, (_, i) => {
              const h = 60 + Math.abs(Math.sin(i * 1.7)) * 190;
              return <rect key={i} x={70 + i * 39} y={380 - h} width="22" height={h} rx="9" />;
            })}
          </g>
          <path d="M880 96 q90 -34 180 0 v150 q-90 -34 -180 0Z" fill="#f4ead2" />
          <path d="M970 78 v150" stroke="#b5533c" strokeWidth="8" />
        </svg>
      );
    case 5:
      return (
        <svg {...common}>
          <rect width="1200" height="380" fill="#8fb4c7" />
          <path d="M0 336 Q600 300 1200 336 V380 H0Z" fill="#4d7c8a" />
          <rect x="300" y="46" width="600" height="334" fill="#f4ead2" />
          <rect x="300" y="46" width="600" height="52" fill="#31456e" />
          {[140, 216, 292].map((y) => (
            <g key={y}>
              <rect x="348" y={y} width="340" height="44" rx="6" fill="#fff" stroke="#b9c4c9" strokeWidth="4" />
              <rect x="724" y={y} width="44" height="44" rx="6" fill="#fff" stroke="#31456e" strokeWidth="5" />
              <path d={`M732 ${y + 24} l10 10 l18 -22`} fill="none" stroke="#b3382c" strokeWidth="7" strokeLinecap="round" />
            </g>
          ))}
          <path d="M930 250 l0 96 l26 -24 l16 40 l20 -8 l-16 -38 l34 0Z" fill="#1d2433" />
        </svg>
      );
    case 6:
      return (
        <svg {...common}>
          <rect width="1200" height="380" fill="#2e4a5e" />
          <path d="M0 344 Q600 306 1200 344 V380 H0Z" fill="#1d3342" />
          <g fill="#e9a13b">
            <circle cx="180" cy="110" r="34" /><circle cx="1020" cy="90" r="26" /><circle cx="860" cy="200" r="20" />
          </g>
          <g fill="#7fb8a4">
            <rect x="330" y="80" width="72" height="72" rx="14" transform="rotate(14 366 116)" />
            <rect x="620" y="150" width="60" height="60" rx="12" transform="rotate(-12 650 180)" />
          </g>
          <path d="M520 70 l26 52 l58 8 l-42 40 l10 58 l-52 -28 l-52 28 l10 -58 l-42 -40 l58 -8Z" fill="#f2e3bd" />
          <path d="M140 250 q60 -40 120 0 q60 40 120 0" fill="none" stroke="#f4ead2" strokeWidth="8" strokeLinecap="round" />
          <path d="M780 300 q60 -40 120 0 q60 40 120 0" fill="none" stroke="#b5533c" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect width="1200" height="380" fill="#3a2e4f" />
          <rect x="180" y="60" width="840" height="320" fill="#1d2433" />
          <rect x="180" y="60" width="840" height="64" fill="#b5533c" />
          <g fill="#f7d774">
            {Array.from({ length: 14 }, (_, i) => (
              <circle key={i} cx={216 + i * 60} cy="92" r="11" />
            ))}
          </g>
          <path d="M540 190 l170 84 l-170 84Z" fill="#f4ead2" />
          <g fill="#f4ead2">
            {Array.from({ length: 10 }, (_, i) => (
              <rect key={i} x={60} y={40 + i * 36} width="52" height="22" rx="4" />
            ))}
            {Array.from({ length: 10 }, (_, i) => (
              <rect key={i} x={1088} y={40 + i * 36} width="52" height="22" rx="4" />
            ))}
          </g>
        </svg>
      );
  }
}

/* doodle under each strip: second job for one object from the scene */
const projectDoodles: { pose: Pose; aside: string; object: ReactNode }[] = [
  {
    pose: "sit",
    aside: "the note makes a fine fishing rod, actually",
    object: (
      <g fill="none" className={styles.penStroke}>
        <path d="M96 30 L170 -58" />
        <ellipse cx="88" cy="36" rx="17" ry="11" transform="rotate(-18 88 36)" fill="#f6efdd" />
        <path d="M170 -58 v64 q0 14 -14 12" strokeDasharray="3 6" />
        <path d="M-30 58 q30 -12 60 0 q30 12 60 0 q30 -12 60 0" />
      </g>
    ),
  },
  {
    pose: "climb",
    aside: "tuesdays are the good stairs",
    object: (
      <g fill="none" className={styles.penStroke}>
        <rect x="52" y="18" width="66" height="42" fill="#f6efdd" />
        <rect x="118" y="-24" width="66" height="42" fill="#f6efdd" />
        <rect x="184" y="-66" width="66" height="42" fill="#f6efdd" />
        <path d="M70 39 h30 M136 -3 h30 M202 -45 h30" />
      </g>
    ),
  },
  {
    pose: "carry",
    aside: "borrowed a roof. will return it",
    object: (
      <g fill="none" className={styles.penStroke}>
        <path d="M-86 -52 L0 -104 L86 -52" />
        <path d="M-86 -52 h172" strokeDasharray="2 8" />
        <path d="M120 -70 l-8 22 M160 -56 l-8 22 M84 -84 l-8 22" />
      </g>
    ),
  },
  {
    pose: "sit",
    aside: "the A is load-bearing",
    object: (
      <g fill="none" className={styles.penStroke}>
        <path d="M96 58 L168 -84 L240 58 M126 6 h84" />
        <path d="M-40 58 h300" strokeDasharray="2 9" />
      </g>
    ),
  },
  {
    pose: "reach",
    aside: "hanging the washing on the waveform",
    object: (
      <g fill="none" className={styles.penStroke}>
        <path d="M40 -30 q14 -34 28 0 M96 -44 q14 -34 28 0 M152 -30 q14 -34 28 0" />
        <path d="M30 -58 q90 -26 180 0" strokeDasharray="4 6" />
        <path d="M84 -66 v34 h30 v-30 M150 -62 v28 h26 v-24" fill="#f6efdd" />
      </g>
    ),
  },
  {
    pose: "climb",
    aside: "the cursor is a ladder if you believe",
    object: (
      <g fill="none" className={styles.penStroke}>
        <path d="M120 -96 l0 120 l32 -30 l20 50 l24 -10 l-20 -48 l42 0Z" fill="#f6efdd" />
        <path d="M96 -60 h-52 M96 -24 h-52 M96 12 h-52" strokeDasharray="3 7" />
      </g>
    ),
  },
  {
    pose: "pull",
    aside: "catching icons in the bracket net",
    object: (
      <g fill="none" className={styles.penStroke}>
        <path d="M-150 -70 q-30 6 -30 40 q0 28 -18 36 q18 8 18 36 q0 34 30 40" />
        <path d="M-132 -44 l44 22 M-138 -6 l50 4 M-132 34 l44 -18" strokeDasharray="3 6" />
        <circle cx="-70" cy="-52" r="13" fill="#f6efdd" />
        <path d="M-34 -84 l7 14 l15 2 l-11 10 l3 15 l-14 -7 l-13 7 l2 -15 l-11 -10 l15 -2Z" fill="#f6efdd" />
      </g>
    ),
  },
  {
    pose: "sleep",
    aside: "the play button is a tent now",
    object: (
      <g fill="none" className={styles.penStroke}>
        <path d="M70 58 L196 -78 L196 58Z" fill="#f6efdd" />
        <path d="M150 58 L196 -10 L196 58" />
        <path d="M-60 58 h340" strokeDasharray="2 9" />
        <path d="M250 -60 l4 12 l12 2 l-9 8 l2 12 l-11 -6 l-10 6 l2 -12 l-9 -8 l12 -2Z" />
      </g>
    ),
  },
];

function ProjectDoodle({ index }: { index: number }) {
  const d = projectDoodles[index];
  return (
    <figure className={styles.doodleFigure}>
      <svg viewBox="-218 -130 512 210" aria-hidden="true" className={styles.doodleSvg}>
        {d.object}
        <g transform="translate(0 36)">
          <Builder pose={d.pose} flip={index % 2 === 1} />
        </g>
      </svg>
      <figcaption className={styles.aside}>{d.aside}</figcaption>
    </figure>
  );
}

export function Style20Archive() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 20: Photo doodle`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;800&family=Caveat:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.sceneWrap}>
            <HeroScene />
            <p className={styles.sceneCaption}>
              Style 20 · photo doodle · drawn colour scene, cut here
            </p>
          </div>
          <div className={styles.heroDoodleWrap}>
            <HeroDoodle />
            <p className={styles.aside + " " + styles.heroAside}>
              he lives under the picture and fixes things
            </p>
          </div>
          <div className={styles.heroText}>
            <div>
              <p className={styles.role}>{LANDING.ROLE}</p>
              <h1 className={styles.name} aria-label={LANDING.NAME}>
                <span>Adele</span>
                <span>Beitvashahi</span>
              </h1>
              <p className={styles.intro}>
                {LANDING.CONTENT} accessible, fast, secure, and thoughtfully
                written.
              </p>
            </div>
            <div className={styles.heroSide}>
              <p className={styles.extras}>{LANDING.EXTRAS}</p>
              <nav className={styles.contacts} aria-label="Contact links">
                {contactLinks.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer">
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </nav>
              <p className={styles.marginNote}>
                {EDUCATION.TITLE} — {EDUCATION.DEGREE}
              </p>
            </div>
          </div>
          <div className={styles.keywordIndex} aria-label="Engineering qualities">
            <p className={styles.indexLabel}>
              qualities, indexed in pen ({LANDING.KEYWORDS.length})
            </p>
            <ol>
              {LANDING.KEYWORDS.map((keyword, i) => (
                <li key={keyword}>
                  <span>{String(i + 1).padStart(2, "0")}</span> {keyword}
                </li>
              ))}
            </ol>
          </div>
        </header>

        <section aria-labelledby="s20-work" className={styles.section}>
          <div className={styles.sectionHead}>
            <h2 id="s20-work">Pictures, with work underneath</h2>
            <p className={styles.aside}>{PRODUCTS.length} strips, each cut clean</p>
          </div>
          {PRODUCTS.map((product, index) => {
            const thumb =
              "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
            return (
              <article key={product.TITLE} className={styles.project}>
                <figure className={styles.strip}>
                  <div className={styles.sceneWrap}>
                    <ProjectScene index={index} />
                    {thumb ? (
                      <img
                        className={styles.photoPrint}
                        src={thumb}
                        alt={`${product.TITLE} preview`}
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                  <figcaption className={styles.sceneCaption}>
                    {String(index + 1).padStart(2, "0")} ·{" "}
                    {thumb ? "photo print on a drawn strip" : "drawn colour scene"} ·
                    cut along the lowest row
                  </figcaption>
                </figure>
                <div
                  className={
                    styles.projectBody +
                    (index % 2 ? " " + styles.projectBodyFlip : "")
                  }>
                  <ProjectDoodle index={index} />
                  <div className={styles.projectText}>
                    <h3>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p className={styles.stackLine}>
                      <span className={styles.indexLabel}>built with</span>{" "}
                      {product.STACK.map(prettyTechName).join(" · ")}
                    </p>
                    <div className={styles.projectLinks}>
                      {product.LINKS.LINK ? (
                        <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                          Live ↗
                        </a>
                      ) : null}
                      {product.LINKS.CODE ? (
                        <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                          Code ↗
                        </a>
                      ) : null}
                      {product.LINKS.VIDEO ? (
                        <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                          Video ↗
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section aria-labelledby="s20-about" className={styles.section}>
          <div className={styles.sectionHead}>
            <h2 id="s20-about">Travel journal, on bare paper</h2>
            <p className={styles.aside}>no picture above this part. just notes</p>
          </div>
          <div className={styles.journal}>
            {[
              ["Entry one — in my own words", ABOUT.CONTENT1],
              ["Entry two — as others tell it", ABOUT.CONTENT2],
              ["Entry three — off duty", ABOUT.CONTENT3],
            ].map(([title, body]) => (
              <article key={title} className={styles.journalEntry}>
                <h3>{title}</h3>
                {body.split("\n\n").map((paragraph) => (
                  <p key={paragraph}>{paragraph.trim()}</p>
                ))}
              </article>
            ))}
            <aside className={styles.educationStamp}>
              <p className={styles.indexLabel}>education, stamped in</p>
              <strong>{EDUCATION.TITLE}</strong>
              <p>{EDUCATION.DEGREE}</p>
              <svg viewBox="-60 -90 220 160" aria-hidden="true" className={styles.doodleSvg}>
                <g transform="translate(0 40)">
                  <Builder pose="wave" />
                </g>
                <path d="M40 -40 q40 -18 80 0" fill="none" className={styles.penStroke} strokeDasharray="3 7" />
              </svg>
              <p className={styles.aside}>still learning. that is the whole plan</p>
            </aside>
          </div>
        </section>

        <section aria-labelledby="s20-stack" className={styles.section}>
          <div className={styles.sectionHead}>
            <h2 id="s20-stack">Doodled index of tools</h2>
            <p className={styles.aside}>{TECHSTACK.ICONS.length} tools, counted twice</p>
          </div>
          <ol className={styles.stackIndex}>
            {TECHSTACK.ICONS.map((tech, i) => (
              <li key={tech}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {prettyTechName(tech)}
                {i % 9 === 4 ? <em aria-hidden="true">{"{ }"}</em> : null}
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="s20-blog" className={styles.section}>
          <div className={styles.sectionHead}>
            <h2 id="s20-blog">Postcards sent</h2>
            <p className={styles.aside}>wish you were here (reading)</p>
          </div>
          <div className={styles.postcards}>
            {BLOGPOSTS.map((post, i) => (
              <article key={post.LINK} className={styles.postcard}>
                <div className={styles.postcardStrip} aria-hidden="true">
                  <svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMax slice" className={styles.sceneSvg}>
                    <rect width="600" height="120" fill={i ? "#31456e" : "#7fb8a4"} />
                    <circle cx={i ? 500 : 90} cy="42" r="30" fill="#e9a13b" />
                    <path d="M0 92 Q160 58 320 86 T600 84 V120 H0Z" fill={i ? "#22304f" : "#4d7c5f"} />
                    <path d="M300 26 q-24 4 -24 32 q0 22 -14 28 q14 6 14 28" fill="none" stroke="#1d2433" strokeWidth="13" strokeLinecap="round" />
                  </svg>
                  <span className={styles.stamp} aria-hidden="true">
                    20
                  </span>
                </div>
                <a href={post.LINK} target="_blank" rel="noreferrer" className={styles.postcardTitle}>
                  {post.TITLE} ↗
                </a>
                <p className={styles.aside}>
                  {i ? "p.s. fork it, it is yours" : "p.s. preferences, persisted"}
                </p>
              </article>
            ))}
          </div>
        </section>

        <footer className={styles.colophon}>
          <div className={styles.sceneWrap}>
            <svg viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={styles.sceneSvg}>
              <rect width="1200" height="200" fill="#2e7f96" />
              <circle cx="1040" cy="62" r="42" fill="#e9a13b" />
              <path d="M0 150 Q300 96 620 142 T1200 138 V200 H0Z" fill="#33573f" />
              <path d="M600 40 q-34 6 -34 46 q0 30 -20 40 q20 10 20 40 q0 24 20 34" fill="none" stroke="#1d2433" strokeWidth="20" strokeLinecap="round" />
            </svg>
          </div>
          <div className={styles.colophonText}>
            <p>
              <strong>{LANDING.NAME}</strong> · {LANDING.ROLE}. The picture ends;
              the work underneath continues.
            </p>
            <nav className={styles.contacts} aria-label="Contact links">
              {contactLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer">
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={20} archive />
    </>
  );
}
