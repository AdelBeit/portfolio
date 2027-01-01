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
import styles from "../../../styles/archive/Style29Archive.module.css";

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
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function Squiggle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 24"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false">
      <path
        d="M2 12 Q 22 2, 42 12 T 82 12 T 122 12 T 162 12 T 202 12 T 242 12 T 282 12 T 318 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false">
      <path
        d="M20 0 L24 16 L40 20 L24 24 L20 40 L16 24 L0 20 L16 16 Z"
        fill="currentColor"
        stroke="#141414"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ConfettiField() {
  return (
    <svg
      className={styles.confetti}
      viewBox="0 0 1200 560"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <g stroke="#141414" strokeWidth="3" strokeLinejoin="round">
        <path d="M60 70 L96 128 L24 128 Z" fill="#ffb7d5" />
        <circle cx="1120" cy="80" r="26" fill="#ffe066" />
        <path d="M1040 470 L1076 528 L1004 528 Z" fill="#8fd8ff" />
        <circle cx="120" cy="480" r="20" fill="#9ff0d2" />
        <rect x="560" y="36" width="34" height="34" rx="6" fill="#c9b8ff" transform="rotate(18 577 53)" />
        <rect x="180" y="250" width="26" height="26" rx="5" fill="#ffe066" transform="rotate(-14 193 263)" />
        <path d="M980 240 l10 22 22 10 -22 10 -10 22 -10 -22 -22 -10 22 -10 Z" fill="#ff8fab" />
        <path d="M330 500 l8 18 18 8 -18 8 -8 18 -8 -18 -18 -8 18 -8 Z" fill="#8fd8ff" />
      </g>
      <g fill="none" stroke="#141414" strokeWidth="5" strokeLinecap="round">
        <path d="M840 60 q14 -18 28 0 q14 18 28 0 q14 -18 28 0" />
        <path d="M40 330 q14 -18 28 0 q14 18 28 0" />
        <path d="M1080 350 l16 16 l16 -16 l16 16" />
        <path d="M660 510 l16 16 l16 -16 l16 16" />
      </g>
      <g fill="#141414">
        <circle cx="470" cy="70" r="6" />
        <circle cx="760" cy="120" r="6" />
        <circle cx="250" cy="120" r="6" />
        <circle cx="900" cy="500" r="6" />
        <circle cx="90" cy="200" r="6" />
        <circle cx="1150" cy="260" r="6" />
      </g>
      <g stroke="#141414" strokeWidth="6" strokeLinecap="round">
        <path d="M420 470 h34 M437 453 v34" />
        <path d="M1010 140 h30 M1025 125 v30" />
      </g>
    </svg>
  );
}

function SmileySticker() {
  return (
    <svg
      className={styles.smiley}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false">
      <circle cx="60" cy="60" r="52" fill="#ffe066" stroke="#141414" strokeWidth="5" />
      <circle cx="42" cy="50" r="6" fill="#141414" />
      <circle cx="78" cy="50" r="6" fill="#141414" />
      <path
        d="M36 72 Q60 94 84 72"
        fill="none"
        stroke="#141414"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="30" cy="66" r="7" fill="#ffb7d5" />
      <circle cx="90" cy="66" r="7" fill="#ffb7d5" />
      <path
        d="M28 34 Q44 18 66 20"
        fill="none"
        stroke="#ffffff"
        strokeWidth="7"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

/* One hand-drawn motif sticker per project, used where no thumbnail exists
   and as a corner mark where one does. */
function ProjectMotif({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 320 200",
    "aria-hidden": true,
    focusable: false,
  } as const;
  const ink = "#141414";
  switch (index % 8) {
    case 0: // Jamroom: equaliser bars and notes
      return (
        <svg {...common}>
          <rect width="320" height="200" fill="#c9b8ff" />
          {[46, 92, 64, 118, 78, 104, 56].map((h, i) => (
            <rect
              key={i}
              x={34 + i * 38}
              y={170 - h}
              width="24"
              height={h}
              rx="7"
              fill={["#ffb7d5", "#ffe066", "#9ff0d2", "#8fd8ff"][i % 4]}
              stroke={ink}
              strokeWidth="4"
            />
          ))}
          <g fill={ink}>
            <circle cx="262" cy="52" r="11" />
            <rect x="269" y="16" width="6" height="38" />
            <path d="M269 16 q26 4 22 24 q-4 -14 -22 -14 Z" />
            <circle cx="66" cy="44" r="9" />
            <rect x="72" y="14" width="5" height="32" />
          </g>
          <path d="M14 186 q16 -14 32 0 q16 14 32 0 q16 -14 32 0 q16 14 32 0 q16 -14 32 0 q16 14 32 0 q16 -14 32 0 q16 14 32 0 q16 -14 32 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 1: // Shift Calendarizer: calendar grid with a circled shift
      return (
        <svg {...common}>
          <rect width="320" height="200" fill="#8fd8ff" />
          <rect x="58" y="30" width="204" height="146" rx="14" fill="#ffffff" stroke={ink} strokeWidth="5" />
          <path d="M58 44 a14 14 0 0 1 14 -14 h176 a14 14 0 0 1 14 14 v24 H58 Z" fill="#ff8fab" stroke={ink} strokeWidth="5" />
          <circle cx="96" cy="30" r="8" fill="#ffe066" stroke={ink} strokeWidth="4" />
          <circle cx="224" cy="30" r="8" fill="#ffe066" stroke={ink} strokeWidth="4" />
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3, 4].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={76 + col * 36}
                y={84 + row * 30}
                width="26"
                height="20"
                rx="5"
                fill={row === 1 && col === 2 ? "#ffe066" : "#e8f6ff"}
                stroke={ink}
                strokeWidth="3"
              />
            ))
          )}
          <ellipse cx="161" cy="124" rx="24" ry="17" fill="none" stroke="#e63946" strokeWidth="5" transform="rotate(-6 161 124)" />
          <path d="M286 150 l8 18 18 8 -18 8 -8 18 -8 -18 -18 -8 18 -8 Z" fill="#ffe066" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 2: // Shelter Donation Manager: heart over a form
      return (
        <svg {...common}>
          <rect width="320" height="200" fill="#ffb7d5" />
          <rect x="86" y="52" width="148" height="126" rx="14" fill="#ffffff" stroke={ink} strokeWidth="5" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="104" y={76 + i * 30} width="16" height="16" rx="4" fill="#9ff0d2" stroke={ink} strokeWidth="3" />
              <path d={`M107 ${84 + i * 30} l4 4 l7 -8`} fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
              <rect x="130" y={80 + i * 30} width="84" height="9" rx="4.5" fill="#e9e4ff" stroke={ink} strokeWidth="2.5" />
            </g>
          ))}
          <path
            d="M160 66 C146 44 112 50 112 74 C112 94 136 106 160 124 C184 106 208 94 208 74 C208 50 174 44 160 66 Z"
            fill="#ff5d73"
            stroke={ink}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M128 66 q8 -10 22 -8" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
          <path d="M36 60 l7 16 16 7 -16 7 -7 16 -7 -16 -16 -7 16 -7 Z" fill="#ffe066" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="282" cy="140" r="15" fill="#9ff0d2" stroke={ink} strokeWidth="4" />
        </svg>
      );
    case 3: // Scrabble Buddy: letter tiles
      return (
        <svg {...common}>
          <rect width="320" height="200" fill="#9ff0d2" />
          {[
            ["S", 34, 58, -8, "#ffe9b8"],
            ["C", 92, 44, 5, "#ffffff"],
            ["R", 150, 58, -4, "#ffe9b8"],
            ["A", 208, 44, 7, "#ffffff"],
            ["B", 62, 118, 6, "#ffffff"],
            ["B", 120, 130, -6, "#ffe9b8"],
            ["L", 178, 118, 4, "#ffffff"],
            ["E", 236, 130, -7, "#ffe9b8"],
          ].map(([letter, x, y, rot, fill]) => (
            <g key={`${letter}-${x}`} transform={`rotate(${rot} ${Number(x) + 24} ${Number(y) + 24})`}>
              <rect x={x} y={y} width="48" height="48" rx="9" fill={String(fill)} stroke={ink} strokeWidth="4" />
              <text x={Number(x) + 24} y={Number(y) + 35} textAnchor="middle" fontFamily="'Archivo Black', sans-serif" fontSize="28" fill={ink}>
                {letter}
              </text>
            </g>
          ))}
          <path d="M16 186 q16 -14 32 0 q16 14 32 0 q16 -14 32 0 q16 14 32 0 q16 -14 32 0 q16 14 32 0 q16 -14 32 0 q16 14 32 0 q16 -14 32 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 4: // Audiobook Generator: open book with waveform
      return (
        <svg {...common}>
          <rect width="320" height="200" fill="#ffe066" />
          <path
            d="M160 62 C128 44 88 42 52 54 V158 C88 146 128 148 160 166 C192 148 232 146 268 158 V54 C232 42 192 44 160 62 Z"
            fill="#ffffff"
            stroke={ink}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M160 62 V166" stroke={ink} strokeWidth="4" />
          {[30, 52, 38, 66, 44, 58, 34].map((h, i) => (
            <rect
              key={i}
              x={82 + i * 24}
              y={112 - h / 2}
              width="13"
              height={h}
              rx="6.5"
              fill={["#ff8fab", "#8fd8ff", "#9ff0d2", "#c9b8ff"][i % 4]}
              stroke={ink}
              strokeWidth="3"
            />
          ))}
          <circle cx="160" cy="40" r="17" fill="#ff5d73" stroke={ink} strokeWidth="4" />
          <path d="M154 30 l16 10 l-16 10 Z" fill="#ffffff" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
          <path d="M34 34 q12 -14 24 0 q12 14 24 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 5: // Smart Autofill: form fields and a big cursor
      return (
        <svg {...common}>
          <rect width="320" height="200" fill="#c9b8ff" />
          <rect x="52" y="26" width="190" height="152" rx="14" fill="#ffffff" stroke={ink} strokeWidth="5" />
          <path d="M52 40 a14 14 0 0 1 14 -14 h162 a14 14 0 0 1 14 14 v18 H52 Z" fill="#8fd8ff" stroke={ink} strokeWidth="5" />
          <circle cx="72" cy="42" r="6" fill="#ff5d73" stroke={ink} strokeWidth="3" />
          <circle cx="94" cy="42" r="6" fill="#ffe066" stroke={ink} strokeWidth="3" />
          <circle cx="116" cy="42" r="6" fill="#9ff0d2" stroke={ink} strokeWidth="3" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="70" y={74 + i * 34} width="118" height="22" rx="8" fill={i === 1 ? "#fff3bf" : "#f1ecff"} stroke={ink} strokeWidth="3.5" />
              <rect x="80" y={82 + i * 34} width={i === 0 ? 74 : i === 1 ? 92 : 56} height="7" rx="3.5" fill={ink} opacity="0.55" />
            </g>
          ))}
          <path
            d="M212 104 L212 168 L230 152 L240 176 L254 170 L244 146 L268 146 Z"
            fill="#ffffff"
            stroke={ink}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M286 44 l7 16 16 7 -16 7 -7 16 -7 -16 -16 -7 16 -7 Z" fill="#ffb7d5" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 6: // Icon Ether: scattered floating icon particles
      return (
        <svg {...common}>
          <rect width="320" height="200" fill="#8fd8ff" />
          <circle cx="160" cy="100" r="34" fill="#ffffff" stroke={ink} strokeWidth="5" />
          <text x="160" y="114" textAnchor="middle" fontFamily="'Archivo Black', sans-serif" fontSize="30" fill={ink}>
            {"</>"}
          </text>
          {[
            [56, 48, "#ffb7d5"],
            [262, 42, "#ffe066"],
            [48, 150, "#9ff0d2"],
            [272, 152, "#c9b8ff"],
            [108, 34, "#ffffff"],
            [222, 168, "#ffb7d5"],
          ].map(([cx, cy, fill], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="21" fill={String(fill)} stroke={ink} strokeWidth="4" />
              <circle cx={cx} cy={cy} r="6" fill={ink} />
            </g>
          ))}
          <g fill="none" stroke={ink} strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round">
            <path d="M77 56 Q116 74 128 88" />
            <path d="M241 50 Q204 70 192 86" />
            <path d="M69 142 Q104 126 128 114" />
            <path d="M251 144 Q216 128 193 114" />
          </g>
          <path d="M160 14 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6 Z" fill="#ffe066" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    default: // Bord: film frames on a strip
      return (
        <svg {...common}>
          <rect width="320" height="200" fill="#ffb7d5" />
          <g transform="rotate(-4 160 100)">
            <rect x="24" y="52" width="272" height="96" rx="10" fill={ink} />
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x={40 + i * 88}
                y="70"
                width="72"
                height="60"
                rx="7"
                fill={["#8fd8ff", "#ffe066", "#9ff0d2"][i]}
                stroke="#ffffff"
                strokeWidth="4"
              />
            ))}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <g key={i} fill="#ffffff">
                <rect x={36 + i * 34} y="58" width="14" height="8" rx="2" />
                <rect x={36 + i * 34} y="134" width="14" height="8" rx="2" />
              </g>
            ))}
            <path d="M70 88 l22 12 l-22 12 Z" fill="#ffffff" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
            <circle cx="160" cy="100" r="15" fill="#ffffff" stroke={ink} strokeWidth="3.5" />
            <path d="M153 92 l14 8 l-14 8 Z" fill={ink} />
            <path d="M238 88 l22 12 l-22 12 Z" fill="#ffffff" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
          </g>
          <path d="M30 178 q14 -14 28 0 q14 14 28 0 q14 -14 28 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <circle cx="290" cy="34" r="14" fill="#ffe066" stroke={ink} strokeWidth="4" />
        </svg>
      );
  }
}

const aboutPanels = [
  { heading: "dear diary: hello!", body: ABOUT.CONTENT1, tone: styles.journalPink },
  { heading: "the official sticker", body: ABOUT.CONTENT2, tone: styles.journalSky },
  { heading: "field notes + daydreams", body: ABOUT.CONTENT3, tone: styles.journalMint },
];

export function StyleTwentyNineArchive() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 29: Memphis and Y2K Sticker Sheet`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Permanent+Marker&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className={styles.desktop}>
        <main className={styles.sheet}>
          <div className={styles.taskbar}>
            <span className={styles.taskbarStart}>★ STYLE 29</span>
            <span className={styles.taskbarItem}>sticker_album.exe</span>
            <span className={styles.taskbarItem}>{LANDING.ROLE}</span>
            <span className={styles.taskbarCounts}>
              {PRODUCTS.length} windows · {LANDING.KEYWORDS.length} stickers ·{" "}
              {TECHSTACK.ICONS.length} tools
            </span>
          </div>
          <div className={styles.checker} aria-hidden="true" />

          <header className={styles.hero}>
            <ConfettiField />
            <Sparkle className={`${styles.sparkle} ${styles.sparkleA}`} />
            <Sparkle className={`${styles.sparkle} ${styles.sparkleB}`} />
            <Sparkle className={`${styles.sparkle} ${styles.sparkleC}`} />
            <div className={styles.heroMain}>
              <p className={styles.heroKicker}>
                <span>peel here</span> the official sticker album of
              </p>
              <h1 className={styles.chromeName} aria-label={LANDING.NAME}>
                <span className={styles.chromeShadow} aria-hidden="true">
                  Adele
                  <br />
                  Beitvashahi
                </span>
                <span className={styles.chromeFace} aria-hidden="true">
                  Adele
                  <br />
                  Beitvashahi
                </span>
              </h1>
              <Squiggle className={styles.heroSquiggle} />
              <div className={styles.roleBadge} aria-hidden="true">
                <span>
                  {LANDING.ROLE}
                  <small>100% collectible</small>
                </span>
              </div>
              <p className={styles.srOnly}>{LANDING.ROLE}</p>
              <SmileySticker />
            </div>

            <div className={styles.heroSide}>
              <div className={styles.speechSticker}>
                <p className={styles.intro}>
                  {LANDING.CONTENT}{" "}
                  <mark>accessible, fast, secure,</mark> and thoughtfully
                  written.
                </p>
                <p className={styles.extras}>{LANDING.EXTRAS}</p>
              </div>
              <nav className={styles.contactStickers} aria-label="Contact links">
                {contactLinks.map(([label, href], index) => (
                  <a
                    key={label}
                    className={`${styles.contactSticker} ${styles[`contactTone${index % 5}`]}`}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer">
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </nav>
              <p className={styles.eduTape}>
                <span aria-hidden="true">✂</span> {EDUCATION.TITLE} —{" "}
                {EDUCATION.DEGREE}
              </p>
            </div>
          </header>

          <section className={styles.section} aria-labelledby="s29-keywords">
            <div className={styles.sectionHead}>
              <span className={styles.sectionNumber} aria-hidden="true">01</span>
              <div>
                <p className={styles.sectionKicker}>collect them all</p>
                <h2 id="s29-keywords">The keyword sticker sheet</h2>
              </div>
              <span className={styles.sectionCount}>
                {LANDING.KEYWORDS.length} stickers, zero duplicates
              </span>
            </div>
            <ol className={styles.keywordSheet}>
              {LANDING.KEYWORDS.map((keyword, index) => (
                <li
                  key={keyword}
                  className={`${styles.keywordSticker} ${styles[`keywordTone${index % 6}`]} ${styles[`keywordShape${index % 4}`]}`}>
                  <span className={styles.keywordIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {keyword}
                </li>
              ))}
            </ol>
          </section>

          <div className={styles.zigzag} aria-hidden="true" />

          <section className={styles.section} aria-labelledby="s29-work">
            <div className={styles.sectionHead}>
              <span className={styles.sectionNumber} aria-hidden="true">02</span>
              <div>
                <p className={styles.sectionKicker}>double-click to open</p>
                <h2 id="s29-work">Project windows</h2>
              </div>
              <span className={styles.sectionCount}>
                {PRODUCTS.length} windows stuck to the desktop
              </span>
            </div>

            <div className={styles.projects}>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
                return (
                  <article
                    key={product.TITLE}
                    className={`${styles.projectWindow} ${index % 2 ? styles.projectTiltRight : styles.projectTiltLeft}`}>
                    <div className={`${styles.windowBar} ${styles[`windowTone${index % 4}`]}`}>
                      <span className={styles.windowDots} aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className={styles.windowFile}>
                        {product.TITLE.toLowerCase().replace(/[^a-z0-9]+/g, "_")}
                        .exe
                      </span>
                      <span className={styles.windowNumber}>
                        WIN {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <figure className={styles.projectFigure}>
                      {thumbnail ? (
                        <>
                          <img
                            src={thumbnail}
                            alt={`${product.TITLE} preview`}
                            loading="lazy"
                          />
                          <span className={styles.tapeStrip} aria-hidden="true" />
                          <span className={styles.motifMark} aria-hidden="true">
                            <ProjectMotif index={index} />
                          </span>
                        </>
                      ) : (
                        <ProjectMotif index={index} />
                      )}
                      <figcaption>
                        {thumbnail
                          ? `${product.TITLE}, taped photo sticker`
                          : `${product.TITLE}, hand-drawn motif sticker`}
                      </figcaption>
                    </figure>
                    <div className={styles.projectBody}>
                      <h3>{product.TITLE}</h3>
                      {product.CONTENT.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      <ul
                        className={styles.stackStickers}
                        aria-label={`${product.TITLE} technology stack`}>
                        {product.STACK.map((tech) => (
                          <li key={tech}>{prettyTechName(tech)}</li>
                        ))}
                      </ul>
                      <div className={styles.projectLinks}>
                        {product.LINKS.LINK ? (
                          <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                            Live <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                        {product.LINKS.CODE ? (
                          <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                            Code <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                        {product.LINKS.VIDEO ? (
                          <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                            Video <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <div className={styles.checker} aria-hidden="true" />

          <section className={styles.section} aria-labelledby="s29-about">
            <div className={styles.sectionHead}>
              <span className={styles.sectionNumber} aria-hidden="true">03</span>
              <div>
                <p className={styles.sectionKicker}>do not read!! (please read)</p>
                <h2 id="s29-about">The sticker journal</h2>
              </div>
              <span className={styles.sectionCount}>3 pages, taped in</span>
            </div>

            <div className={styles.journal}>
              {aboutPanels.map((panel, index) => (
                <article
                  key={panel.heading}
                  className={`${styles.journalPanel} ${panel.tone} ${index % 2 ? styles.journalTiltRight : styles.journalTiltLeft}`}>
                  <span className={styles.journalTape} aria-hidden="true" />
                  <h3>{panel.heading}</h3>
                  {panel.body
                    .split("\n\n")
                    .filter(Boolean)
                    .map((paragraph) => (
                      <p key={paragraph}>{paragraph.trim()}</p>
                    ))}
                  <span className={styles.journalPage} aria-hidden="true">
                    page {index + 1} / 3
                  </span>
                </article>
              ))}
              <aside className={styles.eduBadge}>
                <span className={styles.eduBadgeKicker}>education</span>
                <strong>{EDUCATION.TITLE}</strong>
                <span>{EDUCATION.DEGREE}</span>
              </aside>
            </div>
          </section>

          <div className={styles.zigzag} aria-hidden="true" />

          <section className={styles.section} aria-labelledby="s29-stack">
            <div className={styles.sectionHead}>
              <span className={styles.sectionNumber} aria-hidden="true">04</span>
              <div>
                <p className={styles.sectionKicker}>the index sheet</p>
                <h2 id="s29-stack">Sticker index: the toolbox</h2>
              </div>
              <span className={styles.sectionCount}>
                {TECHSTACK.ICONS.length} tools, alphabet-ish
              </span>
            </div>
            <ol className={styles.stackIndex}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li key={tech}>
                  <span
                    className={`${styles.stackChip} ${styles[`keywordTone${index % 6}`]}`}
                    aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {prettyTechName(tech)}
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section} aria-labelledby="s29-blog">
            <div className={styles.sectionHead}>
              <span className={styles.sectionNumber} aria-hidden="true">05</span>
              <div>
                <p className={styles.sectionKicker}>shiny! glossy! clickable!</p>
                <h2 id="s29-blog">Blog badges</h2>
              </div>
              <span className={styles.sectionCount}>
                {BLOGPOSTS.length} badges, still sticky
              </span>
            </div>
            <div className={styles.blogBadges}>
              {BLOGPOSTS.map((post, index) => (
                <a
                  key={post.LINK}
                  className={`${styles.blogBadge} ${index % 2 ? styles.blogBadgeSky : styles.blogBadgePink}`}
                  href={post.LINK}
                  target="_blank"
                  rel="noreferrer">
                  <span className={styles.blogBadgeKicker} aria-hidden="true">
                    ★ read me ★
                  </span>
                  <span className={styles.blogBadgeTitle}>{post.TITLE}</span>
                  <span className={styles.blogBadgeArrow} aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </section>

          <footer className={styles.colophon}>
            <Squiggle className={styles.colophonSquiggle} />
            <p className={styles.colophonName}>
              {LANDING.NAME} · {LANDING.ROLE}
            </p>
            <p className={styles.colophonNote}>
              End of the sticker sheet. No stickers were harmed; several were
              stuck slightly crooked on purpose.
            </p>
            <nav className={styles.colophonLinks} aria-label="Contact links">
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
          </footer>
        </main>
        <FavoritesFooter />
        <StylePager currentStyle={29} archive />
      </div>
    </>
  );
}
