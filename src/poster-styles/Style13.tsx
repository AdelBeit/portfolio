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
import styles from "../../styles/Style13.module.css";

/* Style 13 — Tech spec. A bright product-launch specification sheet for a
   human system. AB-13 and every MOD / sheet / coordinate number are design
   labels for this poster; every other number is a true count from the data. */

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
    playwright: "Playwright",
    airtable: "Airtable",
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function paragraphs(text: string) {
  return text
    .split("\n\n")
    .map((part) => part.trim())
    .filter(Boolean);
}

const pad = (n: number) => String(n).padStart(2, "0");

/* Dozens of tiny capitals along the sheet edges. Decorative only. */
const edgeWords = [
  "SPEC SHEET",
  "HUMAN SYSTEM",
  "AB-13",
  "DESIGN LABEL",
  "MODULE INDEX",
  "INTERFACE MATRIX",
  "OPERATING PROFILE",
  "RELEASE NOTES",
  "SHEET 13",
  "NO CERTIFICATION CLAIMED",
  "COUNTS FROM SOURCE DATA",
  "PORTFOLIO",
];

function EdgeRail({ side }: { side: "top" | "bottom" | "left" | "right" }) {
  const words =
    side === "left" || side === "right"
      ? [...edgeWords, ...edgeWords].slice(0, 18)
      : [...edgeWords, ...edgeWords, ...edgeWords].slice(0, 30);
  return (
    <div
      className={`${styles.edgeRail} ${styles[`edge${side[0].toUpperCase()}${side.slice(1)}`]}`}
      aria-hidden="true">
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          {word}
          <i className={styles.edgeTri} />
        </span>
      ))}
    </div>
  );
}

function DotCluster({ className }: { className?: string }) {
  const dots = [];
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      if ((row * 8 + col) % 7 !== 3) {
        dots.push(
          <circle
            key={`${row}-${col}`}
            cx={6 + col * 14}
            cy={6 + row * 14}
            r={row === 2 && col === 4 ? 4.4 : 2.6}
          />
        );
      }
    }
  }
  return (
    <svg
      className={`${styles.dotCluster} ${className ?? ""}`}
      viewBox="0 0 110 68"
      aria-hidden="true"
      focusable="false">
      {dots}
    </svg>
  );
}

/* Faded dotted globe with latitude arcs: depth behind the hero type. */
function Globe() {
  const dots = [];
  const cx = 260;
  const cy = 260;
  const r = 238;
  for (let lat = -75; lat <= 75; lat += 9) {
    const y = cy + Math.sin((lat * Math.PI) / 180) * r;
    const ringR = Math.cos((lat * Math.PI) / 180) * r;
    const steps = Math.max(10, Math.round(ringR / 13));
    for (let s = 0; s < steps; s += 1) {
      const a = (s / steps) * Math.PI * 2 + lat * 0.11;
      const x = cx + Math.cos(a) * ringR;
      const depth = Math.sin(a);
      if (depth > -0.25) {
        dots.push(
          <circle
            key={`${lat}-${s}`}
            cx={Math.round(x)}
            cy={Math.round(y)}
            r={depth > 0.55 ? 3.1 : 2}
            opacity={0.16 + Math.max(0, depth) * 0.5}
          />
        );
      }
    }
  }
  return (
    <svg
      className={styles.globe}
      viewBox="0 0 520 520"
      aria-hidden="true"
      focusable="false">
      <circle cx={cx} cy={cy} r={r} className={styles.globeRing} />
      <ellipse cx={cx} cy={cy} rx={r * 0.45} ry={r} className={styles.globeRing} />
      <ellipse cx={cx} cy={cy} rx={r * 0.82} ry={r} className={styles.globeRing} />
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} className={styles.globeRing} />
      {dots}
    </svg>
  );
}

/* Per-module elevation diagram. Bar heights and the window grid derive from
   the module's true stack count, so each drawing differs because the data
   differs. Dimension lines and triangles are sheet furniture. */
function Elevation({
  index,
  stackCount,
  accentClass,
}: {
  index: number;
  stackCount: number;
  accentClass: string;
}) {
  const bars = Array.from({ length: stackCount }, (_, i) => {
    const h = 34 + ((index * 29 + i * 47) % 88);
    return { x: 34 + i * (252 / Math.max(stackCount, 1)), h };
  });
  const barW = Math.min(30, 220 / Math.max(stackCount, 1));
  const windows = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 6; col += 1) {
      if ((row * 6 + col + index) % 4 !== 0) {
        windows.push(
          <rect
            key={`${row}-${col}`}
            x={226 + col * 15}
            y={30 + row * 16}
            width={9}
            height={10}
            className={styles.elevWindow}
          />
        );
      }
    }
  }
  return (
    <svg
      className={`${styles.elevation} ${accentClass}`}
      viewBox="0 0 320 190"
      aria-hidden="true"
      focusable="false">
      {/* dimension line, top */}
      <line x1="24" y1="16" x2="296" y2="16" className={styles.elevDim} />
      <path d="M24 16 l10 -4 v8 z" className={styles.elevArrow} />
      <path d="M296 16 l-10 -4 v8 z" className={styles.elevArrow} />
      <line x1="24" y1="10" x2="24" y2="164" className={styles.elevGuide} />
      <line x1="296" y1="10" x2="296" y2="164" className={styles.elevGuide} />
      {/* tower block with window grid */}
      <rect x="218" y="22" width="100" height="142" className={styles.elevTower} />
      {windows}
      <path d="M218 22 L268 4 L318 22" className={styles.elevRoof} />
      {/* stack bars */}
      {bars.map((bar, i) => (
        <g key={i}>
          <rect
            x={bar.x}
            y={164 - bar.h}
            width={barW}
            height={bar.h}
            className={i % 3 === 1 ? styles.elevBarAlt : styles.elevBar}
          />
          <path
            d={`M${bar.x + barW / 2} ${164 - bar.h - 12} l6 9 h-12 z`}
            className={styles.elevTri}
          />
        </g>
      ))}
      {/* ground line and datum triangles */}
      <line x1="12" y1="164" x2="308" y2="164" className={styles.elevGround} />
      {[40, 120, 200, 284].map((x) => (
        <path key={x} d={`M${x} 164 l7 12 h-14 z`} className={styles.elevDatum} />
      ))}
      <line x1="12" y1="182" x2="308" y2="182" className={styles.elevDim} />
    </svg>
  );
}

const accentNames = ["accentCobalt", "accentCoral", "accentYellow", "accentTeal"] as const;

export default function Style13() {
  const moduleCount = PRODUCTS.length;
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 13: Tech Spec`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;800;900&family=IBM+Plex+Mono:wght@400;500;600;700&family=Saira+Stencil+One&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <EdgeRail side="top" />
        <EdgeRail side="left" />
        <EdgeRail side="right" />

        {/* ---------- HERO: launch spec sheet ---------- */}
        <header className={styles.hero}>
          <Globe />
          <p className={styles.ghostCode} aria-hidden="true">
            AB-13 AB-13
          </p>
          <div className={styles.panelCobalt} aria-hidden="true" />
          <div className={styles.panelCoral} aria-hidden="true" />
          <div className={styles.panelYellow} aria-hidden="true" />
          <DotCluster className={styles.dotsHeroA} />
          <DotCluster className={styles.dotsHeroB} />

          <div className={styles.specBar}>
            <span>
              CODENAME <strong>AB-13</strong>
            </span>
            <span>PRODUCT LAUNCH SPEC SHEET</span>
            <span>HUMAN SYSTEM / PORTFOLIO</span>
            <span>SHEET 13 OF 34</span>
          </div>

          <p className={styles.codenameChip}>
            AB-13 <span>design label</span>
          </p>

          <p className={styles.classification}>
            System classification — {LANDING.ROLE}
          </p>

          <h1 className={styles.name} aria-label={LANDING.NAME}>
            <span className={styles.nameFirst}>ADELE</span>
            <span className={styles.nameLast}>BEITVASHAHI</span>
          </h1>

          <p className={styles.giantCode} aria-hidden="true">
            {pad(moduleCount)}
          </p>
          <p className={styles.codeCaption}>
            {pad(moduleCount)} modules on this sheet, counted from the source
            data. No other performance figure is claimed.
          </p>

          <div className={styles.heroLower}>
            <div className={styles.heroIntro}>
              <p className={styles.introLead}>
                {LANDING.CONTENT}{" "}
                <strong>
                  accessible, fast, secure, modular, and thoughtfully written.
                </strong>
              </p>
              <p>{LANDING.EXTRAS}</p>
            </div>

            <div className={styles.heroSpec}>
              <table className={styles.specTable}>
                <caption>Sheet contents, true counts</caption>
                <tbody>
                  <tr>
                    <th scope="row">Modules</th>
                    <td>{moduleCount} projects</td>
                  </tr>
                  <tr>
                    <th scope="row">Qualities</th>
                    <td>{LANDING.KEYWORDS.length} keywords</td>
                  </tr>
                  <tr>
                    <th scope="row">Interfaces</th>
                    <td>{TECHSTACK.ICONS.length} stack items</td>
                  </tr>
                  <tr>
                    <th scope="row">Release notes</th>
                    <td>{BLOGPOSTS.length} posts</td>
                  </tr>
                  <tr>
                    <th scope="row">Output ports</th>
                    <td>{contactLinks.length} contact links</td>
                  </tr>
                </tbody>
              </table>

              <nav className={styles.ports} aria-label="Contact links">
                <p className={styles.portsLabel}>Output ports</p>
                <ul>
                  {contactLinks.map(([label, href], i) => (
                    <li key={label}>
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer">
                        <span aria-hidden="true">P{pad(i + 1)}</span> {label}
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </header>

        {/* ---------- KEYWORD SPEC STRIP ---------- */}
        <section className={styles.section} aria-labelledby="s13-qualities">
          <div className={styles.sectionHead}>
            <span className={styles.sectionNo} aria-hidden="true">
              01
            </span>
            <div>
              <p className={styles.kicker}>Specification of qualities</p>
              <h2 id="s13-qualities">Rated qualities</h2>
            </div>
            <p className={styles.sectionCount}>
              {LANDING.KEYWORDS.length} entries, verbatim
            </p>
            <DotCluster className={styles.dotsHead} />
          </div>
          <ol className={styles.keywordGrid}>
            {LANDING.KEYWORDS.map((keyword, i) => (
              <li key={keyword} className={i % 5 === 2 ? styles.keywordHot : undefined}>
                <span aria-hidden="true">Q{pad(i + 1)}</span>
                {keyword}
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- MODULES ---------- */}
        <section className={styles.section} aria-labelledby="s13-modules">
          <div className={styles.sectionHead}>
            <span className={styles.sectionNo} aria-hidden="true">
              02
            </span>
            <div>
              <p className={styles.kicker}>Module index</p>
              <h2 id="s13-modules">Modules</h2>
            </div>
            <p className={styles.sectionCount}>
              {moduleCount} assemblies, elevation and spec table each
            </p>
            <DotCluster className={styles.dotsHead} />
          </div>

          <div className={styles.modules}>
            {PRODUCTS.map((product, index) => {
              const accent = accentNames[index % accentNames.length];
              const thumbnail =
                "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
              const outputs = [
                product.LINKS.LINK ? (["Live", product.LINKS.LINK] as const) : null,
                product.LINKS.CODE ? (["Code", product.LINKS.CODE] as const) : null,
                product.LINKS.VIDEO ? (["Video", product.LINKS.VIDEO] as const) : null,
              ].filter(Boolean) as readonly (readonly [string, string])[];
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.module} ${styles[accent]} ${
                    index % 2 === 1 ? styles.moduleFlip : ""
                  }`}>
                  <div className={styles.modulePanel} aria-hidden="true">
                    <span className={styles.moduleCode}>MOD-{pad(index + 1)}</span>
                    <span className={styles.modulePanelTri} />
                  </div>

                  <div className={styles.moduleBody}>
                    <p className={styles.moduleKicker}>
                      Module {pad(index + 1)} of {pad(moduleCount)}
                    </p>
                    <h3>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}

                    <table className={styles.specTable}>
                      <caption>{product.TITLE} specification</caption>
                      <tbody>
                        <tr>
                          <th scope="row">Designation</th>
                          <td>
                            MOD-{pad(index + 1)} (design label)
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">
                            Interfaces ({product.STACK.length})
                          </th>
                          <td>
                            <ul className={styles.stackList}>
                              {product.STACK.map((tech) => (
                                <li key={tech}>{prettyTechName(tech)}</li>
                              ))}
                            </ul>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">Outputs ({outputs.length})</th>
                          <td>
                            <ul className={styles.outputList}>
                              {outputs.map(([label, href]) => (
                                <li key={label}>
                                  <a href={href} target="_blank" rel="noreferrer">
                                    {label}
                                    <span aria-hidden="true"> ↗</span>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <figure
                    className={`${styles.moduleFigure} ${
                      thumbnail ? "" : styles.moduleFigureSolo
                    }`}>
                    <Elevation
                      index={index}
                      stackCount={product.STACK.length}
                      accentClass={styles[accent]}
                    />
                    {thumbnail ? (
                      <span className={styles.viewport}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumbnail}
                          alt={`${product.TITLE} preview`}
                          loading="lazy"
                        />
                      </span>
                    ) : null}
                    <figcaption>
                      Fig. {pad(index + 1)} — {product.TITLE} elevation,{" "}
                      {product.STACK.length} interface bars
                      {thumbnail ? ", with preview viewport" : ""}.
                    </figcaption>
                  </figure>
                </article>
              );
            })}
          </div>
        </section>

        {/* ---------- OPERATING PROFILE ---------- */}
        <section className={styles.section} aria-labelledby="s13-profile">
          <div className={styles.sectionHead}>
            <span className={styles.sectionNo} aria-hidden="true">
              03
            </span>
            <div>
              <p className={styles.kicker}>Operating profile</p>
              <h2 id="s13-profile">How it runs</h2>
            </div>
            <p className={styles.sectionCount}>Three profile documents, in full</p>
            <DotCluster className={styles.dotsHead} />
          </div>

          <div className={styles.profileGrid}>
            {[
              ["Profile A", "First person", ABOUT.CONTENT1],
              ["Profile B", "Third person", ABOUT.CONTENT2],
              ["Profile C", "First person", ABOUT.CONTENT3],
            ].map(([label, voice, text], i) => (
              <article
                key={label}
                className={`${styles.profileCard} ${styles[accentNames[i % 4]]}`}>
                <p className={styles.profileLabel}>
                  {label} <span>{voice}</span>
                </p>
                {paragraphs(text).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ))}

            <aside className={styles.educationPlate} aria-label="Education">
              <p className={styles.profileLabel}>
                Education <span>plate</span>
              </p>
              <p className={styles.educationSchool}>{EDUCATION.TITLE}</p>
              <p>{EDUCATION.DEGREE}</p>
              <DotCluster className={styles.dotsEdu} />
            </aside>
          </div>
        </section>

        {/* ---------- INTERFACE MATRIX ---------- */}
        <section className={styles.section} aria-labelledby="s13-matrix">
          <div className={styles.sectionHead}>
            <span className={styles.sectionNo} aria-hidden="true">
              04
            </span>
            <div>
              <p className={styles.kicker}>Interface matrix</p>
              <h2 id="s13-matrix">Every interface</h2>
            </div>
            <p className={styles.sectionCount}>
              {TECHSTACK.ICONS.length} cells, coordinates are design labels
            </p>
            <DotCluster className={styles.dotsHead} />
          </div>
          <ol className={styles.matrix}>
            {TECHSTACK.ICONS.map((tech, i) => (
              <li
                key={tech}
                className={i % 7 === 3 ? styles.matrixHot : undefined}>
                <span aria-hidden="true">
                  {String.fromCharCode(65 + (i % 8))}
                  {Math.floor(i / 8) + 1}
                </span>
                {prettyTechName(tech)}
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- RELEASE NOTES + COLOPHON ---------- */}
        <section className={styles.section} aria-labelledby="s13-notes">
          <div className={styles.sectionHead}>
            <span className={styles.sectionNo} aria-hidden="true">
              05
            </span>
            <div>
              <p className={styles.kicker}>Release notes</p>
              <h2 id="s13-notes">Published notes</h2>
            </div>
            <p className={styles.sectionCount}>{BLOGPOSTS.length} entries</p>
            <DotCluster className={styles.dotsHead} />
          </div>
          <ol className={styles.releaseNotes}>
            {BLOGPOSTS.map((post, i) => (
              <li key={post.LINK}>
                <span className={styles.releaseTag} aria-hidden="true">
                  REL-{pad(i + 1)}
                </span>
                <a href={post.LINK} target="_blank" rel="noreferrer">
                  {post.TITLE}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <footer className={styles.colophon}>
          <p className={styles.colophonGhost} aria-hidden="true">
            AB-13
          </p>
          <div className={styles.colophonBody}>
            <p>
              <strong>{LANDING.NAME}</strong> — {LANDING.ROLE}. Codename AB-13
              is a design label for poster style 13; every count on this sheet
              comes from the portfolio source data.
            </p>
            <nav aria-label="Contact links, repeated">
              <ul className={styles.colophonLinks}>
                {contactLinks.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer">
                      {label}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <EdgeRail side="bottom" />
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={13} />
    </>
  );
}
