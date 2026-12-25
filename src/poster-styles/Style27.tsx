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
import styles from "../../styles/Style27.module.css";

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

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

function Sunburst() {
  const rays = Array.from({ length: 25 }, (_, i) => -84 + i * 7);
  return (
    <svg
      className={styles.sunburst}
      viewBox="0 0 800 340"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true">
      {rays.map((angle, i) => (
        <line
          key={angle}
          x1="400"
          y1="340"
          x2={400 + 330 * Math.sin((angle * Math.PI) / 180)}
          y2={340 - 330 * Math.cos((angle * Math.PI) / 180)}
          className={i % 2 ? styles.rayThin : styles.ray}
        />
      ))}
      {[120, 185, 250, 315].map((r) => (
        <path
          key={r}
          d={`M ${400 - r} 340 A ${r} ${r} 0 0 1 ${400 + r} 340`}
          className={styles.arc}
        />
      ))}
      <path d="M 352 340 A 48 48 0 0 1 448 340 Z" className={styles.sunDisc} />
      <path d="M 376 340 A 24 24 0 0 1 424 340 Z" className={styles.sunCore} />
    </svg>
  );
}

function ChevronBand() {
  return (
    <div className={styles.chevronBand} aria-hidden="true">
      {Array.from({ length: 44 }, (_, i) => (
        <span key={i} className={styles.chevron} />
      ))}
    </div>
  );
}

function Ornament({ label }: { label: string }) {
  return (
    <p className={styles.ornament}>
      <span aria-hidden="true" className={styles.ornLine} />
      <span aria-hidden="true" className={styles.diamond} />
      <span>{label}</span>
      <span aria-hidden="true" className={styles.diamond} />
      <span aria-hidden="true" className={styles.ornLine} />
    </p>
  );
}

/* One drawn motif per act, in gold line work on the black figure ground. */
function Motif({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 320 200",
    className: styles.motif,
    "aria-hidden": true as const,
  };
  switch (index % 8) {
    case 0: /* Jamroom: instrument nodes around a session hub */
      return (
        <svg {...common}>
          <circle cx="160" cy="100" r="26" className={styles.mFill} />
          <circle cx="160" cy="100" r="44" className={styles.mLine} />
          {[[60, 48], [160, 34], [260, 48], [52, 140], [268, 140], [160, 168]].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <line x1="160" y1="100" x2={x} y2={y} className={styles.mThin} />
              <circle cx={x} cy={y} r="13" className={styles.mLine} />
              <circle cx={x} cy={y} r="4" className={styles.mFill} />
            </g>
          ))}
          <path d="M150 88 v24 M160 82 v36 M170 88 v24" className={styles.mDark} />
        </svg>
      );
    case 1: /* Shift Calendarizer: screenshot becoming calendar */
      return (
        <svg {...common}>
          <rect x="34" y="36" width="96" height="128" className={styles.mLine} />
          <path d="M48 62 h68 M48 84 h68 M48 106 h44" className={styles.mThin} />
          <path d="M142 100 h34 M164 86 l14 14 -14 14" className={styles.mLine} />
          <rect x="192" y="44" width="96" height="112" className={styles.mLine} />
          <path d="M192 74 h96 M216 44 v112 M240 44 v112 M264 44 v112 M192 100 h96 M192 126 h96" className={styles.mThin} />
          <rect x="242" y="102" width="20" height="22" className={styles.mFill} />
          <path d="M212 34 v20 M268 34 v20" className={styles.mLine} />
        </svg>
      );
    case 2: /* Shelter Donation Manager: form with heart to database */
      return (
        <svg {...common}>
          <rect x="40" y="34" width="130" height="132" className={styles.mLine} />
          <path d="M58 62 h94 M58 88 h94 M58 114 h58" className={styles.mThin} />
          <path d="M105 152 c-16-12-24-20-24-30 a12 12 0 0 1 24-4 a12 12 0 0 1 24 4 c0 10-8 18-24 30z" className={styles.mFill} />
          <path d="M182 100 h34 M204 86 l14 14 -14 14" className={styles.mLine} />
          <ellipse cx="252" cy="58" rx="36" ry="13" className={styles.mLine} />
          <path d="M216 58 v84 a36 13 0 0 0 72 0 V58 M216 100 a36 13 0 0 0 72 0" className={styles.mLine} />
        </svg>
      );
    case 3: /* Scrabble Buddy: letter tiles over a word store */
      return (
        <svg {...common}>
          {["W", "O", "R", "D"].map((letter, i) => (
            <g key={letter}>
              <rect x={52 + i * 56} y="38" width="46" height="46" className={i === 1 ? styles.mFill : styles.mLine} />
              <text x={75 + i * 56} y="70" textAnchor="middle" className={i === 1 ? styles.mLetterDark : styles.mLetter}>{letter}</text>
            </g>
          ))}
          <path d="M75 96 v22 M131 96 v22 M187 96 v22 M243 96 v22" className={styles.mThin} />
          <rect x="52" y="122" width="216" height="44" className={styles.mLine} />
          <path d="M68 144 h120 M204 144 h48" className={styles.mThin} />
          <circle cx="252" cy="144" r="5" className={styles.mFill} />
        </svg>
      );
    case 4: /* Audiobook Generator: book with voice waveform */
      return (
        <svg {...common}>
          <path d="M160 52 C132 36 92 34 58 44 V158 C92 148 132 150 160 166 C188 150 228 148 262 158 V44 C228 34 188 36 160 52 Z" className={styles.mLine} />
          <path d="M160 52 V166" className={styles.mThin} />
          {[76, 92, 108, 124, 140].map((x, i) => (
            <line key={x} x1={x} y1={100 - [14, 26, 34, 22, 12][i]} x2={x} y2={100 + [14, 26, 34, 22, 12][i]} className={styles.mLine} />
          ))}
          {[180, 196, 212, 228, 244].map((x, i) => (
            <line key={x} x1={x} y1={100 - [12, 22, 34, 26, 14][i]} x2={x} y2={100 + [12, 22, 34, 26, 14][i]} className={styles.mLine} />
          ))}
        </svg>
      );
    case 5: /* Smart Autofill: form fields with a fill path */
      return (
        <svg {...common}>
          <rect x="86" y="26" width="148" height="148" className={styles.mLine} />
          {[52, 84, 116].map((y) => (
            <g key={y}>
              <rect x="104" y={y} width="112" height="20" className={styles.mThin} />
            </g>
          ))}
          <path d="M112 62 h64 M112 94 h88 M112 126 h48" className={styles.mLine} />
          <path d="M40 160 C90 120 60 70 104 62 M280 40 C230 80 262 118 216 126" className={styles.mThin} />
          <path d="M96 52 l10 8 -12 4 M224 116 l-2 14 -10 -8" className={styles.mLine} />
          <rect x="104" y="146" width="112" height="16" className={styles.mFill} />
        </svg>
      );
    case 6: /* Icon Ether: scattered particles in a frame */
      return (
        <svg {...common}>
          <rect x="44" y="30" width="232" height="140" className={styles.mThin} />
          {[[84, 66], [140, 48], [206, 74], [252, 52], [108, 124], [176, 108], [238, 138], [70, 148], [150, 152]].map(([x, y], i) => (
            <g key={`${x}-${y}`}>
              {i % 3 === 0 ? (
                <circle cx={x} cy={y} r="11" className={styles.mLine} />
              ) : i % 3 === 1 ? (
                <rect x={x - 10} y={y - 10} width="20" height="20" className={styles.mLine} />
              ) : (
                <path d={`M${x} ${y - 13} L${x + 9} ${y} L${x} ${y + 13} L${x - 9} ${y} Z`} className={styles.mFill} />
              )}
              <circle cx={x} cy={y} r="2.5" className={styles.mFill} />
            </g>
          ))}
          <path d="M84 66 C140 100 180 70 238 138 M108 124 C150 90 206 110 252 52" className={styles.mThin} />
        </svg>
      );
    default: /* Bord: film frames for a watch list */
      return (
        <svg {...common}>
          {[36, 124, 212].map((x, i) => (
            <g key={x}>
              <rect x={x} y="44" width="72" height="112" className={styles.mLine} />
              <path d={`M${x} 66 h72 M${x} 134 h72`} className={styles.mThin} />
              {[56, 76, 96, 116].map((y) => (
                <g key={y}>
                  <rect x={x + 6} y={y} width="8" height="10" className={styles.mThin} />
                  <rect x={x + 58} y={y} width="8" height="10" className={styles.mThin} />
                </g>
              ))}
              {i === 1 ? (
                <path d={`M${x + 28} 86 l22 14 -22 14 Z`} className={styles.mFill} />
              ) : (
                <circle cx={x + 36} cy="100" r="13" className={styles.mLine} />
              )}
            </g>
          ))}
        </svg>
      );
  }
}

function FanCrest() {
  const blades = Array.from({ length: 9 }, (_, i) => -64 + i * 16);
  return (
    <svg className={styles.fan} viewBox="0 0 240 110" aria-hidden="true">
      {blades.map((angle) => (
        <path
          key={angle}
          d={`M120 104 L${120 + 92 * Math.sin((angle * Math.PI) / 180)} ${104 - 92 * Math.cos((angle * Math.PI) / 180)}`}
          className={styles.ray}
        />
      ))}
      {[46, 70, 94].map((r) => (
        <path key={r} d={`M ${120 - r} 104 A ${r} ${r} 0 0 1 ${120 + r} 104`} className={styles.arc} />
      ))}
      <path d="M104 104 A16 16 0 0 1 136 104 Z" className={styles.sunDisc} />
    </svg>
  );
}

const biography = [
  { heading: "In the first person", text: ABOUT.CONTENT1 },
  { heading: "From the programme notes", text: ABOUT.CONTENT2 },
  { heading: "In the first person, continued", text: ABOUT.CONTENT3 },
];

export function Style27() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 27: Art Deco Theatre Poster`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Limelight&family=Jost:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <div className={styles.sheet}>
          <div className={styles.frameOuter}>
            <div className={styles.frameInner}>
              <p className={styles.billingStrip}>
                <span>Portfolio Playbill</span>
                <span aria-hidden="true" className={styles.diamond} />
                <span>Design Style 27</span>
                <span aria-hidden="true" className={styles.diamond} />
                <span>
                  {PRODUCTS.length} Acts · {LANDING.KEYWORDS.length} Qualities ·{" "}
                  {TECHSTACK.ICONS.length} Credits
                </span>
              </p>

              <header className={styles.hero}>
                <ChevronBand />
                <Ornament label="Presenting" />
                <div className={styles.sunburstWrap}>
                  <Sunburst />
                </div>
                <h1 className={styles.name} aria-label={LANDING.NAME}>
                  <span>Adele</span>
                  <span>Beitvashahi</span>
                </h1>
                <p className={styles.role}>
                  <span aria-hidden="true" className={styles.roleRule} />
                  {LANDING.ROLE}
                  <span aria-hidden="true" className={styles.roleRule} />
                </p>
                <p className={styles.intro}>
                  {LANDING.CONTENT}{" "}
                  <em>accessible, scalable, beautiful,</em> and never gonna let
                  you down.
                </p>
                <p className={styles.synopsis}>{LANDING.EXTRAS}</p>
                <p className={styles.educationCredit}>
                  Programme credit · {EDUCATION.TITLE} — {EDUCATION.DEGREE}
                </p>
                <nav className={styles.contacts} aria-label="Contact links">
                  {contactLinks.map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer">
                      {label}
                    </a>
                  ))}
                </nav>
                <ChevronBand />
              </header>

              <section className={styles.qualities} aria-labelledby="s27-qualities">
                <Ornament label="Billed in the manner of" />
                <h2 id="s27-qualities" className={styles.visuallyHidden}>
                  Engineering qualities
                </h2>
                <ol className={styles.qualityList}>
                  {LANDING.KEYWORDS.map((keyword, index) => (
                    <li key={keyword}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {keyword}
                    </li>
                  ))}
                </ol>
              </section>

              <section className={styles.acts} aria-labelledby="s27-acts">
                <div className={styles.sectionHead}>
                  <FanCrest />
                  <Ornament label="The Programme" />
                  <h2 id="s27-acts" className={styles.sectionTitle}>
                    Eight Acts of Software
                  </h2>
                  <p className={styles.sectionNote}>
                    Each act is a real project. The billing is the design; the
                    work is the work.
                  </p>
                </div>

                {PRODUCTS.map((product, index) => {
                  const thumbnail =
                    "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
                  return (
                    <article
                      key={product.TITLE}
                      className={`${styles.act} ${index % 2 ? styles.actFlip : ""}`}>
                      <div className={styles.actHead}>
                        <p className={styles.actNumber}>
                          Act {roman[index]}
                        </p>
                        <h3 className={styles.actTitle}>{product.TITLE}</h3>
                        <p className={styles.actMeta}>
                          {product.STACK.length} company credits
                        </p>
                      </div>
                      <div className={styles.actBody}>
                        <figure className={styles.figure}>
                          <div className={styles.figureFrame}>
                            {thumbnail ? (
                              <img
                                src={thumbnail}
                                alt={`${product.TITLE} preview`}
                                loading="lazy"
                              />
                            ) : (
                              <Motif index={index} />
                            )}
                          </div>
                          <figcaption>
                            {thumbnail ? (
                              <>
                                <Motif index={index} />
                                <span>
                                  {product.TITLE}, pictured above; drawn motif
                                  beneath.
                                </span>
                              </>
                            ) : (
                              <span>
                                {product.TITLE}, drawn motif. No photograph on
                                file for this act.
                              </span>
                            )}
                          </figcaption>
                        </figure>
                        <div className={styles.actCopy}>
                          {product.CONTENT.map((paragraph) => (
                            <p key={paragraph} className={styles.actText}>
                              {paragraph}
                            </p>
                          ))}
                          <p className={styles.creditLabel}>
                            Company for this act
                          </p>
                          <ul
                            className={styles.creditList}
                            aria-label={`${product.TITLE} technology stack`}>
                            {product.STACK.map((tech) => (
                              <li key={tech}>{prettyTechName(tech)}</li>
                            ))}
                          </ul>
                          <div className={styles.actLinks}>
                            {product.LINKS.LINK ? (
                              <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                                Attend the live work
                              </a>
                            ) : null}
                            {product.LINKS.CODE ? (
                              <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                                Read the source
                              </a>
                            ) : null}
                            {product.LINKS.VIDEO ? (
                              <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                                Watch the motion picture
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </section>

              <section className={styles.biography} aria-labelledby="s27-bio">
                <div className={styles.sectionHead}>
                  <Ornament label="Programme Biography" />
                  <h2 id="s27-bio" className={styles.sectionTitle}>
                    About the Headline Act
                  </h2>
                </div>
                <div className={styles.bioColumns}>
                  {biography.map((entry) => (
                    <article key={entry.heading} className={styles.bioColumn}>
                      <h3 className={styles.bioHeading}>{entry.heading}</h3>
                      {entry.text.split("\n\n").map((paragraph) => (
                        <p key={paragraph} className={styles.bioText}>
                          {paragraph}
                        </p>
                      ))}
                    </article>
                  ))}
                </div>
                <p className={styles.educationCredit}>
                  Education · {EDUCATION.TITLE} — {EDUCATION.DEGREE}
                </p>
              </section>

              <section className={styles.credits} aria-labelledby="s27-credits">
                <div className={styles.sectionHead}>
                  <FanCrest />
                  <Ornament label="Orchestra and Company" />
                  <h2 id="s27-credits" className={styles.sectionTitle}>
                    {TECHSTACK.ICONS.length} Credits in the Company
                  </h2>
                  <p className={styles.sectionNote}>
                    The full company, billed in order of appearance.
                  </p>
                </div>
                <ol className={styles.companyList}>
                  {TECHSTACK.ICONS.map((tech, index) => (
                    <li key={tech}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {prettyTechName(tech)}
                    </li>
                  ))}
                </ol>
              </section>

              <section className={styles.matinee} aria-labelledby="s27-matinee">
                <div className={styles.sectionHead}>
                  <Ornament label="Matinee Notes" />
                  <h2 id="s27-matinee" className={styles.sectionTitle}>
                    Notes from the Programme
                  </h2>
                </div>
                <ol className={styles.noteList}>
                  {BLOGPOSTS.map((post, index) => (
                    <li key={post.LINK}>
                      <span className={styles.noteNumber}>
                        Note {roman[index]}
                      </span>
                      <a href={post.LINK} target="_blank" rel="noreferrer">
                        {post.TITLE}
                      </a>
                    </li>
                  ))}
                </ol>
              </section>

              <footer className={styles.curtain}>
                <ChevronBand />
                <Ornament label="Curtain Call" />
                <p className={styles.curtainName}>{LANDING.NAME}</p>
                <p className={styles.curtainRole}>{LANDING.ROLE}</p>
                <nav className={styles.contacts} aria-label="Contact links">
                  {contactLinks.map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer">
                      {label}
                    </a>
                  ))}
                </nav>
                <p className={styles.curtainNote}>
                  End of programme. A portfolio in playbill dress; no theatre,
                  dates, or reviews were invented for the occasion.
                </p>
                <ChevronBand />
              </footer>
            </div>
          </div>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={27} />
    </>
  );
}

export default Style27;
