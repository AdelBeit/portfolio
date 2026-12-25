import Head from "next/head";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../../data/portfolio.data";
import { StylePager, FavoritesFooter } from "../StylePager";
import styles from "../../../styles/archive/Style05Archive.module.css";

/*
  Style 05: Japanese Swiss.
  One bone poster sheet on a strict numbered grid. A single red sun is the
  governing geometry; everything else is black ink, ink wash, and bone.
  Vertical Japanese is limited to simple labels set beside their English
  equivalents and hidden from assistive technology as decoration.
*/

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
    figma: "Figma",
    github: "GitHub",
    gitlab: "GitLab",
    bitbucket: "Bitbucket",
    android: "Android",
    swift: "Swift",
    jira: "Jira",
    docker: "Docker",
    netlify: "Netlify",
    vercel: "Vercel",
    yarn: "Yarn",
    npm: "npm",
    pnpm: "pnpm",
    heroku: "Heroku",
    git: "Git",
    python: "Python",
    svelte: "Svelte",
    express: "Express",
    mysql: "MySQL",
    react: "React",
    typescript: "TypeScript",
    javascript: "JavaScript",
    playwright: "Playwright",
    bootstrap: "Bootstrap",
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

type Product = (typeof PRODUCTS)[number];

function thumbnailOf(product: Product): string | undefined {
  const links = product.LINKS as { THUMBNAIL?: string };
  return links.THUMBNAIL || undefined;
}

/* ------------------------------------------------------------------ */
/* Hero artwork: red sun, ink mountains, mist bands, wave arcs.        */
/* Drawn in code. The sun centre sits on the panel grid; the mountain  */
/* planes are sharp Swiss geometry softened by dry-brush edge strokes. */
/* ------------------------------------------------------------------ */

function HeroArtwork() {
  return (
    <svg
      className={styles.heroArt}
      viewBox="0 0 800 940"
      role="img"
      aria-label="Ink drawing of layered mountains and wave arcs in front of a large red sun"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="s5-ink-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3833" />
          <stop offset="100%" stopColor="#6d6a61" />
        </linearGradient>
        <linearGradient id="s5-ink-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c1b18" />
          <stop offset="100%" stopColor="#45423b" />
        </linearGradient>
        <linearGradient id="s5-ink-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d0d0b" />
          <stop offset="100%" stopColor="#26241f" />
        </linearGradient>
        <linearGradient id="s5-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d43a26" />
          <stop offset="100%" stopColor="#b92c1a" />
        </linearGradient>
      </defs>

      {/* faint construction grid inside the panel */}
      <g stroke="#141310" strokeWidth="1" opacity="0.14">
        <path d="M200 0V940M400 0V940M600 0V940" />
        <path d="M0 235H800M0 470H800M0 705H800" />
      </g>

      {/* the one red sun, cropped by the panel edge */}
      <circle className={styles.sunDisc} cx="565" cy="315" r="252" fill="url(#s5-sun)" />

      {/* sparse birds, two strokes each */}
      <g fill="none" stroke="#141310" strokeWidth="5" strokeLinecap="round">
        <path d="M118 168q22-20 44 0q22-20 44 0" />
        <path d="M196 226q16-15 32 0q16-15 32 0" opacity="0.65" />
        <path d="M84 262q13-12 26 0q13-12 26 0" opacity="0.45" />
      </g>

      {/* far ridge: palest ink, longest diagonal */}
      <path
        d="M-20 560L210 392L360 486L545 356L700 452L820 398V940H-20Z"
        fill="url(#s5-ink-far)"
        opacity="0.55"
      />
      {/* dry-brush strokes along the far ridge */}
      <g fill="none" stroke="#141310" strokeWidth="3" opacity="0.35" strokeLinecap="round">
        <path d="M210 392l70 44M545 356l66 40M360 486l-58-38" />
      </g>

      {/* mist band one, on a grid line */}
      <rect className={styles.mistBand} x="-20" y="512" width="840" height="34" fill="#f2ecdf" opacity="0.88" />

      {/* middle ridge */}
      <path
        d="M-20 668L150 520L315 612L470 492L640 600L820 512V940H-20Z"
        fill="url(#s5-ink-mid)"
        opacity="0.82"
      />
      <g fill="none" stroke="#f2ecdf" strokeWidth="3" opacity="0.28" strokeLinecap="round">
        <path d="M150 520l58 34M470 492l60 38M315 612l-52-30" />
      </g>

      {/* mist band two */}
      <rect className={styles.mistBandSlow} x="-20" y="640" width="840" height="26" fill="#f2ecdf" opacity="0.92" />

      {/* near ridge: full black ink, sharpest plane */}
      <path
        d="M-20 800L190 640L350 736L520 622L690 724L820 660V940H-20Z"
        fill="url(#s5-ink-near)"
      />
      {/* snow/ink highlights cut into the near ridge */}
      <g fill="#f2ecdf" opacity="0.9">
        <path d="M190 640l34 26l-20 6l-14-14l-16 12Z" />
        <path d="M520 622l32 24l-19 6l-13-13l-15 11Z" />
      </g>
      {/* vertical ink drips / rain lines on the near slope */}
      <g stroke="#f2ecdf" strokeWidth="2" opacity="0.22">
        <path d="M120 716v70M250 700v88M430 706v76M610 700v84M730 716v64" />
      </g>

      {/* wave arcs: concentric system rising from the base */}
      <g fill="none" stroke="#f2ecdf" strokeWidth="4" opacity="0.85">
        <path d="M60 940a120 120 0 0 1 240 0" />
        <path d="M100 940a80 80 0 0 1 160 0" opacity="0.7" />
        <path d="M140 940a40 40 0 0 1 80 0" opacity="0.55" />
        <path d="M430 940a150 150 0 0 1 300 0" />
        <path d="M480 940a100 100 0 0 1 200 0" opacity="0.7" />
        <path d="M530 940a50 50 0 0 1 100 0" opacity="0.55" />
      </g>
      {/* foam dots on the wave crests */}
      <g fill="#f2ecdf">
        <circle cx="180" cy="822" r="6" />
        <circle cx="132" cy="848" r="4" opacity="0.7" />
        <circle cx="580" cy="792" r="6" />
        <circle cx="520" cy="826" r="4" opacity="0.7" />
        <circle cx="652" cy="830" r="4" opacity="0.6" />
      </g>

      {/* pine branch entering from the top-left corner, abstract needles */}
      <g stroke="#141310" strokeLinecap="round">
        <path d="M-10 60Q120 84 238 44" fill="none" strokeWidth="7" />
        <g strokeWidth="3" opacity="0.85">
          <path d="M52 66l-18 44M52 66l6 48M52 66l28 38" />
          <path d="M118 70l-16 42M118 70l8 46M118 70l30 34" />
          <path d="M182 58l-14 38M182 58l10 42M182 58l30 28" />
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Per-plate ink motifs. One drawing per project, monochrome only.     */
/* ------------------------------------------------------------------ */

function PlateMotif({ index, title }: { index: number; title: string }) {
  const common = {
    className: styles.motifArt,
    viewBox: "0 0 400 300",
    role: "img" as const,
    "aria-label": `Ink drawing for ${title}`,
    preserveAspectRatio: "xMidYMid slice",
  };
  const ink = "#141310";
  const bone = "#f2ecdf";
  const wash = "#d9d2c0";

  switch (index) {
    case 0:
      /* Jamroom: sound rings over instrument keys */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={wash} />
          <g fill="none" stroke={ink}>
            <circle cx="200" cy="128" r="96" strokeWidth="3" opacity="0.35" />
            <circle cx="200" cy="128" r="68" strokeWidth="4" opacity="0.6" />
            <circle cx="200" cy="128" r="42" strokeWidth="5" />
          </g>
          <circle cx="200" cy="128" r="14" fill={ink} />
          <g fill={ink}>
            <circle cx="104" cy="70" r="7" />
            <circle cx="302" cy="58" r="5" opacity="0.7" />
            <circle cx="326" cy="168" r="6" opacity="0.5" />
            <circle cx="78" cy="176" r="5" opacity="0.6" />
          </g>
          <g>
            {Array.from({ length: 10 }, (_, i) => (
              <rect key={i} x={36 + i * 34} y="238" width="26" height="44" fill={bone} stroke={ink} strokeWidth="2" />
            ))}
            {Array.from({ length: 7 }, (_, i) => (
              <rect key={i} x={58 + i * 48} y="238" width="16" height="27" fill={ink} />
            ))}
          </g>
        </svg>
      );
    case 1:
      /* Shift Calendarizer: calendar grid under a scan line */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={wash} />
          <rect x="70" y="42" width="260" height="216" fill={bone} stroke={ink} strokeWidth="3" />
          <rect x="70" y="42" width="260" height="36" fill={ink} />
          <g fill={bone}>
            <circle cx="108" cy="60" r="6" />
            <circle cx="292" cy="60" r="6" />
          </g>
          <g stroke={ink} strokeWidth="1.5" opacity="0.55">
            <path d="M107 78V258M144 78V258M181 78V258M218 78V258M255 78V258M292 78V258" />
            <path d="M70 114H330M70 150H330M70 186H330M70 222H330" />
          </g>
          <g fill={ink}>
            <rect x="110" y="117" width="31" height="30" />
            <rect x="184" y="153" width="31" height="30" opacity="0.75" />
            <rect x="258" y="189" width="31" height="30" opacity="0.5" />
            <rect x="147" y="225" width="31" height="30" opacity="0.9" />
          </g>
          <path d="M40 196H360" stroke={ink} strokeWidth="5" />
          <path d="M360 196l-16-9v18Z" fill={ink} />
        </svg>
      );
    case 2:
      /* Shelter Donation Manager: roof lines over a donation slot */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={wash} />
          <g fill="none" stroke={ink} strokeLinecap="square">
            <path d="M52 150L200 52L348 150" strokeWidth="10" />
            <path d="M86 168L200 92L314 168" strokeWidth="5" opacity="0.6" />
            <path d="M112 186L200 128L288 186" strokeWidth="3" opacity="0.4" />
          </g>
          <g stroke={ink} strokeWidth="6">
            <path d="M96 176V258M304 176V258" />
          </g>
          <rect x="140" y="196" width="120" height="62" fill={bone} stroke={ink} strokeWidth="3" />
          <rect x="162" y="212" width="76" height="9" fill={ink} />
          <circle cx="200" cy="176" r="17" fill="none" stroke={ink} strokeWidth="4" />
          <path d="M200 159v-14M188 166l-10-10M212 166l10-10" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M52 258H348" stroke={ink} strokeWidth="4" />
        </svg>
      );
    case 3:
      /* Scrabble Buddy: letter tiles on a ruled board */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={wash} />
          <g stroke={ink} strokeWidth="1.5" opacity="0.4">
            <path d="M40 60H360M40 110H360M40 160H360M40 210H360M40 260H360" />
            <path d="M90 30V280M140 30V280M190 30V280M240 30V280M290 30V280" />
          </g>
          {[
            ["S", 42, 112],
            ["C", 92, 112],
            ["R", 142, 112],
            ["A", 192, 112],
            ["B", 242, 112],
            ["B", 292, 112],
            ["L", 192, 162],
            ["E", 192, 212],
          ].map(([letter, x, y]) => (
            <g key={`${letter}-${x}-${y}`}>
              <rect x={Number(x)} y={Number(y)} width="46" height="46" fill={bone} stroke={ink} strokeWidth="3" />
              <text
                x={Number(x) + 23}
                y={Number(y) + 32}
                textAnchor="middle"
                fontSize="26"
                fontWeight="700"
                fill={ink}
                fontFamily="inherit"
              >
                {letter}
              </text>
            </g>
          ))}
          <circle cx="318" cy="66" r="22" fill="none" stroke={ink} strokeWidth="4" />
          <path d="M334 82l24 24" stroke={ink} strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 4:
      /* Audiobook Generator: voice waveform over an open book */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={wash} />
          <g fill={ink}>
            {[26, 54, 88, 44, 112, 70, 128, 58, 96, 38, 76, 48, 24].map((h, i) => (
              <rect key={i} x={52 + i * 24} y={118 - h / 2} width="11" height={h} opacity={0.45 + (i % 4) * 0.16} />
            ))}
          </g>
          <path d="M52 118H348" stroke={ink} strokeWidth="2" opacity="0.5" />
          <g fill={bone} stroke={ink} strokeWidth="3">
            <path d="M200 216C160 196 108 192 66 202V262C108 252 160 256 200 274Z" />
            <path d="M200 216C240 196 292 192 334 202V262C292 252 240 256 200 274Z" />
          </g>
          <g stroke={ink} strokeWidth="2" opacity="0.55">
            <path d="M84 220c34-7 74-4 100 8M84 238c34-7 74-4 100 8M216 228c26-12 66-15 100-8M216 246c26-12 66-15 100-8" fill="none" />
          </g>
          <circle cx="200" cy="118" r="30" fill={bone} stroke={ink} strokeWidth="4" />
          <path d="M192 103l24 15l-24 15Z" fill={ink} />
        </svg>
      );
    case 5:
      /* Smart Autofill: form fields being completed, cursor and checks */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={wash} />
          <rect x="76" y="34" width="248" height="232" fill={bone} stroke={ink} strokeWidth="3" />
          <rect x="76" y="34" width="248" height="30" fill={ink} />
          <g>
            {[92, 140, 188].map((y, row) => (
              <g key={y}>
                <rect x="98" y={y} width="150" height="30" fill="none" stroke={ink} strokeWidth="2.5" />
                <path
                  d={`M108 ${y + 15}h${64 + row * 22}`}
                  stroke={ink}
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity={0.85 - row * 0.2}
                />
                <path
                  d={`M266 ${y + 15}l9 9l16-18`}
                  fill="none"
                  stroke={ink}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))}
          </g>
          <rect x="98" y="228" width="92" height="24" fill={ink} />
          <path d="M252 222l42 20l-18 5l-8 17Z" fill={bone} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 6:
      /* Icon Ether: scattered shapes on orbit arcs */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={wash} />
          <g fill="none" stroke={ink} strokeWidth="2" opacity="0.45">
            <ellipse cx="200" cy="150" rx="158" ry="96" />
            <ellipse cx="200" cy="150" rx="104" ry="62" />
            <ellipse cx="200" cy="150" rx="52" ry="32" />
          </g>
          <circle cx="200" cy="150" r="13" fill={ink} />
          <g fill={ink}>
            <circle cx="86" cy="84" r="15" />
            <rect x="296" y="58" width="27" height="27" opacity="0.8" />
            <path d="M322 196l17 30h-34Z" opacity="0.65" />
            <circle cx="110" cy="222" r="10" opacity="0.75" />
            <rect x="150" y="52" width="17" height="17" opacity="0.55" transform="rotate(24 158 60)" />
            <circle cx="268" cy="238" r="8" opacity="0.6" />
            <path d="M64 150l13 22H51Z" opacity="0.5" />
            <circle cx="348" cy="140" r="7" opacity="0.85" />
          </g>
          <g fill="none" stroke={ink} strokeWidth="3">
            <circle cx="238" cy="96" r="12" />
            <rect x="128" y="168" width="21" height="21" opacity="0.7" />
          </g>
        </svg>
      );
    default:
      /* Bord: film frames beside a watch list */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={wash} />
          <rect x="56" y="30" width="118" height="240" fill={ink} />
          <g fill={bone}>
            {[48, 118, 188].map((y) => (
              <rect key={y} x="76" y={y} width="78" height="52" opacity="0.92" />
            ))}
          </g>
          <g fill={bone} opacity="0.85">
            {[42, 78, 114, 150, 186, 222].map((y) => (
              <g key={y}>
                <rect x="62" y={y} width="8" height="14" />
                <rect x="160" y={y} width="8" height="14" />
              </g>
            ))}
          </g>
          <path d="M104 62l26 15l-26 15Z" fill={ink} />
          <g>
            {[62, 116, 170, 224].map((y, row) => (
              <g key={y}>
                <rect x="212" y={y} width="24" height="24" fill={row < 2 ? ink : bone} stroke={ink} strokeWidth="3" />
                {row < 2 ? (
                  <path
                    d={`M217 ${y + 12}l5 5l9-10`}
                    fill="none"
                    stroke={bone}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : null}
                <path
                  d={`M250 ${y + 7}h${86 - row * 14}M250 ${y + 18}h${58 - row * 8}`}
                  stroke={ink}
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity={0.85 - row * 0.16}
                />
              </g>
            ))}
          </g>
        </svg>
      );
  }
}

/* ------------------------------------------------------------------ */
/* Shared section furniture                                            */
/* ------------------------------------------------------------------ */

function SectionHead({
  number,
  title,
  japanese,
  fact,
  id,
}: {
  number: string;
  title: string;
  japanese: string;
  fact: string;
  id: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <span className={styles.sectionNumber} aria-hidden="true">
        {number}
      </span>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      <span className={styles.sectionJapanese} lang="ja" aria-hidden="true">
        {japanese}
      </span>
      <span className={styles.sectionFact}>{fact}</span>
    </div>
  );
}

function ProductLinks({ product }: { product: Product }) {
  const rows = [
    ["Live", product.LINKS.LINK],
    ["Code", product.LINKS.CODE],
    ["Video", product.LINKS.VIDEO],
  ] as const;
  return (
    <ul className={styles.plateLinks}>
      {rows
        .filter(([, href]) => Boolean(href))
        .map(([label, href]) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noreferrer">
              <span>{label}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
    </ul>
  );
}

function ContactList({ className }: { className: string }) {
  return (
    <ul className={className}>
      {contactLinks.map(([label, href], i) => (
        <li key={label}>
          <a
            href={href}
            {...(href.startsWith("http")
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
          >
            <span className={styles.contactIndex} aria-hidden="true">
              {pad(i + 1)}
            </span>
            <span>{label}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* The sheet                                                           */
/* ------------------------------------------------------------------ */

export function StyleFiveArchive() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  const lastName = restName.join(" ");
  const aboutColumns = [
    { label: "Note 01", text: ABOUT.CONTENT1 },
    { label: "Note 02", text: ABOUT.CONTENT2 },
    { label: "Note 03", text: ABOUT.CONTENT3 },
  ];

  return (
    <div className={styles.page}>
      <Head>
        <title>{`${LANDING.NAME} · Style 5: Japanese Swiss`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Zen+Kaku+Gothic+New:wght@500;700;900&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.sheet}>
        {/* crop marks */}
        <span className={`${styles.crop} ${styles.cropTl}`} aria-hidden="true" />
        <span className={`${styles.crop} ${styles.cropTr}`} aria-hidden="true" />
        <span className={`${styles.crop} ${styles.cropBl}`} aria-hidden="true" />
        <span className={`${styles.crop} ${styles.cropBr}`} aria-hidden="true" />

        {/* top scale bar: the grid made visible */}
        <header className={styles.scaleBar}>
          <p className={styles.scaleItem}>
            <span className={styles.scaleSquare} aria-hidden="true" />
            Style 05
          </p>
          <p className={styles.scaleItem}>Japanese Swiss</p>
          <p className={styles.scaleItem}>{LANDING.ROLE}</p>
          <p className={styles.scaleItem}>
            {PRODUCTS.length} plates · {LANDING.KEYWORDS.length} keywords ·{" "}
            {TECHSTACK.ICONS.length} tools
          </p>
          <ol className={styles.columnScale} aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <li key={i}>{pad(i + 1)}</li>
            ))}
          </ol>
        </header>

        {/* hero */}
        <section className={styles.hero} aria-labelledby="s5-name">
          <p className={styles.heroVertical} lang="ja" aria-hidden="true">
            作品集
          </p>

          <div className={styles.heroText}>
            <p className={styles.heroKicker}>
              Portfolio sheet <span aria-hidden="true">/</span>{" "}
              <span lang="ja" aria-hidden="true">
                ソフトウェア
              </span>{" "}
              Software
            </p>
            <h1 id="s5-name" className={styles.heroName}>
              <span>{firstName}</span>
              <span>{lastName}</span>
            </h1>
            <p className={styles.heroRole}>{LANDING.ROLE}</p>
            <p className={styles.heroIntro}>
              {LANDING.CONTENT}{" "}
              <strong>{LANDING.KEYWORDS[0]}</strong>,{" "}
              <strong>{LANDING.KEYWORDS[2]}</strong>, and{" "}
              <strong>{LANDING.KEYWORDS[10]}</strong>. The full index of{" "}
              {LANDING.KEYWORDS.length} qualities is printed below.
            </p>
            <ContactList className={styles.heroContacts} />
          </div>

          <figure className={styles.heroFigure}>
            <HeroArtwork />
            <figcaption className={styles.heroCaption}>
              <span>Fig. 05</span>
              <span>Red sun, ink mountains, wave arcs. Drawn in code.</span>
            </figcaption>
          </figure>

          <div className={styles.heroExtras}>
            <p className={styles.factLabel}>In brief</p>
            <p>{LANDING.EXTRAS}</p>
            <dl className={styles.heroFacts}>
              <div>
                <dt>Role</dt>
                <dd>{LANDING.ROLE}</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>
                  {EDUCATION.TITLE}. {EDUCATION.DEGREE}.
                </dd>
              </div>
              <div>
                <dt>Plates</dt>
                <dd>{PRODUCTS.length} projects, numbered 01 to {pad(PRODUCTS.length)}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* keyword index */}
        <section className={styles.keywords} aria-labelledby="s5-keywords">
          <SectionHead
            number="A"
            title="Qualities index"
            japanese="索引"
            fact={`${LANDING.KEYWORDS.length} entries, in the author's order`}
            id="s5-keywords"
          />
          <ol className={styles.keywordGrid}>
            {LANDING.KEYWORDS.map((keyword, i) => (
              <li key={keyword}>
                <span aria-hidden="true">{pad(i + 1)}</span>
                {keyword}
              </li>
            ))}
          </ol>
        </section>

        {/* project plates */}
        <section className={styles.plates} aria-labelledby="s5-works">
          <SectionHead
            number="B"
            title="Works"
            japanese="作品"
            fact={`${PRODUCTS.length} plates`}
            id="s5-works"
          />
          <div className={styles.plateList}>
            {PRODUCTS.map((product, i) => {
              const thumbnail = thumbnailOf(product);
              const flipped = i % 2 === 1;
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.plate} ${flipped ? styles.plateFlipped : ""}`}
                  aria-labelledby={`s5-plate-${i + 1}`}
                >
                  <p className={styles.plateNumber} aria-hidden="true">
                    {pad(i + 1)}
                  </p>
                  <figure className={styles.plateFigure}>
                    {thumbnail ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        className={styles.plateThumb}
                        src={thumbnail}
                        alt={`${product.TITLE} project thumbnail`}
                        loading="lazy"
                      />
                    ) : (
                      <PlateMotif index={i} title={product.TITLE} />
                    )}
                    <figcaption>
                      <span>Plate {pad(i + 1)}</span>
                      <span>
                        {thumbnail
                          ? "Project image, printed in monochrome"
                          : "Ink drawing, no print on file"}
                      </span>
                    </figcaption>
                  </figure>
                  <div className={styles.plateBody}>
                    <p className={styles.plateKicker}>
                      Plate {pad(i + 1)} / {pad(PRODUCTS.length)}
                    </p>
                    <h3 id={`s5-plate-${i + 1}`} className={styles.plateTitle}>
                      {product.TITLE}
                    </h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.plateText}>
                        {paragraph}
                      </p>
                    ))}
                    <div className={styles.plateMeta}>
                      <div>
                        <p className={styles.factLabel}>Stack</p>
                        <ul className={styles.plateStack}>
                          {product.STACK.map((tech) => (
                            <li key={tech}>{prettyTechName(tech)}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className={styles.factLabel}>Links</p>
                        <ProductLinks product={product} />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* about columns */}
        <section className={styles.about} aria-labelledby="s5-about">
          <SectionHead
            number="C"
            title="About"
            japanese="自己紹介"
            fact="Three notes, printed in full"
            id="s5-about"
          />
          <div className={styles.aboutGrid}>
            {aboutColumns.map((column) => (
              <article key={column.label} className={styles.aboutColumn}>
                <h3 className={styles.aboutLabel}>{column.label}</h3>
                {paragraphs(column.text).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ))}
          </div>
          <div className={styles.education}>
            <p className={styles.educationJapanese} lang="ja" aria-hidden="true">
              教育
            </p>
            <div>
              <p className={styles.factLabel}>Education</p>
              <p className={styles.educationTitle}>{EDUCATION.TITLE}</p>
              <p className={styles.educationDegree}>{EDUCATION.DEGREE}</p>
            </div>
            <p className={styles.educationRole}>
              {LANDING.NAME} · {LANDING.ROLE}
            </p>
          </div>
        </section>

        {/* stack index */}
        <section className={styles.stack} aria-labelledby="s5-stack">
          <SectionHead
            number="D"
            title="Technology"
            japanese="技術"
            fact={`${TECHSTACK.ICONS.length} entries`}
            id="s5-stack"
          />
          <ol className={styles.stackGrid}>
            {TECHSTACK.ICONS.map((tech, i) => (
              <li key={tech}>
                <span aria-hidden="true">{pad(i + 1)}</span>
                {prettyTechName(tech)}
              </li>
            ))}
          </ol>
        </section>

        {/* blog articles */}
        <section className={styles.blog} aria-labelledby="s5-blog">
          <SectionHead
            number="E"
            title="Articles"
            japanese="記事"
            fact={`${BLOGPOSTS.length} published links`}
            id="s5-blog"
          />
          <ol className={styles.articleList}>
            {BLOGPOSTS.map((post, i) => (
              <li key={post.LINK}>
                <a href={post.LINK} target="_blank" rel="noreferrer">
                  <span className={styles.articleNumber} aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <span className={styles.articleTitle}>{post.TITLE}</span>
                  <span className={styles.articleArrow} aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* colophon */}
        <footer className={styles.colophon}>
          <p className={styles.colophonMark} aria-hidden="true">
            05
          </p>
          <div className={styles.colophonText}>
            <p className={styles.colophonName}>
              {LANDING.NAME} · {LANDING.ROLE}
            </p>
            <p>
              Style 05, Japanese Swiss. One red sun, black ink, bone paper.
              Set on a twelve-column grid; artwork drawn in code.
            </p>
          </div>
          <ContactList className={styles.colophonContacts} />
        </footer>
      </main>

      <StylePager currentStyle={5} archive />
      <FavoritesFooter />
    </div>
  );
}

export default StyleFiveArchive;
