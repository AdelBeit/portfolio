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
import styles from "../../../styles/archive/Style09Archive.module.css";

/* Style 09: Soft focus.
   One nature photograph thrown out of focus until it is the colour of the
   sheet, translated without stock photos: the blurred meadow, sky, and
   water are drawn in code (layered colour fields, bokeh discs, hairline
   focus contours, film grain), and the whole portfolio is held sharp on
   frosted specimen windows laid over the blur. */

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
    playwright: "Playwright",
  };

  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

type ProductLinks = {
  LINK?: string;
  CODE?: string;
  VIDEO?: string;
  THUMBNAIL?: string;
};

/* The small centred mark: a focus reticle, the one sharp instrument
   repeated at each caption moment. */
function Reticle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false">
      <circle cx="24" cy="24" r="15" fill="none" strokeWidth="1" />
      <circle cx="24" cy="24" r="2.4" fill="currentColor" stroke="none" />
      <path
        d="M24 2v9M24 37v9M2 24h9M37 24h9"
        fill="none"
        strokeWidth="1"
      />
      <path
        d="M13.4 13.4l4.2 4.2M34.6 13.4l-4.2 4.2M13.4 34.6l4.2-4.2M34.6 34.6l-4.2-4.2"
        fill="none"
        strokeWidth="1"
        opacity="0.55"
      />
    </svg>
  );
}

/* Out-of-focus discs at several depths, clipped inside each ground. */
function Bokeh() {
  return (
    <div className={styles.bokeh} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}

/* Hairline contour system: concentric focus ellipses, offset the way a
   lens breathes. Decorative; the field carries no information. */
function Contours({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      {[70, 130, 200, 280, 370, 470, 580].map((r, i) => (
        <ellipse
          key={r}
          cx={600 + i * 14}
          cy={330 - i * 9}
          rx={r * 1.55}
          ry={r}
          fill="none"
          strokeWidth="1"
        />
      ))}
      <path d="M0 470 C 260 430, 420 505, 640 472 S 1040 428, 1200 466" fill="none" strokeWidth="1" />
      <path d="M0 520 C 300 482, 470 552, 700 518 S 1060 480, 1200 514" fill="none" strokeWidth="1" />
      <path d="M0 575 C 320 540, 520 606, 760 570 S 1080 538, 1200 566" fill="none" strokeWidth="1" />
    </svg>
  );
}

function SectionHead({
  caption,
  title,
  note,
  id,
}: {
  caption: string;
  title: string;
  note: string;
  id: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <Reticle className={styles.headMark} />
      <p className={styles.headCaption}>{caption}</p>
      <h2 id={id} className={styles.headTitle}>
        {title}
      </h2>
      <p className={styles.headNote}>{note}</p>
    </div>
  );
}

/* Sharp drawn specimens for the projects with no thumbnail on file.
   Fine ink line on pale glass: the one thing in focus in its window. */
function ProjectMotif({ index, title }: { index: number; title: string }) {
  const common = {
    viewBox: "0 0 400 300",
    role: "img" as const,
    "aria-label": `Drawn specimen for ${title}, no thumbnail on file`,
    className: styles.motif,
  };

  if (index === 2) {
    /* Shelter Donation Manager: roof, walls, heart, ledger lines. */
    return (
      <svg {...common}>
        <circle cx="322" cy="58" r="26" className={styles.motifSoft} />
        <path d="M62 138 L200 52 L338 138" className={styles.motifLine} />
        <path d="M88 124 L200 56 L312 124" className={styles.motifFaint} />
        <path d="M96 132 V252 M304 132 V252 M72 252 H328" className={styles.motifLine} />
        <path
          d="M200 208 c-30-24-46-38-46-56 0-13 10-22 22-22 10 0 19 6 24 15 5-9 14-15 24-15 12 0 22 9 22 22 0 18-16 32-46 56Z"
          className={styles.motifAccent}
        />
        <path d="M118 168 h34 M118 188 h34 M118 208 h26 M248 168 h34 M248 188 h34 M248 208 h26" className={styles.motifFaint} />
        <path d="M52 268 h296 M84 282 h232" className={styles.motifFaint} />
      </svg>
    );
  }

  if (index === 3) {
    /* Scrabble Buddy: letter tiles on a board grid. */
    const tiles: Array<[number, number, string, string]> = [
      [86, 84, "S", "1"],
      [140, 84, "C", "3"],
      [194, 84, "R", "1"],
      [248, 84, "A", "1"],
      [113, 138, "B", "3"],
      [167, 138, "B", "3"],
      [221, 138, "L", "1"],
      [275, 138, "E", "1"],
      [167, 192, "★", ""],
    ];
    return (
      <svg {...common}>
        {[64, 118, 172, 226].map((y) => (
          <path key={y} d={`M52 ${y} H348`} className={styles.motifFaint} />
        ))}
        {[52, 106, 160, 214, 268, 322].map((x) => (
          <path key={x} d={`M${x} 56 V248`} className={styles.motifFaint} />
        ))}
        {tiles.map(([x, y, letter, points]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="46" height="46" rx="5" className={styles.motifTile} />
            <text x={x + 23} y={y + 31} textAnchor="middle" className={styles.motifLetter}>
              {letter}
            </text>
            {points ? (
              <text x={x + 38} y={y + 41} textAnchor="middle" className={styles.motifPoints}>
                {points}
              </text>
            ) : null}
          </g>
        ))}
        <path d="M52 268 h296" className={styles.motifFaint} />
      </svg>
    );
  }

  if (index === 4) {
    /* Audiobook Generator: open book under a soundwave. */
    const bars = [26, 48, 72, 96, 64, 110, 84, 52, 92, 70, 40, 58];
    return (
      <svg {...common}>
        {bars.map((h, i) => (
          <path
            key={i}
            d={`M${92 + i * 20} ${104 - h / 2} V${104 + h / 2}`}
            className={i % 3 === 1 ? styles.motifAccentLine : styles.motifLine}
          />
        ))}
        <circle cx="200" cy="104" r="17" className={styles.motifTile} />
        <path d="M195 94 L212 104 L195 114 Z" className={styles.motifAccent} />
        <path
          d="M200 196 C 168 178, 118 172, 74 182 V262 C 118 252, 168 258, 200 276 C 232 258, 282 252, 326 262 V182 C 282 172, 232 178, 200 196 Z"
          className={styles.motifLine}
        />
        <path d="M200 196 V276" className={styles.motifFaint} />
        <path d="M92 202 c28-6 58-4 88 8 M92 222 c28-6 58-4 88 8 M220 210 c30-12 60-14 88-8 M220 230 c30-12 60-14 88-8" className={styles.motifFaint} />
      </svg>
    );
  }

  if (index === 5) {
    /* Smart Autofill: form fields, checkmarks, cursor. */
    return (
      <svg {...common}>
        <rect x="82" y="40" width="236" height="220" rx="8" className={styles.motifLine} />
        <path d="M82 76 H318" className={styles.motifFaint} />
        <circle cx="104" cy="58" r="5" className={styles.motifAccent} />
        <circle cx="126" cy="58" r="5" className={styles.motifSoft} />
        <circle cx="148" cy="58" r="5" className={styles.motifSoft} />
        {[98, 140, 182].map((y, i) => (
          <g key={y}>
            <rect x="106" y={y} width="158" height="28" rx="5" className={styles.motifTile} />
            <path
              d={`M118 ${y + 14} h${86 - i * 18}`}
              className={styles.motifFaint}
            />
            <path
              d={`M278 ${y + 15} l7 7 l13-15`}
              className={styles.motifAccentLine}
            />
          </g>
        ))}
        <path
          d="M238 196 L238 252 L254 238 L264 262 L276 256 L266 233 L288 233 Z"
          className={styles.motifAccent}
        />
      </svg>
    );
  }

  if (index === 6) {
    /* Icon Ether: particles on dashed orbits around a code mark. */
    return (
      <svg {...common}>
        <ellipse cx="200" cy="150" rx="140" ry="92" className={styles.motifOrbit} />
        <ellipse cx="200" cy="150" rx="96" ry="62" className={styles.motifOrbit} />
        <ellipse cx="200" cy="150" rx="52" ry="34" className={styles.motifOrbit} />
        <path d="M178 128 L152 150 L178 172 M222 128 L248 150 L222 172" className={styles.motifLine} />
        <circle cx="196" cy="164" r="3.5" className={styles.motifAccent} />
        <circle cx="66" cy="118" r="11" className={styles.motifTile} />
        <rect x="318" y="86" width="22" height="22" rx="4" className={styles.motifTile} />
        <path d="M112 228 l13-24 l13 24 Z" className={styles.motifTile} />
        <path
          d="M292 206 l4.5 10 11 1.2 -8.2 7.4 2.4 10.8 -9.7-5.6 -9.7 5.6 2.4-10.8 -8.2-7.4 11-1.2 Z"
          className={styles.motifAccent}
        />
        <circle cx="140" cy="66" r="6" className={styles.motifSoft} />
        <circle cx="262" cy="238" r="7" className={styles.motifSoft} />
        <path d="M84 176 h18 M93 167 v18 M306 156 h16 M314 148 v16" className={styles.motifFaint} />
      </svg>
    );
  }

  /* Bord: film frames, clapper, play mark, rating stars. */
  return (
    <svg {...common}>
      <rect x="56" y="66" width="288" height="150" rx="8" className={styles.motifLine} />
      {[92, 164, 236, 308].map((x) => (
        <path key={x} d={`M${x} 66 V216`} className={styles.motifFaint} />
      ))}
      {[84, 118, 152, 186].map((y) => (
        <g key={y}>
          <rect x="64" y={y} width="14" height="18" rx="3" className={styles.motifSoft} />
          <rect x="322" y={y} width="14" height="18" rx="3" className={styles.motifSoft} />
        </g>
      ))}
      <circle cx="200" cy="141" r="34" className={styles.motifTile} />
      <path d="M189 121 L224 141 L189 161 Z" className={styles.motifAccent} />
      <path d="M104 116 l26 18 M104 166 l26-18 M270 116 l26 18 M270 166 l26-18" className={styles.motifFaint} />
      {[158, 186, 214, 242].map((x, i) => (
        <path
          key={x}
          d={`M${x} 238 l4 9 10 1 -7.5 6.5 2.2 9.8 -8.7-5 -8.7 5 2.2-9.8 -7.5-6.5 10-1 Z`}
          className={i < 3 ? styles.motifAccent : styles.motifSoft}
        />
      ))}
    </svg>
  );
}

const groundNames = [
  "dawn meadow",
  "pond light",
  "fern shade",
  "wheat field",
  "morning mist",
  "moss bank",
  "dusk rose",
  "evening water",
];

export function Style09Archive() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  const lastName = restName.join(" ");
  const intro = `${LANDING.CONTENT} ${LANDING.KEYWORDS[0]}, ${LANDING.KEYWORDS[1]}, and ${LANDING.KEYWORDS[2]}.`;

  const transcripts = [
    {
      label: "Transcript I",
      voice: "In his own words",
      text: ABOUT.CONTENT1,
    },
    {
      label: "Transcript II",
      voice: "As others describe him",
      text: ABOUT.CONTENT2,
    },
    {
      label: "Transcript III",
      voice: "In his own words, continued",
      text: ABOUT.CONTENT3,
    },
  ];

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} : Poster Style 9: Soft focus`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* Hero: a blurred dawn field, name floating in the sky band. */}
        <header className={styles.hero}>
          <div className={styles.heroField} aria-hidden="true">
            <div className={styles.heroSky} />
            <div className={styles.heroSun} />
            <div className={styles.heroTreeline} />
            <div className={styles.heroMeadow} />
            <div className={styles.heroWater} />
            <div className={styles.heroLeak} />
            <Contours className={styles.heroContours} />
            <Bokeh />
          </div>

          <div className={styles.heroInner}>
            <Reticle className={styles.heroMark} />
            <p className={styles.heroCaption}>
              Plate 09 · Soft focus · {PRODUCTS.length} specimens ·{" "}
              {LANDING.KEYWORDS.length} qualities · {TECHSTACK.ICONS.length}{" "}
              tools
            </p>
            <h1 className={styles.name} aria-label={LANDING.NAME}>
              <span aria-hidden="true">{firstName}</span>
              <span aria-hidden="true" className={styles.nameSecond}>
                {lastName}
              </span>
            </h1>
            <p className={styles.role}>{LANDING.ROLE}</p>
            <p className={styles.intro}>{intro}</p>

            <div className={styles.captionPanel}>
              <p className={styles.extras}>{LANDING.EXTRAS}</p>
              <div className={styles.captionFacts}>
                <p>
                  <span>Education</span>
                  {EDUCATION.TITLE}
                  <br />
                  {EDUCATION.DEGREE}
                </p>
                <p>
                  <span>The field</span>
                  Meadow, sky, and water drawn in code and thrown out of
                  focus. No photograph was used; the work is the sharp part.
                </p>
              </div>
              <nav className={styles.contacts} aria-label="Contact links">
                <ul>
                  {contactLinks.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} target="_blank" rel="noreferrer">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </header>

        {/* Keyword focus index. */}
        <section
          className={styles.keywordSection}
          aria-labelledby="style9-keywords">
          <div className={styles.keywordPanel}>
            <Reticle className={styles.smallMark} />
            <h2 id="style9-keywords" className={styles.keywordTitle}>
              The qualities, held in focus
            </h2>
            <p className={styles.keywordCaption}>
              All {LANDING.KEYWORDS.length} words from the landing line,
              nothing trimmed.
            </p>
            <ul className={styles.keywords}>
              {LANDING.KEYWORDS.map((keyword) => (
                <li key={keyword}>{keyword}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Projects: frosted specimen windows over shifting grounds. */}
        <section className={styles.work} aria-labelledby="style9-work">
          <SectionHead
            id="style9-work"
            caption={`Specimens 01 to ${String(PRODUCTS.length).padStart(2, "0")} · eight exposures of one landscape`}
            title="Selected work"
            note="Each project is mounted sharp on frosted glass over its own blurred ground, dawn to evening water. Thumbnails are shown as they are; where none is on file, the specimen is drawn in line."
          />

          <div className={styles.specimens}>
            {PRODUCTS.map((product, index) => {
              const links = product.LINKS as ProductLinks;
              const number = String(index + 1).padStart(2, "0");
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.specimen} ${
                    index % 2 === 1 ? styles.specimenAlt : ""
                  } ${styles[`ground${index + 1}`]}`}>
                  <div className={styles.specimenField} aria-hidden="true">
                    <Contours className={styles.specimenContours} />
                    <Bokeh />
                  </div>

                  <figure className={styles.window}>
                    <div className={styles.windowMat}>
                      {links.THUMBNAIL ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={links.THUMBNAIL}
                          alt={`${product.TITLE} project thumbnail`}
                          loading="lazy"
                        />
                      ) : (
                        <ProjectMotif index={index} title={product.TITLE} />
                      )}
                    </div>
                    <figcaption className={styles.windowCaption}>
                      Specimen {number} · {groundNames[index]} ·{" "}
                      {links.THUMBNAIL
                        ? "thumbnail, in focus"
                        : "drawn specimen, no thumbnail on file"}
                    </figcaption>
                  </figure>

                  <div className={styles.specimenPanel}>
                    <p className={styles.specimenLabel}>
                      Specimen {number} of {PRODUCTS.length} ·{" "}
                      {product.STACK.length} tools
                    </p>
                    <h3 className={styles.specimenTitle}>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.specimenText}>
                        {paragraph}
                      </p>
                    ))}

                    <p className={styles.stackLabel}>Built with</p>
                    <ul className={styles.specimenStack}>
                      {product.STACK.map((tech) => (
                        <li key={tech}>{prettyTechName(tech)}</li>
                      ))}
                    </ul>

                    <ul className={styles.specimenLinks}>
                      {links.LINK ? (
                        <li>
                          <a href={links.LINK} target="_blank" rel="noreferrer">
                            <span>Live</span>
                            Visit the project
                          </a>
                        </li>
                      ) : null}
                      {links.CODE ? (
                        <li>
                          <a href={links.CODE} target="_blank" rel="noreferrer">
                            <span>Code</span>
                            Read the source
                          </a>
                        </li>
                      ) : null}
                      {links.VIDEO ? (
                        <li>
                          <a href={links.VIDEO} target="_blank" rel="noreferrer">
                            <span>Video</span>
                            Watch the demo
                          </a>
                        </li>
                      ) : null}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* About: calm glass transcript over dusk water. */}
        <section className={styles.about} aria-labelledby="style9-about">
          <div className={styles.aboutField} aria-hidden="true">
            <Contours className={styles.aboutContours} />
            <Bokeh />
          </div>
          <SectionHead
            id="style9-about"
            caption="Transcript · three sheets on dusk water"
            title="About"
            note="The full about text, printed in order. The middle sheet is written about him rather than by him, and is kept separate so the change of voice stays visible."
          />

          <div className={styles.transcripts}>
            {transcripts.map((sheet, index) => (
              <article
                key={sheet.label}
                className={`${styles.transcript} ${
                  styles[`transcript${index + 1}`]
                }`}>
                <p className={styles.transcriptLabel}>
                  {sheet.label} · {sheet.voice}
                </p>
                {paragraphs(sheet.text).map((paragraph) => (
                  <p key={paragraph} className={styles.transcriptText}>
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
          </div>

          <div className={styles.education}>
            <Reticle className={styles.smallMark} />
            <p className={styles.educationLabel}>Education</p>
            <p className={styles.educationTitle}>{EDUCATION.TITLE}</p>
            <p className={styles.educationDegree}>{EDUCATION.DEGREE}</p>
          </div>
        </section>

        {/* Stack: soft index on one wide frosted panel. */}
        <section className={styles.stackSection} aria-labelledby="style9-stack">
          <SectionHead
            id="style9-stack"
            caption={`Soft index · ${TECHSTACK.ICONS.length} entries`}
            title="Tech stack"
            note="Every tool on file, numbered and held still while the field behind it stays blurred."
          />
          <div className={styles.stackPanel}>
            <ol className={styles.stackIndex}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li key={tech}>
                  <span className={styles.stackNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.stackName}>
                    {prettyTechName(tech)}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Blog: quiet centred captions over an evening field. */}
        <section className={styles.blog} aria-labelledby="style9-blog">
          <div className={styles.blogField} aria-hidden="true">
            <Contours className={styles.blogContours} />
            <Bokeh />
          </div>
          <SectionHead
            id="style9-blog"
            caption="Published notes · quiet captions"
            title="Writing"
            note="Two notes, set the way captions sit under plates: centred, unhurried, and sharp."
          />
          <ul className={styles.blogList}>
            {BLOGPOSTS.map((post, index) => (
              <li key={post.LINK} className={styles.blogItem}>
                <Reticle className={styles.smallMark} />
                <p className={styles.blogCaption}>
                  Published note {String(index + 1).padStart(2, "0")} of{" "}
                  {BLOGPOSTS.length}
                </p>
                <a
                  className={styles.blogTitle}
                  href={post.LINK}
                  target="_blank"
                  rel="noreferrer">
                  {post.TITLE}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Colophon: centred mark, name, contacts. */}
        <footer className={styles.colophon}>
          <Reticle className={styles.colophonMark} />
          <p className={styles.colophonName}>{LANDING.NAME}</p>
          <p className={styles.colophonRole}>
            {LANDING.ROLE} · {EDUCATION.TITLE} · {EDUCATION.DEGREE}
          </p>
          <nav className={styles.colophonContacts} aria-label="Contact links">
            <ul>
              {contactLinks.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className={styles.colophonNote}>
            Style 09, soft focus. The meadow, sky, and water are drawn in
            code and blurred; no stock photograph, no profile photo. The
            portfolio is the part in focus.
          </p>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={9} archive />
    </>
  );
}
