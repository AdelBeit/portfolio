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
import styles from "../../styles/Style11.module.css";

/*
  Style 11, Vintage editorial halftone, Path A.
  Art direction from charles-create-graphics, halftone-poem branch:
  warm ivory paper, three bands (bare paper with two typed couplets
  and the keylined ORIGINAL top right, one giant packed serif word
  in a bled dot screen across the middle, the picture filling the
  lower half edge to edge), the word in the picture's own largest
  colour, the subject crossing its middle letters, the picture
  hazing up into the paper through soft specks, one print grain
  through paper, picture and ink. Faces are the look's own: DM
  Serif Display for the word and display type, Courier Prime typed
  heavy for the couplets and labels, JetBrains Mono only under the
  ORIGINAL.
  Picture substitution, stated in the colophon: the look wants two
  photographs of one moment, the second made again closer and
  warmer. Scope forbids stock, the private profile photo and paid
  generation, so both frames are drawn in code as inline SVG: white
  birds over deep teal water in warm low sun. The ORIGINAL is the
  wider, earlier frame (birds small and low, sun at the left); the
  sheet is the same moment a step closer and re-posed (birds lifted
  across the word, sun moved right and warmer), never the inset
  enlarged. The word CRAFT takes its teal from the water, the
  largest colour mass, and the white birds stand off it where they
  cross. The couplets are typed from the about text, lower case as
  the look sets them.
  Unreasonable-craft translates the poster onto the full site: the
  poster is the hero, then the name, intro, keywords, eight
  products, about, education, the full stack and the writing follow
  on the same ivory paper in the same two faces, the dot screen and
  the water returning in the product plates that have no thumbnail.
  No publication, date, price or byline is claimed anywhere.
*/

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

const techNames: Record<string, string> = {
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
  Figma: "Figma",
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
  playwright: "Playwright",
  tonejs: "Tone.js",
  airtable: "Airtable",
};

function prettyTechName(name: string) {
  return techNames[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

/* Deterministic ranges, so nothing repeats at one value: the dissolve
   specks, the sun path and the water ripples all vary by seed. */
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const dissolveSpecks = Array.from({ length: 150 }, (_, i) => {
  const t = seeded(i, 1);
  return {
    key: i,
    x: seeded(i, 2) * 1600,
    /* denser and larger lower down, where the picture goes whole */
    y: 250 + Math.pow(t, 1.6) * 300,
    r: 2 + t * 13 + seeded(i, 3) * 5,
    o: 0.25 + t * 0.75,
  };
});

const ripples = Array.from({ length: 110 }, (_, i) => {
  const y = 560 + Math.pow(seeded(i, 4), 1.35) * 420;
  const depth = (y - 560) / 420;
  return {
    key: i,
    x: seeded(i, 5) * 1600,
    y,
    w: 26 + depth * 120 + seeded(i, 6) * 70,
    o: 0.1 + seeded(i, 7) * 0.3,
    warm: seeded(i, 8) > 0.72,
  };
});

const sunPath = Array.from({ length: 46 }, (_, i) => {
  const y = 575 + i * 9.4 + seeded(i, 9) * 6;
  const depth = i / 46;
  return {
    key: i,
    x: 1150 + (seeded(i, 10) - 0.5) * (90 + depth * 340),
    y,
    w: 34 + depth * 150 + seeded(i, 11) * 60,
    o: 0.34 + seeded(i, 12) * 0.5,
  };
});

/* One white bird, wings swept. Reused at several sizes and poses;
   the sheet's birds are lifted and larger than the ORIGINAL's. */
function Bird({
  x,
  y,
  scale,
  flip,
  tone,
}: {
  x: number;
  y: number;
  scale: number;
  flip?: boolean;
  tone: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <path
        d="M-96 -20 C-58 -46 -30 -40 -9 -13 C-5 -22 5 -22 9 -13 C30 -40 58 -46 96 -20 C62 -9 36 1 15 10 C7 17 -7 17 -15 10 C-36 1 -62 -9 -96 -20 Z"
        fill={tone}
      />
      <path
        d="M-96 -20 C-70 -34 -44 -34 -24 -20 C-48 -14 -72 -12 -96 -20 Z"
        fill="#d9c9a8"
        opacity="0.85"
      />
      <path
        d="M96 -20 C70 -34 44 -34 24 -20 C48 -14 72 -12 96 -20 Z"
        fill="#d9c9a8"
        opacity="0.7"
      />
      <ellipse cx="0" cy="2" rx="17" ry="12" fill="#fffaf0" />
      <circle cx="13" cy="-8" r="8.5" fill="#fffaf0" />
      <path d="M20 -9 L34 -6 L20 -3 Z" fill="#d99a3d" />
      <circle cx="15" cy="-10" r="1.8" fill="#07382a" />
      <path d="M-16 8 L-34 20 L-12 18 Z" fill="#e8dcc0" />
    </g>
  );
}

function Reeds({ x, height, lean }: { x: number; height: number; lean: number }) {
  const stems = [-26, -12, 0, 14, 28];
  return (
    <g stroke="#0a4433" strokeLinecap="round" fill="none">
      {stems.map((dx, i) => {
        const h = height * (0.78 + seeded(i, x) * 0.34);
        const tipX = x + dx + lean * (0.6 + seeded(i, x + 1) * 0.7);
        return (
          <g key={dx}>
            <path
              d={`M${x + dx} 1000 C${x + dx + lean * 0.3} ${1000 - h * 0.55} ${tipX} ${1000 - h * 0.85} ${tipX} ${1000 - h}`}
              strokeWidth={i === 2 ? 5 : 3.4}
            />
            <ellipse
              cx={tipX}
              cy={1000 - h - 12}
              rx="6"
              ry="20"
              fill="#7a4a22"
              stroke="none"
              transform={`rotate(${lean * 0.35} ${tipX} ${1000 - h - 12})`}
            />
          </g>
        );
      })}
    </g>
  );
}

/* The sheet's picture, lower layer: warm sky wash and teal water,
   dissolving up into the paper. The word sits over this layer and
   the birds in front of the word. */
function WaterLayer() {
  return (
    <svg
      className={styles.waterLayer}
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false">
      <defs>
        <linearGradient id="s11-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6e3ba" />
          <stop offset="62%" stopColor="#f2d49c" />
          <stop offset="100%" stopColor="#eec98e" />
        </linearGradient>
        <linearGradient id="s11-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2e7d68" />
          <stop offset="34%" stopColor="#14604a" />
          <stop offset="72%" stopColor="#0a4433" />
          <stop offset="100%" stopColor="#06382a" />
        </linearGradient>
        <radialGradient id="s11-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#f7cf7e" />
          <stop offset="72%" stopColor="#eaa94e" />
          <stop offset="100%" stopColor="#eaa94e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s11-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000" />
          <stop offset="26%" stopColor="#2e2e2e" />
          <stop offset="40%" stopColor="#8a8a8a" />
          <stop offset="52%" stopColor="#e2e2e2" />
          <stop offset="62%" stopColor="#fff" />
          <stop offset="100%" stopColor="#fff" />
        </linearGradient>
        <mask id="s11-dissolve">
          <rect x="0" y="0" width="1600" height="1000" fill="url(#s11-fade)" />
          {dissolveSpecks.map((s) => (
            <circle key={s.key} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
          ))}
        </mask>
      </defs>
      <g mask="url(#s11-dissolve)">
        <rect x="0" y="180" width="1600" height="380" fill="url(#s11-sky)" />
        <circle cx="1150" cy="512" r="168" fill="url(#s11-sun)" />
        <circle cx="1150" cy="512" r="74" fill="#f2bc63" />
        {/* distant shore, darker so it comes in higher on the left */}
        <path
          d="M0 512 C180 486 340 500 520 518 C760 542 1040 528 1600 540 L1600 580 L0 580 Z"
          fill="#0d4a38"
          opacity="0.88"
        />
        <rect x="0" y="548" width="1600" height="452" fill="url(#s11-water)" />
        {ripples.map((r) => (
          <rect
            key={r.key}
            x={r.x}
            y={r.y}
            width={r.w}
            height={3.4}
            rx={1.7}
            fill={r.warm ? "#eec98e" : "#bfe0d2"}
            opacity={r.o}
          />
        ))}
        {sunPath.map((r) => (
          <rect
            key={r.key}
            x={r.x - r.w / 2}
            y={r.y}
            width={r.w}
            height={4.6}
            rx={2.3}
            fill="#f2bc63"
            opacity={r.o}
          />
        ))}
      </g>
    </svg>
  );
}

/* The subject layer, in front of the word: white birds lifted across
   the middle letters, reeds rising from the bottom corners. */
function BirdLayer() {
  return (
    <svg
      className={styles.birdLayer}
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Drawn white birds rising over deep teal water in warm low sun, crossing the printed word">
      <Bird x={800} y={428} scale={1.9} tone="#fff6e6" />
      <Bird x={512} y={512} scale={1.15} flip tone="#fdf0da" />
      <Bird x={1096} y={540} scale={1.02} tone="#fff6e6" />
      <Bird x={300} y={604} scale={0.78} tone="#f7e8cc" />
      <Bird x={1318} y={650} scale={0.72} flip tone="#fdf0da" />
      <Bird x={656} y={668} scale={0.58} tone="#f7e8cc" />
      <Bird x={958} y={726} scale={0.5} flip tone="#fff6e6" />
      <Reeds x={86} height={330} lean={26} />
      <Reeds x={1520} height={286} lean={-30} />
      <Reeds x={210} height={208} lean={18} />
    </svg>
  );
}

/* The ORIGINAL: the same moment wider and earlier. Birds small and
   low, sun at the left, plain warm sky above. Whole, unscreened. */
function OriginalScene() {
  return (
    <svg
      className={styles.originalScene}
      viewBox="0 0 400 300"
      role="img"
      aria-label="The same drawn scene wider and earlier: small white birds low over teal water, sun at the left">
      <defs>
        <linearGradient id="s11-orig-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8e9c8" />
          <stop offset="100%" stopColor="#f0d29a" />
        </linearGradient>
        <linearGradient id="s11-orig-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2e7d68" />
          <stop offset="100%" stopColor="#0a4433" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="400" height="300" fill="url(#s11-orig-sky)" />
      <circle cx="86" cy="158" r="34" fill="#f2bc63" />
      <path d="M0 168 C70 158 150 164 230 172 C300 179 350 174 400 178 L400 196 L0 196 Z" fill="#0d4a38" opacity="0.85" />
      <rect x="0" y="186" width="400" height="114" fill="url(#s11-orig-water)" />
      {Array.from({ length: 26 }, (_, i) => (
        <rect
          key={i}
          x={seeded(i, 21) * 380}
          y={198 + seeded(i, 22) * 92}
          width={16 + seeded(i, 23) * 44}
          height={2.4}
          rx={1.2}
          fill={i % 4 === 0 ? "#f2bc63" : "#bfe0d2"}
          opacity={0.25 + seeded(i, 24) * 0.4}
        />
      ))}
      <g transform="translate(196 196) scale(0.52)">
        <path
          d="M-96 -20 C-58 -46 -30 -40 -9 -13 C-5 -22 5 -22 9 -13 C30 -40 58 -46 96 -20 C62 -9 36 1 15 10 C7 17 -7 17 -15 10 C-36 1 -62 -9 -96 -20 Z"
          fill="#fff6e6"
        />
        <ellipse cx="0" cy="2" rx="17" ry="12" fill="#fffaf0" />
        <circle cx="13" cy="-8" r="8.5" fill="#fffaf0" />
        <path d="M20 -9 L34 -6 L20 -3 Z" fill="#d99a3d" />
      </g>
      <g transform="translate(108 228) scale(-0.36 0.36)">
        <path
          d="M-96 -20 C-58 -46 -30 -40 -9 -13 C-5 -22 5 -22 9 -13 C30 -40 58 -46 96 -20 C62 -9 36 1 15 10 C7 17 -7 17 -15 10 C-36 1 -62 -9 -96 -20 Z"
          fill="#fdf0da"
        />
        <ellipse cx="0" cy="2" rx="17" ry="12" fill="#fffaf0" />
      </g>
      <g transform="translate(300 240) scale(0.3)">
        <path
          d="M-96 -20 C-58 -46 -30 -40 -9 -13 C-5 -22 5 -22 9 -13 C30 -40 58 -46 96 -20 C62 -9 36 1 15 10 C7 17 -7 17 -15 10 C-36 1 -62 -9 -96 -20 Z"
          fill="#f7e8cc"
        />
        <ellipse cx="0" cy="2" rx="17" ry="12" fill="#fffaf0" />
      </g>
    </svg>
  );
}

/* Crops of the water for plates with no thumbnail: each crop is the
   sheet's own scene at a different scale, so the plates print as
   part of the same picture. */
const cropViews = [
  "980 380 620 465",
  "60 420 620 465",
  "520 520 620 465",
  "0 560 700 440",
  "900 540 700 440",
  "380 360 700 525",
];

function WaterCrop({ index, title }: { index: number; title: string }) {
  return (
    <svg
      className={styles.crop}
      viewBox={cropViews[index % cropViews.length]}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`Crop of the drawn teal water and birds for ${title}, which has no thumbnail`}>
      <rect x="0" y="180" width="1600" height="380" fill="#f2d49c" />
      <circle cx="1150" cy="512" r="120" fill="#eaa94e" opacity="0.9" />
      <circle cx="1150" cy="512" r="74" fill="#f2bc63" />
      <path
        d="M0 512 C180 486 340 500 520 518 C760 542 1040 528 1600 540 L1600 580 L0 580 Z"
        fill="#0d4a38"
        opacity="0.88"
      />
      <rect x="0" y="548" width="1600" height="452" fill="#0e5240" />
      {ripples.map((r) => (
        <rect
          key={r.key}
          x={r.x}
          y={r.y}
          width={r.w}
          height={3.4}
          rx={1.7}
          fill={r.warm ? "#eec98e" : "#bfe0d2"}
          opacity={r.o}
        />
      ))}
      {sunPath.map((r) => (
        <rect
          key={r.key}
          x={r.x - r.w / 2}
          y={r.y}
          width={r.w}
          height={4.6}
          rx={2.3}
          fill="#f2bc63"
          opacity={r.o}
        />
      ))}
      <Bird x={800} y={428} scale={1.9} tone="#fff6e6" />
      <Bird x={512} y={512} scale={1.15} flip tone="#fdf0da" />
      <Bird x={1096} y={540} scale={1.02} tone="#fff6e6" />
      <Bird x={300} y={604} scale={0.78} tone="#f7e8cc" />
      <Reeds x={86} height={330} lean={26} />
      <Reeds x={1520} height={286} lean={-30} />
    </svg>
  );
}

function ContactList({ className }: { className?: string }) {
  return (
    <nav className={className} aria-label="Contact links">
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
  );
}

function SectionHead({
  kicker,
  title,
  note,
  id,
}: {
  kicker: string;
  title: string;
  note: string;
  id: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <div>
        <p className={styles.kicker}>{kicker}</p>
        <h2 id={id}>{title}</h2>
      </div>
      <span className={styles.sectionNote}>{note}</span>
    </div>
  );
}

export function Style11() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 11: Vintage Editorial Halftone`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Courier+Prime:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@800&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* The poster: three bands on bare ivory paper. */}
        <header className={styles.poster}>
          <div className={styles.couplets}>
            <p className={styles.coupletOne}>
              infinitely curious,
              <br />
              perpetually learning,
            </p>
            <p className={styles.coupletTwo}>
              turning ideas into reality,
              <br />
              challenged every day.
            </p>
          </div>

          <figure className={styles.original}>
            <div className={styles.originalFrame}>
              <OriginalScene />
            </div>
            <figcaption>ORIGINAL</figcaption>
          </figure>

          <WaterLayer />
          <p className={styles.word} aria-hidden="true">
            CRAFT
          </p>
          <BirdLayer />
          <div className={styles.grain} aria-hidden="true" />
        </header>

        {/* The page under the poster. */}
        <section className={styles.standfirst} aria-labelledby="s11-name">
          <p className={styles.roleLine}>
            {LANDING.ROLE} <span aria-hidden="true">·</span> Style No. 11,
            vintage editorial halftone
          </p>
          <h1 id="s11-name" className={styles.name}>
            Adele <em>Beitvashahi</em>
          </h1>
          <div className={styles.standGrid}>
            <div className={styles.standLead}>
              <p className={styles.intro}>
                {LANDING.CONTENT}{" "}
                <em>
                  accessible, lightweight, scalable, fast, secure, responsive
                </em>{" "}
                and thoughtfully written. The full index is typed below.
              </p>
              <ContactList className={styles.contactList} />
            </div>
            <p className={styles.extras}>{LANDING.EXTRAS}</p>
            <aside className={styles.educationSlip}>
              <p className={styles.kicker}>Education</p>
              <strong>{EDUCATION.TITLE}</strong>
              <p>{EDUCATION.DEGREE}</p>
              <p className={styles.slipNote}>
                {PRODUCTS.length} plates · {TECHSTACK.ICONS.length} tools ·{" "}
                {LANDING.KEYWORDS.length} qualities
              </p>
            </aside>
          </div>
        </section>

        <section className={styles.keywords} aria-labelledby="s11-keywords">
          <SectionHead
            kicker="Index of qualities"
            title="Typed in full"
            note={`${LANDING.KEYWORDS.length} entries`}
            id="s11-keywords"
          />
          <ol className={styles.keywordFlow}>
            {LANDING.KEYWORDS.map((keyword, index) => (
              <li key={keyword}>
                <span className={styles.keywordNo}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {keyword}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.plates} aria-labelledby="s11-work">
          <SectionHead
            kicker="The plates"
            title="Work, printed"
            note={`${PRODUCTS.length} plates`}
            id="s11-work"
          />
          <div className={styles.plateGrid}>
            {PRODUCTS.map((product, index) => {
              const thumbnail =
                "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
              return (
                <article
                  className={`${styles.plate} ${styles[`plate${index}`]}`}
                  key={product.TITLE}>
                  <figure className={styles.plateFigure}>
                    <div className={styles.plateImage}>
                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={`${product.TITLE} preview`}
                          loading="lazy"
                        />
                      ) : (
                        <>
                          <WaterCrop index={index} title={product.TITLE} />
                          <span className={styles.plateInitial} aria-hidden="true">
                            {product.TITLE.charAt(0)}
                          </span>
                        </>
                      )}
                    </div>
                    <figcaption className={styles.typedCaption}>
                      Plate {index + 1}. {product.TITLE} —{" "}
                      {thumbnail
                        ? "thumbnail, warmed and printed through the dot screen."
                        : "no thumbnail on file, so the plate is a crop of the sheet's water."}
                    </figcaption>
                  </figure>
                  <div className={styles.plateCopy}>
                    <p className={styles.plateNo}>
                      No. {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p className={styles.stackLine}>
                      <span>Set in</span>{" "}
                      {product.STACK.map(prettyTechName).join(", ")}
                    </p>
                    <div className={styles.plateLinks}>
                      {product.LINKS.LINK ? (
                        <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                          Live plate <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      {product.LINKS.CODE ? (
                        <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                          Code <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      {product.LINKS.VIDEO ? (
                        <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                          Motion <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.about} aria-labelledby="s11-about">
          <SectionHead
            kicker="About, as written"
            title="In his own words"
            note="First person, then third"
            id="s11-about"
          />
          <div className={styles.aboutGrid}>
            <div className={styles.aboutMain}>
              {ABOUT.CONTENT1.split("\n\n").map((paragraph, i) => (
                <p key={i} className={i === 0 ? styles.aboutLead : undefined}>
                  {paragraph.trim()}
                </p>
              ))}
              {ABOUT.CONTENT3.split("\n\n").map((paragraph, i) => (
                <p key={i}>{paragraph.trim()}</p>
              ))}
            </div>
            <aside className={styles.thirdPerson}>
              <p className={styles.kicker}>Third person, as written</p>
              {ABOUT.CONTENT2.split("\n\n").map((paragraph, i) => (
                <p key={i}>{paragraph.trim()}</p>
              ))}
              <div className={styles.aboutEducation}>
                <p className={styles.kicker}>Education</p>
                <p>
                  {EDUCATION.TITLE}
                  <br />
                  <em>{EDUCATION.DEGREE}</em>
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className={styles.stack} aria-labelledby="s11-stack">
          <SectionHead
            kicker="The full stack"
            title="Tools of the trade"
            note={`${TECHSTACK.ICONS.length} tools`}
            id="s11-stack"
          />
          <ol className={styles.toolFlow}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech} className={styles[`tool${index % 3}`]}>
                <span className={styles.toolNo}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {prettyTechName(tech)}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.writing} aria-labelledby="s11-blog">
          <SectionHead
            kicker="Published notes"
            title="Writing"
            note={`${BLOGPOSTS.length} entries`}
            id="s11-blog"
          />
          <ol className={styles.writingList}>
            {BLOGPOSTS.map((post, index) => (
              <li key={post.LINK}>
                <a href={post.LINK} target="_blank" rel="noreferrer">
                  <span className={styles.writingNo}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.writingTitle}>{post.TITLE}</span>
                  <span className={styles.writingArrow} aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <footer className={styles.colophon}>
          <div>
            <p className={styles.kicker}>Colophon</p>
            <p className={styles.colophonName}>{LANDING.NAME}</p>
            <p>
              {LANDING.ROLE} · {EDUCATION.TITLE}, {EDUCATION.DEGREE}
            </p>
            <p className={styles.colophonNote}>
              Style No. 11, vintage editorial halftone. Both frames of the
              birds and water are drawn in code; the sheet is the ORIGINAL
              made again closer, warmer and re-posed, not enlarged. The
              couplets are typed from the about text. No photograph,
              publication, date or price is claimed.
            </p>
          </div>
          <ContactList className={styles.colophonContacts} />
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={11} />
    </>
  );
}
