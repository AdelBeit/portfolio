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
import styles from "../../../styles/archive/Style04Archive.module.css";

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

function prettyTechName(name: string) {
  const names: Record<string, string> = {
    typescript: "TypeScript",
    javascript: "JavaScript",
    nextdotjs: "Next.js",
    react: "React",
    nodedotjs: "Node.js",
    socketdotio: "Socket.IO",
    html5: "HTML5",
    css3: "CSS3",
    github: "GitHub",
    figma: "Figma",
    yarn: "Yarn",
    npm: "npm",
    auth0: "Auth0",
    docker: "Docker",
    netlify: "Netlify",
    vercel: "Vercel",
    amazonaws: "AWS",
    d3dotjs: "D3.js",
    python: "Python",
    svelte: "Svelte",
    express: "Express",
    mysql: "MySQL",
    digitalocean: "DigitalOcean",
    mongodb: "MongoDB",
    git: "Git",
    postgresql: "PostgreSQL",
    microsoftazure: "Azure",
    googlecloud: "Google Cloud",
    heroku: "Heroku",
    pnpm: "pnpm",
    visualstudiocode: "VS Code",
    bootstrap: "Bootstrap",
    gitlab: "GitLab",
    bitbucket: "Bitbucket",
    android: "Android",
    androidstudio: "Android Studio",
    swift: "Swift",
    mui: "MUI",
    jira: "Jira",
    tonejs: "Tone.js",
    playwright: "Playwright",
    airtable: "Airtable",
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/* Deterministic grain-star specks for the hero frame. Sparse on purpose:
   the frame should read as a photograph, not a starfield backdrop. */
const heroSpecks: Array<[number, number, number, number]> = [
  [62, 84, 1.6, 0.75], [148, 210, 1.1, 0.5], [205, 66, 1.3, 0.65],
  [286, 150, 0.9, 0.45], [342, 92, 1.5, 0.7], [418, 188, 1.0, 0.5],
  [472, 58, 1.2, 0.6], [536, 132, 0.9, 0.4], [598, 76, 1.4, 0.65],
  [656, 168, 1.0, 0.45], [712, 52, 1.2, 0.55], [1044, 84, 1.3, 0.6],
  [1112, 158, 1.0, 0.5], [1150, 64, 1.5, 0.7], [96, 318, 1.0, 0.4],
  [238, 288, 1.2, 0.5], [388, 262, 0.9, 0.4], [520, 300, 1.1, 0.45],
  [1088, 286, 1.1, 0.45], [1164, 360, 0.9, 0.4], [44, 428, 1.0, 0.35],
  [168, 398, 0.9, 0.35], [640, 238, 0.9, 0.4], [760, 300, 1.0, 0.4],
];

function RegistrationCross({ x, y }: { x: number; y: number }) {
  return (
    <g className={styles.regCross}>
      <circle cx={x} cy={y} r="11" />
      <path d={`M${x - 18} ${y} H${x + 18} M${x} ${y - 18} V${y + 18}`} />
    </g>
  );
}

function HeroFrameArt() {
  return (
    <svg
      className={styles.heroArt}
      viewBox="0 0 1200 660"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false">
      <defs>
        <radialGradient id="s4-earth" cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#4a463c" />
          <stop offset="42%" stopColor="#2c2a24" />
          <stop offset="78%" stopColor="#171611" />
          <stop offset="100%" stopColor="#0d0c09" />
        </radialGradient>
        <linearGradient id="s4-capsule" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d8d0ba" />
          <stop offset="55%" stopColor="#8f8875" />
          <stop offset="100%" stopColor="#4c483d" />
        </linearGradient>
        <linearGradient id="s4-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141310" />
          <stop offset="70%" stopColor="#0b0a08" />
          <stop offset="100%" stopColor="#080706" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1200" height="660" fill="url(#s4-sky)" />

      {heroSpecks.map(([cx, cy, r, opacity], index) => (
        <circle key={index} cx={cx} cy={cy} r={r} fill="#ece5d3" opacity={opacity} />
      ))}

      {/* Orbital track: dashed ellipse arc with tick marks, drifting slowly. */}
      <g className={styles.orbitTrack}>
        <path
          d="M-60 520 C 260 210, 760 60, 1270 190"
          fill="none"
          stroke="#ece5d3"
          strokeWidth="1.4"
          strokeDasharray="7 9"
          opacity="0.55"
        />
        <path
          d="M-60 548 C 280 252, 780 104, 1270 232"
          fill="none"
          stroke="#c73e1d"
          strokeWidth="1"
          strokeDasharray="2 12"
          opacity="0.7"
        />
      </g>
      <g stroke="#ece5d3" strokeWidth="1.4" opacity="0.65">
        <path d="M212 330 l10 -14" />
        <path d="M470 196 l8 -16" />
        <path d="M742 128 l5 -17" />
        <path d="M1010 142 l-2 -18" />
      </g>

      {/* Earth limb, lower right: shaded disc, cloud-band hatching,
          vermilion atmosphere line along the limb. */}
      <circle cx="1010" cy="1030" r="640" fill="url(#s4-earth)" />
      <g fill="none" stroke="#ece5d3" strokeLinecap="round">
        <path d="M560 560 C 720 486, 940 470, 1140 540" strokeWidth="7" opacity="0.16" />
        <path d="M620 606 C 790 540, 990 528, 1170 592" strokeWidth="5" opacity="0.13" />
        <path d="M700 512 C 830 462, 980 458, 1104 500" strokeWidth="4" opacity="0.2" />
        <path d="M520 614 C 640 566, 800 556, 940 590" strokeWidth="4" opacity="0.1" />
        <path d="M820 470 C 920 444, 1030 448, 1118 478" strokeWidth="3" opacity="0.22" />
        <path d="M660 650 C 820 596, 1010 590, 1180 644" strokeWidth="6" opacity="0.09" />
      </g>
      <g fill="none" stroke="#0d0c09" strokeLinecap="round">
        <path d="M600 584 C 760 516, 960 504, 1150 568" strokeWidth="10" opacity="0.35" />
        <path d="M740 540 C 870 494, 1010 492, 1128 528" strokeWidth="7" opacity="0.3" />
      </g>
      <path
        d="M408 640 A640 640 0 0 1 1206 470"
        fill="none"
        stroke="#c73e1d"
        strokeWidth="2.6"
        opacity="0.95"
      />
      <path
        d="M392 640 A656 656 0 0 1 1218 452"
        fill="none"
        stroke="#ece5d3"
        strokeWidth="1"
        opacity="0.35"
      />

      {/* Capsule on the track, upper right: panel lines, window, antenna,
          docking probe, thruster marks, vermilion marking band. */}
      <g transform="translate(858 168) rotate(24)">
        <path d="M-118 34 L-176 66 M-118 52 L-168 92" stroke="#8f8875" strokeWidth="3" />
        <circle cx="-182" cy="70" r="5" fill="#c73e1d" />
        <circle cx="-174" cy="96" r="4" fill="#ece5d3" opacity="0.8" />
        <path
          d="M-122 8 C-122 -44 -78 -84 -18 -92 L66 -92 C104 -92 128 -64 128 -28 L128 30 C128 62 104 84 66 84 L-40 84 C-92 84 -122 52 -122 8 Z"
          fill="url(#s4-capsule)"
        />
        <path
          d="M-122 8 C-122 -44 -78 -84 -18 -92 L66 -92 C104 -92 128 -64 128 -28 L128 30 C128 62 104 84 66 84 L-40 84 C-92 84 -122 52 -122 8 Z"
          fill="none"
          stroke="#0d0c09"
          strokeWidth="2.4"
        />
        <path d="M-120 -18 H126 M-118 44 H127" stroke="#0d0c09" strokeWidth="1.6" opacity="0.55" />
        <path d="M-58 -90 V82 M14 -92 V84 M78 -88 V80" stroke="#0d0c09" strokeWidth="1.4" opacity="0.45" />
        <rect x="-120" y="14" width="246" height="13" fill="#c73e1d" opacity="0.92" />
        <circle cx="42" cy="-44" r="21" fill="#141310" stroke="#ece5d3" strokeWidth="2.6" />
        <circle cx="42" cy="-44" r="12" fill="#2c2a24" />
        <path d="M34 -52 a11 11 0 0 1 12 -4" fill="none" stroke="#ece5d3" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="-84" cy="-46" r="9" fill="#141310" stroke="#ece5d3" strokeWidth="2" opacity="0.9" />
        <g fill="#141310" opacity="0.75">
          <circle cx="-84" cy="62" r="3.4" />
          <circle cx="-58" cy="62" r="3.4" />
          <circle cx="-32" cy="62" r="3.4" />
          <circle cx="96" cy="-58" r="3.4" />
          <circle cx="96" cy="58" r="3.4" />
        </g>
        <path d="M128 -6 H188 M188 -6 l16 -10 M188 -6 l16 10" stroke="#d8d0ba" strokeWidth="4" fill="none" />
        <circle cx="210" cy="-6" r="6" fill="none" stroke="#d8d0ba" strokeWidth="3" />
        <path d="M-24 -92 L-40 -138 M-40 -138 l-16 -12 M-40 -138 l4 -20" stroke="#d8d0ba" strokeWidth="3" fill="none" />
        <circle cx="-40" cy="-142" r="4.5" fill="#c73e1d" />
        <path d="M-96 84 l-14 26 M-30 84 l-6 28 M44 84 l4 28" stroke="#ece5d3" strokeWidth="2.4" opacity="0.55" />
      </g>

      {/* Small distant satellite, upper left, for scale. */}
      <g transform="translate(300 128) rotate(-14)" opacity="0.85">
        <rect x="-16" y="-11" width="32" height="22" fill="#8f8875" stroke="#0d0c09" strokeWidth="1.6" />
        <rect x="-72" y="-8" width="48" height="16" fill="#3a372e" stroke="#ece5d3" strokeWidth="1" opacity="0.9" />
        <rect x="24" y="-8" width="48" height="16" fill="#3a372e" stroke="#ece5d3" strokeWidth="1" opacity="0.9" />
        <path d="M-60 -8 V8 M-48 -8 V8 M-36 -8 V8 M36 -8 V8 M48 -8 V8 M60 -8 V8" stroke="#ece5d3" strokeWidth="0.8" opacity="0.6" />
        <circle cx="0" cy="0" r="4" fill="#c73e1d" />
      </g>

      <RegistrationCross x={52} y={52} />
      <RegistrationCross x={1148} y={52} />
      <RegistrationCross x={52} y={608} />
    </svg>
  );
}

/* Drawn exposures for frames with no photographic print on file.
   Each is a different photographic subject, drawn in code. */
function DrawnExposure({ index, title }: { index: number; title: string }) {
  const common = (
    <>
      <rect x="0" y="0" width="640" height="400" fill="#100f0c" />
      {heroSpecks.slice(0, 12).map(([cx, cy, r, opacity], i) => (
        <circle key={i} cx={cx * 0.52} cy={cy * 0.58} r={r} fill="#ece5d3" opacity={opacity * 0.8} />
      ))}
    </>
  );

  let scene: ReactNode = null;
  if (index === 2) {
    /* Shelter Donation Manager: docking alignment over a lit grid. */
    scene = (
      <>
        <g stroke="#ece5d3" strokeWidth="1" opacity="0.28">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={`v${i}`} d={`M${40 + i * 70} 400 L${190 + i * 34} 218`} />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${248 + i * 38} H640`} />
          ))}
        </g>
        <circle cx="320" cy="150" r="74" fill="none" stroke="#ece5d3" strokeWidth="2.4" />
        <circle cx="320" cy="150" r="46" fill="none" stroke="#c73e1d" strokeWidth="2" strokeDasharray="6 7" />
        <path d="M320 52 V96 M320 204 V248 M222 150 H266 M374 150 H418" stroke="#ece5d3" strokeWidth="2.4" />
        <circle cx="320" cy="150" r="7" fill="#c73e1d" />
        <g fill="#ece5d3">
          <circle cx="150" cy="316" r="3" opacity="0.8" />
          <circle cx="262" cy="344" r="2.4" opacity="0.6" />
          <circle cx="420" cy="322" r="3" opacity="0.8" />
          <circle cx="512" cy="352" r="2.4" opacity="0.6" />
        </g>
      </>
    );
  } else if (index === 3) {
    /* Scrabble Buddy: star-tracker field with lettered reference stars. */
    scene = (
      <>
        <g stroke="#ece5d3" strokeWidth="1.2" opacity="0.5" fill="none">
          <path d="M96 300 L196 196 L300 238 L392 128 L508 168" />
          <path d="M196 196 L238 316 L392 128" strokeDasharray="4 6" />
        </g>
        {[
          [96, 300, 5], [196, 196, 7], [300, 238, 5], [392, 128, 8], [508, 168, 5], [238, 316, 4],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill="#ece5d3" />
            <circle cx={cx} cy={cy} r={r + 9} fill="none" stroke="#c73e1d" strokeWidth="1.4" opacity="0.85" />
          </g>
        ))}
        <g fill="#ece5d3" fontFamily="IBM Plex Mono, monospace" fontSize="15" opacity="0.85">
          <text x="78" y="336">A</text>
          <text x="186" y="176">B</text>
          <text x="292" y="272">C</text>
          <text x="386" y="104">D</text>
          <text x="502" y="202">E</text>
        </g>
        <path d="M0 372 H640" stroke="#ece5d3" strokeWidth="1" opacity="0.3" />
      </>
    );
  } else if (index === 4) {
    /* Audiobook Generator: signal waveform over a dark horizon. */
    scene = (
      <>
        <circle cx="512" cy="96" r="40" fill="#d8d0ba" opacity="0.92" />
        <circle cx="512" cy="96" r="40" fill="none" stroke="#0d0c09" strokeWidth="2" />
        <g fill="#8f8875" opacity="0.7">
          <circle cx="496" cy="84" r="7" />
          <circle cx="526" cy="108" r="5" />
          <circle cx="506" cy="116" r="4" />
        </g>
        <path
          d="M0 268 L60 268 L84 214 L112 322 L140 240 L168 296 L200 268 L252 268 L278 176 L308 356 L338 268 L392 268 L416 226 L444 312 L472 268 L640 268"
          fill="none"
          stroke="#c73e1d"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M0 268 H640" stroke="#ece5d3" strokeWidth="1" strokeDasharray="3 8" opacity="0.45" />
        <path d="M0 400 L150 318 L300 356 L470 310 L640 352 V400 Z" fill="#1c1a15" />
        <path d="M0 400 L150 318 L300 356 L470 310 L640 352" fill="none" stroke="#ece5d3" strokeWidth="1.6" opacity="0.5" />
      </>
    );
  } else if (index === 5) {
    /* Smart Autofill: orbital pass over a surveyed grid, scan band. */
    scene = (
      <>
        <g stroke="#ece5d3" strokeWidth="1" opacity="0.24">
          {Array.from({ length: 10 }, (_, i) => (
            <path key={`v${i}`} d={`M${i * 71} 0 V400`} />
          ))}
          {Array.from({ length: 7 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${i * 66} H640`} />
          ))}
        </g>
        <rect x="0" y="150" width="640" height="86" fill="#c73e1d" opacity="0.16" />
        <path d="M0 150 H640 M0 236 H640" stroke="#c73e1d" strokeWidth="1.6" opacity="0.8" />
        <path d="M-20 330 C 180 180, 440 90, 660 120" fill="none" stroke="#ece5d3" strokeWidth="2" strokeDasharray="8 8" opacity="0.8" />
        <g transform="translate(430 128) rotate(18)">
          <rect x="-15" y="-10" width="30" height="20" fill="#d8d0ba" stroke="#0d0c09" strokeWidth="1.6" />
          <rect x="-64" y="-7" width="42" height="14" fill="#3a372e" stroke="#ece5d3" strokeWidth="1" />
          <rect x="22" y="-7" width="42" height="14" fill="#3a372e" stroke="#ece5d3" strokeWidth="1" />
          <circle cx="0" cy="0" r="4" fill="#c73e1d" />
        </g>
        <g fill="none" stroke="#ece5d3" strokeWidth="1.6" opacity="0.75">
          <path d="M96 96 h34 M96 96 v34 M544 96 h-34 M544 96 v34 M96 304 h34 M96 304 v-34 M544 304 h-34 M544 304 v-34" />
        </g>
      </>
    );
  } else if (index === 6) {
    /* Icon Ether: drifting particles bouncing inside a frame boundary. */
    scene = (
      <>
        <rect x="52" y="44" width="536" height="312" fill="none" stroke="#ece5d3" strokeWidth="1.4" strokeDasharray="5 7" opacity="0.55" />
        <g stroke="#ece5d3" strokeWidth="1.2" opacity="0.45" fill="none">
          <path d="M110 300 L230 140 L368 250 L500 110" />
          <path d="M230 140 L318 320 L500 110" strokeDasharray="3 6" />
        </g>
        {[
          [110, 300, 13], [230, 140, 17], [368, 250, 12], [500, 110, 15], [318, 320, 10], [452, 292, 9],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill={i % 2 ? "#3a372e" : "#d8d0ba"} stroke="#ece5d3" strokeWidth="1.6" />
            <circle cx={cx} cy={cy} r={3.2} fill="#c73e1d" />
          </g>
        ))}
        <path d="M588 44 v-18 M52 44 v-18" stroke="#c73e1d" strokeWidth="2.4" />
      </>
    );
  } else {
    /* Bord: capsule window view, Earth limb through a porthole. */
    scene = (
      <>
        <circle cx="320" cy="200" r="158" fill="#0a0908" stroke="#8f8875" strokeWidth="14" />
        <circle cx="320" cy="200" r="158" fill="none" stroke="#0d0c09" strokeWidth="2" />
        <clipPath id="s4-porthole">
          <circle cx="320" cy="200" r="150" />
        </clipPath>
        <g clipPath="url(#s4-porthole)">
          <circle cx="470" cy="520" r="330" fill="#2c2a24" />
          <g fill="none" stroke="#ece5d3" strokeLinecap="round">
            <path d="M210 300 C 300 262, 420 258, 520 292" strokeWidth="6" opacity="0.18" />
            <path d="M250 336 C 340 304, 450 302, 540 330" strokeWidth="4" opacity="0.14" />
          </g>
          <path d="M168 316 A330 330 0 0 1 560 250" fill="none" stroke="#c73e1d" strokeWidth="2.4" />
          {heroSpecks.slice(12, 20).map(([cx, cy, r, opacity], i) => (
            <circle key={i} cx={190 + cx * 0.22} cy={70 + cy * 0.3} r={r} fill="#ece5d3" opacity={opacity} />
          ))}
        </g>
        <g fill="#141310">
          {Array.from({ length: 10 }, (_, i) => {
            const angle = (i / 10) * Math.PI * 2;
            return (
              <circle
                key={i}
                cx={320 + Math.cos(angle) * 158}
                cy={200 + Math.sin(angle) * 158}
                r="4.6"
              />
            );
          })}
        </g>
        <path d="M320 24 V52 M320 348 V376 M144 200 H172 M468 200 H496" stroke="#c73e1d" strokeWidth="2.2" opacity="0.85" />
      </>
    );
  }

  return (
    <svg
      className={styles.frameArt}
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`Drawn photographic frame for ${title}; no print on file`}
      focusable="false">
      {common}
      {scene}
    </svg>
  );
}

function SectionHead({
  kicker,
  title,
  count,
  id,
}: {
  kicker: string;
  title: string;
  count: string;
  id: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <span className={styles.sectionKicker}>{kicker}</span>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      <span className={styles.sectionCount}>{count}</span>
    </div>
  );
}

function Transcript({
  label,
  voice,
  text,
}: {
  label: string;
  voice: string;
  text: string;
}) {
  return (
    <article className={styles.transcript}>
      <header className={styles.transcriptHead}>
        <span>{label}</span>
        <span>{voice}</span>
      </header>
      <div className={styles.transcriptBody}>
        {text.split("\n\n").map((paragraph, index) => (
          <p key={index} className={styles.para}>
            <span className={styles.paraNumber} aria-hidden="true">
              ¶{index + 1}
            </span>
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}

export function StyleFourArchive() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 4: Space Photography`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=IBM+Plex+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400;1,6..72,600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <div className={styles.sheet}>
          <div className={styles.punchHoles} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className={styles.recordBar}>
            <span>Design record 04</span>
            <span>Space photography</span>
            <span>Subject: {LANDING.NAME}</span>
            <span>
              {pad(PRODUCTS.length)} project frames / {TECHSTACK.ICONS.length} stack entries
            </span>
          </div>

          <header className={styles.hero}>
            <figure className={styles.heroFrame}>
              <div className={`${styles.sprocketRail} ${styles.railTop}`} aria-hidden="true" />
              <HeroFrameArt />
              <div className={styles.heroGrain} aria-hidden="true" />
              <span className={`${styles.frameData} ${styles.frameDataTL}`} aria-hidden="true">
                Frame 04A
              </span>
              <span className={`${styles.frameData} ${styles.frameDataTR}`} aria-hidden="true">
                Subject: {LANDING.ROLE}
              </span>
              <span className={`${styles.frameData} ${styles.frameDataBR}`} aria-hidden="true">
                {pad(PRODUCTS.length)} frames on sheet
              </span>
              <span className={styles.edgeMarking} aria-hidden="true">
                Portfolio record — handle by edges — frame 04A
              </span>
              <div className={styles.heroNameBlock}>
                <p className={styles.heroRole}>{LANDING.ROLE}</p>
                <h1 className={styles.heroName} aria-label={LANDING.NAME}>
                  <span>Adele</span>
                  <span>Beitvashahi</span>
                </h1>
              </div>
              <div className={`${styles.sprocketRail} ${styles.railBottom}`} aria-hidden="true" />
              <figcaption className={styles.srOnly}>
                Drawn photographic frame: a capsule on a dashed orbital track above the
                curved limb of the Earth, printed as the opening frame of this portfolio
                record.
              </figcaption>
            </figure>

            <div className={styles.captionGrid}>
              <div className={styles.captionCol}>
                <p className={styles.captionLabel}>Press caption — frame 04A</p>
                <p className={styles.captionLead}>
                  {LANDING.NAME}, {LANDING.ROLE.toLowerCase()}. {LANDING.CONTENT}{" "}
                  <em>accessible, lightweight, scalable, fast, secure,</em> and
                  thoughtfully written.
                </p>
                <p className={styles.captionText}>{LANDING.EXTRAS}</p>
              </div>

              <div className={styles.captionCol}>
                <p className={styles.captionLabel}>Record fields</p>
                <dl className={styles.recordFields}>
                  <div className={styles.fieldRow}>
                    <dt>Subject</dt>
                    <dd>{LANDING.NAME}</dd>
                  </div>
                  <div className={styles.fieldRow}>
                    <dt>Role</dt>
                    <dd>{LANDING.ROLE}</dd>
                  </div>
                  <div className={styles.fieldRow}>
                    <dt>Education</dt>
                    <dd>
                      {EDUCATION.TITLE}
                      <br />
                      {EDUCATION.DEGREE}
                    </dd>
                  </div>
                  <div className={styles.fieldRow}>
                    <dt>Frames</dt>
                    <dd>{PRODUCTS.length} projects, numbered 04-01 to 04-{pad(PRODUCTS.length)}</dd>
                  </div>
                  <div className={styles.fieldRow}>
                    <dt>Instruments</dt>
                    <dd>{TECHSTACK.ICONS.length} technologies on record</dd>
                  </div>
                </dl>
              </div>

              <nav className={styles.captionCol} aria-label="Contact links">
                <p className={styles.captionLabel}>Distribution — contact</p>
                <ul className={styles.contactList}>
                  {contactLinks.map(([label, href], index) => (
                    <li key={label}>
                      <span aria-hidden="true">{pad(index + 1)}</span>
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer">
                        {label} <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </header>

          <section className={styles.keywordSection} aria-labelledby="s4-keywords">
            <SectionHead
              id="s4-keywords"
              kicker="Exposure index"
              title="Qualities recorded"
              count={`${LANDING.KEYWORDS.length} entries`}
            />
            <ol className={styles.keywordList}>
              {LANDING.KEYWORDS.map((keyword, index) => (
                <li key={keyword}>
                  <span aria-hidden="true">{pad(index + 1)}</span>
                  {keyword}
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.workSection} aria-labelledby="s4-work">
            <SectionHead
              id="s4-work"
              kicker="Contact sheet"
              title="Project frames"
              count={`${pad(PRODUCTS.length)} frames`}
            />
            <div className={styles.contactSheet}>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
                return (
                  <article className={styles.frameCard} key={product.TITLE}>
                    <figure className={styles.frameWindow}>
                      <div className={`${styles.sprocketRail} ${styles.railTop}`} aria-hidden="true" />
                      {thumbnail ? (
                        <img
                          className={styles.frameThumb}
                          src={thumbnail}
                          alt={`${product.TITLE} preview screenshot, printed as frame 04-${pad(index + 1)}`}
                          loading="lazy"
                        />
                      ) : (
                        <DrawnExposure index={index} title={product.TITLE} />
                      )}
                      <div className={styles.frameGrain} aria-hidden="true" />
                      <span className={styles.frameNumber} aria-hidden="true">
                        04-{pad(index + 1)}
                      </span>
                      <div className={`${styles.sprocketRail} ${styles.railBottom}`} aria-hidden="true" />
                      <figcaption className={styles.frameMeta}>
                        <span>Frame 04-{pad(index + 1)}</span>
                        <span>{thumbnail ? "Screen capture print" : "Drawn frame — no print on file"}</span>
                      </figcaption>
                    </figure>

                    <div className={styles.frameCaption}>
                      <h3 className={styles.projectTitle}>{product.TITLE}</h3>
                      {product.CONTENT.map((paragraph) => (
                        <p key={paragraph} className={styles.projectText}>
                          {paragraph}
                        </p>
                      ))}

                      <p className={styles.telemetryLabel}>
                        Telemetry — stack ({product.STACK.length})
                      </p>
                      <ul className={styles.telemetry} aria-label={`${product.TITLE} technology stack`}>
                        {product.STACK.map((tech, techIndex) => (
                          <li key={tech} className={styles.telemetryItem}>
                            <span aria-hidden="true">{pad(techIndex + 1)}</span>
                            {prettyTechName(tech)}
                          </li>
                        ))}
                      </ul>

                      <ul className={styles.linkRows} aria-label={`${product.TITLE} links`}>
                        {product.LINKS.LINK ? (
                          <li>
                            <span aria-hidden="true">Print</span>
                            <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                              Live site <span aria-hidden="true">↗</span>
                            </a>
                          </li>
                        ) : null}
                        {product.LINKS.CODE ? (
                          <li>
                            <span aria-hidden="true">Source</span>
                            <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                              Code <span aria-hidden="true">↗</span>
                            </a>
                          </li>
                        ) : null}
                        {product.LINKS.VIDEO ? (
                          <li>
                            <span aria-hidden="true">Motion</span>
                            <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                              Video <span aria-hidden="true">↗</span>
                            </a>
                          </li>
                        ) : null}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className={styles.aboutSection} aria-labelledby="s4-about">
            <SectionHead
              id="s4-about"
              kicker="Subject record"
              title={ABOUT.TITLE.charAt(0) + ABOUT.TITLE.slice(1).toLowerCase() + " — transcribed notes"}
              count="3 passages, in full"
            />
            <div className={styles.transcriptGrid}>
              <Transcript label="Transcript A" voice="First person" text={ABOUT.CONTENT1} />
              <aside className={styles.educationCard} aria-label="Education record">
                <p className={styles.captionLabel}>Education record</p>
                <p className={styles.educationSchool}>{EDUCATION.TITLE}</p>
                <p className={styles.educationDegree}>{EDUCATION.DEGREE}</p>
                <dl className={styles.recordFields}>
                  <div className={styles.fieldRow}>
                    <dt>Subject</dt>
                    <dd>{LANDING.NAME}</dd>
                  </div>
                  <div className={styles.fieldRow}>
                    <dt>Role</dt>
                    <dd>{LANDING.ROLE}</dd>
                  </div>
                  <div className={styles.fieldRow}>
                    <dt>Frames</dt>
                    <dd>{PRODUCTS.length} projects on this sheet</dd>
                  </div>
                </dl>
                <p className={styles.educationNote}>
                  Filed with the transcripts opposite. Contact details are printed in the
                  distribution list under frame 04A and again at the end of the roll.
                </p>
              </aside>
            </div>

            <article className={styles.pressBio}>
              <header className={styles.transcriptHead}>
                <span>Press biography</span>
                <span>Third person — as issued</span>
              </header>
              <div className={styles.pressBioBody}>
                {ABOUT.CONTENT2.split("\n\n").map((paragraph, index) => (
                  <p key={index} className={styles.para}>
                    <span className={styles.paraNumber} aria-hidden="true">
                      ¶{index + 1}
                    </span>
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>

            <Transcript label="Transcript B" voice="First person" text={ABOUT.CONTENT3} />
          </section>

          <section className={styles.stackSection} aria-labelledby="s4-stack">
            <SectionHead
              id="s4-stack"
              kicker="Telemetry index"
              title="Instruments on record"
              count={`${TECHSTACK.ICONS.length} entries`}
            />
            <ol className={styles.stackList}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li key={tech}>
                  <span aria-hidden="true">{pad(index + 1)}</span>
                  {prettyTechName(tech)}
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.blogSection} aria-labelledby="s4-blog">
            <SectionHead
              id="s4-blog"
              kicker="Published dispatches"
              title="Notes issued"
              count={`${BLOGPOSTS.length} dispatches`}
            />
            <ol className={styles.dispatchList}>
              {BLOGPOSTS.map((post, index) => (
                <li key={post.LINK} className={styles.dispatch}>
                  <span className={styles.dispatchNumber} aria-hidden="true">
                    D-{pad(index + 1)}
                  </span>
                  <a href={post.LINK} target="_blank" rel="noreferrer">
                    {post.TITLE} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <footer className={styles.colophon}>
            <div className={styles.colophonText}>
              <p className={styles.captionLabel}>End of roll — frame 04</p>
              <p className={styles.colophonName}>
                {LANDING.NAME} · {LANDING.ROLE}
              </p>
              <p className={styles.colophonNote}>
                One sheet, {PRODUCTS.length} project frames, {TECHSTACK.ICONS.length}{" "}
                instruments, {LANDING.KEYWORDS.length} recorded qualities. Drawn frames are
                labelled as drawn; no agency, mission, or archive is claimed for this
                portfolio record.
              </p>
            </div>
            <nav aria-label="Contact links, repeated">
              <ul className={`${styles.contactList} ${styles.footerContacts}`}>
                {contactLinks.map(([label, href], index) => (
                  <li key={label}>
                    <span aria-hidden="true">{pad(index + 1)}</span>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer">
                      {label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </footer>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={4} archive />
    </>
  );
}
