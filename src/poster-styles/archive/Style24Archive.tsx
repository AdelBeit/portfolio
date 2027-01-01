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
import styles from "../../../styles/archive/Style24Archive.module.css";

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

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/* Hard-cut plate strip: keyboard grid, brackets, halftone, one red cursor. */
function PlateStrip() {
  const keys = Array.from({ length: 48 }, (_, i) => i);
  const dots = Array.from({ length: 90 }, (_, i) => i);
  return (
    <svg
      className={styles.plateStripSvg}
      viewBox="0 0 1200 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true">
      <rect width="1200" height="220" fill="#ece3cb" />
      {keys.map((i) => (
        <rect
          key={`k${i}`}
          x={24 + (i % 16) * 34}
          y={26 + Math.floor(i / 16) * 58}
          width={i % 7 === 0 ? 52 : 26}
          height="42"
          fill={i % 5 === 0 ? "#ece3cb" : "#141310"}
          stroke="#141310"
          strokeWidth="4"
        />
      ))}
      <text x="612" y="168" className={styles.svgGlyph} fill="#141310">
        {"{ ; }"}
      </text>
      <path d="M820 30 L820 190 M820 30 L862 30 M820 190 L862 190" stroke="#141310" strokeWidth="14" fill="none" />
      {dots.map((i) => (
        <circle
          key={`d${i}`}
          cx={900 + (i % 15) * 19}
          cy={28 + Math.floor(i / 15) * 30}
          r={3 + (i % 4)}
          fill="#141310"
        />
      ))}
      <path d="M742 58 L742 150 L772 122 L790 168 L812 158 L794 114 L832 114 Z" fill="#c8100f" stroke="#141310" strokeWidth="5" />
      <rect x="0" y="204" width="1200" height="16" fill="#141310" />
    </svg>
  );
}

/* Small diagram for the ruled mono cell: blocks, arrow, output. */
function CellDiagram() {
  return (
    <svg className={styles.cellDiagram} viewBox="0 0 260 74" aria-hidden="true">
      <rect x="2" y="14" width="62" height="46" fill="#141310" />
      <rect x="14" y="26" width="38" height="8" fill="#ece3cb" />
      <rect x="14" y="42" width="24" height="8" fill="#ece3cb" />
      <path d="M72 37 H118 M104 24 L120 37 L104 50" stroke="#141310" strokeWidth="6" fill="none" />
      <rect x="128" y="14" width="62" height="46" fill="none" stroke="#141310" strokeWidth="6" />
      <path d="M140 48 L156 26 L168 42 L180 30" stroke="#c8100f" strokeWidth="6" fill="none" />
      <path d="M198 37 H236 M224 24 L240 37 L224 50" stroke="#141310" strokeWidth="6" fill="none" />
      <circle cx="250" cy="37" r="8" fill="#141310" />
    </svg>
  );
}

/* Individually drawn hard B/W motifs, one per entry without a thumbnail. */
function Motif({ index }: { index: number }) {
  const ink = "#141310";
  const paper = "#ece3cb";
  const common = {
    className: styles.motifSvg,
    viewBox: "0 0 400 300",
    preserveAspectRatio: "xMidYMid slice",
    "aria-hidden": true,
  } as const;
  switch (index) {
    case 2: /* Shelter Donation Manager: form + roof */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={paper} />
          <path d="M40 110 L200 24 L360 110 L330 110 L200 46 L70 110 Z" fill={ink} />
          <rect x="86" y="126" width="228" height="140" fill="none" stroke={ink} strokeWidth="10" />
          <rect x="108" y="148" width="184" height="22" fill={ink} />
          <rect x="108" y="188" width="120" height="22" fill="none" stroke={ink} strokeWidth="6" />
          <rect x="108" y="226" width="80" height="26" fill={ink} />
          <path d="M262 226 h30 M277 211 v30" stroke={ink} strokeWidth="9" />
        </svg>
      );
    case 3: /* Scrabble Buddy: letter tiles */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={ink} />
          {["S", "C", "R", "A", "B", "B", "L", "E"].map((letter, i) => (
            <g key={i} transform={`translate(${28 + (i % 4) * 92} ${36 + Math.floor(i / 4) * 118}) rotate(${i % 2 ? 3 : -3} 38 48)`}>
              <rect width="76" height="96" fill={paper} />
              <text x="38" y="68" textAnchor="middle" className={styles.tileLetter} fill={ink}>{letter}</text>
              <text x="62" y="88" textAnchor="middle" className={styles.tileScore} fill={ink}>{(i % 4) + 1}</text>
            </g>
          ))}
        </svg>
      );
    case 4: /* Audiobook Generator: waveform bars + play */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={paper} />
          {Array.from({ length: 22 }, (_, i) => {
            const h = 34 + Math.abs(Math.sin(i * 1.7)) * 170;
            return <rect key={i} x={18 + i * 17} y={150 - h / 2} width="10" height={h} fill={ink} />;
          })}
          <circle cx="200" cy="150" r="52" fill={paper} stroke={ink} strokeWidth="10" />
          <path d="M186 122 L228 150 L186 178 Z" fill={ink} />
        </svg>
      );
    case 5: /* Smart Autofill: form fields + cursor */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={paper} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="42" y={34 + i * 64} width="86" height="16" fill={ink} />
              <rect x="150" y={24 + i * 64} width="208" height="38" fill={i < 3 ? ink : "none"} stroke={ink} strokeWidth="6" />
              {i < 3 ? <rect x="164" y={36 + i * 64} width={120 - i * 26} height="14" fill={paper} /> : null}
            </g>
          ))}
          <path d="M286 196 L286 272 L312 248 L328 286 L348 278 L332 240 L366 240 Z" fill={ink} stroke={paper} strokeWidth="5" />
        </svg>
      );
    case 6: /* Icon Ether: scattered shapes */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={ink} />
          <circle cx="70" cy="66" r="34" fill="none" stroke={paper} strokeWidth="10" />
          <rect x="150" y="34" width="58" height="58" fill={paper} transform="rotate(14 179 63)" />
          <path d="M286 30 L340 104 L232 104 Z" fill={paper} />
          <path d="M52 196 h84 M94 154 v84" stroke={paper} strokeWidth="14" />
          <circle cx="206" cy="206" r="42" fill={paper} />
          <circle cx="206" cy="206" r="18" fill={ink} />
          <path d="M300 168 l54 54 M354 168 l-54 54" stroke={paper} strokeWidth="14" />
          <rect x="24" y="262" width="352" height="14" fill={paper} />
        </svg>
      );
    default: /* Bord: film frames */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill={ink} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={26 + i * 126} y="44" width="104" height="212" fill={paper} />
              <rect x={40 + i * 126} y="62" width="76" height="104" fill={ink} />
              <path d={`M${40 + i * 126} 166 L${78 + i * 126} 104 L${116 + i * 126} 166 Z`} fill={paper} />
              <circle cx={96 + i * 126} cy="88" r="12" fill={paper} />
              <rect x={40 + i * 126} y="186" width="76" height="14" fill={ink} />
              <rect x={40 + i * 126} y="214" width="48" height="14" fill={ink} />
            </g>
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={22 + i * 48} y="12" width="24" height="16" fill={paper} />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={22 + i * 48} y="272" width="24" height="16" fill={paper} />
          ))}
        </svg>
      );
  }
}

const aboutNotes = [
  { label: "Note A", gloss: "first person, as written", text: ABOUT.CONTENT1 },
  { label: "Note B", gloss: "third person, usage note", text: ABOUT.CONTENT2 },
  { label: "Note C", gloss: "first person, as written", text: ABOUT.CONTENT3 },
];

export function Style24Archive() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 24: Brutalist Typography`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=IBM+Plex+Mono:wght@400;500;600;700&family=Noto+Sans+JP:wght@900&text=%E4%BD%9C%E3%82%8B&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <div className={styles.seriesStrip}>
          <span>Series No. 24</span>
          <span>Lexicon of building software</span>
          <span>{PRODUCTS.length} entries</span>
          <span>{LANDING.KEYWORDS.length} headwords</span>
          <span>{TECHSTACK.ICONS.length} index terms</span>
        </div>

        <header className={styles.hero}>
          <div className={styles.wallRow}>
            <div className={`${styles.wallBlock} ${styles.wallBlack}`} aria-hidden="true">
              <span className={styles.wallWord}>Build</span>
            </div>
            <div className={styles.kanjiCell} aria-hidden="true">
              <span className={styles.kanji} lang="ja">作る</span>
              <span className={styles.kanjiGloss}>to build — verb</span>
            </div>
          </div>

          <figure className={styles.plateStrip}>
            <PlateStrip />
            <figcaption className={styles.plateCaption}>
              Plate 24-00 — the work, hard cut. One red thing: the cursor.
            </figcaption>
          </figure>

          <div className={styles.wallRow}>
            <div className={`${styles.wallBlock} ${styles.wallCream}`} aria-hidden="true">
              <span className={`${styles.wallWord} ${styles.wallOutline}`}>Systems</span>
            </div>
            <div className={styles.roleBlock}>
              <span className={styles.roleGloss}>headword, n.</span>
              <strong>{LANDING.ROLE}</strong>
            </div>
          </div>

          <div className={styles.headword}>
            <p className={styles.headwordGloss} aria-hidden="true">
              / headword / see entries 01–{pad(PRODUCTS.length)} /
            </p>
            <h1 className={styles.name}>
              <span className={styles.firstName}>Adele</span>
              <span className={styles.surname}>Beitvashahi</span>
            </h1>
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.definitionCell}>
              <p className={styles.defLabel}>Definition</p>
              <p className={styles.intro}>
                {LANDING.CONTENT}{" "}
                <strong>accessible, fast, secure, responsive,</strong> and
                thoughtfully written.
              </p>
              <p className={styles.extras}>{LANDING.EXTRAS}</p>
            </div>

            <aside className={styles.monoCell} aria-label="Series cell">
              <div className={styles.monoCellRow}>
                <span>Series</span>
                <strong>No. 24 / 34</strong>
              </div>
              <div className={styles.monoCellRow}>
                <span>Tagline</span>
                <strong>Build systems. Ship them.</strong>
              </div>
              <CellDiagram />
              <div className={styles.monoCellRow}>
                <span>Education</span>
                <strong>
                  {EDUCATION.TITLE} — {EDUCATION.DEGREE}
                </strong>
              </div>
              <div className={styles.monoCellRow}>
                <span>Entries</span>
                <strong>
                  {PRODUCTS.length} products / {TECHSTACK.ICONS.length} tools /{" "}
                  {BLOGPOSTS.length} appendix notes
                </strong>
              </div>
            </aside>
          </div>

          <nav className={styles.contactStrip} aria-label="Contact links">
            <span className={styles.contactLabel}>Correspondence →</span>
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
        </header>

        <section className={styles.keywords} aria-labelledby="s24-keywords">
          <div className={styles.sectionHead}>
            <h2 id="s24-keywords" className={styles.sectionWord}>Headwords</h2>
            <p className={styles.sectionGloss}>
              / cross-references / {LANDING.KEYWORDS.length} qualities the
              software is built to have /
            </p>
          </div>
          <ol className={styles.keywordGrid}>
            {LANDING.KEYWORDS.map((keyword, index) => (
              <li
                key={keyword}
                className={index % 7 === 3 ? styles.keywordDark : undefined}>
                <span>{pad(index + 1)}</span>
                {keyword}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.entries} aria-labelledby="s24-entries">
          <div className={`${styles.sectionHead} ${styles.entriesHead}`}>
            <h2 id="s24-entries" className={styles.sectionWord}>Entries</h2>
            <p className={styles.sectionGloss}>
              / glossary / {PRODUCTS.length} products, defined by what they do /
            </p>
          </div>

          {PRODUCTS.map((product, index) => {
            const thumbnail =
              "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
            const linkKinds = [
              product.LINKS.LINK ? "live" : null,
              product.LINKS.CODE ? "code" : null,
              product.LINKS.VIDEO ? "video" : null,
            ].filter(Boolean);
            return (
              <article
                key={product.TITLE}
                className={`${styles.entry} ${
                  index % 2 ? styles.entryFlip : ""
                } ${index === 3 ? styles.entryRed : ""}`}>
                <div className={styles.entryNumeral} aria-hidden="true">
                  {pad(index + 1)}
                </div>
                <figure className={styles.entryPlate}>
                  {thumbnail ? (
                    <img
                      src={thumbnail}
                      alt={`${product.TITLE} preview, printed at hard black-and-white contrast`}
                      loading="lazy"
                    />
                  ) : (
                    <Motif index={index} />
                  )}
                  <figcaption>
                    Plate 24-{pad(index + 1)} —{" "}
                    {thumbnail ? "thumbnail, hard contrast" : "drawn plate"}
                  </figcaption>
                </figure>
                <div className={styles.entryBody}>
                  <h3 className={styles.entryTitle}>{product.TITLE}</h3>
                  <p className={styles.entryGloss}>
                    / entry {pad(index + 1)} / n. — {product.STACK.length}{" "}
                    materials — sources: {linkKinds.join(", ")} /
                  </p>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph} className={styles.entryDef}>
                      {paragraph}
                    </p>
                  ))}
                  <p className={styles.seeAlso}>
                    <span>See also →</span>{" "}
                    {product.STACK.map(prettyTechName).join(" · ")}
                  </p>
                  <div className={styles.entryLinks}>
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
              </article>
            );
          })}
        </section>

        <section className={styles.notes} aria-labelledby="s24-notes">
          <div className={styles.sectionHead}>
            <h2 id="s24-notes" className={`${styles.sectionWord} ${styles.sectionOutline}`}>
              Notes
            </h2>
            <p className={styles.sectionGloss}>
              / lexicon notes / {ABOUT.TITLE.toLowerCase()}, in full /
            </p>
          </div>
          <div className={styles.notesGrid}>
            {aboutNotes.map((note) => (
              <article key={note.label} className={styles.noteCell}>
                <h3>
                  {note.label} <span>/ {note.gloss} /</span>
                </h3>
                {note.text.split("\n\n").map((paragraph) => (
                  <p key={paragraph}>{paragraph.trim()}</p>
                ))}
              </article>
            ))}
            <aside className={styles.educationBlock}>
              <span>Education, filed</span>
              <strong>{EDUCATION.TITLE}</strong>
              <p>{EDUCATION.DEGREE}</p>
            </aside>
          </div>
        </section>

        <section className={styles.index} aria-labelledby="s24-index">
          <div className={`${styles.sectionHead} ${styles.indexHead}`}>
            <h2 id="s24-index" className={styles.sectionWord}>Index</h2>
            <p className={styles.sectionGloss}>
              / stack / {TECHSTACK.ICONS.length} terms on file /
            </p>
          </div>
          <ol className={styles.indexList}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech}>
                <span className={styles.indexNo}>{pad(index + 1)}</span>
                <span className={styles.indexName}>{prettyTechName(tech)}</span>
                <span className={styles.indexDots} aria-hidden="true" />
                <span className={styles.indexRef}>§{pad(index + 1)}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.appendix} aria-labelledby="s24-appendix">
          <div className={styles.sectionHead}>
            <h2 id="s24-appendix" className={styles.sectionWord}>Appendix</h2>
            <p className={styles.sectionGloss}>
              / published notes / {BLOGPOSTS.length} entries /
            </p>
          </div>
          <ol className={styles.appendixList}>
            {BLOGPOSTS.map((post, index) => (
              <li key={post.LINK}>
                <span className={styles.appendixNo}>A.{index + 1}</span>
                <a href={post.LINK} target="_blank" rel="noreferrer">
                  {post.TITLE} ↗
                </a>
              </li>
            ))}
          </ol>
        </section>

        <footer className={styles.foot}>
          <div className={styles.footWall} aria-hidden="true">
            <span>Build</span>
            <span className={styles.footOutline}>Systems</span>
          </div>
          <div className={styles.footGrid}>
            <p className={styles.footName}>
              {LANDING.NAME} — {LANDING.ROLE}
            </p>
            <nav className={styles.footContacts} aria-label="Contact links">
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
            <p className={styles.colophon}>
              End of lexicon. Series No. 24. Set in compressed capitals and
              mono on worn cream stock; one red ink for the role block, one entry, the appendix rule, and the cursor.
            </p>
          </div>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={24} archive />
    </>
  );
}
