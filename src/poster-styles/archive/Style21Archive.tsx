import Head from "next/head";
import type { CSSProperties } from "react";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../../data/portfolio.data";
import { FavoritesFooter, StylePager } from "../StylePager";
import styles from "../../../styles/archive/Style21Archive.module.css";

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
    figma: "Figma",
    git: "Git",
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function paragraphs(text: string) {
  return text.split("\n\n").map((part) => part.trim()).filter(Boolean);
}

/* Successive hours: orb height, side, and field temperature per plate. */
const plateFields = [
  { orbX: "82%", orbY: "30%", top: "#cfd9e8", mid: "#eec9c8", low: "#5d5a78", ring: "rgba(247,241,232,0.55)" },
  { orbX: "16%", orbY: "22%", top: "#d8dfec", mid: "#f2d3cf", low: "#6a6284", ring: "rgba(247,241,232,0.5)" },
  { orbX: "74%", orbY: "46%", top: "#c3cfe2", mid: "#e9b8c4", low: "#4c4767", ring: "rgba(247,241,232,0.45)" },
  { orbX: "24%", orbY: "38%", top: "#ccd6e6", mid: "#eec4bd", low: "#585173", ring: "rgba(247,241,232,0.5)" },
  { orbX: "86%", orbY: "58%", top: "#b7c2da", mid: "#e2a9bc", low: "#403b5c", ring: "rgba(247,241,232,0.42)" },
  { orbX: "12%", orbY: "52%", top: "#bfc9de", mid: "#e8b3b4", low: "#474161", ring: "rgba(247,241,232,0.45)" },
  { orbX: "78%", orbY: "68%", top: "#a9b4cf", mid: "#d99bb4", low: "#332f4e", ring: "rgba(247,241,232,0.4)" },
  { orbX: "20%", orbY: "64%", top: "#aeb9d2", mid: "#dda4ae", low: "#383354", ring: "rgba(247,241,232,0.42)" },
] as const;

/* Small drawn motifs in ring geometry, one per project without a thumbnail. */
function PlateMotif({ index }: { index: number }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
  } as const;
  return (
    <svg className={styles.motif} viewBox="0 0 220 150" aria-hidden="true">
      {index === 2 && (
        <>
          <circle cx="110" cy="128" r="86" {...common} />
          <circle cx="110" cy="128" r="58" {...common} />
          <circle cx="110" cy="128" r="30" className={styles.motifCore} />
          <path d="M8 128 H212" {...common} />
          <path d="M52 96 h34 M134 96 h34 M52 72 h22 M146 72 h22" {...common} />
        </>
      )}
      {index === 3 && (
        <>
          <circle cx="62" cy="66" r="40" {...common} />
          <circle cx="62" cy="66" r="24" {...common} />
          <circle cx="62" cy="66" r="9" className={styles.motifCore} />
          <path d="M122 34 h78 M122 56 h58 M122 78 h70 M122 100 h44" {...common} />
          <path d="M8 128 H212" {...common} />
        </>
      )}
      {index === 4 && (
        <>
          <path d="M14 118 Q110 18 206 118" {...common} />
          <path d="M34 118 Q110 44 186 118" {...common} />
          <path d="M56 118 Q110 70 164 118" {...common} />
          {[44, 74, 104, 134, 164].map((x, i) => (
            <path key={x} d={`M${x} 118 v-${26 + (i % 3) * 16}`} {...common} />
          ))}
          <circle cx="110" cy="112" r="7" className={styles.motifCore} />
        </>
      )}
      {index === 5 && (
        <>
          <rect x="34" y="26" width="152" height="96" {...common} />
          <path d="M34 52 h152 M34 80 h152 M92 26 v96" {...common} />
          <circle cx="63" cy="39" r="6" className={styles.motifCore} />
          <path d="M106 39 h58 M106 66 h42 M106 94 h52 M48 94 h30" {...common} />
          <path d="M8 138 H212" {...common} />
        </>
      )}
      {index === 6 && (
        <>
          <circle cx="110" cy="75" r="58" {...common} />
          <circle cx="110" cy="75" r="38" {...common} />
          {[
            [110, 17], [160, 46], [160, 104], [110, 133], [60, 104], [60, 46],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" className={styles.motifCore} />
          ))}
          <circle cx="110" cy="75" r="10" className={styles.motifCore} />
        </>
      )}
      {index === 7 && (
        <>
          <path d="M10 122 Q110 62 210 122" {...common} />
          <path d="M10 134 Q110 80 210 134" {...common} />
          {[38, 78, 118, 158].map((x) => (
            <rect key={x} x={x} y="34" width="30" height="44" {...common} />
          ))}
          <circle cx="110" cy="56" r="8" className={styles.motifCore} />
          <path d="M53 78 v22 M93 78 v14 M133 78 v14 M173 78 v22" {...common} />
        </>
      )}
    </svg>
  );
}

function BowedRings({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true">
      {[150, 240, 340, 450, 570, 700].map((r) => (
        <ellipse key={r} cx="1130" cy="560" rx={r * 1.55} ry={r} />
      ))}
      <path d="M0 560 H1440" className={styles.horizonLine} />
    </svg>
  );
}

export function Style21Archive() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 21: Grainy Gradient`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* ---------- Dawn hero ---------- */}
        <header className={styles.hero}>
          <div className={styles.orb} aria-hidden="true" />
          <BowedRings className={styles.heroRings} />
          <div className={styles.grain} aria-hidden="true" />
          <span className={styles.cutNumeral} aria-hidden="true">21</span>

          <div className={styles.factRule}>
            <span>Style 21 — Grainy gradient</span>
            <span>{LANDING.ROLE}</span>
            <span>{PRODUCTS.length} plates</span>
            <span>{TECHSTACK.ICONS.length} tools on file</span>
          </div>

          <div className={styles.heroBody}>
            <p className={styles.role}>{LANDING.ROLE} — dawn horizon poster</p>
            <h1 className={styles.name} aria-label={LANDING.NAME}>
              <span className={styles.nameFirst}>Adele</span>
              <span className={styles.nameLast}>Beitvashahi</span>
            </h1>

            <div className={styles.heroPanels}>
              <div className={styles.heroPanel}>
                <p className={styles.intro}>
                  {LANDING.CONTENT}{" "}
                  <em>accessible, scalable, beautiful, reliable,</em> and
                  thoughtfully written.
                </p>
                <nav className={styles.contactList} aria-label="Contact links">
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

              <aside className={styles.heroMargin} aria-label="Summary and education">
                <p className={styles.marginLabel}>In brief</p>
                <p>{LANDING.EXTRAS}</p>
                <p className={styles.marginLabel}>Education</p>
                <p>
                  <strong>{EDUCATION.TITLE}</strong>
                  <br />
                  {EDUCATION.DEGREE}
                </p>
              </aside>
            </div>
          </div>
        </header>

        {/* ---------- Keyword index under the horizon ---------- */}
        <section className={styles.keywords} aria-labelledby="s21-keywords">
          <div className={styles.sectionHead}>
            <span>First light</span>
            <h2 id="s21-keywords">Qualities, indexed</h2>
            <span>{LANDING.KEYWORDS.length} entries</span>
          </div>
          <ol className={styles.keywordGrid}>
            {LANDING.KEYWORDS.map((keyword, index) => (
              <li key={keyword}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {keyword}
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Project plates ---------- */}
        <section className={styles.work} aria-labelledby="s21-work">
          <div className={`${styles.sectionHead} ${styles.sectionHeadDark}`}>
            <span>Successive hours</span>
            <h2 id="s21-work">Plates of work</h2>
            <span>{PRODUCTS.length} plates</span>
          </div>

          {PRODUCTS.map((product, index) => {
            const field = plateFields[index % plateFields.length];
            const thumbnail =
              "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
            return (
              <article
                className={`${styles.plate} ${index % 2 ? styles.plateFlip : ""}`}
                key={product.TITLE}
                style={
                  {
                    "--orb-x": field.orbX,
                    "--orb-y": field.orbY,
                    "--field-top": field.top,
                    "--field-mid": field.mid,
                    "--field-low": field.low,
                    "--ring": field.ring,
                  } as CSSProperties
                }>
                <div className={styles.plateField} aria-hidden="true">
                  <div className={styles.plateOrb} />
                  <svg
                    className={styles.plateRings}
                    viewBox="0 0 1200 560"
                    preserveAspectRatio="xMidYMid slice">
                    {[90, 160, 240, 330, 430].map((r) => (
                      <ellipse
                        key={r}
                        cx={index % 2 ? 180 : 1020}
                        cy="430"
                        rx={r * 1.6}
                        ry={r}
                      />
                    ))}
                    <path d="M0 430 H1200" className={styles.horizonLine} />
                  </svg>
                  <div className={styles.grain} />
                </div>
                <span className={styles.plateNumeral} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className={styles.platePanel}>
                  <p className={styles.plateLabel}>
                    Plate {String(index + 1).padStart(2, "0")} / {PRODUCTS.length}
                  </p>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph} className={styles.plateText}>
                      {paragraph}
                    </p>
                  ))}

                  <figure className={styles.plateFigure}>
                    {thumbnail ? (
                      <img
                        src={thumbnail}
                        alt={`${product.TITLE} preview`}
                        loading="lazy"
                      />
                    ) : (
                      <PlateMotif index={index} />
                    )}
                    <figcaption>
                      {thumbnail
                        ? `${product.TITLE}, as shipped.`
                        : "Drawn plate in ring geometry — no thumbnail on file."}
                    </figcaption>
                  </figure>

                  <p className={styles.stackLabel}>
                    Built with — {product.STACK.length}{" "}
                    {product.STACK.length === 1 ? "tool" : "tools"}
                  </p>
                  <ul
                    className={styles.stackList}
                    aria-label={`${product.TITLE} technology stack`}>
                    {product.STACK.map((tech) => (
                      <li key={tech}>{prettyTechName(tech)}</li>
                    ))}
                  </ul>

                  <div className={styles.plateLinks}>
                    {product.LINKS.LINK ? (
                      <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                        Live site <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}
                    {product.LINKS.CODE ? (
                      <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                        Source code <span aria-hidden="true">↗</span>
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
        </section>

        {/* ---------- About factual columns ---------- */}
        <section className={styles.about} aria-labelledby="s21-about">
          <div className={styles.sectionHead}>
            <span>Morning light</span>
            <h2 id="s21-about">About, in small facts</h2>
            <span>Three columns</span>
          </div>
          <div className={styles.aboutGrid}>
            {[
              ["Column one — in his words", ABOUT.CONTENT1],
              ["Column two — the record", ABOUT.CONTENT2],
              ["Column three — after hours", ABOUT.CONTENT3],
            ].map(([label, text]) => (
              <div className={styles.aboutColumn} key={label}>
                <p className={styles.marginLabel}>{label}</p>
                {paragraphs(text).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
            <aside className={styles.educationBlock} aria-label="Education">
              <p className={styles.marginLabel}>Education</p>
              <p className={styles.educationName}>{EDUCATION.TITLE}</p>
              <p>{EDUCATION.DEGREE}</p>
              <p className={styles.marginLabel}>Role</p>
              <p>{LANDING.ROLE}</p>
            </aside>
          </div>
        </section>

        {/* ---------- Horizon index of the stack ---------- */}
        <section className={styles.stack} aria-labelledby="s21-stack">
          <div className={styles.sectionHead}>
            <span>Horizon index</span>
            <h2 id="s21-stack">Tools along the line</h2>
            <span>{TECHSTACK.ICONS.length} entries</span>
          </div>
          <ol className={styles.stackIndex}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {prettyTechName(tech)}
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Dusk notes ---------- */}
        <footer className={styles.dusk}>
          <div className={styles.duskOrb} aria-hidden="true" />
          <svg
            className={styles.duskRings}
            viewBox="0 0 1440 520"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true">
            {[120, 210, 310, 420].map((r) => (
              <ellipse key={r} cx="240" cy="440" rx={r * 1.6} ry={r} />
            ))}
            <path d="M0 440 H1440" className={styles.horizonLine} />
          </svg>
          <div className={styles.grain} aria-hidden="true" />

          <div className={styles.duskBody}>
            <div className={`${styles.sectionHead} ${styles.sectionHeadDusk}`}>
              <span>Dusk notes</span>
              <h2 id="s21-blog">Written down</h2>
              <span>{BLOGPOSTS.length} notes</span>
            </div>
            <div className={styles.blogList} role="list" aria-labelledby="s21-blog">
              {BLOGPOSTS.map((post, index) => (
                <a
                  key={post.LINK}
                  href={post.LINK}
                  target="_blank"
                  rel="noreferrer"
                  role="listitem">
                  <span className={styles.blogNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.blogTitle}>{post.TITLE}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>

            <div className={styles.colophon}>
              <p className={styles.colophonName}>{LANDING.NAME}</p>
              <p>
                {LANDING.ROLE} — {EDUCATION.TITLE}, {EDUCATION.DEGREE}.
              </p>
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
              <p className={styles.colophonNote}>
                Style 21. One orb, bowed rings, a horizon, and grain over
                everything.
              </p>
            </div>
          </div>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={21} archive />
    </>
  );
}


