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
import styles from "../../styles/Style29.module.css";

/* Style 29, Path A: Memphis / Y2K sticker sheet as a midnight backing
   card. The sheet is near-black; every sticker is a saturated die-cut
   shape with a cream backing ring, and every paragraph sits on cream
   or on plain ink so no shape ever sits under readable text. */

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

const tones = [
  styles.toneAcid,
  styles.toneMagenta,
  styles.toneCyan,
  styles.toneYellow,
  styles.toneViolet,
  styles.toneOrange,
  styles.toneMint,
  styles.toneCream,
];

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

function Squiggle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 26"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false">
      <path
        d="M3 13 Q 25 2, 48 13 T 93 13 T 138 13 T 183 13 T 228 13 T 273 13 T 318 13 T 357 13"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false">
      <path
        d="M24 1 L29 19 L47 24 L29 29 L24 47 L19 29 L1 24 L19 19 Z"
        fill="currentColor"
        stroke="#141318"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Decorative Memphis shapes for the hero's empty corners only. They are
   positioned outside the text columns and never behind copy. */
function HeroShapes() {
  return (
    <svg
      className={styles.heroShapes}
      viewBox="0 0 1200 340"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false">
      <g stroke="#141318" strokeWidth="4" strokeLinejoin="round">
        <path d="M1052 292 L1132 292 L1092 216 Z" fill="#FF4FA3" />
        <path d="M1086 96 a46 46 0 0 1 92 0 Z" fill="#3FE3FF" />
        <rect x="968" y="140" width="38" height="38" rx="8" fill="#FFD23D" transform="rotate(16 987 159)" />
        <circle cx="1132" cy="52" r="23" fill="none" stroke="#D9FF3D" strokeWidth="9" />
      </g>
      <g fill="#FFF4E0">
        <circle cx="1018" cy="238" r="6" />
        <circle cx="1152" cy="150" r="6" />
        <circle cx="972" cy="64" r="6" />
      </g>
      <g stroke="#FFF4E0" strokeWidth="6" strokeLinecap="round">
        <path d="M1002 104 h28 M1016 90 v28" />
      </g>
      <path
        d="M958 322 q13 -16 26 0 q13 16 26 0 q13 -16 26 0"
        fill="none"
        stroke="#FF8A3D"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Barcode({ className }: { className?: string }) {
  const bars = [3, 1, 2, 1, 1, 3, 2, 2, 1, 1, 3, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2];
  let x = 0;
  return (
    <svg
      className={className}
      viewBox="0 0 144 44"
      aria-hidden="true"
      focusable="false">
      {bars.map((width, index) => {
        const barX = x;
        x += width * 2 + 3;
        return (
          <rect key={index} x={barX} y="0" width={width * 2} height="44" fill="currentColor" />
        );
      })}
    </svg>
  );
}

/* One abstract Memphis composition per project without a thumbnail:
   a semicircle, triangle, squiggle and dot grid arranged around the
   product's initial, in that product's sticker colour. Original
   geometry only, no copied artwork. */
const motifAccents = [
  "#D9FF3D",
  "#3FE3FF",
  "#FF4FA3",
  "#FFD23D",
  "#A794FF",
  "#FF8A3D",
  "#4DFFC3",
  "#FF4FA3",
];

function ProjectMotif({ index, title }: { index: number; title: string }) {
  const accent = motifAccents[index % motifAccents.length];
  const ink = "#141318";
  const flip = index % 2 === 1;
  return (
    <svg
      viewBox="0 0 400 300"
      aria-hidden="true"
      focusable="false"
      className={styles.motifSvg}>
      <rect width="400" height="300" fill="#FFF4E0" />
      <g fill={ink} opacity="0.16">
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4, 5].map((col) => (
            <circle key={`${row}-${col}`} cx={34 + col * 26} cy={30 + row * 26} r="4" />
          ))
        )}
      </g>
      <path
        d={flip ? "M400 300 L400 150 A150 150 0 0 0 250 300 Z" : "M0 300 L0 150 A150 150 0 0 1 150 300 Z"}
        fill={accent}
        stroke={ink}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d={flip ? "M52 96 L118 96 L85 34 Z" : "M348 96 L282 96 L315 34 Z"}
        fill={flip ? "#3FE3FF" : "#FF4FA3"}
        stroke={ink}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <circle
        cx={flip ? 330 : 70}
        cy="222"
        r="30"
        fill="none"
        stroke={ink}
        strokeWidth="10"
      />
      <path
        d="M118 262 q16 -18 32 0 q16 18 32 0 q16 -18 32 0 q16 18 32 0 q16 -18 32 0"
        fill="none"
        stroke={ink}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <text
        x="200"
        y="196"
        textAnchor="middle"
        fontFamily="'Syne', sans-serif"
        fontWeight="800"
        fontSize="150"
        fill={ink}>
        {title.charAt(0)}
      </text>
      <path
        d="M352 150 l7 17 17 7 -17 7 -7 17 -7 -17 -17 -7 17 -7 Z"
        fill="#FFD23D"
        stroke={ink}
        strokeWidth="3.5"
        strokeLinejoin="round"
        transform={flip ? "translate(-304 96)" : undefined}
      />
    </svg>
  );
}

const aboutPanels = [
  { heading: "Hello, in my own words", body: ABOUT.CONTENT1 },
  { heading: "The short official version", body: ABOUT.CONTENT2 },
  { heading: "Curious, on and off the clock", body: ABOUT.CONTENT3 },
];

export function StyleTwentyNine() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 29: Memphis and Y2K Sticker Sheet`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Space+Mono:wght@400;700&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className={styles.page}>
        <main className={styles.sheet}>
          <div className={styles.topStrip}>
            <span className={styles.topStripMark} aria-hidden="true">
              +
            </span>
            <span>Style 29 · Memphis / Y2K sticker sheet</span>
            <span className={styles.topStripCounts}>
              {PRODUCTS.length} projects · {LANDING.KEYWORDS.length} keywords ·{" "}
              {TECHSTACK.ICONS.length} tools
            </span>
            <Barcode className={styles.topBarcode} />
          </div>

          <header className={styles.hero}>
            <HeroShapes />
            <p className={styles.kicker}>
              <span className={styles.kickerPill}>Peel here</span>
              <span>The backing card of</span>
            </p>
            <h1 className={styles.name}>
              <span>Adele</span>
              <span>Beitvashahi</span>
            </h1>
            <div className={styles.heroUnder}>
              <Squiggle className={styles.heroSquiggle} />
              <p className={styles.roleSticker}>{LANDING.ROLE}</p>
              <Sparkle className={styles.heroSparkle} />
            </div>

            <div className={styles.heroGrid}>
              <section className={styles.introCard} aria-label="Introduction">
                <span className={styles.peelCorner} aria-hidden="true" />
                <p className={styles.intro}>
                  {LANDING.CONTENT}{" "}
                  <mark>accessible, fast, secure,</mark> and thoughtfully
                  written.
                </p>
                <p className={styles.extras}>{LANDING.EXTRAS}</p>
                <p className={styles.eduLine}>
                  <span className={styles.eduLabel}>Education</span>
                  {EDUCATION.TITLE} — {EDUCATION.DEGREE}
                </p>
              </section>

              <nav className={styles.contactStack} aria-label="Contact links">
                <p className={styles.contactHeading} aria-hidden="true">
                  Stick one on your fridge
                </p>
                {contactLinks.map(([label, href], index) => (
                  <a
                    key={label}
                    className={`${styles.contactSticker} ${tones[index % tones.length]}`}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer">
                    <span>{label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </nav>
            </div>
          </header>

          <div className={styles.checkerStrip} aria-hidden="true" />

          <section className={styles.section} aria-labelledby="s29-keywords">
            <div className={styles.sectionHead}>
              <span className={styles.sectionNumber} aria-hidden="true">
                01
              </span>
              <div>
                <p className={styles.sectionKicker}>Collect them all</p>
                <h2 id="s29-keywords">Keyword stickers</h2>
              </div>
              <span className={styles.sectionCount}>
                {LANDING.KEYWORDS.length} on the sheet
              </span>
            </div>
            <ol className={styles.keywordSheet}>
              {LANDING.KEYWORDS.map((keyword, index) => (
                <li
                  key={keyword}
                  className={`${styles.keywordSticker} ${tones[index % tones.length]} ${
                    index % 3 === 1 ? styles.keywordBlob : ""
                  } ${index % 2 ? styles.tiltRight : styles.tiltLeft}`}>
                  <span className={styles.keywordIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {keyword}
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section} aria-labelledby="s29-work">
            <div className={styles.sectionHead}>
              <span className={styles.sectionNumber} aria-hidden="true">
                02
              </span>
              <div>
                <p className={styles.sectionKicker}>The big die-cuts</p>
                <h2 id="s29-work">Projects</h2>
              </div>
              <span className={styles.sectionCount}>
                {PRODUCTS.length} stickers, full size
              </span>
            </div>

            <div className={styles.projects}>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
                return (
                  <article
                    key={product.TITLE}
                    className={`${styles.project} ${index % 2 ? styles.projectFlip : ""}`}>
                    <figure className={styles.projectFigure}>
                      <span
                        className={`${styles.projectNumber} ${tones[index % tones.length]}`}
                        aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={`${product.TITLE} preview`}
                          loading="lazy"
                        />
                      ) : (
                        <ProjectMotif index={index} title={product.TITLE} />
                      )}
                      <figcaption>
                        {thumbnail
                          ? `${product.TITLE}, preview sticker`
                          : `${product.TITLE}, geometric motif sticker`}
                      </figcaption>
                    </figure>
                    <div className={styles.projectBody}>
                      <h3>{product.TITLE}</h3>
                      {product.CONTENT.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      <ul
                        className={styles.stackTags}
                        aria-label={`${product.TITLE} technology stack`}>
                        {product.STACK.map((tech) => (
                          <li key={tech}>{prettyTechName(tech)}</li>
                        ))}
                      </ul>
                      <div className={styles.projectLinks}>
                        {product.LINKS.LINK ? (
                          <a
                            className={`${styles.projectLink} ${tones[index % tones.length]}`}
                            href={product.LINKS.LINK}
                            target="_blank"
                            rel="noreferrer">
                            Live <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                        {product.LINKS.CODE ? (
                          <a
                            className={styles.projectLinkGhost}
                            href={product.LINKS.CODE}
                            target="_blank"
                            rel="noreferrer">
                            Code <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                        {product.LINKS.VIDEO ? (
                          <a
                            className={styles.projectLinkGhost}
                            href={product.LINKS.VIDEO}
                            target="_blank"
                            rel="noreferrer">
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

          <div className={styles.perforation} aria-hidden="true">
            <span>✂</span>
          </div>

          <section className={styles.section} aria-labelledby="s29-about">
            <div className={styles.sectionHead}>
              <span className={styles.sectionNumber} aria-hidden="true">
                03
              </span>
              <div>
                <p className={styles.sectionKicker}>Printed on the back</p>
                <h2 id="s29-about">{ABOUT.TITLE}</h2>
              </div>
              <span className={styles.sectionCount}>Three panels</span>
            </div>

            <div className={styles.aboutGrid}>
              {aboutPanels.map((panel, index) => (
                <article key={panel.heading} className={styles.aboutPanel}>
                  <span
                    className={`${styles.aboutShape} ${tones[(index * 2 + 1) % tones.length]}`}
                    aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3>{panel.heading}</h3>
                  {panel.body
                    .split("\n\n")
                    .filter(Boolean)
                    .map((paragraph) => (
                      <p key={paragraph}>{paragraph.trim()}</p>
                    ))}
                </article>
              ))}
            </div>

            <aside className={styles.eduBanner}>
              <span className={styles.eduBannerLabel}>Education</span>
              <strong>{EDUCATION.TITLE}</strong>
              <span>{EDUCATION.DEGREE}</span>
              <Sparkle className={styles.eduSparkle} />
            </aside>
          </section>

          <section className={styles.section} aria-labelledby="s29-stack">
            <div className={styles.sectionHead}>
              <span className={styles.sectionNumber} aria-hidden="true">
                04
              </span>
              <div>
                <p className={styles.sectionKicker}>The index on the backing</p>
                <h2 id="s29-stack">Toolbox index</h2>
              </div>
              <span className={styles.sectionCount}>
                {TECHSTACK.ICONS.length} tools
              </span>
            </div>
            <ol className={styles.stackIndex}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li key={tech}>
                  <span
                    className={`${styles.stackDot} ${tones[index % tones.length]}`}
                    aria-hidden="true"
                  />
                  <span className={styles.stackIndexNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {prettyTechName(tech)}
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section} aria-labelledby="s29-blog">
            <div className={styles.sectionHead}>
              <span className={styles.sectionNumber} aria-hidden="true">
                05
              </span>
              <div>
                <p className={styles.sectionKicker}>Glossy and clickable</p>
                <h2 id="s29-blog">Blog stickers</h2>
              </div>
              <span className={styles.sectionCount}>
                {BLOGPOSTS.length} still sticky
              </span>
            </div>
            <div className={styles.blogList}>
              {BLOGPOSTS.map((post, index) => (
                <a
                  key={post.LINK}
                  className={styles.blogSticker}
                  href={post.LINK}
                  target="_blank"
                  rel="noreferrer">
                  <span
                    className={`${styles.blogBadge} ${tones[(index * 3 + 1) % tones.length]}`}
                    aria-hidden="true">
                    Read
                  </span>
                  <span className={styles.blogTitle}>{post.TITLE}</span>
                  <span className={styles.blogArrow} aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </section>

          <footer className={styles.colophon}>
            <Squiggle className={styles.colophonSquiggle} />
            <p className={styles.colophonName}>
              {LANDING.NAME} · {LANDING.ROLE}
            </p>
            <p className={styles.colophonNote}>
              End of the backing card. Every sticker accounted for, none
              stuck over the words.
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
            <Barcode className={styles.colophonBarcode} />
          </footer>
        </main>
        <FavoritesFooter />
        <StylePager currentStyle={29} />
      </div>
    </>
  );
}
