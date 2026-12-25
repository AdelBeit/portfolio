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
import styles from "../../../styles/archive/Style28Archive.module.css";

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
    Figma: "Figma",
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

const shapeClasses = [styles.shapeCircle, styles.shapeSquare, styles.shapeTriangle, styles.shapeBar];
const colourClasses = [styles.colourRed, styles.colourBlue, styles.colourBlack, styles.colourYellow];

function ShapeMark({ index }: { index: number }) {
  return (
    <span
      aria-hidden="true"
      className={`${styles.shapeMark} ${shapeClasses[index % 4]} ${colourClasses[index % 4]}`}
    />
  );
}

/* One individually drawn geometric motif per project study. */
function ProjectMotif({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 320 220",
    className: styles.motifSvg,
    "aria-hidden": true,
    focusable: false,
  } as const;

  switch (index) {
    case 0:
      /* Jamroom: concentric sound circles struck by instrument bars. */
      return (
        <svg {...common}>
          <circle cx="118" cy="110" r="86" fill="none" stroke="#141414" strokeWidth="10" />
          <circle cx="118" cy="110" r="58" fill="none" stroke="#c8102e" strokeWidth="10" />
          <circle cx="118" cy="110" r="30" fill="#1e3fae" />
          <rect x="228" y="30" width="18" height="160" fill="#141414" />
          <rect x="256" y="62" width="18" height="128" fill="#f2c200" />
          <rect x="284" y="94" width="18" height="96" fill="#c8102e" />
          <path d="M20 196 L300 24" stroke="#141414" strokeWidth="6" />
        </svg>
      );
    case 1:
      /* Shift Calendarizer: calendar squares cut by one diagonal. */
      return (
        <svg {...common}>
          {[0, 1, 2, 3].map((col) =>
            [0, 1, 2].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={28 + col * 68}
                y={26 + row * 58}
                width="52"
                height="42"
                fill={
                  (col + row) % 5 === 0
                    ? "#c8102e"
                    : (col * 3 + row) % 4 === 0
                      ? "#f2c200"
                      : "none"
                }
                stroke="#141414"
                strokeWidth="6"
              />
            ))
          )}
          <path d="M8 208 L312 12" stroke="#1e3fae" strokeWidth="12" />
          <circle cx="292" cy="188" r="20" fill="#141414" />
        </svg>
      );
    case 2:
      /* Shelter Donation Manager: house of triangle roof, semicircle door. */
      return (
        <svg {...common}>
          <path d="M160 18 L300 118 L20 118 Z" fill="#c8102e" />
          <rect x="58" y="118" width="204" height="84" fill="none" stroke="#141414" strokeWidth="10" />
          <path d="M124 202 L124 158 A36 36 0 0 1 196 158 L196 202 Z" fill="#1e3fae" />
          <circle cx="92" cy="146" r="13" fill="#f2c200" />
          <rect x="216" y="134" width="26" height="26" fill="#141414" />
          <rect x="0" y="202" width="320" height="10" fill="#141414" />
        </svg>
      );
    case 3:
      /* Scrabble Buddy: letter-tile squares on a diagonal. */
      return (
        <svg {...common}>
          <rect x="26" y="128" width="64" height="64" fill="#f2c200" stroke="#141414" strokeWidth="6" />
          <rect x="102" y="96" width="64" height="64" fill="#ffffff" stroke="#141414" strokeWidth="6" />
          <rect x="178" y="64" width="64" height="64" fill="#c8102e" stroke="#141414" strokeWidth="6" />
          <rect x="254" y="32" width="52" height="52" fill="#1e3fae" stroke="#141414" strokeWidth="6" />
          <circle cx="58" cy="160" r="12" fill="#141414" />
          <path d="M118 144 L150 112 M134 144 L134 112" stroke="#141414" strokeWidth="7" />
          <circle cx="210" cy="96" r="13" fill="#ffffff" />
          <path d="M266 70 L294 42" stroke="#ffffff" strokeWidth="7" />
          <rect x="26" y="204" width="280" height="8" fill="#141414" />
        </svg>
      );
    case 4:
      /* Audiobook Generator: waveform bars under a semicircle. */
      return (
        <svg {...common}>
          <path d="M60 92 A100 100 0 0 1 260 92 Z" fill="#1e3fae" />
          <circle cx="160" cy="92" r="22" fill="#f2c200" />
          {[44, 84, 124, 164, 204, 244].map((x, i) => (
            <rect
              key={x}
              x={x}
              y={118 + (i % 3) * 14}
              width="20"
              height={76 - (i % 3) * 28}
              fill={i % 3 === 0 ? "#c8102e" : i % 3 === 1 ? "#141414" : "#f2c200"}
            />
          ))}
          <rect x="20" y="202" width="280" height="8" fill="#141414" />
        </svg>
      );
    case 5:
      /* Smart Autofill: form rectangles filled by a diagonal arrow. */
      return (
        <svg {...common}>
          <rect x="34" y="26" width="190" height="168" fill="#ffffff" stroke="#141414" strokeWidth="8" />
          <rect x="56" y="50" width="146" height="26" fill="#f2c200" stroke="#141414" strokeWidth="5" />
          <rect x="56" y="94" width="146" height="26" fill="#1e3fae" />
          <rect x="56" y="138" width="96" height="26" fill="#c8102e" />
          <path d="M236 196 L306 62" stroke="#141414" strokeWidth="12" />
          <path d="M306 62 L268 66 L300 96 Z" fill="#141414" />
          <circle cx="262" cy="172" r="18" fill="#f2c200" stroke="#141414" strokeWidth="6" />
        </svg>
      );
    case 6:
      /* Icon Ether: scattered primary shapes in motion. */
      return (
        <svg {...common}>
          <circle cx="66" cy="58" r="34" fill="#c8102e" />
          <rect x="140" y="26" width="52" height="52" fill="#1e3fae" />
          <path d="M262 22 L308 92 L216 92 Z" fill="#f2c200" stroke="#141414" strokeWidth="5" />
          <path d="M36 196 A44 44 0 0 1 124 196 Z" fill="#141414" />
          <rect x="158" y="126" width="76" height="18" fill="#c8102e" transform="rotate(-24 196 135)" />
          <circle cx="272" cy="160" r="26" fill="none" stroke="#141414" strokeWidth="9" />
          <rect x="120" y="182" width="34" height="34" fill="#f2c200" stroke="#141414" strokeWidth="5" />
        </svg>
      );
    default:
      /* Bord: film-frame rectangles with a screening circle. */
      return (
        <svg {...common}>
          <rect x="24" y="34" width="272" height="152" fill="#141414" />
          <rect x="44" y="54" width="72" height="112" fill="#f5f0e6" />
          <rect x="132" y="54" width="72" height="112" fill="#c8102e" />
          <rect x="220" y="54" width="56" height="112" fill="#1e3fae" />
          <circle cx="80" cy="110" r="24" fill="#f2c200" />
          <path d="M150 84 L188 110 L150 136 Z" fill="#ffffff" />
          <rect x="236" y="78" width="24" height="64" fill="#f5f0e6" />
        </svg>
      );
  }
}

function ProductLinks({ product }: { product: (typeof PRODUCTS)[number] }) {
  return (
    <div className={styles.studyLinks}>
      {product.LINKS.LINK ? (
        <a className={styles.linkBlue} href={product.LINKS.LINK} target="_blank" rel="noreferrer">
          Live site <span aria-hidden="true">↗</span>
        </a>
      ) : null}
      {product.LINKS.CODE ? (
        <a className={styles.linkBlack} href={product.LINKS.CODE} target="_blank" rel="noreferrer">
          Code <span aria-hidden="true">↗</span>
        </a>
      ) : null}
      {product.LINKS.VIDEO ? (
        <a className={styles.linkRed} href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
          Video <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </div>
  );
}

const aboutColumns = [
  { shape: "circle", voice: "First person", text: ABOUT.CONTENT1 },
  { shape: "square", voice: "Third person", text: ABOUT.CONTENT2 },
  { shape: "triangle", voice: "First person, continued", text: ABOUT.CONTENT3 },
] as const;

export function Style28Archive() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 28: Bauhaus and De Stijl`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <div className={styles.sheet}>
          <div className={styles.topBar}>
            <span>Style 28</span>
            <span>Workshop poster · primary geometry</span>
            <span>
              {PRODUCTS.length} studies · {LANDING.KEYWORDS.length} qualities ·{" "}
              {TECHSTACK.ICONS.length} tools
            </span>
          </div>

          <header className={styles.hero}>
            <div className={styles.heroArt} aria-hidden="true">
              <span className={styles.heroDiagonal} />
              <span className={styles.heroCircle} />
              <span className={styles.heroSemicircle} />
              <span className={styles.heroQuarter} />
              <span className={styles.heroBarRed} />
              <span className={styles.heroBarBlack} />
              <span className={styles.heroTriangle} />
            </div>
            <p className={styles.heroMargin} aria-hidden="true">
              form · colour · construction
            </p>
            <p className={styles.heroKicker}>
              <ShapeMark index={0} /> portfolio as composition
            </p>
            <h1 className={styles.name} aria-label={LANDING.NAME}>
              <span className={styles.nameFirst}>adele</span>
              <span className={styles.nameSecond}>
                beitvashahi<span className={styles.nameDot} aria-hidden="true" />
              </span>
            </h1>
            <div className={styles.heroLower}>
              <p className={styles.roleBlock}>{LANDING.ROLE}</p>
              <div className={styles.heroCopy}>
                <p className={styles.intro}>
                  {LANDING.CONTENT}{" "}
                  <strong>accessible, fast, secure,</strong> and thoughtfully
                  written.
                </p>
                <p className={styles.extras}>{LANDING.EXTRAS}</p>
                <p className={styles.heroEducation}>
                  <ShapeMark index={1} />
                  {EDUCATION.TITLE} · {EDUCATION.DEGREE}
                </p>
              </div>
            </div>
            <nav className={styles.contactBlocks} aria-label="Contact links">
              {contactLinks.map(([label, href], index) => (
                <a
                  key={label}
                  href={href}
                  className={`${styles.contactBlock} ${styles[`contact${index}`]}`}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer">
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </header>

          <section className={styles.keywords} aria-labelledby="s28-qualities">
            <div className={styles.sectionHead}>
              <span className={styles.sectionMarkRed} aria-hidden="true" />
              <h2 id="s28-qualities">qualities, indexed by shape</h2>
              <span className={styles.sectionCount}>
                {LANDING.KEYWORDS.length} entries
              </span>
            </div>
            <ol className={styles.keywordGrid}>
              {LANDING.KEYWORDS.map((keyword, index) => (
                <li key={keyword} className={index % 2 === 1 ? styles.keywordOffset : undefined}>
                  <ShapeMark index={index} />
                  <span className={styles.keywordNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{keyword}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.studies} aria-labelledby="s28-studies">
            <div className={styles.sectionHead}>
              <span className={styles.sectionMarkBlue} aria-hidden="true" />
              <h2 id="s28-studies">composition studies</h2>
              <span className={styles.sectionCount}>{PRODUCTS.length} works</span>
            </div>
            <p className={styles.studiesIntro}>
              Eight products, each set as a study in circle, bar, and diagonal.
              The geometry is the hanging system; the work itself is real and
              linked.
            </p>
            {PRODUCTS.map((product, index) => {
              const thumbnail =
                "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.study} ${index % 2 === 1 ? styles.studyReverse : ""}`}>
                  <div className={`${styles.studyNumber} ${styles[`number${index % 4}`]}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <small>study</small>
                  </div>
                  <figure className={styles.studyFigure}>
                    {thumbnail ? (
                      <>
                        <span className={styles.cornerRed} aria-hidden="true" />
                        <span className={styles.cornerYellow} aria-hidden="true" />
                        <img
                          src={thumbnail}
                          alt={`${product.TITLE} preview`}
                          loading="lazy"
                        />
                        <span className={styles.studyMark} aria-hidden="true">
                          <ProjectMotif index={index} />
                        </span>
                      </>
                    ) : (
                      <span className={styles.motifPanel} aria-hidden="true">
                        <ProjectMotif index={index} />
                      </span>
                    )}
                    <figcaption>
                      {thumbnail
                        ? `Study ${String(index + 1).padStart(2, "0")} · screenshot in black frame`
                        : `Study ${String(index + 1).padStart(2, "0")} · drawn composition, no screenshot on file`}
                    </figcaption>
                  </figure>
                  <div className={styles.studyCopy}>
                    <h3>{product.TITLE.toLowerCase()}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <ul
                      className={styles.studyStack}
                      aria-label={`${product.TITLE} technology stack`}>
                      {product.STACK.map((tech, techIndex) => (
                        <li key={tech}>
                          <ShapeMark index={techIndex + index} />
                          {prettyTechName(tech)}
                        </li>
                      ))}
                    </ul>
                    <ProductLinks product={product} />
                  </div>
                </article>
              );
            })}
          </section>

          <section className={styles.manifesto} aria-labelledby="s28-manifesto">
            <div className={styles.sectionHead}>
              <span className={styles.sectionMarkYellow} aria-hidden="true" />
              <h2 id="s28-manifesto">workshop manifesto</h2>
              <span className={styles.sectionCount}>three columns</span>
            </div>
            <div className={styles.manifestoGrid}>
              {aboutColumns.map((column, index) => (
                <article key={column.voice} className={styles.manifestoColumn}>
                  <p className={styles.manifestoHead}>
                    <span
                      aria-hidden="true"
                      className={`${styles.manifestoShape} ${styles[`manifestoShape${index}`]}`}
                    />
                    <span>
                      {String(index + 1).padStart(2, "0")} · {column.shape} ·{" "}
                      {column.voice}
                    </span>
                  </p>
                  {column.text.split("\n\n").map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </article>
              ))}
            </div>
            <div className={styles.educationBlock}>
              <span className={styles.educationShape} aria-hidden="true" />
              <div>
                <p className={styles.educationLabel}>education</p>
                <p className={styles.educationTitle}>{EDUCATION.TITLE}</p>
                <p>{EDUCATION.DEGREE}</p>
              </div>
            </div>
          </section>

          <section className={styles.stack} aria-labelledby="s28-stack">
            <div className={styles.sectionHead}>
              <span className={styles.sectionMarkBlack} aria-hidden="true" />
              <h2 id="s28-stack">colour and shape index</h2>
              <span className={styles.sectionCount}>
                {TECHSTACK.ICONS.length} tools
              </span>
            </div>
            <ol className={styles.stackGrid}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li
                  key={tech}
                  className={
                    index % 9 === 4
                      ? styles.stackYellow
                      : index % 9 === 7
                        ? styles.stackBlue
                        : undefined
                  }>
                  <ShapeMark index={index} />
                  <span className={styles.stackNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{prettyTechName(tech)}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.notes} aria-labelledby="s28-notes">
            <div className={styles.sectionHead}>
              <span className={styles.sectionMarkRed} aria-hidden="true" />
              <h2 id="s28-notes">exhibition notes</h2>
              <span className={styles.sectionCount}>{BLOGPOSTS.length} notes</span>
            </div>
            {BLOGPOSTS.map((post, index) => (
              <a
                key={post.LINK}
                className={styles.noteRow}
                href={post.LINK}
                target="_blank"
                rel="noreferrer">
                <span
                  aria-hidden="true"
                  className={index === 0 ? styles.noteSemicircle : styles.noteDiagonal}
                />
                <span className={styles.noteNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.noteTitle}>{post.TITLE}</span>
                <span aria-hidden="true" className={styles.noteArrow}>
                  ↗
                </span>
              </a>
            ))}
          </section>

          <footer className={styles.colophon}>
            <div className={styles.colophonShapes} aria-hidden="true">
              <span className={styles.colophonCircle} />
              <span className={styles.colophonSquare} />
              <span className={styles.colophonTriangle} />
            </div>
            <p className={styles.colophonName}>{LANDING.NAME.toLowerCase()}</p>
            <p className={styles.colophonRole}>
              {LANDING.ROLE} · {EDUCATION.TITLE} · {EDUCATION.DEGREE}
            </p>
            <nav className={styles.colophonLinks} aria-label="Contact links, repeated">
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
            <p className={styles.colophonNote}>
              A contemporary portfolio set in primary geometry. No historical
              school, workshop, or exhibition affiliation is claimed; the
              shapes are the hanging system, the work is the exhibit.
            </p>
          </footer>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={28} archive />
    </>
  );
}
