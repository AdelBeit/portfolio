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
import styles from "../../../styles/archive/Style32Archive.module.css";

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

function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

/* A small classified cut drawn for each advertisement. Decorative only:
   the advertisement copy carries every fact. */
function AdCut({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 120 80",
    className: styles.cutSvg,
    "aria-hidden": true,
    focusable: false,
  } as const;
  switch (index) {
    case 0: // Jamroom: piano keys under two notes
      return (
        <svg {...common}>
          <rect x="14" y="44" width="92" height="26" />
          {[27, 40, 53, 66, 79, 92].map((x) => (
            <line key={x} x1={x} y1="44" x2={x} y2="70" />
          ))}
          {[20, 33, 59, 72, 85].map((x) => (
            <rect key={x} x={x} y="44" width="7" height="15" className={styles.cutFill} />
          ))}
          <path d="M38 34 V14 l14 -4 v20" />
          <circle cx="34" cy="35" r="4.5" className={styles.cutFill} />
          <circle cx="48" cy="31" r="4.5" className={styles.cutFill} />
          <path d="M82 38 V20" />
          <circle cx="78" cy="39" r="4.5" className={styles.cutFill} />
        </svg>
      );
    case 1: // Shift Calendarizer: calendar page, one day ticked
      return (
        <svg {...common}>
          <rect x="28" y="12" width="64" height="58" />
          <line x1="28" y1="26" x2="92" y2="26" />
          {[40, 56, 72].map((x) => (
            <line key={x} x1={x} y1="26" x2={x} y2="70" />
          ))}
          {[40, 54].map((y) => (
            <line key={y} x1="28" y1={y} x2="92" y2={y} />
          ))}
          <path d="M60 60 l6 6 l12 -14" className={styles.cutAccent} />
          <line x1="40" y1="6" x2="40" y2="18" />
          <line x1="80" y1="6" x2="80" y2="18" />
        </svg>
      );
    case 2: // Shelter Donation Manager: roof, heart, door
      return (
        <svg {...common}>
          <path d="M16 40 L60 12 L104 40" />
          <path d="M26 34 V70 H94 V34" />
          <path
            d="M60 58 c-10 -8 -16 -13 -16 -20 a8 8 0 0 1 16 -3 a8 8 0 0 1 16 3 c0 7 -6 12 -16 20z"
            className={styles.cutAccent}
          />
          <line x1="14" y1="70" x2="106" y2="70" />
        </svg>
      );
    case 3: // Scrabble Buddy: three letter tiles
      return (
        <svg {...common}>
          {[
            { x: 14, y: 24, letter: "S", value: "1" },
            { x: 46, y: 14, letter: "W", value: "4" },
            { x: 78, y: 24, letter: "B", value: "3" },
          ].map((tile) => (
            <g key={tile.letter}>
              <rect x={tile.x} y={tile.y} width="28" height="34" />
              <text x={tile.x + 14} y={tile.y + 24} textAnchor="middle" className={styles.cutLetter}>
                {tile.letter}
              </text>
              <text x={tile.x + 23} y={tile.y + 31} textAnchor="middle" className={styles.cutValue}>
                {tile.value}
              </text>
            </g>
          ))}
          <line x1="10" y1="68" x2="110" y2="68" />
        </svg>
      );
    case 4: // Audiobook Generator: open book under headphones
      return (
        <svg {...common}>
          <path d="M60 34 c-10 -7 -24 -8 -36 -4 v36 c12 -4 26 -3 36 4 c10 -7 24 -8 36 -4 V30 c-12 -4 -26 -3 -36 4z" />
          <line x1="60" y1="34" x2="60" y2="70" />
          <path d="M34 44 c7 -2 14 -2 20 1 M34 54 c7 -2 14 -2 20 1 M66 45 c6 -3 13 -3 20 -1 M66 55 c6 -3 13 -3 20 -1" />
          <path d="M30 30 a30 24 0 0 1 60 0" className={styles.cutAccent} />
          <rect x="24" y="28" width="9" height="16" className={styles.cutFill} />
          <rect x="87" y="28" width="9" height="16" className={styles.cutFill} />
        </svg>
      );
    case 5: // Smart Autofill: form fields, cursor, tick
      return (
        <svg {...common}>
          <rect x="26" y="8" width="58" height="64" />
          {[22, 36, 50].map((y) => (
            <g key={y}>
              <rect x="34" y={y} width="10" height="8" />
              <line x1="50" y1={y + 4} x2="76" y2={y + 4} />
            </g>
          ))}
          <path d="M38 25 l3 3 l5 -6" className={styles.cutAccent} />
          <path d="M38 39 l3 3 l5 -6" className={styles.cutAccent} />
          <path d="M78 46 l14 18 l-7 1 l4 9 l-5 2 l-4 -9 l-6 5 z" className={styles.cutFill} />
        </svg>
      );
    case 6: // Icon Ether: scattered shapes in motion
      return (
        <svg {...common}>
          <circle cx="30" cy="24" r="10" />
          <path d="M66 12 l12 20 H54 z" />
          <rect x="88" y="38" width="18" height="18" />
          <path d="M28 52 l4 9 l10 1 l-7 7 l2 10 l-9 -5 l-9 5 l2 -10 l-7 -7 l10 -1 z" className={styles.cutAccent} />
          <path d="M52 62 q14 -12 28 -4" strokeDasharray="3 4" />
          <circle cx="98" cy="16" r="3" className={styles.cutFill} />
          <circle cx="14" cy="66" r="3" className={styles.cutFill} />
        </svg>
      );
    default: // Bord: film strip with a play mark
      return (
        <svg {...common}>
          <rect x="12" y="18" width="96" height="44" />
          {[30, 48, 66, 84].map((x) => (
            <line key={x} x1={x} y1="18" x2={x} y2="62" />
          ))}
          {[18, 36, 54, 72, 90].map((x) => (
            <g key={x}>
              <rect x={x} y="22" width="7" height="5" className={styles.cutFill} />
              <rect x={x} y="53" width="7" height="5" className={styles.cutFill} />
            </g>
          ))}
          <path d="M54 32 l16 8 l-16 8 z" className={styles.cutAccentFill} />
        </svg>
      );
  }
}

/* The lead plate: oversized type sorts under a halftone screen,
   drawn in code because no photograph is on file. */
function LeadPlate() {
  return (
    <svg
      viewBox="0 0 320 240"
      className={styles.plateSvg}
      role="img"
      aria-label="Drawn halftone plate of oversized printer's type sorts: an ampersand, the letters A and a, and the number 32">
      <rect x="8" y="8" width="304" height="224" className={styles.plateFrame} />
      <rect x="22" y="22" width="150" height="150" className={styles.plateSort} />
      <text x="97" y="150" textAnchor="middle" className={styles.plateAmp}>
        &amp;
      </text>
      <rect x="186" y="22" width="112" height="70" className={styles.plateSort} />
      <text x="242" y="78" textAnchor="middle" className={styles.plateLetter}>
        Aa
      </text>
      <rect x="186" y="104" width="112" height="68" className={styles.plateSortDark} />
      <text x="242" y="156" textAnchor="middle" className={styles.plateNumber}>
        32
      </text>
      <line x1="22" y1="192" x2="298" y2="192" className={styles.plateRule} />
      <line x1="22" y1="200" x2="298" y2="200" className={styles.plateRuleThin} />
      <text x="22" y="220" className={styles.plateCaption}>
        TYPE SORTS, DRAWN IN CODE
      </text>
      <text x="298" y="220" textAnchor="end" className={styles.plateCaption}>
        PLATE 32-A
      </text>
    </svg>
  );
}

const adTreatments = [
  styles.adDisplay,
  styles.adDisplay,
  styles.adBoxed,
  styles.adReversed,
  styles.adCoupon,
  styles.adShaded,
  styles.adHeavy,
  styles.adDouble,
];

const editorialHeads = [
  ["Column the first", "From the subject"],
  ["Column the second", "The record, in third person"],
  ["Column the third", "Notebook"],
] as const;

export function StyleThirtyTwoArchive() {
  const deckKeywords = LANDING.KEYWORDS.slice(0, 6);
  const deck = `${LANDING.CONTENT} ${deckKeywords.slice(0, -1).join(", ")}, and ${
    deckKeywords[deckKeywords.length - 1]
  }.`;
  const aboutColumns = [ABOUT.CONTENT1, ABOUT.CONTENT2, ABOUT.CONTENT3];

  return (
    <div className={styles.page}>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 32: Newspaper Classifieds`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@500;700;900&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=UnifrakturMaguntia&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.sheet}>
        {/* ---------- Front page: ears, masthead, folio, index ---------- */}
        <header className={styles.frontPage}>
          <div className={styles.mastheadRow}>
            <p className={`${styles.ear} ${styles.earLeft}`}>
              <span className={styles.earStrong}>Style 32</span>
              <span>Design label</span>
              <span>Newspaper classifieds</span>
            </p>
            <div className={styles.mastheadBlock}>
              <h1 className={styles.masthead}>{LANDING.NAME}</h1>
              <p className={styles.motto}>
                <span aria-hidden="true">❦</span> {LANDING.ROLE}, set in type and ruled in columns{" "}
                <span aria-hidden="true">❦</span>
              </p>
            </div>
            <p className={`${styles.ear} ${styles.earRight}`}>
              <span className={styles.earStrong}>Portfolio issue</span>
              <span>Undated, by design</span>
              <span>Price: not for sale</span>
            </p>
          </div>

          <div className={styles.folioLine}>
            <span>Folio A1 · The lead story</span>
            <span className={styles.folioCentre}>
              A portfolio set as a broadsheet. Folio, date, and price lines are design labels; no
              circulation is claimed.
            </span>
            <span>
              {PRODUCTS.length} advertisements · {TECHSTACK.ICONS.length} index entries
            </span>
          </div>

          <nav className={styles.indexBar} aria-label="Sections of this issue">
            <span className={styles.indexLabel}>In this issue</span>
            <a href="#style32-lead">Lead story · A1</a>
            <a href="#style32-classifieds">Classifieds · B1</a>
            <a href="#style32-editorial">Editorial · C1</a>
            <a href="#style32-index">Classified index · D1</a>
            <a href="#style32-notices">Notices · E1</a>
          </nav>
        </header>

        {/* ---------- Lead story ---------- */}
        <section id="style32-lead" className={styles.lead} aria-labelledby="style32-lead-head">
          <p className={styles.kicker}>The lead story · Portfolio subject, in full</p>
          <h2 id="style32-lead-head" className={styles.headline}>
            {LANDING.ROLE}
          </h2>
          <p className={styles.deck}>{deck}</p>
          <p className={styles.byline}>
            By {LANDING.NAME}, the portfolio subject <span aria-hidden="true">·</span> Byline and
            dateline are design labels
          </p>

          <div className={styles.leadGrid}>
            <div className={styles.leadText}>
              <p className={styles.leadFirst}>
                <span className={styles.dateline}>Portfolio desk — </span>
                {LANDING.EXTRAS}
              </p>
              <p className={styles.leadNote}>
                Continued in the classified pages, where {PRODUCTS.length} advertisements set out
                the work, and on the editorial page, where the subject speaks in three columns.
              </p>
            </div>

            <div className={styles.leadRail}>
              <figure className={styles.plateFigure}>
                <div className={styles.halftone}>
                  <LeadPlate />
                </div>
                <figcaption>
                  Plate 32-A. Oversized type sorts under a halftone screen, drawn in code. No
                  photograph of the subject is on file, and none is implied.
                </figcaption>
              </figure>

              <aside className={styles.boxedNotice} aria-labelledby="style32-correspondence">
                <h3 id="style32-correspondence" className={styles.boxedHead}>
                  Correspondence
                </h3>
                <p className={styles.boxedSub}>Replies to the subject, by the usual channels</p>
                <ul className={styles.correspondenceList}>
                  {contactLinks.map(([label, href]) => (
                    <li key={label}>
                      <span>{label}</span>
                      <span className={styles.leader} aria-hidden="true" />
                      <a href={href} target="_blank" rel="noreferrer">
                        Write ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>

              <aside className={styles.boxedNotice} aria-labelledby="style32-education-box">
                <h3 id="style32-education-box" className={styles.boxedHead}>
                  Education
                </h3>
                <p className={styles.educationTitle}>{EDUCATION.TITLE}</p>
                <p className={styles.educationDegree}>{EDUCATION.DEGREE}</p>
              </aside>
            </div>
          </div>

          <div className={styles.agateStrip}>
            <p className={styles.agateStripHead}>
              Agate index of qualities · {LANDING.KEYWORDS.length} entries, set small as classified
              matter is
            </p>
            <ol className={styles.keywordList}>
              {LANDING.KEYWORDS.map((keyword, i) => (
                <li key={keyword}>
                  <span className={styles.keywordNumber}>{String(i + 1).padStart(2, "0")}</span>
                  {keyword}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Classified advertisements ---------- */}
        <section
          id="style32-classifieds"
          className={styles.section}
          aria-labelledby="style32-classifieds-head">
          <div className={styles.sectionBar}>
            <span className={styles.sectionFolio}>Folio B1</span>
            <h2 id="style32-classifieds-head">Classified Advertisements</h2>
            <span className={styles.sectionFolio}>{PRODUCTS.length} advertisements</span>
          </div>
          <p className={styles.sectionStandfirst}>
            Display advertisements first, then the boxed classifieds. Every advertisement is a
            project, set with its specifications in agate type and its reply lines ruled with
            leaders. Advertisement numbers are design labels.
          </p>

          <div className={styles.adGrid}>
            {PRODUCTS.map((product, i) => {
              const thumbnail =
                "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.ad} ${adTreatments[i]}`}
                  aria-labelledby={`style32-ad-${i}`}>
                  <p className={styles.adClass}>
                    <span>No. 32-{String(i + 1).padStart(2, "0")}</span>
                    <span>{i < 2 ? "Display advertisement" : "Classified advertisement"}</span>
                  </p>
                  <h3 id={`style32-ad-${i}`} className={styles.adTitle}>
                    {product.TITLE}
                  </h3>

                  {thumbnail ? (
                    <figure className={styles.adFigure}>
                      <div className={styles.halftone}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumbnail}
                          alt={`Screenshot of ${product.TITLE}`}
                          loading="lazy"
                        />
                      </div>
                      <figcaption>
                        Halftone plate. {product.TITLE}, as supplied; printed in one ink.
                      </figcaption>
                    </figure>
                  ) : (
                    <div className={styles.adCut} aria-hidden="true">
                      <AdCut index={i} />
                    </div>
                  )}

                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph} className={styles.adCopy}>
                      {paragraph}
                    </p>
                  ))}

                  <p className={styles.adSpecs}>
                    <span className={styles.adSpecsHead}>
                      Specifications · {product.STACK.length} entries
                    </span>
                    {product.STACK.map(prettyTechName).join(" · ")}
                  </p>

                  <ul className={styles.replyList}>
                    {product.LINKS.LINK ? (
                      <li>
                        <span>Reply, live site</span>
                        <span className={styles.leader} aria-hidden="true" />
                        <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                          Visit ↗
                        </a>
                      </li>
                    ) : null}
                    {product.LINKS.CODE ? (
                      <li>
                        <span>Reply, source code</span>
                        <span className={styles.leader} aria-hidden="true" />
                        <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                          Inspect ↗
                        </a>
                      </li>
                    ) : null}
                    {product.LINKS.VIDEO ? (
                      <li>
                        <span>Reply, demonstration</span>
                        <span className={styles.leader} aria-hidden="true" />
                        <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                          Watch ↗
                        </a>
                      </li>
                    ) : null}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* ---------- Editorial columns ---------- */}
        <section
          id="style32-editorial"
          className={styles.section}
          aria-labelledby="style32-editorial-head">
          <div className={styles.sectionRuleHead}>
            <span className={styles.sectionFolio}>Folio C1</span>
            <h2 id="style32-editorial-head">Editorial &amp; Columns</h2>
            <span className={styles.sectionFolio}>Three columns</span>
          </div>
          <p className={styles.sectionStandfirst}>
            The subject in his own words, the record in the third person, and a notebook column,
            printed in full and in order. The pull line is lifted verbatim from the first column.
          </p>

          <div className={styles.editorialGrid}>
            {aboutColumns.map((column, i) => (
              <article key={editorialHeads[i][1]} className={styles.column}>
                <p className={styles.columnKicker}>{editorialHeads[i][0]}</p>
                <h3 className={styles.columnHead}>{editorialHeads[i][1]}</h3>
                {paragraphs(column).map((paragraph, j) => (
                  <p key={paragraph} className={j === 0 ? styles.columnFirst : styles.columnCopy}>
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
          </div>

          <blockquote className={styles.pullLine}>
            <p>“infinitely curious, perpetually learning”</p>
            <cite>— From the first column, verbatim</cite>
          </blockquote>

          <p className={styles.educationLine}>
            <span>Education, for the record</span>
            <span className={styles.leader} aria-hidden="true" />
            <span>
              {EDUCATION.TITLE} · {EDUCATION.DEGREE}
            </span>
          </p>
        </section>

        {/* ---------- Classified index of tools ---------- */}
        <section id="style32-index" className={styles.section} aria-labelledby="style32-index-head">
          <div className={styles.sectionBar}>
            <span className={styles.sectionFolio}>Folio D1</span>
            <h2 id="style32-index-head">Classified Index of Tools</h2>
            <span className={styles.sectionFolio}>{TECHSTACK.ICONS.length} entries</span>
          </div>
          <p className={styles.sectionStandfirst}>
            The full stack, indexed in agate type as a classified index is, with leaders to the
            entry numbers. Entry numbers are design labels; the tool names are the record.
          </p>
          <ol className={styles.indexList}>
            {TECHSTACK.ICONS.map((tool, i) => (
              <li key={tool}>
                <span className={styles.indexName}>{prettyTechName(tool)}</span>
                <span className={styles.leader} aria-hidden="true" />
                <span className={styles.indexNumber}>{String(i + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Public notices ---------- */}
        <section
          id="style32-notices"
          className={styles.section}
          aria-labelledby="style32-notices-head">
          <div className={styles.sectionRuleHead}>
            <span className={styles.sectionFolio}>Folio E1</span>
            <h2 id="style32-notices-head">Public Notices</h2>
            <span className={styles.sectionFolio}>{BLOGPOSTS.length} notices</span>
          </div>

          <div className={styles.noticeGrid}>
            {BLOGPOSTS.map((post, i) => (
              <article key={post.LINK} className={styles.notice}>
                <p className={styles.noticeClass}>
                  Notice No. 32-N{i + 1} · Published writing
                </p>
                <h3 className={styles.noticeTitle}>
                  <a href={post.LINK} target="_blank" rel="noreferrer">
                    {post.TITLE}
                  </a>
                </h3>
                <p className={styles.noticeReply}>
                  <span>Read the notice in full</span>
                  <span className={styles.leader} aria-hidden="true" />
                  <a href={post.LINK} target="_blank" rel="noreferrer">
                    Open ↗
                  </a>
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Printer's imprint ---------- */}
        <footer className={styles.imprint}>
          <div className={styles.imprintRule} aria-hidden="true" />
          <p className={styles.imprintName}>{LANDING.NAME}</p>
          <p className={styles.imprintRole}>
            {LANDING.ROLE} · {EDUCATION.TITLE} · {EDUCATION.DEGREE}
          </p>
          <ul className={styles.imprintContacts}>
            {contactLinks.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer">
                  {label} ↗
                </a>
              </li>
            ))}
          </ul>
          <p className={styles.imprintNote}>
            Printer&rsquo;s imprint. Set in UnifrakturMaguntia, Playfair Display, Newsreader, and
            Libre Franklin, and printed in the browser as Style 32, newspaper classifieds. This is
            a portfolio set as a broadsheet: no news is reported, no quotation is composed, and no
            circulation, date, or price is claimed. Folio, advertisement, and notice numbers are
            design labels.
          </p>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={32} archive />
    </div>
  );
}
