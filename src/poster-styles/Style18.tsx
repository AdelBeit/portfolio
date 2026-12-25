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
import styles from "../../styles/Style18.module.css";

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

/* The printer's wheel in printed steps, yellow through magenta and
   violet to blue, teal and green. Flat inks only, never a blend. */
const INKS = [
  "#E0D653",
  "#E9B021",
  "#D1671D",
  "#A92227",
  "#9D2767",
  "#492676",
  "#204DAF",
  "#218695",
  "#397945",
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
  return names[name] || name.replace(/^\w/, (c) => c.toUpperCase());
}

const pad = (n: number) => String(n).padStart(2, "0");

/* Hero construction, one diagonal axis at about 25 degrees. A fan of
   ruled hairlines enters a wireframe prism from a small lit disc at
   lower left; nine flat spectrum steps leave the prism's right face
   and run off the sheet. Light is graded colour at hard edges, and
   every soft light carries a fine spray grain; flats, hairlines and
   type stay clean. The black ground drifts like ink density. */
const ENTRY = { x: 196, y: 648 };
const PRISM_FRONT = [
  [548, 612],
  [688, 318],
  [852, 612],
] as const;
const PRISM_SHIFT = { x: 76, y: -50 };

function HeroConstruction() {
  const back = PRISM_FRONT.map(([x, y]) => [
    x + PRISM_SHIFT.x,
    y + PRISM_SHIFT.y,
  ]);
  /* Fan lines land along the prism's left face, apex to base. */
  const fanEnds = Array.from({ length: 25 }, (_, i) => {
    const t = i / 24;
    return [
      PRISM_FRONT[1][0] + (PRISM_FRONT[0][0] - PRISM_FRONT[1][0]) * t,
      PRISM_FRONT[1][1] + (PRISM_FRONT[0][1] - PRISM_FRONT[1][1]) * t,
    ];
  });
  /* Spectrum steps leave the right face and run off the right trim,
     spreading as they go. Each step is one flat ink. */
  const steps = INKS.map((ink, i) => {
    const t0 = i / INKS.length;
    const t1 = (i + 1) / INKS.length;
    const face = (t: number) => [
      PRISM_FRONT[1][0] + (PRISM_FRONT[2][0] - PRISM_FRONT[1][0]) * t + 38,
      PRISM_FRONT[1][1] + (PRISM_FRONT[2][1] - PRISM_FRONT[1][1]) * t - 25,
    ];
    const [ax, ay] = face(t0);
    const [bx, by] = face(t1);
    const spread = 150 + i * 52;
    return {
      ink,
      points: `${ax},${ay} 1480,${ay - spread * 0.42} 1480,${
        by - spread * 0.42 + 34
      } ${bx},${by}`,
    };
  });
  /* Ruled comb under the prism, pitch closing toward the axis. */
  const comb = Array.from({ length: 34 }, (_, i) => 470 + i * 15 + i * i * 0.22);

  return (
    <svg
      className={styles.construction}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <defs>
        <radialGradient id="s18-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EEEBE5" stopOpacity="0.5" />
          <stop offset="42%" stopColor="#8DB8D8" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#8DB8D8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s18-beam" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#EEEBE5" stopOpacity="0" />
          <stop offset="72%" stopColor="#EEEBE5" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#EEEBE5" stopOpacity="0.62" />
        </linearGradient>
        <linearGradient id="s18-horizon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#204DAF" stopOpacity="0" />
          <stop offset="78%" stopColor="#204DAF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#9D2767" stopOpacity="0.12" />
        </linearGradient>
        <filter id="s18-spray" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="18"
            result="noise"
          />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0"
          />
          <feComposite operator="in" in2="SourceGraphic" />
        </filter>
      </defs>

      {/* horizon light along the foot, sprayed */}
      <rect x="0" y="690" width="1440" height="210" fill="url(#s18-horizon)" />
      <rect
        x="0"
        y="690"
        width="1440"
        height="210"
        fill="url(#s18-horizon)"
        filter="url(#s18-spray)"
        className={styles.spray}
      />

      {/* long counter-diagonals in gold wire, crossing the axis */}
      {[-320, -60, 220, 520].map((offset) => (
        <line
          key={offset}
          x1={offset}
          y1="920"
          x2={offset + 980}
          y2="-20"
          className={styles.goldWire}
        />
      ))}

      {/* ruled comb under the prism */}
      {comb.map((x, i) => (
        <line
          key={x}
          x1={x}
          y1={726 + (i % 5) * 7}
          x2={x - 118}
          y2="900"
          className={styles.wireFaint}
        />
      ))}

      {/* spectrum steps, behind the prism's front face */}
      {steps.map((step) => (
        <polygon key={step.ink} points={step.points} fill={step.ink} />
      ))}

      {/* entry beam: graded light, hard at the prism face */}
      <polygon
        points={`-40,${ENTRY.y + 66} ${PRISM_FRONT[0][0] + 30},${
          PRISM_FRONT[0][1] - 118
        } ${PRISM_FRONT[1][0] - 6},${PRISM_FRONT[1][1] + 66} -40,${
          ENTRY.y - 92
        }`}
        fill="url(#s18-beam)"
      />
      <polygon
        points={`-40,${ENTRY.y + 66} ${PRISM_FRONT[0][0] + 30},${
          PRISM_FRONT[0][1] - 118
        } ${PRISM_FRONT[1][0] - 6},${PRISM_FRONT[1][1] + 66} -40,${
          ENTRY.y - 92
        }`}
        fill="url(#s18-beam)"
        filter="url(#s18-spray)"
        className={styles.spray}
      />

      {/* the fan: ruled hairlines of one weight into the left face */}
      {fanEnds.map(([x, y], i) => (
        <line
          key={i}
          x1={ENTRY.x}
          y1={ENTRY.y}
          x2={x}
          y2={y}
          className={i % 6 === 0 ? styles.wireIce : styles.wire}
        />
      ))}

      {/* prism: flat violet front, flat blue side, wire over both */}
      <polygon
        points={`${PRISM_FRONT[1][0]},${PRISM_FRONT[1][1]} ${back[1][0]},${back[1][1]} ${back[2][0]},${back[2][1]} ${PRISM_FRONT[2][0]},${PRISM_FRONT[2][1]}`}
        fill="#204DAF"
      />
      <polygon
        points={PRISM_FRONT.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="#492676"
      />
      <polygon
        points={`${PRISM_FRONT[0][0]},${PRISM_FRONT[0][1]} ${PRISM_FRONT[1][0]},${PRISM_FRONT[1][1]} ${back[1][0]},${back[1][1]} ${back[0][0]},${back[0][1]}`}
        fill="#9D2767"
        fillOpacity="0.55"
      />
      {PRISM_FRONT.map(([x, y], i) => (
        <line
          key={`edge-${i}`}
          x1={x}
          y1={y}
          x2={back[i][0]}
          y2={back[i][1]}
          className={styles.wire}
        />
      ))}
      <polygon
        points={PRISM_FRONT.map(([x, y]) => `${x},${y}`).join(" ")}
        className={styles.wire}
        fill="none"
      />
      <polygon
        points={back.map(([x, y]) => `${x},${y}`).join(" ")}
        className={styles.wire}
        fill="none"
      />
      {/* ruled lines across the front face, parallel to the base */}
      {[0.22, 0.42, 0.62, 0.82].map((t) => (
        <line
          key={t}
          x1={PRISM_FRONT[1][0] + (PRISM_FRONT[0][0] - PRISM_FRONT[1][0]) * t}
          y1={PRISM_FRONT[1][1] + (PRISM_FRONT[0][1] - PRISM_FRONT[1][1]) * t}
          x2={PRISM_FRONT[1][0] + (PRISM_FRONT[2][0] - PRISM_FRONT[1][0]) * t}
          y2={PRISM_FRONT[1][1] + (PRISM_FRONT[2][1] - PRISM_FRONT[1][1]) * t}
          className={styles.wireFaint}
        />
      ))}

      {/* entry disc with its halo, sprayed */}
      <circle cx={ENTRY.x} cy={ENTRY.y} r="118" fill="url(#s18-halo)" />
      <circle
        cx={ENTRY.x}
        cy={ENTRY.y}
        r="118"
        fill="url(#s18-halo)"
        filter="url(#s18-spray)"
        className={styles.spray}
      />
      {[64, 44].map((r) => (
        <circle key={r} cx={ENTRY.x} cy={ENTRY.y} r={r} className={styles.wire} fill="none" />
      ))}
      <circle cx={ENTRY.x} cy={ENTRY.y} r="17" fill="#EEEBE5" />
      <circle cx={ENTRY.x} cy={ENTRY.y} r="17" className={styles.wire} fill="none" />
    </svg>
  );
}

/* One wire solid per product without a thumbnail: ruled hairlines of
   one weight over one flat ink, each solid different. */
function WireSolid({ index }: { index: number }) {
  const ink = INKS[index % INKS.length];
  const common = {
    className: styles.solidSvg,
    viewBox: "0 0 400 260",
    "aria-hidden": true,
    focusable: false,
  } as const;
  switch (index % 8) {
    case 0: /* wire sphere, meridians and parallels */
      return (
        <svg {...common}>
          <circle cx="200" cy="130" r="96" fill={ink} fillOpacity="0.32" />
          {[96, 74, 44].map((rx) => (
            <ellipse key={rx} cx="200" cy="130" rx={rx} ry="96" className={styles.wire} fill="none" />
          ))}
          {[-64, -32, 0, 32, 64].map((dy) => (
            <ellipse
              key={dy}
              cx="200"
              cy={130 + dy}
              rx={Math.sqrt(96 * 96 - dy * dy)}
              ry="14"
              className={styles.wireFaint}
              fill="none"
            />
          ))}
        </svg>
      );
    case 1: /* torus rings */
      return (
        <svg {...common}>
          {[104, 80, 56, 32].map((r, i) => (
            <ellipse
              key={r}
              cx="200"
              cy="130"
              rx={r * 1.45}
              ry={r * 0.72}
              className={styles.wire}
              fill={i === 3 ? ink : "none"}
              fillOpacity={i === 3 ? 0.85 : undefined}
            />
          ))}
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={200 + Math.cos(a) * 46}
                y1={130 + Math.sin(a) * 23}
                x2={200 + Math.cos(a) * 151}
                y2={130 + Math.sin(a) * 75}
                className={styles.wireFaint}
              />
            );
          })}
        </svg>
      );
    case 2: /* cube, one face flat */
      return (
        <svg {...common}>
          <polygon points="130,70 250,70 250,190 130,190" fill={ink} fillOpacity="0.8" />
          <polygon points="130,70 250,70 250,190 130,190" className={styles.wire} fill="none" />
          <polygon points="190,34 310,34 310,154 190,154" className={styles.wire} fill="none" />
          {[[130, 70, 190, 34], [250, 70, 310, 34], [250, 190, 310, 154], [130, 190, 190, 154]].map(
            ([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={styles.wire} />
            )
          )}
          {[100, 130, 160].map((y) => (
            <line key={y} x1="130" y1={y} x2="250" y2={y} className={styles.wireFaint} />
          ))}
        </svg>
      );
    case 3: /* cone, ruled from the apex */
      return (
        <svg {...common}>
          <polygon points="200,28 316,206 84,206" fill={ink} fillOpacity="0.3" />
          {Array.from({ length: 13 }, (_, i) => (
            <line
              key={i}
              x1="200"
              y1="28"
              x2={84 + i * (232 / 12)}
              y2="206"
              className={styles.wireFaint}
            />
          ))}
          {[70, 112, 154].map((y) => {
            const half = ((y - 28) / 178) * 116;
            return (
              <line key={y} x1={200 - half} y1={y} x2={200 + half} y2={y} className={styles.wire} />
            );
          })}
          <ellipse cx="200" cy="206" rx="116" ry="20" className={styles.wire} fill="none" />
        </svg>
      );
    case 4: /* cylinder, stacked rings */
      return (
        <svg {...common}>
          <rect x="116" y="52" width="168" height="156" fill={ink} fillOpacity="0.3" />
          {[52, 84, 116, 148, 180, 208].map((y) => (
            <ellipse key={y} cx="200" cy={y} rx="84" ry="17" className={styles.wire} fill="none" />
          ))}
          {[116, 158, 200, 242, 284].map((x) => (
            <line key={x} x1={x} y1="52" x2={x} y2="208" className={styles.wireFaint} />
          ))}
        </svg>
      );
    case 5: /* pyramid, stepped base */
      return (
        <svg {...common}>
          <polygon points="200,30 330,214 70,214" fill={ink} fillOpacity="0.42" />
          <polygon points="200,30 330,214 70,214" className={styles.wire} fill="none" />
          <line x1="200" y1="30" x2="200" y2="214" className={styles.wire} />
          {[76, 122, 168].map((y) => {
            const half = ((y - 30) / 184) * 130;
            return (
              <line key={y} x1={200 - half} y1={y} x2={200 + half} y2={y} className={styles.wireFaint} />
            );
          })}
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={70 + i * 65} y="222" width="58" height="12" fill={INKS[(index + i) % INKS.length]} />
          ))}
        </svg>
      );
    case 6: /* octahedron */
      return (
        <svg {...common}>
          <polygon points="200,24 316,130 200,236 84,130" fill={ink} fillOpacity="0.34" />
          <polygon points="200,24 316,130 200,236 84,130" className={styles.wire} fill="none" />
          <line x1="84" y1="130" x2="316" y2="130" className={styles.wire} />
          <line x1="200" y1="24" x2="200" y2="236" className={styles.wireFaint} />
          <ellipse cx="200" cy="130" rx="116" ry="26" className={styles.wireFaint} fill="none" />
          <ellipse cx="200" cy="130" rx="58" ry="106" className={styles.wireFaint} fill="none" />
        </svg>
      );
    default: /* helix of rings along a diagonal */
      return (
        <svg {...common}>
          {Array.from({ length: 9 }, (_, i) => (
            <ellipse
              key={i}
              cx={76 + i * 31}
              cy={196 - i * 17}
              rx="34"
              ry="58"
              className={styles.wire}
              fill={i === 8 ? ink : "none"}
              fillOpacity={i === 8 ? 0.8 : undefined}
              transform={`rotate(-28 ${76 + i * 31} ${196 - i * 17})`}
            />
          ))}
          <line x1="40" y1="226" x2="360" y2="42" className={styles.wireFaint} />
        </svg>
      );
  }
}

/* Spectrum steps under a title: one segment per stack entry, counted
   in words beside it so colour never carries the fact alone. */
function StepStrip({ count }: { count: number }) {
  return (
    <span className={styles.stepStrip} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} style={{ background: INKS[i % INKS.length] }} />
      ))}
    </span>
  );
}

function SectionHead({
  id,
  jp,
  title,
  fact,
  ink,
}: {
  id: string;
  jp: string;
  title: string;
  fact: string;
  ink: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <span className={styles.sectionStep} style={{ background: ink }} aria-hidden="true" />
      <h2 id={id} className={styles.sectionTitle}>
        <span lang="ja">{jp}</span>
        <span className={styles.sectionLatin}>{title}</span>
      </h2>
      <span className={styles.sectionFact}>{fact}</span>
    </div>
  );
}

export function Style18() {
  const aboutBlocks = [ABOUT.CONTENT1, ABOUT.CONTENT2, ABOUT.CONTENT3];
  const half = Math.ceil(LANDING.KEYWORDS.length / 2);
  const keywordColumns = [
    LANDING.KEYWORDS.slice(0, half),
    LANDING.KEYWORDS.slice(half),
  ];
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 18: Line and spectrum`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,400..800;1,62..125,400..700&family=Noto+Sans+JP:wght@500;700;900&family=Shippori+Mincho:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <div className={styles.page}>
        <main className={styles.sheet}>
          {/* Poster hero: the construction fills the sheet, type is its label */}
          <header className={styles.hero}>
            <HeroConstruction />
            <div className={styles.heroTop}>
              <div>
                <p className={styles.roleLine}>
                  <span lang="ja">ソフトウェアエンジニア</span>
                  <span className={styles.roleLatin}>{LANDING.ROLE}</span>
                </p>
                <h1 className={styles.name}>
                  <span>ADELE</span>
                  <span>BEITVASHAHI</span>
                </h1>
                <p className={styles.heroSub} lang="ja">
                  線と光 — 入力を、使えるものへ
                </p>
              </div>
              <dl className={styles.heroFacts}>
                <div>
                  <dt lang="ja">作品</dt>
                  <dd>{PRODUCTS.length} WORKS</dd>
                </div>
                <div>
                  <dt lang="ja">特質</dt>
                  <dd>{LANDING.KEYWORDS.length} QUALITIES</dd>
                </div>
                <div>
                  <dt lang="ja">道具</dt>
                  <dd>{TECHSTACK.ICONS.length} TOOLS</dd>
                </div>
                <div>
                  <dt lang="ja">記事</dt>
                  <dd>{BLOGPOSTS.length} ARTICLES</dd>
                </div>
              </dl>
            </div>
            <p className={styles.verticalLabel} lang="ja" aria-hidden="true">
              線とスペクトル
            </p>
            <div className={styles.heroFoot}>
              <p className={styles.heroCaption}>
                STYLE 18 — LINE AND SPECTRUM. ONE FAN OF RULED LINES, ONE
                PRISM, NINE PRINTED STEPS. NO PHOTOGRAPH.
              </p>
              <nav className={styles.contactRow} aria-label="Contact links">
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
          </header>

          {/* Intro and the qualities stair */}
          <section className={styles.section} aria-labelledby="s18-intro">
            <SectionHead
              id="s18-intro"
              jp="紹介"
              title="Introduction"
              fact={`${LANDING.KEYWORDS.length} qualities, one spectrum step each`}
              ink={INKS[0]}
            />
            <div className={styles.introGrid}>
              <div className={styles.introText}>
                <p className={styles.introLead}>
                  {LANDING.CONTENT} {LANDING.KEYWORDS[0]}, {LANDING.KEYWORDS[3]},{" "}
                  {LANDING.KEYWORDS[4]}, and {LANDING.KEYWORDS[6]}.
                </p>
                <p>{LANDING.EXTRAS}</p>
              </div>
              <div className={styles.stairs}>
                {keywordColumns.map((column, col) => (
                  <ol key={col} className={styles.stair} start={col * half + 1}>
                    {column.map((keyword, i) => {
                      const n = col * half + i;
                      return (
                        <li
                          key={keyword}
                          style={{ marginLeft: `${(i % 7) * 0.85}rem` }}>
                          <i
                            style={{ background: INKS[n % INKS.length] }}
                            aria-hidden="true"
                          />
                          <span className={styles.stairNo}>{pad(n + 1)}</span>
                          {keyword}
                        </li>
                      );
                    })}
                  </ol>
                ))}
              </div>
            </div>
          </section>

          {/* Works */}
          <section className={styles.section} aria-labelledby="s18-work">
            <SectionHead
              id="s18-work"
              jp="作品"
              title="Works"
              fact={`${PRODUCTS.length} products — steps under each title count its stack`}
              ink={INKS[3]}
            />
            <div className={styles.projects}>
              {PRODUCTS.map((product, index) => {
                const thumb =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
                return (
                  <article
                    key={product.TITLE}
                    className={`${styles.project} ${
                      index % 2 === 1 ? styles.projectFlip : ""
                    }`}>
                    <figure className={styles.figure}>
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={`${product.TITLE} preview`}
                          loading="lazy"
                        />
                      ) : (
                        <WireSolid index={index} />
                      )}
                      <figcaption>
                        {thumb
                          ? `${product.TITLE.toUpperCase()} — PRODUCT PREVIEW`
                          : `WIRE SOLID ${pad(index + 1)} — DRAWN, NO SCREENSHOT`}
                      </figcaption>
                    </figure>
                    <div className={styles.projectBody}>
                      <p className={styles.projectNo}>
                        <span lang="ja">作品</span> {pad(index + 1)} /{" "}
                        {pad(PRODUCTS.length)}
                      </p>
                      <h3>{product.TITLE}</h3>
                      <div className={styles.stripRow}>
                        <StepStrip count={product.STACK.length} />
                        <span>{product.STACK.length} stack entries</span>
                      </div>
                      {product.CONTENT.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      <ul
                        className={styles.stackList}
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

          {/* About and education */}
          <section className={styles.section} aria-labelledby="s18-about">
            <SectionHead
              id="s18-about"
              jp="自己紹介"
              title="About"
              fact="Three blocks, printed in full"
              ink={INKS[5]}
            />
            <div className={styles.aboutGrid}>
              {aboutBlocks.map((block, i) => (
                <article
                  key={i}
                  className={styles.aboutBlock}
                  style={{ marginTop: `${i * 2.4}rem` }}>
                  <p className={styles.aboutNo}>
                    <i style={{ background: INKS[(i + 5) % INKS.length] }} aria-hidden="true" />
                    {pad(i + 1)}
                  </p>
                  {block.split("\n\n").map((paragraph) => (
                    <p key={paragraph}>{paragraph.trim()}</p>
                  ))}
                </article>
              ))}
            </div>
            <div className={styles.education}>
              <p className={styles.educationLabel}>
                <span lang="ja">教育</span> EDUCATION
              </p>
              <p className={styles.educationTitle}>{EDUCATION.TITLE}</p>
              <p className={styles.educationDegree}>{EDUCATION.DEGREE}</p>
            </div>
          </section>

          {/* Full stack */}
          <section className={styles.section} aria-labelledby="s18-stack">
            <SectionHead
              id="s18-stack"
              jp="技術"
              title="Stack"
              fact={`${TECHSTACK.ICONS.length} tools in the order given`}
              ink={INKS[6]}
            />
            <ol className={styles.toolIndex}>
              {TECHSTACK.ICONS.map((tech, i) => (
                <li key={tech}>
                  <i style={{ background: INKS[i % INKS.length] }} aria-hidden="true" />
                  <span className={styles.toolNo}>{pad(i + 1)}</span>
                  {prettyTechName(tech)}
                </li>
              ))}
            </ol>
          </section>

          {/* Articles */}
          <section className={styles.section} aria-labelledby="s18-blog">
            <SectionHead
              id="s18-blog"
              jp="記事"
              title="Articles"
              fact={`${BLOGPOSTS.length} pieces of writing`}
              ink={INKS[8]}
            />
            <div className={styles.articles}>
              {BLOGPOSTS.map((post, i) => (
                <a
                  key={post.LINK}
                  className={styles.article}
                  href={post.LINK}
                  target="_blank"
                  rel="noreferrer">
                  <span
                    className={styles.articleStep}
                    style={{ background: INKS[(i * 4 + 1) % INKS.length] }}
                    aria-hidden="true"
                  />
                  <span className={styles.articleNo}>{pad(i + 1)}</span>
                  <span className={styles.articleTitle}>{post.TITLE}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </section>

          {/* Colophon */}
          <footer className={styles.colophon}>
            <div>
              <p className={styles.colophonName}>
                <span lang="ja">連絡先</span> {LANDING.NAME.toUpperCase()}
              </p>
              <p>
                {LANDING.ROLE}. Style 18, Line and spectrum: ruled hairlines
                of one weight, flat inks in printed steps, light graded off
                hard edges, no photograph.
              </p>
            </div>
            <nav className={styles.contactRow} aria-label="Contact links">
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
      </div>
      <StylePager currentStyle={18} />
    </>
  );
}
