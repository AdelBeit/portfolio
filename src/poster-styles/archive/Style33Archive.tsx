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
import styles from "../../../styles/archive/Style33Archive.module.css";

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

function accession(index: number) {
  return `33.${String(index + 1).padStart(2, "0")}`;
}

/* Individually drawn object motifs, one per project, in restrained ink
   line on matte board. Decorative; the placard carries the record. */
function Motif({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 400 300",
    className: styles.motifSvg,
    "aria-hidden": true as const,
    focusable: false as const,
  };
  switch (index % 8) {
    case 0: /* Jamroom: concentric sound rings over instrument keys */
      return (
        <svg {...common}>
          {[118, 92, 66, 40].map((r) => (
            <circle key={r} cx="200" cy="128" r={r} className={styles.motifLine} />
          ))}
          <circle cx="200" cy="128" r="10" className={styles.motifFill} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={96 + i * 30} y="252" width="22" height="34" className={styles.motifLine} />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={111 + i * 30} y="252" width="12" height="20" className={styles.motifFill} />
          ))}
        </svg>
      );
    case 1: /* Shift Calendarizer: calendar grid with clock hands */
      return (
        <svg {...common}>
          <rect x="70" y="46" width="260" height="208" className={styles.motifLine} />
          <line x1="70" y1="86" x2="330" y2="86" className={styles.motifLine} />
          {[122, 174, 226, 278].map((x) => (
            <line key={x} x1={x} y1="86" x2={x} y2="254" className={styles.motifFaint} />
          ))}
          {[128, 170, 212].map((y) => (
            <line key={y} x1="70" y1={y} x2="330" y2={y} className={styles.motifFaint} />
          ))}
          <rect x="174" y="128" width="52" height="42" className={styles.motifAccent} />
          <circle cx="200" cy="149" r="15" className={styles.motifLine} />
          <path d="M200 149 L200 138 M200 149 L209 154" className={styles.motifLine} />
          {[110, 290].map((x) => (
            <g key={x}>
              <line x1={x} y1="30" x2={x} y2="58" className={styles.motifLine} />
              <circle cx={x} cy="28" r="5" className={styles.motifFill} />
            </g>
          ))}
        </svg>
      );
    case 2: /* Shelter Donation Manager: roof line over ledger columns */
      return (
        <svg {...common}>
          <path d="M60 118 L200 44 L340 118" className={styles.motifLine} />
          <line x1="84" y1="118" x2="84" y2="254" className={styles.motifLine} />
          <line x1="316" y1="118" x2="316" y2="254" className={styles.motifLine} />
          <line x1="60" y1="254" x2="340" y2="254" className={styles.motifLine} />
          {[128, 178, 228, 278].map((x) => (
            <line key={x} x1={x} y1="140" x2={x} y2="236" className={styles.motifFaint} />
          ))}
          {[158, 186, 214].map((y) => (
            <line key={y} x1="104" y1={y} x2="296" y2={y} className={styles.motifFaint} />
          ))}
          <path
            d="M200 196 c-14-18-44-8-44 10 c0 16 24 26 44 40 c20-14 44-24 44-40 c0-18-30-28-44-10z"
            className={styles.motifAccent} />
        </svg>
      );
    case 3: /* Scrabble Buddy: letter tiles on a rack */
      return (
        <svg {...common}>
          {["S", "C", "R", "A", "B", "B", "L", "E"].map((letter, i) => (
            <g key={i} transform={`translate(${44 + i * 40} ${i % 2 ? 118 : 106}) rotate(${i % 2 ? 2 : -2} 17 17)`}>
              <rect width="34" height="34" className={styles.motifLine} />
              <text x="17" y="24" textAnchor="middle" className={styles.motifLetter}>
                {letter}
              </text>
            </g>
          ))}
          <path d="M36 168 L364 168 L344 196 L56 196 Z" className={styles.motifLine} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${108 + i * 40} 222)`}>
              <rect width="30" height="30" className={styles.motifFaint} />
              <text x="15" y="21" textAnchor="middle" className={styles.motifLetterSmall}>
                {["W", "O", "R", "D", "S"][i]}
              </text>
            </g>
          ))}
        </svg>
      );
    case 4: /* Audiobook Generator: waveform over book spines */
      return (
        <svg {...common}>
          {[26, 52, 84, 118, 64, 96, 132, 74, 44, 88, 58, 30].map((h, i) => (
            <line
              key={i}
              x1={66 + i * 25}
              y1={118 - h / 2}
              x2={66 + i * 25}
              y2={118 + h / 2}
              className={i === 6 ? styles.motifAccentLine : styles.motifLine} />
          ))}
          <line x1="44" y1="118" x2="356" y2="118" className={styles.motifFaint} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect x={92 + i * 38} y="212" width="28" height="58" className={styles.motifLine} />
              <line x1={92 + i * 38} y1="226" x2={120 + i * 38} y2="226" className={styles.motifFaint} />
              <line x1={92 + i * 38} y1="256" x2={120 + i * 38} y2="256" className={styles.motifFaint} />
            </g>
          ))}
          <line x1="70" y1="270" x2="330" y2="270" className={styles.motifLine} />
        </svg>
      );
    case 5: /* Smart Autofill: form fields with cursor */
      return (
        <svg {...common}>
          <rect x="86" y="38" width="228" height="224" className={styles.motifLine} />
          <line x1="86" y1="72" x2="314" y2="72" className={styles.motifLine} />
          {[92, 130, 168].map((y, i) => (
            <g key={y}>
              <line x1="108" y1={y} x2={150 + i * 14} y2={y} className={styles.motifFaint} />
              <rect x="108" y={y + 8} width="184" height="20" className={styles.motifLine} />
              <path d={`M116 ${y + 18} h${96 + i * 26}`} className={styles.motifAccentLine} />
            </g>
          ))}
          <rect x="108" y="216" width="84" height="26" className={styles.motifFill} />
          <path d="M252 196 L252 246 L266 234 L276 256 L286 251 L276 230 L294 230 Z" className={styles.motifLine} />
        </svg>
      );
    case 6: /* Icon Ether: scattered glyphs drifting */
      return (
        <svg {...common}>
          <circle cx="92" cy="78" r="26" className={styles.motifLine} />
          <rect x="168" y="46" width="44" height="44" className={styles.motifLine} />
          <path d="M292 42 L330 104 L254 104 Z" className={styles.motifAccent} />
          <path d="M64 176 h56 M92 148 v56" className={styles.motifLine} />
          <circle cx="196" cy="176" r="17" className={styles.motifFill} />
          <rect x="262" y="150" width="52" height="52" className={styles.motifFaint} />
          <path d="M262 176 h52 M288 150 v52" className={styles.motifFaint} />
          <circle cx="118" cy="248" r="13" className={styles.motifAccent} />
          <path d="M196 226 l34 34 M230 226 l-34 34" className={styles.motifLine} />
          <rect x="282" y="232" width="34" height="34" className={styles.motifLine} />
          <path d="M92 104 C120 140 150 150 179 159 M212 90 C240 116 262 132 262 150" className={styles.motifFaint} />
        </svg>
      );
    default: /* Bord: film frames with checklist */
      return (
        <svg {...common}>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={52 + i * 104} y="62" width="88" height="120" className={styles.motifLine} />
              {[78, 102, 126, 150].map((y) => (
                <g key={y}>
                  <rect x={58 + i * 104} y={y} width="8" height="12" className={styles.motifFaint} />
                  <rect x={126 + i * 104} y={y} width="8" height="12" className={styles.motifFaint} />
                </g>
              ))}
            </g>
          ))}
          <path d="M86 104 L86 140 L116 122 Z" className={styles.motifFill} />
          <circle cx="200" cy="122" r="20" className={styles.motifAccent} />
          <path d="M288 100 h28 M288 122 h28 M288 144 h18" className={styles.motifFaint} />
          {[218, 244].map((y, i) => (
            <g key={y}>
              <rect x="104" y={y - 10} width="16" height="16" className={styles.motifLine} />
              {i === 0 ? <path d="M107 218 l4 5 l8-10" className={styles.motifAccentLine} /> : null}
              <line x1="134" y1={y - 2} x2={i === 0 ? 300 : 262} y2={y - 2} className={styles.motifFaint} />
            </g>
          ))}
        </svg>
      );
  }
}

const essaySections = [
  {
    numeral: "I",
    heading: "Catalogue essay",
    note: "Artist's statement, first person",
    text: ABOUT.CONTENT1,
  },
  {
    numeral: "II",
    heading: "Biographical note",
    note: "Catalogue entry, third person",
    text: ABOUT.CONTENT2,
  },
  {
    numeral: "III",
    heading: "On practice and curiosity",
    note: "Artist's statement, continued",
    text: ABOUT.CONTENT3,
  },
] as const;

export function StyleThirtyThreeArchive() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 33: Museum Archive Placard`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400;1,8..60,600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* Exhibition title wall */}
        <header className={styles.titleWall}>
          <div className={styles.titleWallInner}>
            <p className={styles.wallEyebrow}>
              <span>Gallery 33</span>
              <span>Portfolio exhibition and archive</span>
              <span>{PRODUCTS.length} accessioned objects</span>
            </p>
            <h1 className={styles.titleName} aria-label={LANDING.NAME}>
              <span>Adele</span>
              <span>Beitvashahi</span>
            </h1>
            <p className={styles.titleRole}>{LANDING.ROLE}</p>
            <p className={styles.wallText}>
              {LANDING.CONTENT}{" "}
              <em>accessible, lightweight, scalable, fast, secure,</em> and
              thoughtfully written.
            </p>
            <p className={styles.wallTextSmall}>{LANDING.EXTRAS}</p>
          </div>

          <aside className={styles.artistPlacard} aria-label="Artist record">
            <p className={styles.placardKicker}>Artist record · 33.00</p>
            <p className={styles.artistName}>{LANDING.NAME}</p>
            <p className={styles.artistRole}>{LANDING.ROLE}</p>
            <dl className={styles.recordList}>
              <div>
                <dt>Education</dt>
                <dd>
                  {EDUCATION.TITLE}
                  <span>{EDUCATION.DEGREE}</span>
                </dd>
              </div>
              <div>
                <dt>On record</dt>
                <dd>
                  {PRODUCTS.length} objects · {LANDING.KEYWORDS.length} qualities ·{" "}
                  {TECHSTACK.ICONS.length} collection entries
                </dd>
              </div>
            </dl>
            <nav className={styles.placardLinks} aria-label="Contact links">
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
          </aside>
        </header>

        {/* Qualities on record */}
        <section className={styles.wallSection} aria-labelledby="s33-qualities">
          <div className={styles.sectionHead}>
            <span className={styles.sectionNo}>Wall text</span>
            <h2 id="s33-qualities">Qualities on record</h2>
            <span className={styles.sectionCount}>
              {LANDING.KEYWORDS.length} entries
            </span>
          </div>
          <ol className={styles.qualityIndex}>
            {LANDING.KEYWORDS.map((keyword, index) => (
              <li key={keyword}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {keyword}
              </li>
            ))}
          </ol>
        </section>

        {/* Gallery bays */}
        <section className={styles.gallery} aria-labelledby="s33-objects">
          <div className={styles.sectionHead}>
            <span className={styles.sectionNo}>Gallery</span>
            <h2 id="s33-objects">Accessioned objects</h2>
            <span className={styles.sectionCount}>
              33.01 – {accession(PRODUCTS.length - 1)}
            </span>
          </div>

          {PRODUCTS.map((product, index) => {
            const thumbnail =
              "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
            const flipped = index % 2 === 1;
            return (
              <article
                key={product.TITLE}
                className={`${styles.bay} ${flipped ? styles.bayFlipped : ""} ${
                  index % 3 === 2 ? styles.bayNarrow : ""
                }`}>
                <figure className={styles.frameWrap}>
                  <span className={styles.wire} aria-hidden="true" />
                  <div className={styles.frame}>
                    <div className={styles.matte}>
                      {thumbnail ? (
                        <img
                          className={styles.objectImage}
                          src={thumbnail}
                          alt={`${product.TITLE} preview`}
                          loading="lazy"
                        />
                      ) : (
                        <Motif index={index} />
                      )}
                    </div>
                  </div>
                  <figcaption className={styles.frameCaption}>
                    {accession(index)} ·{" "}
                    {thumbnail
                      ? "Photograph of the object, hung in matte"
                      : "Drawn motif on matte board; no photograph on file"}
                  </figcaption>
                </figure>

                <div className={styles.placard}>
                  <div className={styles.placardHead}>
                    <p className={styles.accessionNo}>
                      Accession {accession(index)}
                    </p>
                    {thumbnail ? (
                      <span className={styles.placardMotif} aria-hidden="true">
                        <Motif index={index} />
                      </span>
                    ) : null}
                  </div>
                  <h3 className={styles.objectTitle}>{product.TITLE}</h3>
                  <p className={styles.objectLine}>
                    {LANDING.NAME}, {LANDING.ROLE.toLowerCase()}
                  </p>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph} className={styles.placardBody}>
                      {paragraph}
                    </p>
                  ))}

                  <table className={styles.recordTable}>
                    <caption className={styles.srOnly}>
                      Object record for {product.TITLE}
                    </caption>
                    <tbody>
                      <tr>
                        <th scope="row">Object</th>
                        <td>Software project, portfolio work</td>
                      </tr>
                      <tr>
                        <th scope="row">Materials</th>
                        <td>{product.STACK.map(prettyTechName).join(", ")}</td>
                      </tr>
                      <tr>
                        <th scope="row">Record dimensions</th>
                        <td>
                          {product.CONTENT.length}{" "}
                          {product.CONTENT.length === 1
                            ? "catalogue paragraph"
                            : "catalogue paragraphs"}{" "}
                          · {product.STACK.length}{" "}
                          {product.STACK.length === 1 ? "material" : "materials"} on
                          record
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Provenance</th>
                        <td>Artist&rsquo;s own portfolio; no lender</td>
                      </tr>
                      {product.LINKS.LINK ? (
                        <tr>
                          <th scope="row">Source record</th>
                          <td>
                            <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                              View the live object ↗
                            </a>
                          </td>
                        </tr>
                      ) : null}
                      {product.LINKS.CODE ? (
                        <tr>
                          <th scope="row">Code record</th>
                          <td>
                            <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                              Inspect the source ↗
                            </a>
                          </td>
                        </tr>
                      ) : null}
                      {product.LINKS.VIDEO ? (
                        <tr>
                          <th scope="row">Moving image</th>
                          <td>
                            <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                              Watch the demonstration ↗
                            </a>
                          </td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
              </article>
            );
          })}
        </section>

        {/* Catalogue essay */}
        <section className={styles.essayPanel} aria-labelledby="s33-essay">
          <div className={styles.sectionHeadDark}>
            <span className={styles.sectionNo}>Catalogue</span>
            <h2 id="s33-essay">Catalogue essay</h2>
            <span className={styles.sectionCount}>Three entries, in full</span>
          </div>

          <div className={styles.essayGrid}>
            {essaySections.map((section) => (
              <article key={section.numeral} className={styles.essayEntry}>
                <p className={styles.essayNumeral} aria-hidden="true">
                  {section.numeral}
                </p>
                <h3>{section.heading}</h3>
                <p className={styles.essayNote}>{section.note}</p>
                {section.text.split("\n\n").map((paragraph, pIndex) => (
                  <p
                    key={paragraph}
                    className={
                      pIndex === 0 && section.numeral === "I"
                        ? styles.essayLead
                        : styles.essayBody
                    }>
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}

            <aside className={styles.fileCard} aria-label="Artist file">
              <p className={styles.placardKicker}>Artist file · 33.00</p>
              <p className={styles.artistName}>{LANDING.NAME}</p>
              <dl className={styles.recordList}>
                <div>
                  <dt>Role</dt>
                  <dd>{LANDING.ROLE}</dd>
                </div>
                <div>
                  <dt>Education</dt>
                  <dd>
                    {EDUCATION.TITLE}
                    <span>{EDUCATION.DEGREE}</span>
                  </dd>
                </div>
                <div>
                  <dt>Objects held</dt>
                  <dd>
                    {PRODUCTS.length}, accessioned 33.01 –{" "}
                    {accession(PRODUCTS.length - 1)}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {/* Collection index */}
        <section className={styles.wallSection} aria-labelledby="s33-index">
          <div className={styles.sectionHead}>
            <span className={styles.sectionNo}>Register</span>
            <h2 id="s33-index">Collection index</h2>
            <span className={styles.sectionCount}>
              {TECHSTACK.ICONS.length} entries
            </span>
          </div>
          <p className={styles.registerNote}>
            Materials and instruments held in the collection, entered in the
            order recorded in the portfolio.
          </p>
          <ol className={styles.register}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech}>
                <span className={styles.registerNo}>
                  C.{String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.registerName}>{prettyTechName(tech)}</span>
                <span className={styles.registerDots} aria-hidden="true" />
              </li>
            ))}
          </ol>
        </section>

        {/* Reading room */}
        <section className={styles.readingRoom} aria-labelledby="s33-reading">
          <div className={styles.sectionHead}>
            <span className={styles.sectionNo}>Reading room</span>
            <h2 id="s33-reading">Notes on request</h2>
            <span className={styles.sectionCount}>{BLOGPOSTS.length} notes</span>
          </div>
          <div className={styles.slipStack}>
            {BLOGPOSTS.map((post, index) => (
              <a
                key={post.LINK}
                className={styles.requestSlip}
                href={post.LINK}
                target="_blank"
                rel="noreferrer">
                <span className={styles.slipNo}>
                  Reading note {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.slipTitle}>{post.TITLE}</span>
                <span className={styles.slipAction}>
                  Request this note <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Colophon placard */}
        <footer className={styles.colophon}>
          <div className={styles.colophonPlacard}>
            <p className={styles.placardKicker}>End of exhibition · Gallery 33</p>
            <p className={styles.colophonName}>{LANDING.NAME}</p>
            <p className={styles.artistRole}>{LANDING.ROLE}</p>
            <nav className={styles.placardLinks} aria-label="Contact links">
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
          </div>
          <p className={styles.colophonNote}>
            All objects remain the artist&rsquo;s own work, recorded here as a
            portfolio in the manner of an exhibition archive. Accession numbers
            are design labels; no museum, lender, or acquisition is implied.
          </p>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={33} archive />
    </>
  );
}
