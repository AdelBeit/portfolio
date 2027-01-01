import Head from "next/head";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../../data/portfolio.data";
import { FavoritesFooter, StylePager } from "../StylePager";
import styles from "../../../styles/archive/Style08Archive.module.css";

/* Style 8 — Magazine cover.
   One person as the cover star, with the studio-portrait treatment
   translated into typography and set design instead of a photograph:
   a giant italic initial in a drawn studio arch, the masthead crossing
   framed windows of project imagery, cover lines drawn from the real
   portfolio, and the rest of the page as the inside of the issue.
   Issue, date and price lines are design labels, and say so on the page. */

const HUE = "#7d0c46";
const HUE_DEEP = "#57082f";
const HUE_MID = "#c94f86";
const HUE_TINT = "#f3d7e4";
const HUE_PALE = "#fbeef4";
const INK = "#1a1216";
const IVORY = "#fffaf3";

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
    github: "GitHub",
    gitlab: "GitLab",
    bitbucket: "Bitbucket",
    typescript: "TypeScript",
    javascript: "JavaScript",
    react: "React",
    docker: "Docker",
    netlify: "Netlify",
    vercel: "Vercel",
    figma: "Figma",
    yarn: "Yarn",
    npm: "npm",
    pnpm: "pnpm",
    python: "Python",
    svelte: "Svelte",
    express: "Express",
    mysql: "MySQL",
    git: "Git",
    heroku: "Heroku",
    bootstrap: "Bootstrap",
    android: "Android",
    swift: "Swift",
    jira: "Jira",
    playwright: "Playwright",
    airtable: "Airtable",
    Figma: "Figma",
    Git: "Git",
  };
  return (
    names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase())
  );
}

function paragraphs(text: string) {
  return text
    .split(/\n\n+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

/* Department furniture for each product. Every cover line is a true
   statement taken from that product's own description in the data. */
const departments = [
  {
    dept: "The Music Department",
    kind: "Cover feature",
    page: "04",
    coverLine: "10+ musicians. One virtual room.",
    coverSub: "Jamroom jams in real time, and caches for offline",
  },
  {
    dept: "The Productivity Department",
    kind: "Cover feature",
    page: "06",
    coverLine: "Screenshot in. Calendar file out.",
    coverSub: "Shift Calendarizer reads your shifts with OCR",
  },
  {
    dept: "The Good Works Department",
    kind: "Department",
    page: "08",
    coverLine: "CRUD, with accessibility baked in",
    coverSub: "Shelter Donation Manager, front to back",
  },
  {
    dept: "The Word Department",
    kind: "Department",
    page: "10",
    coverLine: "A 13,000-word dictionary on call",
    coverSub: "Scrabble Buddy answers from the database",
  },
  {
    dept: "The Listening Department",
    kind: "Cover feature",
    page: "12",
    coverLine: "Your e-book, read in a cloned voice",
    coverSub: "Audiobook Generator, powered by Next.js",
  },
  {
    dept: "The Automation Department",
    kind: "Department",
    page: "14",
    coverLine: "The form fills itself",
    coverSub: "Smart Autofill pairs inputs with your context",
  },
  {
    dept: "The Motion Department",
    kind: "Department",
    page: "16",
    coverLine: "Particles that bounce off the screen",
    coverSub: "Icon Ether, with automatic fallback",
  },
  {
    dept: "The Screening Department",
    kind: "Department",
    page: "18",
    coverLine: "Hotkeys for your watch list",
    coverSub: "Bord, with Google SSO and a cloaked proxy",
  },
] as const;

function Sparkle({
  left,
  top,
  size,
  delay,
}: {
  left: string;
  top: string;
  size: number;
  delay: string;
}) {
  return (
    <svg
      className={styles.sparkle}
      style={{ left, top, width: size, height: size, animationDelay: delay }}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false">
      <path
        d="M20 0 L24.5 15.5 L40 20 L24.5 24.5 L20 40 L15.5 24.5 L0 20 L15.5 15.5 Z"
        fill={HUE}
      />
      <circle cx="20" cy="20" r="2.6" fill={IVORY} />
    </svg>
  );
}

/* Barcode-like stack index: one bar per tool in the stack, bar weight
   derived from the tool's name, so it indexes the credits page rather
   than pretending to scan. */
function Barcode({ tall = false }: { tall?: boolean }) {
  return (
    <div
      className={`${styles.barcode} ${tall ? styles.barcodeTall : ""}`}
      aria-hidden="true">
      {TECHSTACK.ICONS.map((tool, index) => (
        <span
          key={`${tool}-${index}`}
          style={{
            width: `${((tool.length + index) % 4) + 1}px`,
            marginRight: `${((tool.length * (index + 1)) % 3) + 1}px`,
          }}
        />
      ))}
    </div>
  );
}

/* The drawn cover artwork: a studio arch with spotlight rays and a
   halftone backdrop, standing where the portrait would be. */
function StudioArch() {
  const rays = Array.from({ length: 13 }, (_, i) => -72 + i * 12);
  const dots: { cx: number; cy: number; r: number }[] = [];
  for (let row = 0; row < 9; row += 1) {
    for (let col = 0; col < 7; col += 1) {
      dots.push({
        cx: 52 + col * 49 + (row % 2) * 24,
        cy: 70 + row * 52,
        r: 3 + ((row + col) % 3),
      });
    }
  }
  return (
    <svg
      className={styles.archArt}
      viewBox="0 0 400 560"
      role="img"
      aria-label="Drawn studio backdrop: an arch with spotlight rays and halftone dots behind a giant italic initial">
      <defs>
        <clipPath id="style08-arch-clip">
          <path d="M28 560 L28 210 A172 172 0 0 1 372 210 L372 560 Z" />
        </clipPath>
        <linearGradient id="style08-arch-wash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={HUE_PALE} />
          <stop offset="55%" stopColor={HUE_TINT} />
          <stop offset="100%" stopColor={HUE_MID} />
        </linearGradient>
      </defs>
      <g clipPath="url(#style08-arch-clip)">
        <rect x="0" y="0" width="400" height="560" fill="url(#style08-arch-wash)" />
        {rays.map((angle) => (
          <path
            key={angle}
            d="M200 520 L188 -40 L212 -40 Z"
            fill={IVORY}
            opacity="0.35"
            transform={`rotate(${angle} 200 520)`}
          />
        ))}
        {dots.map((dot, i) => (
          <circle key={i} cx={dot.cx} cy={dot.cy} r={dot.r} fill={HUE} opacity="0.28" />
        ))}
        <ellipse cx="200" cy="528" rx="150" ry="20" fill={HUE_DEEP} opacity="0.35" />
        <path d="M60 560 L200 150 L340 560 Z" fill={IVORY} opacity="0.22" />
      </g>
      <path
        d="M28 560 L28 210 A172 172 0 0 1 372 210 L372 560"
        fill="none"
        stroke={INK}
        strokeWidth="5"
      />
      <path
        d="M44 560 L44 214 A156 156 0 0 1 356 214 L356 560"
        fill="none"
        stroke={HUE}
        strokeWidth="2.5"
      />
    </svg>
  );
}

/* One individually drawn motif per project, in the single deep hue,
   ink and its tints, for the framed window where the data has no
   thumbnail (and as the fallback if a thumbnail fails to load). */
function ProjectMotif({ index, title }: { index: number; title: string }) {
  const common = {
    className: styles.windowArt,
    viewBox: "0 0 400 300",
    role: "img" as const,
    "aria-label": `Drawn cover artwork for ${title}`,
  };
  switch (index) {
    case 0:
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={HUE_PALE} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={36 + i * 42} y="170" width="38" height="104" fill={IVORY} stroke={INK} strokeWidth="2.5" />
          ))}
          {[0, 1, 3, 4, 5].map((i) => (
            <rect key={i} x={64 + i * 42} y="170" width="24" height="62" fill={INK} />
          ))}
          {[58, 92, 70, 118, 84, 132, 76, 104, 62, 96].map((h, i) => (
            <rect key={i} x={44 + i * 33} y={150 - h} width="16" height={h} fill={i % 3 === 0 ? HUE : HUE_MID} />
          ))}
          {[70, 140, 210, 280, 340].map((cx, i) => (
            <circle key={cx} cx={cx} cy={44 + (i % 2) * 14} r="13" fill="none" stroke={HUE} strokeWidth="3" />
          ))}
        </svg>
      );
    case 1:
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={HUE_PALE} />
          <rect x="72" y="38" width="256" height="226" fill={IVORY} stroke={INK} strokeWidth="4" />
          <rect x="72" y="38" width="256" height="44" fill={HUE} />
          {[112, 288].map((cx) => (
            <circle key={cx} cx={cx} cy="38" r="9" fill={IVORY} stroke={INK} strokeWidth="3" />
          ))}
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={90 + col * 46}
                y={98 + row * 40}
                width="36"
                height="30"
                fill={(row * 5 + col) % 4 === 0 ? HUE_TINT : "none"}
                stroke={HUE_MID}
                strokeWidth="1.6"
              />
            ))
          )}
          <rect x="60" y="150" width="280" height="5" fill={HUE} />
          <path d="M322 138 L344 152 L322 166 Z" fill={HUE} />
        </svg>
      );
    case 2:
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={HUE_PALE} />
          <path d="M96 150 L304 150 L284 268 L116 268 Z" fill={HUE} stroke={INK} strokeWidth="4" />
          <rect x="82" y="128" width="236" height="26" fill={INK} />
          <rect x="168" y="138" width="64" height="7" fill={IVORY} />
          <path
            d="M200 238 C150 200 138 172 158 154 C176 138 198 150 200 166 C202 150 224 138 242 154 C262 172 250 200 200 238 Z"
            fill={IVORY}
          />
          {[128, 196, 262].map((cx, i) => (
            <g key={cx}>
              <circle cx={cx} cy={58 + i * 18} r="21" fill={HUE_TINT} stroke={HUE} strokeWidth="3" />
              <text x={cx} y={66 + i * 18} textAnchor="middle" fontSize="22" fontWeight="800" fill={HUE_DEEP} fontFamily="Archivo, sans-serif">
                $
              </text>
            </g>
          ))}
        </svg>
      );
    case 3: {
      const tiles = [
        ["S", 1], ["C", 3], ["R", 1], ["A", 1],
        ["B", 3], ["B", 3], ["L", 1], ["E", 1],
      ] as const;
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={HUE_PALE} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={`v${i}`} x1={40 + i * 64} y1="24" x2={40 + i * 64} y2="276" stroke={HUE_TINT} strokeWidth="2" />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`h${i}`} x1="24" y1={24 + i * 63} x2="376" y2={24 + i * 63} stroke={HUE_TINT} strokeWidth="2" />
          ))}
          {tiles.map(([letter, points], i) => (
            <g key={i} transform={`rotate(${i % 2 === 0 ? -2 : 2} ${66 + (i % 4) * 72} ${86 + Math.floor(i / 4) * 96})`}>
              <rect x={34 + (i % 4) * 72} y={54 + Math.floor(i / 4) * 96} width="64" height="64" rx="7" fill={i === 3 ? HUE : IVORY} stroke={INK} strokeWidth="3" />
              <text x={66 + (i % 4) * 72} y={100 + Math.floor(i / 4) * 96} textAnchor="middle" fontSize="36" fontWeight="800" fill={i === 3 ? IVORY : INK} fontFamily="Archivo, sans-serif">
                {letter}
              </text>
              <text x={88 + (i % 4) * 72} y={112 + Math.floor(i / 4) * 96} textAnchor="middle" fontSize="14" fontWeight="700" fill={i === 3 ? IVORY : HUE} fontFamily="Archivo, sans-serif">
                {points}
              </text>
            </g>
          ))}
        </svg>
      );
    }
    case 4:
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={HUE_PALE} />
          <path d="M200 78 C160 56 104 52 62 66 L62 240 C104 226 160 230 200 252 C240 230 296 226 338 240 L338 66 C296 52 240 56 200 78 Z" fill={IVORY} stroke={INK} strokeWidth="4" />
          <line x1="200" y1="78" x2="200" y2="252" stroke={INK} strokeWidth="3" />
          {[0, 1, 2, 3].map((i) => (
            <path key={`l${i}`} d={`M84 ${104 + i * 30} C122 ${94 + i * 30} 156 ${96 + i * 30} 182 ${108 + i * 30}`} fill="none" stroke={HUE_TINT} strokeWidth="6" />
          ))}
          {[36, 62, 88, 62, 36].map((h, i) => (
            <rect key={i} x={232 + i * 20} y={158 - h / 2} width="11" height={h} rx="5" fill={i === 2 ? HUE : HUE_MID} />
          ))}
          <circle cx="200" cy="158" r="34" fill={HUE} stroke={IVORY} strokeWidth="4" />
          <path d="M190 140 L218 158 L190 176 Z" fill={IVORY} />
        </svg>
      );
    case 5:
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={HUE_PALE} />
          <rect x="66" y="34" width="268" height="234" fill={IVORY} stroke={INK} strokeWidth="4" />
          <rect x="66" y="34" width="268" height="36" fill={INK} />
          {[86, 110, 134].map((cx) => (
            <circle key={cx} cx={cx} cy="52" r="6" fill={IVORY} />
          ))}
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <rect x="92" y={94 + row * 52} width="150" height="30" fill="none" stroke={HUE_MID} strokeWidth="2.5" />
              <rect x="102" y={105 + row * 52} width={104 - row * 22} height="8" fill={HUE} />
              <circle cx="282" cy={109 + row * 52} r="15" fill={HUE} />
              <path d={`M274 ${109 + row * 52} L280 ${116 + row * 52} L292 ${101 + row * 52}`} fill="none" stroke={IVORY} strokeWidth="4" />
            </g>
          ))}
          <path d="M300 196 L300 252 L316 238 L326 262 L340 256 L330 232 L352 232 Z" fill={INK} stroke={IVORY} strokeWidth="3" />
        </svg>
      );
    case 6:
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={HUE_PALE} />
          <circle cx="200" cy="150" r="104" fill="none" stroke={HUE_TINT} strokeWidth="3" strokeDasharray="4 9" />
          <circle cx="200" cy="150" r="64" fill="none" stroke={HUE_TINT} strokeWidth="3" strokeDasharray="4 9" />
          <path d="M200 112 L212 138 L240 150 L212 162 L200 188 L188 162 L160 150 L188 138 Z" fill={HUE} />
          <circle cx="200" cy="150" r="7" fill={IVORY} />
          <circle cx="96" cy="150" r="15" fill="none" stroke={HUE} strokeWidth="4" />
          <rect x="290" y="66" width="28" height="28" fill={HUE_MID} transform="rotate(18 304 80)" />
          <path d="M304 214 L330 252 L278 252 Z" fill="none" stroke={HUE} strokeWidth="4" />
          <path d="M96 52 L102 68 L118 74 L102 80 L96 96 L90 80 L74 74 L90 68 Z" fill={HUE_MID} />
          <circle cx="116" cy="238" r="10" fill={HUE} />
          <circle cx="332" cy="150" r="9" fill={HUE_DEEP} />
          <rect x="182" y="30" width="36" height="12" rx="6" fill={HUE_TINT} stroke={HUE} strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={INK} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect x="26" y={22 + i * 44} width="18" height="26" fill={HUE_PALE} />
              <rect x="356" y={22 + i * 44} width="18" height="26" fill={HUE_PALE} />
            </g>
          ))}
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <rect x="66" y={30 + row * 88} width="150" height="72" fill={row === 0 ? HUE : HUE_DEEP} stroke={HUE_PALE} strokeWidth="2.5" />
              <path d={`M128 ${50 + row * 88} L158 ${66 + row * 88} L128 ${82 + row * 88} Z`} fill={IVORY} />
              <rect x="236" y={44 + row * 88} width="96" height="10" fill={HUE_PALE} />
              <rect x="236" y={66 + row * 88} width="64" height="10" fill={HUE_MID} />
              <rect x="236" y={88 + row * 88} width="80" height="10" fill={HUE_TINT} />
            </g>
          ))}
        </svg>
      );
  }
}

const pullQuotes = [
  {
    after: 1,
    text: "I'm infinitely curious, perpetually learning, and have a passion for problem solving!",
    cite: "From the editor's letter",
    href: "#editors-letter",
  },
  {
    after: 4,
    text: "Coding is my favorite medium, but I dabble in mediums such as art, cooking, music, dancing, and photography.",
    cite: "From the off-duty column",
    href: "#off-duty",
  },
  {
    after: 6,
    text: "His combination of technical expertise and interpersonal skills makes Adele a valuable asset to any team.",
    cite: "From the profile",
    href: "#profile",
  },
] as const;

export function StyleEightArchive() {
  const nameParts = LANDING.NAME.split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");
  const jamroomThumb =
    "THUMBNAIL" in PRODUCTS[0].LINKS ? PRODUCTS[0].LINKS.THUMBNAIL : undefined;
  const calendarizerThumb =
    "THUMBNAIL" in PRODUCTS[1].LINKS ? PRODUCTS[1].LINKS.THUMBNAIL : undefined;

  return (
    <div className={styles.page}>
      <Head>
        <title>{`${LANDING.NAME} — Style 8, Magazine Cover`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;800;900&family=Playfair+Display:ital,wght@0,500;0,700;0,800;0,900;1,500;1,700;1,900&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className={styles.sheet}>
        <main>
          {/* ============================== THE COVER ============================== */}
          <header className={styles.cover}>
            <div className={styles.gloss} aria-hidden="true" />
            <div className={styles.topStrip}>
              <span className={styles.issueTab}>The Portfolio Issue</span>
              <span className={styles.topMeta}>
                <span>No. 08</span>
                <span aria-hidden="true">·</span>
                <span>Winter 2026</span>
                <span aria-hidden="true">·</span>
                <span>Price: one good conversation</span>
              </span>
            </div>
            <p className={styles.designNote}>
              Issue, date and price lines are design labels for this style
              study. Every cover line below is drawn from the portfolio
              itself.
            </p>

            <p className={styles.kicker}>
              {LANDING.ROLE} <span aria-hidden="true">✦</span> Cover star of
              his own issue
            </p>
            <h1 className={styles.masthead}>
              <span className={styles.mastFirst}>{firstName}</span>
              <span className={styles.mastLast}>{lastName}</span>
            </h1>

            <div className={styles.coverGrid}>
              <nav className={styles.coverLines} aria-label="Cover lines">
                {departments.slice(0, 4).map((dept, index) => (
                  <a
                    key={dept.page}
                    className={styles.coverLine}
                    href={`#feature-${index + 1}`}>
                    <span className={styles.coverLineHead}>{dept.coverLine}</span>
                    <span className={styles.coverLineSub}>
                      {dept.coverSub}{" "}
                      <span className={styles.coverLinePage}>p.{dept.page}</span>
                    </span>
                  </a>
                ))}
              </nav>

              <div className={styles.archWrap}>
                <StudioArch />
                <span className={styles.giantInitial} aria-hidden="true">
                  {firstName.charAt(0)}
                </span>
                <Sparkle left="6%" top="9%" size={34} delay="0s" />
                <Sparkle left="84%" top="16%" size={26} delay="0.7s" />
                <Sparkle left="78%" top="58%" size={20} delay="1.3s" />
                <Sparkle left="10%" top="66%" size={18} delay="1.9s" />
                {jamroomThumb ? (
                  <figure className={`${styles.insetWindow} ${styles.insetLeft}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={jamroomThumb}
                      alt="Jamroom thumbnail: the virtual jam session interface"
                    />
                    <figcaption>Jamroom, p.04</figcaption>
                  </figure>
                ) : null}
                {calendarizerThumb ? (
                  <figure className={`${styles.insetWindow} ${styles.insetRight}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={calendarizerThumb}
                      alt="Shift Calendarizer thumbnail: the shift extraction interface"
                    />
                    <figcaption>Shift Calendarizer, p.06</figcaption>
                  </figure>
                ) : null}
              </div>

              <nav
                className={`${styles.coverLines} ${styles.coverLinesRight}`}
                aria-label="More cover lines">
                {departments.slice(4).map((dept, index) => (
                  <a
                    key={dept.page}
                    className={styles.coverLine}
                    href={`#feature-${index + 5}`}>
                    <span className={styles.coverLineHead}>{dept.coverLine}</span>
                    <span className={styles.coverLineSub}>
                      {dept.coverSub}{" "}
                      <span className={styles.coverLinePage}>p.{dept.page}</span>
                    </span>
                  </a>
                ))}
                <a className={styles.coverLine} href="#editors-letter">
                  <span className={styles.coverLineHead}>
                    The editor&rsquo;s letter
                  </span>
                  <span className={styles.coverLineSub}>
                    &ldquo;Infinitely curious, perpetually learning&rdquo;{" "}
                    <span className={styles.coverLinePage}>p.20</span>
                  </span>
                </a>
              </nav>
            </div>

            <div className={styles.coverFoot}>
              <p className={styles.strapline}>
                {LANDING.ROLE} <span aria-hidden="true">—</span>{" "}
                {LANDING.CONTENT}
              </p>
              <ul className={styles.keywordWall} aria-label="Qualities the software is built to be">
                {LANDING.KEYWORDS.map((keyword) => (
                  <li key={keyword} className={styles.keyword}>
                    {keyword}
                  </li>
                ))}
              </ul>
              <div className={styles.coverBottom}>
                <div className={styles.barcodeBox}>
                  <Barcode />
                  <p className={styles.barcodeCaption}>
                    Stack index inside · {TECHSTACK.ICONS.length} tools
                    credited, p.24
                  </p>
                </div>
                <nav className={styles.contactRow} aria-label="Write to the editor">
                  <span className={styles.contactLabel}>Write to the editor</span>
                  {contactLinks.map(([label, href]) => (
                    <a
                      key={label}
                      className={styles.contactLink}
                      href={href}
                      {...(href.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}>
                      {label}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </header>

          {/* ============================== CONTENTS ============================== */}
          <section className={styles.contents} aria-labelledby="contents-title">
            <div className={styles.sectionHead}>
              <p className={styles.sectionKicker}>Inside this issue</p>
              <h2 id="contents-title" className={styles.sectionTitle}>
                Contents
              </h2>
            </div>
            <ol className={styles.contentsList}>
              {PRODUCTS.map((product, index) => (
                <li key={product.TITLE}>
                  <a className={styles.contentsItem} href={`#feature-${index + 1}`}>
                    <span className={styles.contentsPage}>
                      {departments[index].page}
                    </span>
                    <span className={styles.contentsName}>
                      {product.TITLE}
                      <span className={styles.contentsDesc}>
                        {departments[index].dept} · {departments[index].coverLine}
                      </span>
                    </span>
                    <span className={styles.leader} aria-hidden="true" />
                    <span className={styles.contentsKind}>
                      {departments[index].kind}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a className={styles.contentsItem} href="#editors-letter">
                  <span className={styles.contentsPage}>20</span>
                  <span className={styles.contentsName}>
                    The Editor&rsquo;s Letter
                    <span className={styles.contentsDesc}>
                      Turning ideas into reality, in his own words
                    </span>
                  </span>
                  <span className={styles.leader} aria-hidden="true" />
                  <span className={styles.contentsKind}>Letter</span>
                </a>
              </li>
              <li>
                <a className={styles.contentsItem} href="#profile">
                  <span className={styles.contentsPage}>21</span>
                  <span className={styles.contentsName}>
                    The Profile
                    <span className={styles.contentsDesc}>
                      Many hats: QA, project management, UX/UI design
                    </span>
                  </span>
                  <span className={styles.leader} aria-hidden="true" />
                  <span className={styles.contentsKind}>Profile</span>
                </a>
              </li>
              <li>
                <a className={styles.contentsItem} href="#off-duty">
                  <span className={styles.contentsPage}>22</span>
                  <span className={styles.contentsName}>
                    Off Duty
                    <span className={styles.contentsDesc}>
                      Art, cooking, music, dancing, photography
                    </span>
                  </span>
                  <span className={styles.leader} aria-hidden="true" />
                  <span className={styles.contentsKind}>Column</span>
                </a>
              </li>
              <li>
                <a className={styles.contentsItem} href="#credits">
                  <span className={styles.contentsPage}>24</span>
                  <span className={styles.contentsName}>
                    Masthead Credits
                    <span className={styles.contentsDesc}>
                      The full stack, credited line by line
                    </span>
                  </span>
                  <span className={styles.leader} aria-hidden="true" />
                  <span className={styles.contentsKind}>Credits</span>
                </a>
              </li>
              <li>
                <a className={styles.contentsItem} href="#inside">
                  <span className={styles.contentsPage}>26</span>
                  <span className={styles.contentsName}>
                    Inside This Issue
                    <span className={styles.contentsDesc}>
                      Writing from the blog, and the repo itself
                    </span>
                  </span>
                  <span className={styles.leader} aria-hidden="true" />
                  <span className={styles.contentsKind}>Blog</span>
                </a>
              </li>
            </ol>
          </section>

          {/* ============================== FEATURES ============================== */}
          <section className={styles.features} aria-label="Cover features and departments">
            {PRODUCTS.map((product, index) => {
              const dept = departments[index];
              const thumbnail =
                "THUMBNAIL" in product.LINKS
                  ? product.LINKS.THUMBNAIL
                  : undefined;
              const quote = pullQuotes.find((q) => q.after === index);
              return (
                <div key={product.TITLE}>
                  <article
                    id={`feature-${index + 1}`}
                    className={`${styles.feature} ${
                      index % 2 === 1 ? styles.featureAlt : ""
                    }`}>
                    <div className={styles.featureHead}>
                      <span className={styles.deptTab}>
                        {dept.dept} · p.{dept.page}
                      </span>
                      <h3 className={styles.featureTitle}>{product.TITLE}</h3>
                      <p className={styles.featureStand}>
                        {dept.coverLine.replace(/\.$/, "")}.
                      </p>
                    </div>
                    <div className={styles.featureBody}>
                      <figure className={styles.windowFrame}>
                        {thumbnail ? (
                          <>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              className={styles.windowImg}
                              src={thumbnail}
                              alt={`${product.TITLE} thumbnail from the portfolio`}
                            />
                          </>
                        ) : (
                          <ProjectMotif index={index} title={product.TITLE} />
                        )}
                        <figcaption className={styles.windowCaption}>
                          {thumbnail
                            ? `${product.TITLE}, as pictured in the portfolio.`
                            : `${product.TITLE}, drawn for this issue in the cover hue.`}
                        </figcaption>
                      </figure>
                      <div className={styles.featureText}>
                        {product.CONTENT.map((paragraph) => (
                          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                        ))}
                        <p className={styles.creditsLine}>
                          <span className={styles.creditsLabel}>
                            Built with
                          </span>{" "}
                          {product.STACK.map(prettyTechName).join(" · ")}
                        </p>
                        <div className={styles.linkTabs}>
                          {product.LINKS.LINK ? (
                            <a
                              className={styles.linkTab}
                              href={product.LINKS.LINK}
                              target="_blank"
                              rel="noreferrer">
                              Read it live
                            </a>
                          ) : null}
                          {product.LINKS.CODE ? (
                            <a
                              className={styles.linkTab}
                              href={product.LINKS.CODE}
                              target="_blank"
                              rel="noreferrer">
                              The source
                            </a>
                          ) : null}
                          {product.LINKS.VIDEO ? (
                            <a
                              className={styles.linkTab}
                              href={product.LINKS.VIDEO}
                              target="_blank"
                              rel="noreferrer">
                              Watch the demo
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                  {quote ? (
                    <blockquote className={styles.pullQuote}>
                      <p className={styles.pullQuoteText}>
                        &ldquo;{quote.text}&rdquo;
                      </p>
                      <cite className={styles.pullQuoteCite}>
                        <a href={quote.href}>{quote.cite}</a>
                      </cite>
                    </blockquote>
                  ) : null}
                </div>
              );
            })}
          </section>

          {/* ============================== LETTER / PROFILE ============================== */}
          <section className={styles.letterSection} aria-labelledby="letter-title">
            <div className={styles.sectionHead}>
              <p className={styles.sectionKicker}>p.20–22 · The person</p>
              <h2 id="letter-title" className={styles.sectionTitle}>
                {ABOUT.TITLE.charAt(0) + ABOUT.TITLE.slice(1).toLowerCase()},
                in three voices
              </h2>
            </div>
            <div className={styles.letterGrid}>
              <article id="editors-letter" className={styles.letterCard}>
                <span className={styles.deptTab}>The Editor&rsquo;s Letter · p.20</span>
                <h3 className={styles.cardTitle}>Dear reader,</h3>
                {paragraphs(ABOUT.CONTENT1).map((paragraph, i) => (
                  <p key={paragraph.slice(0, 32)} className={i === 0 ? styles.dropCap : undefined}>
                    {paragraph}
                  </p>
                ))}
                <p className={styles.signature}>{LANDING.NAME}</p>
                <p className={styles.signatureRole}>{LANDING.ROLE}</p>
              </article>

              <article id="profile" className={styles.profileCard}>
                <span className={styles.deptTab}>The Profile · p.21</span>
                <h3 className={styles.cardTitle}>
                  Many hats, one engineer
                </h3>
                <p className={styles.standfirst}>{LANDING.EXTRAS}</p>
                {paragraphs(ABOUT.CONTENT2).map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
                <aside className={styles.credentialsBox} aria-label="Education">
                  <span className={styles.credentialsLabel}>
                    Contributor credentials
                  </span>
                  <p className={styles.credentialsSchool}>{EDUCATION.TITLE}</p>
                  <p className={styles.credentialsDegree}>{EDUCATION.DEGREE}</p>
                </aside>
              </article>

              <article id="off-duty" className={styles.offDuty}>
                <span className={styles.deptTab}>Off Duty · p.22</span>
                <h3 className={styles.cardTitle}>
                  Curious, on and off the clock
                </h3>
                {paragraphs(ABOUT.CONTENT3).map((paragraph, i) => (
                  <p key={paragraph.slice(0, 32)} className={i === 0 ? styles.dropCap : undefined}>
                    {paragraph}
                  </p>
                ))}
              </article>
            </div>
          </section>

          {/* ============================== MASTHEAD CREDITS ============================== */}
          <section id="credits" className={styles.creditsSection} aria-labelledby="credits-title">
            <div className={styles.sectionHead}>
              <p className={styles.sectionKicker}>p.24 · The stack, credited</p>
              <h2 id="credits-title" className={styles.sectionTitle}>
                Masthead Credits
              </h2>
            </div>
            <p className={styles.creditsIntro}>
              Editor, publisher and cover star: {LANDING.NAME},{" "}
              {LANDING.ROLE}. The issue is produced with the full stack
              below, credited line by line. The barcode is the index: one
              bar per tool, weighted by its name.
            </p>
            <div className={styles.creditsBarcode}>
              <Barcode tall />
              <p className={styles.barcodeCaption}>
                {TECHSTACK.ICONS.length} tools · index to the credits below
              </p>
            </div>
            <ol className={styles.creditsColumns}>
              {TECHSTACK.ICONS.map((tool, index) => (
                <li key={`${tool}-${index}`} className={styles.creditItem}>
                  <span className={styles.creditIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.creditName}>
                    {prettyTechName(tool)}
                  </span>
                  <span className={styles.leader} aria-hidden="true" />
                </li>
              ))}
            </ol>
          </section>

          {/* ============================== INSIDE THIS ISSUE ============================== */}
          <section id="inside" className={styles.insideSection} aria-labelledby="inside-title">
            <div className={styles.sectionHead}>
              <p className={styles.sectionKicker}>p.26 · From the blog</p>
              <h2 id="inside-title" className={styles.sectionTitle}>
                Inside This Issue
              </h2>
            </div>
            <ol className={styles.insideList}>
              {BLOGPOSTS.map((post, index) => (
                <li key={post.LINK}>
                  <a
                    className={styles.insideItem}
                    href={post.LINK}
                    target="_blank"
                    rel="noreferrer">
                    <span className={styles.insidePage}>
                      {index === 0 ? "26" : "27"}
                    </span>
                    <span className={styles.insideBody}>
                      <span className={styles.insideDept}>
                        {index === 0 ? "The Writing Department" : "The Colophon Department"}
                      </span>
                      <span className={styles.insideTitle}>{post.TITLE}</span>
                      <span className={styles.insideRead}>Read the piece</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {/* ============================== BACK COVER ============================== */}
          <section className={styles.backCover} aria-labelledby="back-title">
            <Sparkle left="8%" top="12%" size={30} delay="0.4s" />
            <Sparkle left="88%" top="20%" size={22} delay="1.1s" />
            <Sparkle left="82%" top="72%" size={18} delay="1.7s" />
            <p className={styles.backKicker}>Back cover · Write to the editor</p>
            <h2 id="back-title" className={styles.backTitle}>
              {firstName} <em>{lastName}</em>
            </h2>
            <p className={styles.backStrapline}>
              {LANDING.ROLE}. {LANDING.CONTENT} accessible, scalable, fast,
              and thoughtfully written. The full keyword wall is on the
              cover; the conversation starts here.
            </p>
            <nav className={styles.backContacts} aria-label="Contact links">
              {contactLinks.map(([label, href]) => (
                <a
                  key={label}
                  className={styles.backContact}
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}>
                  {label}
                </a>
              ))}
            </nav>
            <div className={styles.backFoot}>
              <div className={styles.barcodeBox}>
                <Barcode />
                <p className={styles.barcodeCaption}>
                  No. 08 · Stack index · {TECHSTACK.ICONS.length} tools
                </p>
              </div>
              <p className={styles.colophon}>
                Style 8 of the poster series. Set in Playfair Display and
                Archivo. One deep hue throughout; artwork drawn in code,
                project windows from the portfolio itself. Issue, date,
                price and page lines are design labels. No endorsements,
                awards or circulation figures were invented for this cover.
              </p>
            </div>
          </section>
        </main>
      </div>

      <FavoritesFooter />
      <StylePager currentStyle={8} archive />
    </div>
  );
}
