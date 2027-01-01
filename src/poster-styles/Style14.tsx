import Head from "next/head";
import type { ReactNode } from "react";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../data/portfolio.data";
import { FavoritesFooter, StylePager } from "./StylePager";
import styles from "../../styles/Style14.module.css";

/* Style 14 — Bitmap editorial. One issue of a daily poster series: a single
   terminal sign printed as a grainy 1-bit dithered image in the dark ink of
   one pale tint, cut by the trim, headline crossing the picture. Issue, day,
   and plate numbers are design labels for the poster, not publication dates;
   every other number is a true count from the data. */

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

/* The one literal sign: a terminal prompt printed in ordered dither.
   Dark ink field, paper-white light screen over the darks, scanlines,
   and a density staircase dissolving into the paper at its foot. */
function DitherSign() {
  return (
    <svg
      className={styles.sign}
      viewBox="0 0 760 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <defs>
        <pattern id="s14-checker" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#f2f6f4" />
          <rect x="4" y="4" width="4" height="4" fill="#f2f6f4" />
        </pattern>
        <pattern id="s14-dotsDense" width="9" height="9" patternUnits="userSpaceOnUse">
          <rect width="4.5" height="4.5" fill="#f2f6f4" />
        </pattern>
        <pattern id="s14-dotsSparse" width="13" height="13" patternUnits="userSpaceOnUse">
          <rect width="3.5" height="3.5" fill="#f2f6f4" />
        </pattern>
        <pattern id="s14-inkDots" width="11" height="11" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#0b3532" />
        </pattern>
        <pattern id="s14-scan" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect y="5" width="6" height="1" fill="#f2f6f4" opacity="0.35" />
        </pattern>
      </defs>

      {/* terminal body, dark ink */}
      <rect x="30" y="26" width="700" height="470" fill="#0b3532" />
      {/* title bar: pale tint strip, square window buttons */}
      <rect x="30" y="26" width="700" height="52" fill="#cfe8e2" />
      <rect x="56" y="42" width="20" height="20" fill="#0b3532" />
      <rect x="90" y="42" width="20" height="20" fill="url(#s14-inkDots)" />
      <rect x="124" y="42" width="20" height="20" fill="none" stroke="#0b3532" strokeWidth="4" />
      <rect x="470" y="46" width="220" height="12" fill="#0b3532" opacity="0.55" />

      {/* the prompt: a huge chevron in light screen, block cursor solid */}
      <polygon points="96,150 268,262 96,374 96,300 184,262 96,224" fill="url(#s14-checker)" />
      <rect x="300" y="318" width="150" height="56" fill="#f2f6f4" />
      <rect x="300" y="318" width="150" height="56" fill="url(#s14-scan)" />

      {/* code lines dissolving into dither */}
      <rect x="96" y="412" width="380" height="16" fill="url(#s14-dotsDense)" />
      <rect x="96" y="442" width="300" height="16" fill="url(#s14-dotsSparse)" />
      <rect x="520" y="150" width="150" height="16" fill="url(#s14-dotsDense)" />
      <rect x="520" y="180" width="110" height="16" fill="url(#s14-dotsSparse)" />
      <rect x="520" y="210" width="150" height="16" fill="url(#s14-dotsSparse)" opacity="0.7" />

      {/* light screen thrown diagonally over the darks */}
      <polygon points="380,78 730,78 560,496 250,496" fill="url(#s14-dotsSparse)" opacity="0.5" />

      {/* scanlines across the whole dark field */}
      <rect x="30" y="78" width="700" height="418" fill="url(#s14-scan)" />

      {/* density staircase: the picture breaks into grain at its foot */}
      <rect x="30" y="496" width="700" height="26" fill="url(#s14-inkDots)" />
      <rect x="30" y="522" width="700" height="22" fill="url(#s14-inkDots)" opacity="0.55" />
      <rect x="30" y="544" width="700" height="18" fill="url(#s14-inkDots)" opacity="0.28" />
    </svg>
  );
}

/* One drawn dithered motif per plate that has no thumbnail. */
function PlateMotif({ index, title }: { index: number; title: string }) {
  const id = `s14-plate-${index}`;
  const ink = "#0b3532";
  const paper = "#f2f6f4";
  const shapes: Record<number, ReactNode> = {
    /* Shelter Donation Manager: a form, fields and a submit block */
    2: (
      <>
        <rect x="70" y="46" width="260" height="208" fill="none" stroke={paper} strokeWidth="6" />
        {[0, 1, 2].map((row) => (
          <rect key={row} x="96" y={76 + row * 48} width={208 - row * 44} height="20" fill={`url(#${id})`} />
        ))}
        <rect x="96" y="216" width="96" height="24" fill={paper} />
      </>
    ),
    /* Scrabble Buddy: letter tiles on a ruled board */
    3: (
      <>
        {[0, 1, 2, 3, 4].map((col) =>
          [0, 1, 2].map((row) => (
            <rect
              key={`${col}-${row}`}
              x={52 + col * 62}
              y={52 + row * 62}
              width="50"
              height="50"
              fill={(col + row) % 3 === 0 ? paper : `url(#${id})`}
            />
          ))
        )}
      </>
    ),
    /* Audiobook Generator: an open book, text dissolving to sound bars */
    4: (
      <>
        <polygon points="200,70 84,44 84,238 200,262" fill={`url(#${id})`} />
        <polygon points="200,70 316,44 316,238 200,262" fill="none" stroke={paper} strokeWidth="6" />
        {[0, 1, 2, 3, 4, 5].map((bar) => (
          <rect key={bar} x={222 + bar * 15} y={150 - (bar % 3) * 26} width="8" height={44 + (bar % 3) * 52} fill={paper} />
        ))}
      </>
    ),
    /* Smart Autofill: fields being filled, cursor at work */
    5: (
      <>
        {[0, 1, 2].map((row) => (
          <g key={row}>
            <rect x="64" y={58 + row * 66} width="272" height="42" fill="none" stroke={paper} strokeWidth="5" />
            <rect x="80" y={72 + row * 66} width={180 - row * 36} height="14" fill={`url(#${id})`} />
          </g>
        ))}
        <polygon points="268,196 268,252 288,232 300,258 314,252 302,226 330,226" fill={paper} />
      </>
    ),
    /* Icon Ether: particles drifting and bouncing */
    6: (
      <>
        {[
          [70, 60, 26], [150, 120, 16], [230, 56, 34], [320, 110, 20],
          [96, 200, 18], [196, 222, 28], [300, 208, 14], [252, 150, 12],
          [130, 262, 12], [340, 248, 22],
        ].map(([x, y, s], i) => (
          <rect key={i} x={x} y={y} width={s} height={s} fill={i % 3 === 0 ? paper : `url(#${id})`} />
        ))}
      </>
    ),
    /* Bord: a film strip of frames */
    7: (
      <>
        <rect x="46" y="66" width="308" height="168" fill="none" stroke={paper} strokeWidth="6" />
        {[0, 1, 2].map((frame) => (
          <rect key={frame} x={66 + frame * 102} y="92" width="82" height="116" fill={`url(#${id})`} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((hole) => (
          <g key={hole}>
            <rect x={60 + hole * 38} y="76" width="14" height="10" fill={paper} />
            <rect x={60 + hole * 38} y="214" width="14" height="10" fill={paper} />
          </g>
        ))}
      </>
    ),
  };
  return (
    <svg
      className={styles.motif}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`Dithered plate motif for ${title}`}>
      <defs>
        <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill={paper} />
          <rect x="4" y="4" width="4" height="4" fill={paper} />
        </pattern>
        <pattern id={`${id}-scan`} width="6" height="6" patternUnits="userSpaceOnUse">
          <rect y="5" width="6" height="1" fill={paper} opacity="0.3" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={ink} />
      {shapes[index]}
      <rect width="400" height="300" fill={`url(#${id}-scan)`} />
    </svg>
  );
}

function ProductLinks({ product }: { product: (typeof PRODUCTS)[number] }) {
  return (
    <div className={styles.plateLinks}>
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
  );
}

const aboutNotes = [
  { label: "Note A", text: ABOUT.CONTENT1 },
  { label: "Note B", text: ABOUT.CONTENT2 },
  { label: "Note C", text: ABOUT.CONTENT3 },
];

export default function Style14() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 14: Bitmap Editorial`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;900&family=IBM+Plex+Mono:wght@400;600&family=Silkscreen:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* pale hairlines ruled edge to edge, over picture and type */}
        <div className={styles.hairlines} aria-hidden="true" />

        <header className={styles.hero}>
          <div className={styles.masthead}>
            <span className={styles.seriesTitle}>The Daily Bitmap</span>
            <span>Issue 014</span>
            <span className={styles.mastheadNote}>
              A poster a day. Issue and day numbers are design labels.
            </span>
            <span>{LANDING.ROLE}</span>
          </div>

          <div className={styles.signWrap} aria-hidden="true">
            <DitherSign />
          </div>
          <p className={styles.signCaption}>
            Fig. 1 — the sign, printed 1-bit. Cut by the trim, as it should be.
          </p>

          <p className={styles.kicker}>
            Today&rsquo;s poster is a person: {LANDING.ROLE.toLowerCase()},
            printed in one tint.
          </p>
          <h1 className={styles.name} aria-label={LANDING.NAME}>
            <span className={styles.nameFirst}>Adele</span>
            <span className={styles.nameLast}>Beitvashahi</span>
          </h1>

          <div className={styles.heroColumns}>
            <div className={styles.heroLead}>
              <p className={styles.intro}>
                {LANDING.CONTENT} accessible, fast, secure, and thoughtfully
                written. The rest of the qualities are indexed below, all{" "}
                {LANDING.KEYWORDS.length} of them, none retouched.
              </p>
              <aside className={styles.wornNote}>
                <span className={styles.noteLabel}>Designer&rsquo;s note, worn</span>
                <p>{LANDING.EXTRAS}</p>
              </aside>
            </div>

            <nav className={styles.writeTo} aria-label="Contact links">
              <span className={styles.indexHead}>Write to</span>
              {contactLinks.map(([label, href], index) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer">
                  <span className={styles.indexNum}>{pad(index + 1)}</span>
                  {label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
              <p className={styles.writeToFoot}>
                {PRODUCTS.length} plates today, {TECHSTACK.ICONS.length}{" "}
                tools in the index, {BLOGPOSTS.length} back issues.
              </p>
            </nav>
          </div>

          <section className={styles.qualities} aria-labelledby="s14-qualities">
            <div className={styles.sectionHead}>
              <span>Index 01</span>
              <h2 id="s14-qualities">Qualities, as printed</h2>
              <span>{LANDING.KEYWORDS.length} entries</span>
            </div>
            <ol className={styles.qualityGrid}>
              {LANDING.KEYWORDS.map((keyword, index) => (
                <li key={keyword}>
                  <span className={styles.pixelSquare} aria-hidden="true" />
                  <span className={styles.indexNum}>{pad(index + 1)}</span>
                  {keyword}
                </li>
              ))}
            </ol>
          </section>
        </header>

        <section className={styles.section} aria-labelledby="s14-plates">
          <div className={styles.sectionHead}>
            <span>Section 02</span>
            <h2 id="s14-plates">Today&rsquo;s plates</h2>
            <span>{PRODUCTS.length} plates, dithered</span>
          </div>
          <p className={styles.sectionNote}>
            Each plate is one day&rsquo;s poster from the series. Day numbers
            are design labels; the work underneath them is real.
          </p>

          {PRODUCTS.map((product, index) => (
            <article
              className={`${styles.plate} ${index % 2 === 1 ? styles.plateFlip : ""}`}
              key={product.TITLE}>
              <figure className={styles.plateFigure}>
                {"THUMBNAIL" in product.LINKS && product.LINKS.THUMBNAIL ? (
                  <span className={styles.thumbWrap}>
                    <img
                      src={product.LINKS.THUMBNAIL}
                      alt={`${product.TITLE} preview, printed through a dither screen`}
                      loading="lazy"
                    />
                    <span className={styles.thumbScreen} aria-hidden="true" />
                  </span>
                ) : (
                  <PlateMotif index={index} title={product.TITLE} />
                )}
                <figcaption>
                  Plate {pad(index + 1)} · Day {pad(index + 1)} (design
                  label) · 1-bit, one tint
                </figcaption>
              </figure>

              <div className={styles.plateCopy}>
                <p className={styles.plateKicker}>
                  Plate {pad(index + 1)} / {pad(PRODUCTS.length)}
                </p>
                <h3>{product.TITLE}</h3>
                {product.CONTENT.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <ProductLinks product={product} />
              </div>

              <div className={styles.plateStack}>
                <span className={styles.indexHead}>
                  Printed with · {product.STACK.length}
                </span>
                <ul>
                  {product.STACK.map((tech) => (
                    <li key={tech}>
                      <span className={styles.pixelSquare} aria-hidden="true" />
                      {prettyTechName(tech)}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className={styles.section} aria-labelledby="s14-notes">
          <div className={styles.sectionHead}>
            <span>Section 03</span>
            <h2 id="s14-notes">Worn notes</h2>
            <span>Kept from earlier issues</span>
          </div>

          <div className={styles.notesGrid}>
            {aboutNotes.map((note, index) => (
              <article
                className={`${styles.note} ${styles[`note${index + 1}`]}`}
                key={note.label}>
                <span className={styles.noteLabel}>
                  {note.label} · {ABOUT.TITLE.toLowerCase()}
                </span>
                {paragraphs(note.text).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ))}

            <aside className={styles.education}>
              <span className={styles.noteLabel}>Colophon stamp</span>
              <strong>{EDUCATION.TITLE}</strong>
              <p>{EDUCATION.DEGREE}</p>
              <p className={styles.educationFoot}>
                Set in one tint, checked twice, printed anyway.
              </p>
            </aside>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s14-stack">
          <div className={styles.sectionHead}>
            <span>Section 04</span>
            <h2 id="s14-stack">Pixel index</h2>
            <span>{TECHSTACK.ICONS.length} tools</span>
          </div>
          <ol className={styles.stackGrid}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech}>
                <span
                  className={`${styles.densitySquare} ${styles[`density${index % 4}`]}`}
                  aria-hidden="true"
                />
                <span className={styles.indexNum}>{pad(index + 1)}</span>
                {prettyTechName(tech)}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="s14-back">
          <div className={styles.sectionHead}>
            <span>Section 05</span>
            <h2 id="s14-back">Back issues</h2>
            <span>{BLOGPOSTS.length} on file</span>
          </div>
          <div className={styles.backIssues}>
            {BLOGPOSTS.map((post, index) => (
              <a
                key={post.LINK}
                href={post.LINK}
                target="_blank"
                rel="noreferrer">
                <span className={styles.issueTag}>
                  Back issue {pad(index + 1)}
                </span>
                <span className={styles.issueTitle}>{post.TITLE}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>

        <footer className={styles.colophon}>
          <div className={styles.colophonMain}>
            <p className={styles.colophonName}>{LANDING.NAME}</p>
            <p>
              {LANDING.ROLE}. The Daily Bitmap, issue 014 (design label).
              Printed 1-bit in the dark ink of one pale tint, on cold white
              paper, ruled edge to edge. Tomorrow&rsquo;s poster is already
              in the tray.
            </p>
          </div>
          <nav className={styles.colophonLinks} aria-label="Contact links">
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
      <StylePager currentStyle={14} />
    </>
  );
}
