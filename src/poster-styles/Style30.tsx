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
import styles from "../../styles/Style30.module.css";

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

const inks = [
  ["Fluorescent Pink", styles.inkPink],
  ["Teal", styles.inkTeal],
  ["Yellow", styles.inkYellow],
  ["Black", styles.inkBlack],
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

function RegistrationMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="20" cy="20" r="2.4" fill="currentColor" />
      <path d="M20 1v12M20 27v12M1 20h12M27 20h12" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function HandArrow({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 90 46"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 6 C 30 34, 56 40, 80 34"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M66 24 L82 33 L64 42"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* One single-ink motif plate per project, drawn for that project. The
   second ink appears only as the misregistered offset shadow in CSS. */
function MotifPlate({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 320 240",
    "aria-hidden": true,
    focusable: "false",
  } as const;
  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;

  switch (index % PRODUCTS.length) {
    case 0: // Jamroom: equaliser bars and a note
      return (
        <svg {...common}>
          {[52, 92, 132, 172, 212].map((x, i) => (
            <rect
              key={x}
              x={x}
              y={150 - [56, 96, 128, 84, 44][i]}
              width="22"
              height={[56, 96, 128, 84, 44][i]}
              fill="currentColor"
            />
          ))}
          <path d="M36 196h248" {...stroke} />
          <circle cx="262" cy="66" r="17" fill="currentColor" />
          <path d="M279 66V24l30 10" {...stroke} />
        </svg>
      );
    case 1: // Shift Calendarizer: calendar grid with a circled shift
      return (
        <svg {...common}>
          <rect x="56" y="34" width="208" height="176" {...stroke} />
          <path d="M56 76h208M108 34v176M160 34v176M212 34v176M56 118h208M56 160h208" {...stroke} strokeWidth={3} />
          <path d="M96 20v28M224 20v28" {...stroke} />
          <ellipse cx="186" cy="139" rx="34" ry="17" {...stroke} />
          <path d="M76 55h26M76 97h14M128 139h14M232 181h20" {...stroke} strokeWidth={4} />
        </svg>
      );
    case 2: // Shelter Donation Manager: heart over a form
      return (
        <svg {...common}>
          <rect x="78" y="30" width="164" height="186" {...stroke} />
          <path d="M100 66h120M100 92h84M100 186h120" {...stroke} strokeWidth={4} />
          <path
            d="M160 168c-34-26-48-42-48-60 0-14 10-24 24-24 10 0 19 6 24 14 5-8 14-14 24-14 14 0 24 10 24 24 0 18-14 34-48 60z"
            fill="currentColor"
          />
        </svg>
      );
    case 3: // Scrabble Buddy: letter tiles
      return (
        <svg {...common}>
          {[
            [44, 66, "S"],
            [116, 44, "C"],
            [188, 66, "R"],
            [80, 140, "A"],
            [152, 140, "B"],
            [224, 118, "B"],
          ].map(([x, y, letter]) => (
            <g key={`${x}-${letter}`}>
              <rect x={Number(x)} y={Number(y)} width="58" height="58" {...stroke} />
              <text
                x={Number(x) + 29}
                y={Number(y) + 41}
                textAnchor="middle"
                fontSize="34"
                fontFamily="inherit"
                fontWeight="700"
                fill="currentColor"
              >
                {letter}
              </text>
            </g>
          ))}
          <path d="M36 222h248" {...stroke} strokeWidth={3} />
        </svg>
      );
    case 4: // Audiobook Generator: open book with a waveform
      return (
        <svg {...common}>
          <path
            d="M160 52c-26-16-58-20-92-12v150c34-8 66-4 92 12 26-16 58-20 92-12V40c-34-8-66-4-92 12z"
            {...stroke}
          />
          <path d="M160 52v150" {...stroke} strokeWidth={3} />
          {[96, 116, 136].map((x, i) => (
            <path key={x} d={`M${x} ${132 - [22, 40, 14][i]}v${[44, 80, 28][i]}`} {...stroke} />
          ))}
          {[184, 204, 224].map((x, i) => (
            <path key={x} d={`M${x} ${132 - [34, 16, 44][i]}v${[68, 32, 88][i]}`} {...stroke} />
          ))}
        </svg>
      );
    case 5: // Smart Autofill: form fields and a cursor
      return (
        <svg {...common}>
          <rect x="52" y="28" width="180" height="188" {...stroke} />
          {[58, 102, 146].map((y) => (
            <g key={y}>
              <rect x="74" y={y} width="136" height="26" {...stroke} strokeWidth={3.4} />
              <path d={`M84 ${y + 13}h${[86, 58, 102][(y - 58) / 44]}`} {...stroke} strokeWidth={4} />
            </g>
          ))}
          <path d="M196 150l52 34-30 4-12 26z" fill="currentColor" />
          <path d="M74 196h64" {...stroke} strokeWidth={4} />
        </svg>
      );
    case 6: // Icon Ether: scattered particles bouncing in a frame
      return (
        <svg {...common}>
          <rect x="36" y="28" width="248" height="188" {...stroke} strokeWidth={3.4} />
          <circle cx="92" cy="78" r="17" fill="currentColor" />
          <rect x="168" y="52" width="34" height="34" {...stroke} />
          <path d="M248 116l20 34h-40z" fill="currentColor" />
          <circle cx="126" cy="168" r="11" {...stroke} />
          <path d="M196 160h44M218 138v44" {...stroke} />
          <path d="M70 196c40-58 84-84 140-96" {...stroke} strokeWidth={3} strokeDasharray="2 10" />
        </svg>
      );
    default: // Bord: film frames on a strip
      return (
        <svg {...common}>
          <rect x="30" y="62" width="260" height="116" {...stroke} />
          {[84, 138, 192, 246].map((x) => (
            <path key={x} d={`M${x} 62v116`} {...stroke} strokeWidth={3.4} />
          ))}
          {[44, 98, 152, 206, 260].map((x) =>
            [76, 150].map((y) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="12" height="14" fill="currentColor" />
            ))
          )}
          <path d="M104 104l26 16-26 16z" fill="currentColor" />
          <circle cx="218" cy="120" r="15" {...stroke} />
        </svg>
      );
  }
}

function SectionHead({
  folio,
  kicker,
  title,
  inkClass,
  id,
}: {
  folio: string;
  kicker: string;
  title: string;
  inkClass: string;
  id: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <p className={styles.folioLine}>
        <span>{folio}</span>
        <span className={styles.folioRule} aria-hidden="true" />
        <span>{kicker}</span>
      </p>
      <h2 id={id} className={`${styles.sectionTitle} ${inkClass}`}>
        {title}
      </h2>
    </div>
  );
}

export function StyleThirty() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  const surname = restName.join(" ");
  const aboutPassages = [
    { label: "Column one — in my own words", text: ABOUT.CONTENT1, note: "start here!" },
    { label: "Column two — the third-person version", text: ABOUT.CONTENT2, note: "same person, honest" },
    { label: "Column three — off the clock", text: ABOUT.CONTENT3, note: "the good stuff" },
  ];

  return (
    <div className={styles.desk}>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 30: Risograph Zine`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700&family=Archivo+Black&family=Courier+Prime:wght@400;700&family=Permanent+Marker&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className={styles.sheet}>
        <div className={styles.grain} aria-hidden="true" />
        <RegistrationMark className={`${styles.regMark} ${styles.regTL}`} />
        <RegistrationMark className={`${styles.regMark} ${styles.regTR}`} />
        <RegistrationMark className={`${styles.regMark} ${styles.regBL}`} />
        <RegistrationMark className={`${styles.regMark} ${styles.regBR}`} />

        <header className={styles.cover}>
          <div className={styles.masthead}>
            <p className={styles.mastheadLeft}>
              A DIY portfolio zine · Issue No. 30
            </p>
            <p className={styles.mastheadRight}>
              {PRODUCTS.length} spreads · {LANDING.KEYWORDS.length} contents
              entries · {TECHSTACK.ICONS.length} inks indexed
            </p>
          </div>

          <ul className={styles.inkLegend} aria-label="Printed in four spot inks">
            {inks.map(([name, inkClass], i) => (
              <li key={name} className={styles.inkLegendItem}>
                <span className={`${styles.inkChip} ${inkClass}`} aria-hidden="true" />
                <span>
                  Drum {pad(i + 1)} — {name}
                </span>
              </li>
            ))}
          </ul>

          <p className={styles.coverKicker}>
            Printed in four colours · stapled by hand · {LANDING.ROLE}
          </p>

          <h1 className={styles.coverName} aria-label={LANDING.NAME}>
            <span className={`${styles.nameLayer} ${styles.namePink}`} aria-hidden="true">
              <span>{firstName}</span>
              <span>{surname}</span>
            </span>
            <span className={`${styles.nameLayer} ${styles.nameTeal}`} aria-hidden="true">
              <span>{firstName}</span>
              <span>{surname}</span>
            </span>
            <span className={`${styles.nameLayer} ${styles.nameBlack}`} aria-hidden="true">
              <span>{firstName}</span>
              <span>{surname}</span>
            </span>
          </h1>

          <div className={styles.coverGrid}>
            <div className={styles.coverIntro}>
              <p className={styles.introLine}>
                {LANDING.CONTENT}{" "}
                <mark className={styles.highlight}>
                  accessible, lightweight, scalable, fast, secure, responsive
                </mark>{" "}
                — and beautiful.
              </p>
              <p className={styles.handNote}>
                <HandArrow className={styles.handArrow} />
                yes, all of those. see contents, page 04
              </p>
              <div className={styles.pastedSlip}>
                <p className={styles.slipLabel}>Pasted in from the last issue</p>
                <p>{LANDING.EXTRAS}</p>
              </div>
            </div>

            <div className={styles.coverSide}>
              <p className={styles.roleStamp}>{LANDING.ROLE}</p>
              <nav aria-label="Contact links">
                <ul className={styles.stampRow}>
                  {contactLinks.map(([label, href], i) => (
                    <li key={label}>
                      <a
                        className={`${styles.stamp} ${styles[`stamp${i % 4}`]}`}
                        href={href}
                        target={href.startsWith("mailto:") ? undefined : "_blank"}
                        rel="noreferrer"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <p className={styles.educationLine}>
                <span className={styles.educationLabel}>Schooling, for the record</span>
                {EDUCATION.TITLE} — {EDUCATION.DEGREE}
              </p>
              <div className={styles.overprintDemo} aria-hidden="true">
                <span className={styles.overPink} />
                <span className={styles.overTeal} />
                <span className={styles.overYellow} />
                <span className={styles.overCaption}>
                  pink over teal over yellow = the whole palette
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className={styles.main}>
          <section className={styles.section} aria-labelledby="contents-heading">
            <SectionHead
              folio="p. 04"
              kicker="Contents"
              title="In this issue"
              inkClass={styles.titlePink}
              id="contents-heading"
            />
            <p className={styles.sectionIntro}>
              {LANDING.KEYWORDS.length} ways the software in this issue claims
              to be. Every entry is printed in full; nothing was cut for space.
            </p>
            <ol className={styles.contentsList}>
              {LANDING.KEYWORDS.map((keyword, i) => (
                <li key={keyword} className={styles.contentsItem}>
                  <span className={styles.contentsNumber}>{pad(i + 1)}</span>
                  <span className={styles.contentsWord}>{keyword}</span>
                  <span className={styles.contentsLeader} aria-hidden="true" />
                  <span
                    className={`${styles.contentsDot} ${inks[i % 4][1]}`}
                    aria-hidden="true"
                  />
                  <span className={styles.contentsPage}>p. {pad(i + 4)}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section} aria-labelledby="spreads-heading">
            <SectionHead
              folio="pp. 06–21"
              kicker="The work, photocopied"
              title="Eight spreads"
              inkClass={styles.titleTeal}
              id="spreads-heading"
            />
            <p className={styles.sectionIntro}>
              Each project gets one spread: a plate on one page, the write-up
              facing it, staples in the gutter. Plates alternate pink and teal
              drums; the second ink only shows where the registration slipped.
            </p>

            {PRODUCTS.map((product, i) => {
              const thumbnail =
                "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
              const pinkSpread = i % 2 === 0;
              const plateFirst = i % 2 === 0;
              const plate = (
                <figure className={styles.platePage} key="plate">
                  <div
                    className={`${styles.plate} ${
                      pinkSpread ? styles.platePink : styles.plateTeal
                    }`}
                  >
                    {thumbnail ? (
                      <span className={styles.duotone}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumbnail}
                          alt={`Screenshot of ${product.TITLE}, printed as a two-ink duotone`}
                          loading="lazy"
                        />
                        <span className={styles.duotoneScreen} aria-hidden="true" />
                      </span>
                    ) : (
                      <span className={styles.motifWrap}>
                        <MotifPlate index={i} />
                      </span>
                    )}
                  </div>
                  <figcaption className={styles.plateCaption}>
                    Plate {pad(i + 1)} —{" "}
                    {thumbnail
                      ? `screenshot of ${product.TITLE}, duotoned in ${
                          pinkSpread ? "fluorescent pink" : "teal"
                        } over black`
                      : `drawn plate for ${product.TITLE}; no screenshot on file, so the drum did the talking`}
                  </figcaption>
                </figure>
              );
              const text = (
                <div className={styles.textPage} key="text">
                  <p className={styles.spreadFolio}>
                    Spread {pad(i + 1)} of {pad(PRODUCTS.length)} ·{" "}
                    {pinkSpread ? "Drum 01, fluorescent pink" : "Drum 02, teal"}
                  </p>
                  <h3
                    className={`${styles.spreadTitle} ${
                      pinkSpread ? styles.titlePink : styles.titleTeal
                    }`}
                  >
                    {product.TITLE}
                  </h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className={styles.spreadBody}>
                      {paragraph}
                    </p>
                  ))}
                  <p className={styles.stackLabel}>Printed with</p>
                  <ul className={styles.chipRow} aria-label={`${product.TITLE} stack`}>
                    {product.STACK.map((tech, j) => (
                      <li
                        key={tech}
                        className={`${styles.chip} ${styles[`chip${j % 4}`]}`}
                      >
                        {prettyTechName(tech)}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.spreadLinks}>
                    {product.LINKS.LINK ? (
                      <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                        Live site ↗
                      </a>
                    ) : null}
                    {product.LINKS.CODE ? (
                      <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                        Source code ↗
                      </a>
                    ) : null}
                    {product.LINKS.VIDEO ? (
                      <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                        Demo video ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              );
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.spread} ${
                    pinkSpread ? styles.spreadPink : styles.spreadTeal
                  }`}
                  aria-label={`${product.TITLE}, spread ${i + 1} of ${PRODUCTS.length}`}
                >
                  <span className={styles.gutter} aria-hidden="true">
                    <span className={`${styles.staple} ${styles.stapleTop}`} />
                    <span className={`${styles.staple} ${styles.stapleBottom}`} />
                  </span>
                  {plateFirst ? (
                    <>
                      {plate}
                      {text}
                    </>
                  ) : (
                    <>
                      {text}
                      {plate}
                    </>
                  )}
                  <p className={styles.spreadPageNumbers} aria-hidden="true">
                    <span>{6 + i * 2}</span>
                    <span>{7 + i * 2}</span>
                  </p>
                </article>
              );
            })}
          </section>

          <section className={styles.section} aria-labelledby="about-heading">
            <SectionHead
              folio="p. 22"
              kicker="About the editor"
              title="Typewritten, pasted in"
              inkClass={styles.titlePink}
              id="about-heading"
            />
            <p className={styles.sectionIntro}>
              Three columns, typed on three different days and pasted onto the
              page at slightly wrong angles. The words are the point; the
              angles are just how paste works.
            </p>
            <div className={styles.aboutGrid}>
              {aboutPassages.map((passage, i) => (
                <article
                  key={passage.label}
                  className={`${styles.aboutColumn} ${styles[`aboutColumn${i}`]}`}
                >
                  <h3 className={styles.aboutLabel}>{passage.label}</h3>
                  {passage.text
                    .split(/\n\s*\n/)
                    .map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph.trim()}</p>
                    ))}
                  <p className={styles.aboutNote} aria-hidden="true">
                    {passage.note}
                  </p>
                </article>
              ))}
            </div>
            <p className={styles.educationStamp}>
              <span>Education, stamped once more so it survives the photocopier</span>
              <strong>
                {EDUCATION.TITLE} — {EDUCATION.DEGREE}
              </strong>
            </p>
          </section>

          <section className={styles.section} aria-labelledby="ink-index-heading">
            <SectionHead
              folio="p. 26"
              kicker="Back of the drum cabinet"
              title="The ink index"
              inkClass={styles.titleTeal}
              id="ink-index-heading"
            />
            <p className={styles.sectionIntro}>
              All {TECHSTACK.ICONS.length} tools in the stack, indexed like
              ink swatches. Colour is the drum it happened to be printed
              with, not a ranking.
            </p>
            <ol className={styles.inkIndex}>
              {TECHSTACK.ICONS.map((tech, i) => (
                <li key={tech} className={styles.inkCell}>
                  <span
                    className={`${styles.inkSwatch} ${inks[i % 4][1]}`}
                    aria-hidden="true"
                  />
                  <span className={styles.inkCellText}>
                    <span className={styles.inkCellName}>{prettyTechName(tech)}</span>
                    <span className={styles.inkCellMeta}>
                      No. {pad(i + 1)} · {inks[i % 4][0]}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section
            className={`${styles.section} ${styles.backPage}`}
            aria-labelledby="backpage-heading"
          >
            <SectionHead
              folio="Back page"
              kicker="Notes and further reading"
              title="Back-page notes"
              inkClass={styles.titleBlack}
              id="backpage-heading"
            />
            <ol className={styles.blogNotes}>
              {BLOGPOSTS.map((post, i) => (
                <li key={post.LINK} className={styles.blogNote}>
                  <span className={styles.blogNumber} aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <a href={post.LINK} target="_blank" rel="noreferrer">
                    {post.TITLE}
                    <span className={styles.blogArrow} aria-hidden="true">
                      {" "}
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <p className={styles.handNoteBack} aria-hidden="true">
              thanks for reading to the back page
            </p>
            <div className={styles.colophon}>
              <p>
                Colophon — Issue No. 30 of a portfolio zine that exists only
                as this page. Set in Archivo Black, Archivo, Courier Prime,
                and one marker. Printed, in spirit, in fluorescent pink,
                teal, yellow, and black on warm uncoated paper; every
                overlap multiplies, every display layer is a little out of
                register, and the body text was kept clean on purpose.
              </p>
            </div>
          </section>

          <section className={styles.backCover} aria-label="Back cover">
            <p className={styles.backCoverKicker}>Back cover · Issue No. 30</p>
            <p className={styles.backCoverName} aria-hidden="true">
              {firstName} {surname}
            </p>
            <p className={styles.backCoverRole}>
              {LANDING.NAME} — {LANDING.ROLE}. {EDUCATION.DEGREE},{" "}
              {EDUCATION.TITLE}.
            </p>
            <nav aria-label="Contact links, back cover">
              <ul className={styles.stampRow}>
                {contactLinks.map(([label, href], i) => (
                  <li key={label}>
                    <a
                      className={`${styles.stamp} ${styles[`stamp${(i + 1) % 4}`]}`}
                      href={href}
                      target={href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noreferrer"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </section>
        </main>
      </div>

      <FavoritesFooter />
      <StylePager currentStyle={30} />
    </div>
  );
}
