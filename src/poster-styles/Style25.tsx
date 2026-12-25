import Head from "next/head";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../data/portfolio.data";
import { FavoritesFooter, StylePager } from "./StylePager";
import styles from "../../styles/Style25.module.css";

/* Style 25, Fragmented photography, Path A.
   Layout A, title top left, white ink on a deep cyan sky.
   One solid subject alone: a red barn with white trim and one dark
   cypress beside it, on a green rise under a clear sky, low horizon.
   The sky and the field stay whole. Only the subject is cut, into
   27 upright rectangles of mixed sizes, most shifted or enlarged so
   the inside re-crops at nearly every seam, about half the sides
   opening a narrow gap of sky, the rest butting. Past the outline a
   fringe of 28 smaller pieces, panes of darker sky and thin slivers
   thins sideways, fuller on the left, gathered round two heights.
   Nothing is turned, tilted, shadowed, framed or grained. The type
   sits apart in the left third and nothing in the picture crosses
   it: a two-word didone title in capitals, small tracked geometric
   capitals under it, a short rule, the picture's own nouns, a
   catalogue column at the top right and two foot lines on the grass.
   The page below is the same daylight sheet continued: each product
   picture is cut the same way, the about texts sit on the field,
   and the stack and writing are catalogue lines. */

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
    yarn: "Yarn",
    npm: "npm",
    react: "React",
    typescript: "TypeScript",
    javascript: "JavaScript",
    express: "Express",
    python: "Python",
    playwright: "Playwright",
    bootstrap: "Bootstrap",
    docker: "Docker",
    git: "Git",
    netlify: "Netlify",
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

/* The one drawn scene. Sky and field are painted whole behind the
   pieces; this group is only the subject, so a piece shows the
   subject's own crop and the gaps between pieces show untouched
   sky. Sun from the front-left: lit faces left, deep shade right. */
function BarnSubject() {
  return (
    <g id="s25-barn">
      {/* cypress, the one companion */}
      <path
        d="M1332 272 C1306 360 1292 470 1296 600 C1298 700 1304 770 1310 818 L1358 818 C1364 730 1370 610 1366 490 C1362 390 1352 320 1332 272 Z"
        fill="#2c4634"
      />
      <path
        d="M1332 272 C1314 370 1304 500 1308 640 C1310 720 1314 780 1318 818 L1336 818 C1332 640 1330 440 1332 272 Z"
        fill="#3c5c42"
      />
      <path
        d="M1348 340 C1360 460 1362 620 1356 818 L1372 818 C1376 640 1368 460 1348 340 Z"
        fill="#22382a"
      />
      {/* shadow thrown back to the right */}
      <path d="M1180 818 L1420 818 L1330 862 L1080 862 Z" fill="#46603a" opacity="0.55" />
      {/* stone foundation */}
      <rect x="838" y="772" width="356" height="46" fill="#8b8d84" />
      <path d="M838 772 h356 v14 H838 Z" fill="#767a70" />
      {/* red boards, front face */}
      <rect x="842" y="498" width="348" height="278" fill="#9c4636" />
      <rect x="842" y="498" width="120" height="278" fill="#a84f3c" />
      <rect x="1082" y="498" width="108" height="278" fill="#8a3d2f" />
      <g stroke="#7e3529" strokeWidth="3" opacity="0.65">
        <path d="M886 498 v278 M930 498 v278 M974 498 v278 M1018 498 v278 M1062 498 v278 M1106 498 v278 M1150 498 v278" />
      </g>
      {/* gambrel roof, dark, lit on the left slope */}
      <path d="M806 506 L884 392 L1148 392 L1226 506 Z" fill="#3d4145" />
      <path d="M806 506 L884 392 L968 392 L922 506 Z" fill="#4b5054" />
      <path d="M1064 392 L1148 392 L1226 506 L1128 506 Z" fill="#31353a" />
      <path d="M884 392 h264" stroke="#5a6066" strokeWidth="5" />
      {/* white trim at the eaves and corners */}
      <path d="M806 506 L884 392 L1148 392 L1226 506" fill="none" stroke="#f0ebdd" strokeWidth="10" />
      <rect x="842" y="498" width="14" height="278" fill="#f0ebdd" />
      <rect x="1176" y="498" width="14" height="278" fill="#e6dfcd" />
      {/* loft door under the gable */}
      <rect x="972" y="424" width="88" height="76" fill="#8a3d2f" stroke="#f0ebdd" strokeWidth="8" />
      <path d="M976 428 L1056 496 M1056 428 L976 496" stroke="#f0ebdd" strokeWidth="7" />
      {/* main doors, the warm dark at the centre */}
      <rect x="934" y="596" width="164" height="180" fill="#7c3327" stroke="#f0ebdd" strokeWidth="10" />
      <path d="M1016 596 v180" stroke="#f0ebdd" strokeWidth="8" />
      <path d="M940 602 L1010 770 M1010 602 L940 770 M1022 602 L1092 770 M1092 602 L1022 770" stroke="#e9e2cf" strokeWidth="7" />
      {/* windows, one lit warm */}
      <rect x="872" y="556" width="46" height="62" fill="#e8c877" stroke="#f0ebdd" strokeWidth="7" />
      <rect x="1114" y="556" width="46" height="62" fill="#24343c" stroke="#f0ebdd" strokeWidth="7" />
      <path d="M895 556 v62 M872 587 h46 M1137 556 v62 M1114 587 h46" stroke="#f0ebdd" strokeWidth="4" />
    </g>
  );
}

/* Core pieces over the subject: x, y, w, h, crop shift dx, dy, and
   enlargement. Mixed sizes, no columns or rows, seams crossing the
   boards and the roof rather than following eaves or sills. Four
   stay in register; the rest shift 6 to 16 or enlarge. */
type Piece = [number, number, number, number, number, number, number];

const CORE: Piece[] = [
  [1248, 272, 72, 118, -9, 7, 1],
  [1316, 252, 58, 132, 0, 0, 1],
  [1370, 318, 44, 104, 11, -8, 1.18],
  [812, 372, 96, 128, 8, -11, 1],
  [904, 388, 118, 134, -13, 6, 1.22],
  [1018, 372, 86, 122, 10, 12, 1],
  [1100, 388, 132, 130, 0, 0, 1],
  [1228, 388, 74, 116, -8, -13, 1.3],
  [1298, 398, 88, 126, 12, 9, 1],
  [788, 518, 84, 112, -11, 8, 1.16],
  [868, 484, 126, 118, 7, -9, 1],
  [990, 518, 92, 106, -14, 11, 1.26],
  [1078, 482, 118, 114, 9, -7, 1],
  [1192, 516, 96, 104, 0, 0, 1],
  [1284, 490, 102, 116, -12, 13, 1.2],
  [826, 592, 110, 124, 13, -10, 1],
  [932, 618, 88, 130, -8, 12, 1.32],
  [1016, 602, 136, 118, 11, 8, 1],
  [1148, 616, 94, 126, -13, -11, 1.18],
  [1238, 598, 70, 116, 8, 14, 1],
  [1304, 610, 82, 128, 0, 0, 1],
  [796, 732, 92, 108, -10, -8, 1.24],
  [884, 700, 122, 114, 12, 10, 1],
  [1002, 742, 84, 102, -7, -13, 1.34],
  [1082, 712, 128, 110, 14, 7, 1],
  [1206, 746, 88, 100, -9, 11, 1.16],
  [1290, 706, 96, 112, 10, -9, 1],
];

/* Fringe past the outline, mostly left and right, one flank fuller,
   gathered round the roof height and the door height, fewer and
   smaller with distance. Each carries a crop of the subject's edge,
   never the loft door or the main doors whole. */
const FRINGE: Piece[] = [
  [706, 408, 62, 96, 150, -12, 1],
  [728, 540, 44, 118, 132, 14, 1.15],
  [692, 648, 56, 84, 168, -18, 1],
  [742, 330, 30, 72, 118, 10, 1.25],
  [646, 470, 38, 64, 206, 22, 1],
  [662, 596, 26, 92, 190, -26, 1.2],
  [716, 756, 48, 44, 140, -8, 1],
  [602, 396, 24, 52, 252, 30, 1.3],
  [612, 682, 30, 40, 238, -34, 1],
  [566, 540, 16, 66, 288, 18, 1.4],
  [576, 318, 18, 34, 276, 44, 1],
  [526, 624, 12, 30, 330, -48, 1.5],
  [540, 452, 10, 44, 318, 52, 1],
  [496, 560, 8, 22, 362, -60, 1.5],
  [1426, 452, 54, 104, -128, 12, 1],
  [1418, 600, 40, 88, -112, -16, 1.18],
  [1448, 336, 32, 68, -150, -10, 1],
  [1436, 724, 44, 52, -136, 8, 1.22],
  [1502, 516, 28, 60, -196, 24, 1],
  [1492, 392, 20, 44, -184, -28, 1.3],
  [1512, 656, 22, 38, -208, -20, 1],
  [1546, 470, 14, 48, -244, 36, 1.4],
  [1552, 596, 12, 30, -252, -42, 1],
  [1580, 540, 8, 24, -282, 54, 1.5],
  [760, 262, 20, 40, 96, 58, 1.2],
  [1396, 246, 24, 46, -84, 64, 1],
  [684, 806, 36, 26, 176, -22, 1.1],
  [1458, 800, 30, 24, -158, -18, 1],
];

/* Panes of sky from higher up: darker than the sky beside them,
   edged with a light hairline on two or three sides, never bare
   and never lighter than the sky. */
const PANES: Array<[number, number, number, number]> = [
  [640, 288, 74, 52],
  [1468, 268, 58, 86],
  [700, 470, 40, 62],
  [1476, 706, 66, 44],
];

/* Slivers: thin slices of the subject, half paled to a light line
   that still carries it, half dark with a light lip. */
const SLIVERS: Array<[number, number, number, number, number, boolean]> = [
  [652, 360, 5, 128, 214, true],
  [1462, 420, 6, 112, -164, false],
  [596, 500, 4, 92, 268, false],
  [1528, 560, 5, 84, -228, true],
  [560, 660, 3, 64, 304, true],
  [1564, 380, 4, 58, -266, false],
  [738, 640, 7, 96, 122, false],
  [1408, 540, 5, 104, -104, true],
];

function PieceGroup({ pieces, prefix }: { pieces: Piece[]; prefix: string }) {
  return (
    <>
      {pieces.map(([x, y, w, h, dx, dy, s], i) => (
        <g key={`${prefix}${i}`}>
          <clipPath id={`s25-${prefix}-${i}`}>
            <rect x={x} y={y} width={w} height={h} />
          </clipPath>
          <g clipPath={`url(#s25-${prefix}-${i})`}>
            <use
              href="#s25-barn"
              transform={`translate(${dx} ${dy}) translate(${x + w / 2} ${y + h / 2}) scale(${s}) translate(${-(x + w / 2)} ${-(y + h / 2)})`}
            />
          </g>
          {/* a light lip on one side of some pieces, where the cut
              catches the sun; never a rim round the whole piece */}
          {i % 3 === 0 ? (
            <path d={`M${x} ${y} h${w}`} stroke="#f7fbfa" strokeOpacity="0.5" strokeWidth="1.5" />
          ) : null}
          {i % 4 === 1 ? (
            <path d={`M${x} ${y} v${h}`} stroke="#f7fbfa" strokeOpacity="0.4" strokeWidth="1.5" />
          ) : null}
        </g>
      ))}
    </>
  );
}

function HeroPicture() {
  return (
    <svg
      className={styles.heroArt}
      viewBox="0 0 1600 1020"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true">
      <defs>
        <linearGradient id="s25-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a617c" />
          <stop offset="0.5" stopColor="#38748f" />
          <stop offset="0.68" stopColor="#7fb0c0" />
          <stop offset="0.86" stopColor="#c2dcd8" />
          <stop offset="1" stopColor="#cfe0dc" />
        </linearGradient>
        <linearGradient id="s25-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7d9a58" />
          <stop offset="0.45" stopColor="#64824a" />
          <stop offset="1" stopColor="#47643a" />
        </linearGradient>
        <filter id="s25-soft" x="-2%" y="-2%" width="104%" height="104%">
          <feGaussianBlur stdDeviation="0.55" />
        </filter>
        <filter id="s25-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="25" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0" />
        </filter>
        <BarnSubject />
      </defs>

      {/* the untouched sky and field */}
      <rect width="1600" height="818" fill="url(#s25-sky)" />
      <rect y="818" width="1600" height="202" fill="url(#s25-field)" />
      <g fill="#87a55e" opacity="0.5">
        <path d="M0 858 L1600 842 L1600 872 L0 892 Z" />
        <path d="M0 936 L1600 916 L1600 950 L0 976 Z" />
      </g>
      <rect width="1600" height="1020" filter="url(#s25-noise)" opacity="0.5" />

      <g filter="url(#s25-soft)">
        <PieceGroup pieces={CORE} prefix="core" />
        <PieceGroup pieces={FRINGE} prefix="fringe" />
        {SLIVERS.map(([x, y, w, h, dx, pale], i) => (
          <g key={`sliver${i}`}>
            <clipPath id={`s25-sliver-${i}`}>
              <rect x={x} y={y} width={w} height={h} />
            </clipPath>
            <g clipPath={`url(#s25-sliver-${i})`}>
              <use href="#s25-barn" transform={`translate(${dx} 0)`} />
              {pale ? (
                <rect x={x} y={y} width={w} height={h} fill="#eef4f0" opacity="0.42" />
              ) : (
                <rect x={x} y={y} width="1.5" height={h} fill="#f7fbfa" opacity="0.65" />
              )}
            </g>
          </g>
        ))}
        {PANES.map(([x, y, w, h], i) => (
          <g key={`pane${i}`}>
            <rect x={x} y={y} width={w} height={h} fill="#4d87a0" opacity="0.5" />
            <path
              d={`M${x} ${y} h${w} M${x + w} ${y} v${h}`}
              stroke="#f7fbfa"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* A product picture cut the same way: the thumbnail itself in
   irregular upright pieces over untouched sky, a few pieces past
   the outline, gaps where the sky shows through. */
const THUMB_PIECES: Array<[number, number, number, number, number, number]> = [
  // x, y, w, h in percent of the picture, then crop shift in px
  [6, 8, 30, 42, 7, -6],
  [37, 5, 24, 48, -9, 8],
  [62, 10, 32, 38, 11, -10],
  [9, 52, 26, 40, -8, 9],
  [36, 55, 30, 37, 10, -7],
  [67, 50, 27, 44, -12, 11],
  [0, 30, 5, 34, 14, -14],
  [95, 24, 5, 40, -14, 12],
  [22, 0, 16, 6, 6, 10],
  [74, 93, 18, 7, -7, -10],
  [2, 78, 7, 16, 16, -8],
  [92, 72, 8, 18, -16, 9],
];

function ProductPicture({
  product,
  index,
}: {
  product: (typeof PRODUCTS)[number];
  index: number;
}) {
  const thumb =
    "THUMBNAIL" in product.LINKS && product.LINKS.THUMBNAIL
      ? product.LINKS.THUMBNAIL
      : null;

  if (!thumb) {
    /* No photograph supplied for this one: the barn again, cut
       smaller, as a drawn substitute. */
    return (
      <figure className={styles.picture}>
        <svg
          className={styles.miniArt}
          viewBox="430 180 1040 700"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true">
          <rect x="430" y="180" width="1040" height="638" fill="#8fb8c4" />
          <rect x="430" y="818" width="1040" height="62" fill="#64824a" />
          <g>
            {[...CORE, ...FRINGE.filter((_, i) => i % 3 === index % 3)].map(
              ([x, y, w, h, dx, dy, s], i) => (
                <g key={i}>
                  <clipPath id={`s25-mini-${index}-${i}`}>
                    <rect x={x} y={y} width={w} height={h} />
                  </clipPath>
                  <g clipPath={`url(#s25-mini-${index}-${i})`}>
                    <use
                      href="#s25-barn"
                      transform={`translate(${dx} ${dy}) translate(${x + w / 2} ${y + h / 2}) scale(${s}) translate(${-(x + w / 2)} ${-(y + h / 2)})`}
                    />
                  </g>
                </g>
              ),
            )}
          </g>
        </svg>
        <figcaption>
          {product.TITLE}. No photograph supplied, so the barn is cut
          smaller in its place.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className={styles.picture}>
      <div className={styles.thumbField}>
        {THUMB_PIECES.map(([x, y, w, h, dx, dy], i) => (
          <span
            key={i}
            aria-hidden="true"
            className={styles.thumbPiece}
            style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}>
            <img
              src={thumb}
              alt=""
              loading="lazy"
              style={{
                width: `${(100 / w) * 100}%`,
                height: `${(100 / h) * 100}%`,
                left: `${(-x / w) * 100}%`,
                top: `${(-y / h) * 100}%`,
                transform: `translate(${dx}px, ${dy}px)`,
              }}
            />
          </span>
        ))}
        <img
          className={styles.thumbWhole}
          src={thumb}
          alt={`${product.TITLE} preview, shown cut into upright pieces`}
          loading="lazy"
        />
      </div>
      <figcaption>{product.TITLE}, cut into upright pieces.</figcaption>
    </figure>
  );
}

export default function Style25() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 25: Fragmented photography`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+Display:opsz,wdth,wght@6..144,62.5..100,300..600&family=Outfit:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <header className={styles.hero}>
          <HeroPicture />

          <div className={styles.label}>
            <h1 className={styles.name} aria-label={LANDING.NAME}>
              <span aria-hidden="true">Adele</span>
              <span aria-hidden="true">Beitvashahi</span>
            </h1>
            <p className={styles.subtitle}>
              Software
              <br />
              Engineer
              <br />
              in daylight
            </p>
            <span className={styles.rule} aria-hidden="true" />
            <p className={styles.nouns} aria-hidden="true">
              Roof
              <br />
              Boards
              <br />
              Trim
              <br />
              Grass
            </p>
          </div>

          <div className={styles.catalogue} aria-hidden="true">
            <p>
              Daylight
              <br />
              study
            </p>
            <span className={styles.rule} />
            <p>
              One barn
              <br />
              held
              <br />
              together
              <br />
              by pieces
            </p>
          </div>

          <div className={styles.footLines} aria-hidden="true">
            <p>Boards / sky / grass</p>
            <p>Red barn</p>
          </div>
        </header>

        <section className={styles.intro} aria-labelledby="s25-intro">
          <div className={styles.introText}>
            <p className={styles.caps}>The label, continued</p>
            <h2 id="s25-intro">What the pieces hold</h2>
            <p className={styles.introLead}>
              {LANDING.CONTENT} {LANDING.KEYWORDS.slice(0, 5).join(", ")},
              and the rest of the list below.
            </p>
            <p className={styles.keywords}>
              {LANDING.KEYWORDS.map((keyword, i) => (
                <span key={keyword}>
                  {keyword}
                  {i < LANDING.KEYWORDS.length - 1 ? (
                    <span className={styles.slash} aria-hidden="true">
                      {" / "}
                    </span>
                  ) : (
                    "."
                  )}
                </span>
              ))}
            </p>
          </div>
          <nav className={styles.contacts} aria-label="Contact links">
            <p className={styles.caps}>Correspondence</p>
            {contactLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer">
                <span>{label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </section>

        <section className={styles.work} aria-labelledby="s25-work">
          <div className={styles.sectionHead}>
            <p className={styles.caps}>{PRODUCTS.length} subjects, each cut once</p>
            <h2 id="s25-work">The work</h2>
          </div>

          <div className={styles.entries}>
            {PRODUCTS.map((product, index) => (
              <article
                className={`${styles.entry} ${index % 3 === 1 ? styles.entryShift : ""} ${index % 3 === 2 ? styles.entryShiftFar : ""}`}
                key={product.TITLE}>
                <ProductPicture product={product} index={index} />
                <div className={styles.entryText}>
                  <p className={styles.caps}>
                    {pad(index + 1)} / {pad(PRODUCTS.length)}
                  </p>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <p className={styles.stackLine}>
                    <span className={styles.caps}>Made of</span>
                    {product.STACK.map(prettyTechName).join(" / ")}
                  </p>
                  <div className={styles.entryLinks}>
                    {product.LINKS.LINK ? (
                      <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                        View live ↗
                      </a>
                    ) : null}
                    {product.LINKS.CODE ? (
                      <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                        Source code ↗
                      </a>
                    ) : null}
                    {product.LINKS.VIDEO ? (
                      <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                        Watch video ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.about} aria-labelledby="s25-about">
          <p className={styles.caps}>On the field</p>
          <h2 id="s25-about">About</h2>
          <div className={styles.aboutColumns}>
            {[ABOUT.CONTENT1, ABOUT.CONTENT2, ABOUT.CONTENT3].map((passage, i) => (
              <div
                className={`${styles.aboutColumn} ${i === 1 ? styles.aboutDrop : ""} ${i === 2 ? styles.aboutDropFar : ""}`}
                key={i}>
                {paragraphs(passage).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </div>
          <p className={styles.extras}>{LANDING.EXTRAS}</p>
          <p className={styles.education}>
            <span className={styles.caps}>Education</span>
            <strong>{EDUCATION.TITLE}</strong>
            <span>{EDUCATION.DEGREE}</span>
          </p>
        </section>

        <section className={styles.stack} aria-labelledby="s25-stack">
          <div className={styles.sectionHead}>
            <p className={styles.caps}>{TECHSTACK.ICONS.length} tools in the shed</p>
            <h2 id="s25-stack">The stack</h2>
          </div>
          <ol className={styles.stackList}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech}>
                <span className={styles.stackSliver} aria-hidden="true" />
                <strong>{prettyTechName(tech)}</strong>
                <span className={styles.stackCount}>{pad(index + 1)}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.writing} aria-labelledby="s25-writing">
          <p className={styles.caps}>Notes left in the sky</p>
          <h2 id="s25-writing">Writing</h2>
          <div className={styles.noteList}>
            {BLOGPOSTS.map((post) => (
              <a key={post.LINK} href={post.LINK} target="_blank" rel="noreferrer">
                <strong>{post.TITLE}</strong>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>

        <footer className={styles.colophon}>
          <p className={styles.caps}>Red barn, held together by pieces</p>
          <p className={styles.colophonName}>
            <strong>{LANDING.NAME}</strong> · {LANDING.ROLE}
          </p>
          <p>
            {EDUCATION.TITLE} · {EDUCATION.DEGREE}
          </p>
          <nav aria-label="Contact links">
            {contactLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer">
                {label} ↗
              </a>
            ))}
          </nav>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={25} />
    </>
  );
}
