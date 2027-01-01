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
import styles from "../../../styles/archive/Style06Archive.module.css";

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
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/* ------------------------------------------------------------------ */
/* Hero artwork: one subject smeared by a slow shutter. The runner is */
/* assembled from a cursor-arrow head, code glyphs and jointed limb   */
/* strokes, then stacked as horizontally offset copies under          */
/* directional blur (wide in x, zero in y) so the smear follows the   */
/* direction of travel the way a real long exposure does.             */
/* ------------------------------------------------------------------ */

function RunnerFigure() {
  return (
    <g
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={styles.runnerFigure}>
      {/* trailing leg, extended behind */}
      <path d="M470 300 L392 368 L300 402" strokeWidth="26" />
      {/* lead leg, driving forward, knee bent */}
      <path d="M486 296 L586 336 L640 268" strokeWidth="26" />
      {/* torso, leaning into the travel */}
      <path d="M478 298 L566 176" strokeWidth="34" />
      {/* rear arm swung back */}
      <path d="M556 196 L472 252 L408 232" strokeWidth="20" />
      {/* lead arm reaching through the gate */}
      <path d="M560 190 L646 150 L716 182" strokeWidth="20" />
      {/* cursor-arrow head */}
      <path
        d="M596 96 L668 150 L624 158 L646 206 L618 218 L596 172 L566 204 Z"
        className={styles.runnerHead}
        strokeWidth="5"
      />
      {/* code glyphs carried on the body */}
      <text x="500" y="252" className={styles.runnerGlyph}>
        {"</>"}
      </text>
      <text x="430" y="330" className={styles.runnerGlyphSmall}>
        {"{ ; }"}
      </text>
      {/* shoe marks at the two ground contacts */}
      <path d="M282 408 L338 408" strokeWidth="12" />
      <path d="M624 262 L678 244" strokeWidth="12" />
    </g>
  );
}

function HeroArtwork() {
  const gates = [
    { x: 150, label: "GATE 01 / START" },
    { x: 430, label: "GATE 02 / WORK" },
    { x: 710, label: "GATE 03 / ABOUT" },
    { x: 990, label: "GATE 04 / STACK" },
  ];
  return (
    <svg
      className={styles.heroArt}
      viewBox="0 0 1200 540"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <defs>
        <filter id="s6-smear-wide" x="-40%" y="-10%" width="180%" height="120%">
          <feGaussianBlur stdDeviation="26 0" />
        </filter>
        <filter id="s6-smear-mid" x="-40%" y="-10%" width="180%" height="120%">
          <feGaussianBlur stdDeviation="14 0" />
        </filter>
        <filter id="s6-smear-near" x="-40%" y="-10%" width="180%" height="120%">
          <feGaussianBlur stdDeviation="6 0" />
        </filter>
        <filter id="s6-smear-edge" x="-20%" y="-10%" width="140%" height="120%">
          <feGaussianBlur stdDeviation="1.6 0" />
        </filter>
        <linearGradient id="s6-grade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" className={styles.gradeStart} />
          <stop offset="0.55" className={styles.gradeMid} />
          <stop offset="1" className={styles.gradeEnd} />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1200" height="540" fill="url(#s6-grade)" />

      {/* lane lines the subject travels along */}
      {[150, 240, 330, 420, 486].map((y, index) => (
        <line
          key={y}
          x1="-40"
          y1={y}
          x2="1240"
          y2={y}
          className={index === 3 ? styles.laneMain : styles.laneLine}
        />
      ))}
      {/* lane numbers filed at the left margin */}
      {[150, 240, 330, 420].map((y, index) => (
        <text key={y} x="26" y={y - 12} className={styles.laneNumber}>
          {`LANE ${pad(index + 1)}`}
        </text>
      ))}

      {/* timing gates: vertical posts with sensor heads */}
      {gates.map((gate) => (
        <g key={gate.label} className={styles.gate}>
          <line x1={gate.x} y1="64" x2={gate.x} y2="500" />
          <rect x={gate.x - 7} y="52" width="14" height="14" />
          <circle cx={gate.x} cy="59" r="3" className={styles.gateSensor} />
          <text x={gate.x + 14} y="64" className={styles.gateLabel}>
            {gate.label}
          </text>
          {[150, 240, 330, 420].map((y) => (
            <line
              key={y}
              x1={gate.x - 9}
              y1={y}
              x2={gate.x + 9}
              y2={y}
              className={styles.gateTick}
            />
          ))}
        </g>
      ))}

      {/* stretched glyph trails behind the subject */}
      <g className={styles.glyphTrail} aria-hidden="true">
        <text x="60" y="212" transform="scale(3.4 1) translate(-44 0)">
          {"const ship = () => build();"}
        </text>
        <text x="40" y="392" transform="scale(2.8 1) translate(-26 0)">
          {"await deploy(product);"}
        </text>
        <text x="90" y="300" transform="scale(4.2 1) translate(-68 0)">
          {"</> { ; } =>"}
        </text>
      </g>

      {/* the subject, smeared: oldest exposure furthest back */}
      <g transform="translate(-330 26)" opacity="0.1" filter="url(#s6-smear-wide)">
        <RunnerFigure />
      </g>
      <g transform="translate(-218 16)" opacity="0.18" filter="url(#s6-smear-mid)">
        <RunnerFigure />
      </g>
      <g transform="translate(-116 8)" opacity="0.32" filter="url(#s6-smear-near)">
        <RunnerFigure />
      </g>
      <g transform="translate(120 0)" filter="url(#s6-smear-edge)">
        <RunnerFigure />
      </g>

      {/* finish line the lead hand is crossing */}
      <g className={styles.finishLine}>
        <line x1="1096" y1="64" x2="1096" y2="500" />
        <text x="1082" y="64" textAnchor="end" className={styles.gateLabel}>
          FINISH / NOTES
        </text>
      </g>

      {/* exposure note filed in the corner, design label only */}
      <text x="26" y="522" className={styles.exposureNote}>
        LONG EXPOSURE / SUBJECT IN TRANSIT / FILED AS EQUIPMENT
      </text>
      <text x="1174" y="522" textAnchor="end" className={styles.exposureNote}>
        STYLE 06
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Per-project drawn motifs, used where no thumbnail exists. Each is  */
/* drawn for its project and smeared by the same trail treatment.     */
/* ------------------------------------------------------------------ */

function ProjectMotif({ index, title }: { index: number; title: string }) {
  const common = {
    viewBox: "0 0 640 360",
    preserveAspectRatio: "xMidYMid slice",
    "aria-hidden": true,
    focusable: false,
    className: styles.motifArt,
  } as const;

  if (index === 2) {
    /* Shelter Donation Manager: roof line over donation form fields */
    return (
      <svg {...common}>
        <path d="M120 150 L320 56 L520 150" className={styles.motifStroke} />
        <path d="M170 150 L170 316 L470 316 L470 150" className={styles.motifStroke} />
        {[196, 240, 284].map((y) => (
          <g key={y}>
            <rect x="206" y={y - 16} width="150" height="24" className={styles.motifField} />
            <rect x="376" y={y - 16} width="58" height="24" className={styles.motifField} />
          </g>
        ))}
        <path
          d="M320 118 c-14-20-52-8-52 16 c0 22 30 34 52 52 c22-18 52-30 52-52 c0-24-38-36-52-16z"
          className={styles.motifAccent}
        />
        <text x="206" y="182" className={styles.motifText}>
          DONATION / CRUD
        </text>
      </svg>
    );
  }
  if (index === 3) {
    /* Scrabble Buddy: letter tiles on a board grid */
    const tiles: Array<[number, number, string]> = [
      [150, 110, "S"],
      [226, 110, "C"],
      [302, 110, "R"],
      [378, 110, "A"],
      [454, 110, "B"],
      [302, 186, "W"],
      [302, 262, "O"],
      [378, 262, "R"],
      [454, 262, "D"],
    ];
    return (
      <svg {...common}>
        {[110, 186, 262].map((y) =>
          [150, 226, 302, 378, 454].map((x) => (
            <rect
              key={`${x}-${y}`}
              x={x - 32}
              y={y - 32}
              width="64"
              height="64"
              className={styles.motifCell}
            />
          ))
        )}
        {tiles.map(([x, y, letter]) => (
          <g key={`${letter}-${x}-${y}`}>
            <rect x={x - 28} y={y - 28} width="56" height="56" className={styles.motifTile} />
            <text x={x} y={y + 12} textAnchor="middle" className={styles.motifLetter}>
              {letter}
            </text>
          </g>
        ))}
        <text x="118" y="70" className={styles.motifText}>
          DICTIONARY / QUERY
        </text>
      </svg>
    );
  }
  if (index === 4) {
    /* Audiobook Generator: waveform bars rising from an open book */
    const bars = [46, 88, 132, 176, 118, 196, 150, 92, 164, 108, 62, 128, 84, 44];
    return (
      <svg {...common}>
        {bars.map((height, barIndex) => (
          <rect
            key={barIndex}
            x={120 + barIndex * 30}
            y={252 - height}
            width="14"
            height={height}
            className={barIndex % 3 === 0 ? styles.motifAccent : styles.motifBar}
          />
        ))}
        <path
          d="M110 292 C190 262 270 262 320 292 C370 262 450 262 530 292 L530 330 C450 302 370 302 320 330 C270 302 190 302 110 330 Z"
          className={styles.motifStroke}
        />
        <line x1="320" y1="292" x2="320" y2="330" className={styles.motifStroke} />
        <text x="120" y="66" className={styles.motifText}>
          E-BOOK / VOICE / AUDIO
        </text>
      </svg>
    );
  }
  if (index === 5) {
    /* Smart Autofill: form grid being filled, cursor at the last field */
    return (
      <svg {...common}>
        {[92, 150, 208, 266].map((y, row) => (
          <g key={y}>
            <rect x="130" y={y - 20} width="110" height="14" className={styles.motifField} />
            <rect x="268" y={y - 24} width="242" height="34" className={styles.motifCell} />
            <rect
              x="282"
              y={y - 12}
              width={row === 3 ? 96 : 150 - row * 22}
              height="10"
              className={styles.motifBar}
            />
            {row < 3 ? (
              <path
                d={`M528 ${y - 8} l10 12 l20 -24`}
                className={styles.motifCheck}
              />
            ) : null}
          </g>
        ))}
        <path
          d="M452 238 L512 282 L474 290 L494 330 L470 340 L450 302 L424 330 Z"
          className={styles.motifAccent}
        />
        <text x="130" y="52" className={styles.motifText}>
          FORM / CONTEXT / FILL
        </text>
      </svg>
    );
  }
  if (index === 6) {
    /* Icon Ether: particles drifting and bouncing in a field */
    const particles: Array<[number, number, number]> = [
      [140, 90, 16],
      [238, 150, 10],
      [330, 84, 22],
      [430, 140, 12],
      [520, 92, 18],
      [180, 240, 12],
      [300, 282, 18],
      [420, 250, 10],
      [528, 286, 14],
      [250, 196, 7],
      [470, 200, 8],
    ];
    return (
      <svg {...common}>
        <path
          d="M140 90 L238 150 L330 84 L430 140 L520 92 M180 240 L300 282 L420 250 L528 286 M238 150 L250 196 L180 240 M430 140 L470 200 L528 286"
          className={styles.motifPath}
        />
        {particles.map(([x, y, r], particleIndex) => (
          <circle
            key={particleIndex}
            cx={x}
            cy={y}
            r={r}
            className={particleIndex % 3 === 0 ? styles.motifAccent : styles.motifParticle}
          />
        ))}
        <text x="120" y="336" className={styles.motifText}>
          PARTICLES / ICONS / BOUNCE
        </text>
      </svg>
    );
  }
  /* Bord: film frames on a to-watch strip */
  return (
    <svg {...common}>
      <rect x="70" y="96" width="500" height="168" className={styles.motifCell} />
      {[0, 1, 2, 3].map((frame) => (
        <g key={frame}>
          <rect
            x={92 + frame * 122}
            y="122"
            width="102"
            height="116"
            className={frame === 1 ? styles.motifAccent : styles.motifField}
          />
          <path
            d={`M${104 + frame * 122} 214 l26 -34 l20 22 l16 -14 l18 26 z`}
            className={styles.motifStroke}
          />
        </g>
      ))}
      {Array.from({ length: 12 }).map((_, hole) => (
        <g key={hole}>
          <rect x={86 + hole * 42} y="106" width="18" height="10" className={styles.motifBar} />
          <rect x={86 + hole * 42} y="244" width="18" height="10" className={styles.motifBar} />
        </g>
      ))}
      <text x="70" y="72" className={styles.motifText}>
        {`${title.toUpperCase()} / TO-WATCH / HOTKEYS`}
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function SectionHead({
  gate,
  title,
  count,
  id,
}: {
  gate: string;
  title: string;
  count: string;
  id: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <span className={styles.sectionGate}>{gate}</span>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      <span className={styles.sectionCount}>{count}</span>
      <span className={styles.sectionRule} aria-hidden="true" />
    </div>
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
          <span>{label}</span>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </nav>
  );
}

function TrailBand({
  product,
  index,
}: {
  product: (typeof PRODUCTS)[number];
  index: number;
}) {
  const thumbnail =
    "THUMBNAIL" in product.LINKS && product.LINKS.THUMBNAIL
      ? product.LINKS.THUMBNAIL
      : null;
  const sharp: ReactNode = thumbnail ? (
    <img
      className={styles.trailSharpImage}
      src={thumbnail}
      alt={`${product.TITLE} preview`}
      loading="lazy"
    />
  ) : (
    <ProjectMotif index={index} title={product.TITLE} />
  );
  const ghost: ReactNode = thumbnail ? (
    <img className={styles.trailGhostImage} src={thumbnail} alt="" aria-hidden="true" />
  ) : (
    <ProjectMotif index={index} title={product.TITLE} />
  );

  return (
    <figure
      className={`${styles.trailBand} ${index % 2 === 1 ? styles.trailReverse : ""}`}>
      <div className={styles.trailGhostFar} aria-hidden="true">
        {ghost}
      </div>
      <div className={styles.trailGhostNear} aria-hidden="true">
        {ghost}
      </div>
      <div className={styles.trailSharp}>{sharp}</div>
      <figcaption className={styles.trailCaption}>
        <span>{`EVENT ${pad(index + 1)} / ${thumbnail ? "PRINT ON FILE" : "DRAWN FRAME"}`}</span>
        <span>{`STACK ${pad(product.STACK.length)}`}</span>
      </figcaption>
    </figure>
  );
}

function ProductSpec({ product, index }: { product: (typeof PRODUCTS)[number]; index: number }) {
  const rows: Array<[string, ReactNode]> = [
    ["Event", pad(index + 1)],
    [`Stack (${product.STACK.length})`, product.STACK.map(prettyTechName).join(" · ")],
  ];
  if (product.LINKS.LINK) {
    rows.push([
      "Live",
      <a key="live" href={product.LINKS.LINK} target="_blank" rel="noreferrer">
        Open live site ↗
      </a>,
    ]);
  }
  if (product.LINKS.CODE) {
    rows.push([
      "Code",
      <a key="code" href={product.LINKS.CODE} target="_blank" rel="noreferrer">
        Open source code ↗
      </a>,
    ]);
  }
  if (product.LINKS.VIDEO) {
    rows.push([
      "Video",
      <a key="video" href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
        Watch demo video ↗
      </a>,
    ]);
  }
  return (
    <table className={styles.specTable}>
      <caption className={styles.specCaption}>
        {`${product.TITLE} specification`}
      </caption>
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ------------------------------------------------------------------ */
/* Style 6                                                             */
/* ------------------------------------------------------------------ */

export function StyleSixArchive() {
  const splits: Array<[string, string, string]> = [
    ["SPLIT 01", "Work", `${PRODUCTS.length} events`],
    ["SPLIT 02", "About", "3 passages"],
    ["SPLIT 03", "Stack", `${TECHSTACK.ICONS.length} entries`],
    ["SPLIT 04", "Notes", `${BLOGPOSTS.length} published`],
  ];

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 6: Motion-blur micrographics`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter+Tight:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* timing strip: the filing line across the top */}
        <div className={styles.timingStrip}>
          <span>STYLE 06 / MOTION-BLUR MICROGRAPHICS</span>
          <span className={styles.stripSubject}>{LANDING.NAME.toUpperCase()}</span>
          <span>{LANDING.ROLE.toUpperCase()}</span>
          <span>{`${PRODUCTS.length} PRODUCTS`}</span>
          <span>{`${TECHSTACK.ICONS.length} STACK ENTRIES`}</span>
          <span>{`${LANDING.KEYWORDS.length} QUALITIES`}</span>
        </div>

        <header className={styles.hero}>
          <div className={styles.heroFrame}>
            <HeroArtwork />

            {/* giant numeral, itself caught mid-motion */}
            <div className={styles.numeral} aria-hidden="true">
              <span className={styles.numeralGhostFar}>{PRODUCTS.length}</span>
              <span className={styles.numeralGhostNear}>{PRODUCTS.length}</span>
              <span className={styles.numeralSharp}>{PRODUCTS.length}</span>
            </div>
            <p className={styles.numeralLabel}>
              {`${PRODUCTS.length} products on file`}
            </p>

            <div className={styles.heroNameBlock}>
              <p className={styles.heroRole}>{`${LANDING.ROLE} / in transit`}</p>
              <h1 className={styles.heroName} aria-label={LANDING.NAME}>
                <span>Adele</span>
                <span>Beitvashahi</span>
              </h1>
              <p className={styles.heroIntro}>
                {LANDING.CONTENT}{" "}
                <em>accessible, fast, secure,</em> and thoughtfully written.
              </p>
            </div>
          </div>

          {/* white paperwork filed on the hero margins */}
          <div className={styles.paperworkRow}>
            <aside className={`${styles.slip} ${styles.slipMain}`} aria-label="Subject summary">
              <div className={styles.slipHead}>
                <span>SUBJECT SUMMARY</span>
                <span>FORM 06-A</span>
              </div>
              <dl className={styles.slipFields}>
                <div>
                  <dt>Name</dt>
                  <dd>{LANDING.NAME}</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>{LANDING.ROLE}</dd>
                </div>
                <div>
                  <dt>Education</dt>
                  <dd>
                    {EDUCATION.TITLE} — {EDUCATION.DEGREE}
                  </dd>
                </div>
                <div>
                  <dt>On file</dt>
                  <dd>
                    {`${PRODUCTS.length} products · ${TECHSTACK.ICONS.length} stack entries · ${BLOGPOSTS.length} published notes`}
                  </dd>
                </div>
              </dl>
              <p className={styles.slipExtras}>{LANDING.EXTRAS}</p>
            </aside>

            <aside className={`${styles.slip} ${styles.slipContact}`} aria-label="Contact filing">
              <div className={styles.slipHead}>
                <span>CONTACT / DISTRIBUTION</span>
                <span>FORM 06-B</span>
              </div>
              <ContactList className={styles.slipContacts} />
              <p className={styles.slipNote}>
                Filed still, so it can be read at speed.
              </p>
            </aside>
          </div>

          {/* sections as splits, counts only, no invented times */}
          <ol className={styles.splitStrip} aria-label="Sections">
            {splits.map(([label, name, count]) => (
              <li key={label}>
                <span className={styles.splitLabel}>{label}</span>
                <strong>{name}</strong>
                <span className={styles.splitCount}>{count}</span>
              </li>
            ))}
          </ol>

          {/* the full keyword list as a micrographic index */}
          <div className={styles.keywordIndex}>
            <div className={styles.keywordHead}>
              <span>QUALITIES INDEX</span>
              <span>{`${LANDING.KEYWORDS.length} ENTRIES / NUMBERED AS FILED`}</span>
            </div>
            <ol className={styles.keywordGrid}>
              {LANDING.KEYWORDS.map((keyword, index) => (
                <li key={keyword}>
                  <span>{pad(index + 1)}</span>
                  {keyword}
                </li>
              ))}
            </ol>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="s6-work">
          <SectionHead
            gate="GATE 02"
            title="Work, as timed events"
            count={`${PRODUCTS.length} events on file`}
            id="s6-work"
          />
          <div className={styles.eventList}>
            {PRODUCTS.map((product, index) => (
              <article
                key={product.TITLE}
                className={`${styles.event} ${index % 2 === 1 ? styles.eventOffset : ""}`}>
                <div className={styles.eventHead}>
                  <span className={styles.eventNumber}>{pad(index + 1)}</span>
                  <div>
                    <p className={styles.eventLabel}>
                      {`EVENT ${pad(index + 1)} / EQUIPMENT CARD`}
                    </p>
                    <h3 className={styles.eventTitle}>{product.TITLE}</h3>
                  </div>
                  <span className={styles.eventStackCount}>
                    {`STACK ${pad(product.STACK.length)}`}
                  </span>
                </div>
                <TrailBand product={product} index={index} />
                <div className={styles.eventBody}>
                  <div className={styles.eventCopy}>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <ProductSpec product={product} index={index} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s6-about">
          <SectionHead
            gate="GATE 03"
            title="About, on the timing sheet"
            count="3 passages, in full"
            id="s6-about"
          />
          <div className={styles.timingSheet}>
            <div className={styles.sheetHead}>
              <span>TIMING SHEET / SUBJECT NOTES</span>
              <span>{LANDING.NAME.toUpperCase()}</span>
              <span>FORM 06-C</span>
            </div>
            <div className={styles.sheetColumns}>
              {[
                { label: "PASSAGE 01 / FIRST PERSON", text: ABOUT.CONTENT1 },
                { label: "PASSAGE 02 / THIRD PERSON", text: ABOUT.CONTENT2 },
                { label: "PASSAGE 03 / FIRST PERSON", text: ABOUT.CONTENT3 },
              ].map((passage) => (
                <div key={passage.label} className={styles.sheetColumn}>
                  <h3 className={styles.sheetColumnLabel}>{passage.label}</h3>
                  {passage.text.split("\n\n").map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>
                      <span className={styles.sheetParaNumber} aria-hidden="true">
                        {pad(paragraphIndex + 1)}
                      </span>
                      {paragraph.trim()}
                    </p>
                  ))}
                </div>
              ))}
            </div>
            <div className={styles.sheetEducation}>
              <span className={styles.sheetColumnLabel}>EDUCATION / ON FILE</span>
              <strong>{EDUCATION.TITLE}</strong>
              <span>{EDUCATION.DEGREE}</span>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s6-stack">
          <SectionHead
            gate="GATE 04"
            title="Stack, as spec columns"
            count={`${TECHSTACK.ICONS.length} entries`}
            id="s6-stack"
          />
          <ol className={styles.specColumns}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech}>
                <span>{pad(index + 1)}</span>
                {prettyTechName(tech)}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="s6-notes">
          <SectionHead
            gate="FINISH"
            title="Notes, past the line"
            count={`${BLOGPOSTS.length} published`}
            id="s6-notes"
          />
          <ol className={styles.splitSheet}>
            {BLOGPOSTS.map((post, index) => (
              <li key={post.LINK}>
                <span className={styles.splitSheetNumber}>{pad(index + 1)}</span>
                <a href={post.LINK} target="_blank" rel="noreferrer">
                  {post.TITLE}
                  <span aria-hidden="true"> ↗</span>
                </a>
                <span className={styles.splitSheetLabel}>{`SPLIT ${pad(index + 1)}`}</span>
              </li>
            ))}
          </ol>

          <footer className={`${styles.slip} ${styles.colophon}`}>
            <div className={styles.slipHead}>
              <span>COLOPHON / END OF EXPOSURE</span>
              <span>FORM 06-D</span>
            </div>
            <p className={styles.colophonName}>
              {LANDING.NAME} — {LANDING.ROLE}
            </p>
            <ContactList className={styles.colophonContacts} />
            <p className={styles.slipNote}>
              {`Style 06. ${PRODUCTS.length} products, ${TECHSTACK.ICONS.length} stack entries, ${LANDING.KEYWORDS.length} qualities. Subject still moving.`}
            </p>
          </footer>
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={6} archive />
    </>
  );
}
