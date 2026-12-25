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
import styles from "../../../styles/archive/Style19Archive.module.css";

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
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/* Grid coordinate for the module index: row letter + column number. */
function moduleCoord(index: number) {
  const row = String.fromCharCode(65 + Math.floor(index / 6));
  return `${row}${(index % 6) + 1}`;
}

/* A dimension line: end ticks, hairline, centred measured label. */
function Dimension({ label }: { label: string }) {
  return (
    <div className={styles.dimension} aria-hidden="true">
      <span className={styles.dimTick} />
      <span className={styles.dimLine} />
      <span className={styles.dimLabel}>{label}</span>
      <span className={styles.dimLine} />
      <span className={styles.dimTick} />
    </div>
  );
}

function SectionHead({
  coord,
  title,
  meta,
  id,
}: {
  coord: string;
  title: string;
  meta: string;
  id: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <span className={styles.coordChip} aria-hidden="true">
        {coord}
      </span>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      <span className={styles.sectionMeta}>{meta}</span>
    </div>
  );
}

/* Setting-out geometry for the hero field: compass circles, diagonals,
   centre lines and ticks, all grey line work on the module. */
function ConstructionField() {
  return (
    <svg
      className={styles.constructionSvg}
      viewBox="0 0 480 480"
      role="img"
      aria-label="Drawn construction geometry: compass circles, diagonals and centre lines set out on the grid"
    >
      <g fill="none" stroke="currentColor">
        <circle cx="240" cy="240" r="228" strokeWidth="1.5" />
        <circle cx="240" cy="240" r="160" strokeWidth="1" />
        <circle cx="240" cy="240" r="80" strokeWidth="1" />
        <circle cx="240" cy="240" r="4" fill="currentColor" stroke="none" />
        <line x1="0" y1="240" x2="480" y2="240" strokeWidth="1" />
        <line x1="240" y1="0" x2="240" y2="480" strokeWidth="1" />
        <line x1="12" y1="12" x2="468" y2="468" strokeWidth="1" />
        <line x1="468" y1="12" x2="12" y2="468" strokeWidth="1" />
        <rect x="80" y="80" width="320" height="320" strokeWidth="1.5" />
        <rect x="160" y="160" width="160" height="160" strokeWidth="1" />
        {[80, 160, 240, 320, 400].map((pos) => (
          <g key={pos} strokeWidth="1.5">
            <line x1={pos} y1="0" x2={pos} y2="14" />
            <line x1={pos} y1="466" x2={pos} y2="480" />
            <line x1="0" y1={pos} x2="14" y2={pos} />
            <line x1="466" y1={pos} x2="480" y2={pos} />
          </g>
        ))}
        <path d="M240 12 A228 228 0 0 1 468 240" strokeWidth="3" />
      </g>
    </svg>
  );
}

/* Drawn plan / elevation diagram for projects without a thumbnail.
   Each is grey line work set out on the module, labelled as drawn. */
function PlanDiagram({ index, title }: { index: number; title: string }) {
  const common = {
    className: styles.planSvg,
    viewBox: "0 0 480 360",
    role: "img" as const,
    "aria-label": `Drawn plan diagram for ${title}, no photograph on file`,
  };
  const stroke = { fill: "none", stroke: "currentColor" } as const;

  if (index === 2) {
    /* Shelter Donation Manager: room plan with door swings. */
    return (
      <svg {...common}>
        <g {...stroke}>
          <rect x="40" y="40" width="400" height="280" strokeWidth="3" />
          <line x1="240" y1="40" x2="240" y2="200" strokeWidth="2" />
          <line x1="240" y1="200" x2="440" y2="200" strokeWidth="2" />
          <line x1="40" y1="240" x2="160" y2="240" strokeWidth="2" />
          <path d="M240 200 A60 60 0 0 1 300 260" strokeWidth="1" />
          <path d="M160 240 A50 50 0 0 0 210 290" strokeWidth="1" />
          <rect x="70" y="70" width="120" height="60" strokeWidth="1.5" />
          <rect x="280" y="70" width="120" height="90" strokeWidth="1.5" />
          <circle cx="340" cy="260" r="34" strokeWidth="1.5" />
          <line x1="40" y1="340" x2="440" y2="340" strokeWidth="1" />
          <line x1="40" y1="332" x2="40" y2="348" strokeWidth="1.5" />
          <line x1="440" y1="332" x2="440" y2="348" strokeWidth="1.5" />
        </g>
      </svg>
    );
  }
  if (index === 3) {
    /* Scrabble Buddy: letter-tile grid, one word set out. */
    const word = ["W", "O", "R", "D", "S"];
    return (
      <svg {...common}>
        <g {...stroke}>
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 8 }).map((__, col) => (
              <rect
                key={`${row}-${col}`}
                x={40 + col * 50}
                y={30 + row * 50}
                width="50"
                height="50"
                strokeWidth="1"
              />
            )),
          )}
          {word.map((letter, i) => (
            <g key={letter + i}>
              <rect
                x={90 + i * 50}
                y="130"
                width="50"
                height="50"
                fill="currentColor"
                stroke="none"
                opacity="0.85"
              />
              <text
                x={115 + i * 50}
                y="166"
                textAnchor="middle"
                fontSize="30"
                fill="#f7f7f5"
                stroke="none"
              >
                {letter}
              </text>
            </g>
          ))}
          <circle cx="365" cy="55" r="16" strokeWidth="1.5" />
          <circle cx="65" cy="305" r="16" strokeWidth="1.5" />
        </g>
      </svg>
    );
  }
  if (index === 4) {
    /* Audiobook Generator: waveform elevation on a datum line. */
    const bars = [40, 90, 150, 210, 120, 240, 180, 90, 200, 260, 140, 70, 170, 110, 220, 60];
    return (
      <svg {...common}>
        <g {...stroke}>
          <line x1="20" y1="180" x2="460" y2="180" strokeWidth="1.5" />
          {bars.map((height, i) => (
            <rect
              key={i}
              x={36 + i * 27}
              y={180 - height / 2}
              width="14"
              height={height}
              strokeWidth="1.5"
              fill={i % 4 === 1 ? "currentColor" : "none"}
              opacity={i % 4 === 1 ? 0.75 : 1}
            />
          ))}
          <line x1="20" y1="40" x2="460" y2="40" strokeWidth="1" strokeDasharray="6 6" />
          <line x1="20" y1="320" x2="460" y2="320" strokeWidth="1" strokeDasharray="6 6" />
        </g>
      </svg>
    );
  }
  if (index === 5) {
    /* Smart Autofill: form plan, fields measured and ticked. */
    return (
      <svg {...common}>
        <g {...stroke}>
          <rect x="90" y="30" width="300" height="300" strokeWidth="2.5" />
          {[70, 130, 190].map((y) => (
            <g key={y}>
              <rect x="120" y={y} width="240" height="36" strokeWidth="1.5" />
              <line x1="120" y1={y - 14} x2="200" y2={y - 14} strokeWidth="3" />
              <path
                d={`M372 ${y + 18} l10 10 l18 -22`}
                strokeWidth="2.5"
              />
            </g>
          ))}
          <rect x="120" y="262" width="110" height="40" fill="currentColor" stroke="none" opacity="0.85" />
          <line x1="90" y1="348" x2="390" y2="348" strokeWidth="1" />
        </g>
      </svg>
    );
  }
  if (index === 6) {
    /* Icon Ether: scattered points with setting-out lines. */
    const points: Array<[number, number, number]> = [
      [80, 70, 18], [180, 50, 12], [300, 90, 22], [410, 60, 14],
      [120, 180, 24], [240, 160, 14], [360, 200, 18], [70, 290, 14],
      [200, 280, 20], [330, 310, 12], [430, 270, 20], [150, 120, 10],
    ];
    return (
      <svg {...common}>
        <g {...stroke}>
          <line x1="80" y1="70" x2="300" y2="90" strokeWidth="1" strokeDasharray="5 5" />
          <line x1="120" y1="180" x2="360" y2="200" strokeWidth="1" strokeDasharray="5 5" />
          <line x1="200" y1="280" x2="430" y2="270" strokeWidth="1" strokeDasharray="5 5" />
          <line x1="120" y1="180" x2="200" y2="280" strokeWidth="1" strokeDasharray="5 5" />
          {points.map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} strokeWidth="1.5" />
              <line x1={cx - r - 6} y1={cy} x2={cx + r + 6} y2={cy} strokeWidth="0.75" />
              <line x1={cx} y1={cy - r - 6} x2={cx} y2={cy + r + 6} strokeWidth="0.75" />
            </g>
          ))}
        </g>
      </svg>
    );
  }
  /* Bord: film-frame elevation. */
  return (
    <svg {...common}>
      <g {...stroke}>
        <rect x="30" y="70" width="420" height="220" strokeWidth="2.5" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={55 + i * 140} y="105" width="115" height="150" strokeWidth="1.5" />
            <circle cx={112 + i * 140} cy="155" r="24" strokeWidth="1.5" />
            <path
              d={`M${55 + i * 140} 255 L${95 + i * 140} 205 L${130 + i * 140} 235 L${170 + i * 140} 255`}
              strokeWidth="1.5"
            />
          </g>
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <g key={i}>
            <rect x={48 + i * 42} y="82" width="20" height="12" strokeWidth="1" />
            <rect x={48 + i * 42} y="266" width="20" height="12" strokeWidth="1" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* How each project is set out on the twelve columns: width and offset
   in modules, so the grid visibly cuts the sequence. */
const projectLayout = [
  { width: 12, offset: 0 },
  { width: 10, offset: 1 },
  { width: 11, offset: 0 },
  { width: 9, offset: 2 },
  { width: 12, offset: 0 },
  { width: 10, offset: 2 },
  { width: 11, offset: 1 },
  { width: 12, offset: 0 },
] as const;

export function Style19Archive() {
  const [firstName, surname] = LANDING.NAME.split(" ");
  const aboutPassages = [ABOUT.CONTENT1, ABOUT.CONTENT2, ABOUT.CONTENT3];

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 19: Visible Grid`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className={styles.page}>
        <main className={styles.sheet}>
          {/* Coordinate ruler: the twelve columns, numbered on the trim. */}
          <div className={styles.ruler} aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className={styles.rulerCell}>
                {pad(i + 1)}
              </span>
            ))}
          </div>

          <header className={styles.hero}>
            <div className={styles.titleBlock}>
              <div className={styles.titleCell}>
                <span className={styles.cellLabel}>Sheet</span>
                <span className={styles.cellValue}>19 / Visible grid</span>
              </div>
              <div className={styles.titleCell}>
                <span className={styles.cellLabel}>Subject</span>
                <span className={styles.cellValue}>{LANDING.NAME}</span>
              </div>
              <div className={styles.titleCell}>
                <span className={styles.cellLabel}>Role</span>
                <span className={styles.cellValue}>{LANDING.ROLE}</span>
              </div>
              <div className={styles.titleCell}>
                <span className={styles.cellLabel}>Set out</span>
                <span className={styles.cellValue}>
                  {PRODUCTS.length} projects · {TECHSTACK.ICONS.length} modules ·{" "}
                  {LANDING.KEYWORDS.length} keywords
                </span>
              </div>
            </div>

            {/* The name built across square module cells. */}
            <h1 className={styles.name} aria-label={LANDING.NAME}>
              <span className={styles.nameRow} aria-hidden="true">
                {firstName.split("").map((letter, i) => (
                  <span
                    key={i}
                    className={`${styles.nameCell} ${i === 0 ? styles.nameCellInk : ""} ${
                      i === 3 ? styles.nameCellGrey : ""
                    }`}
                  >
                    {letter}
                  </span>
                ))}
                {Array.from({ length: surname.length - firstName.length }).map((_, i) => (
                  <span
                    key={`empty-${i}`}
                    className={`${styles.nameCell} ${styles.nameCellEmpty} ${
                      i === 2 ? styles.nameCellGrey : ""
                    }`}
                  >
                    <span className={styles.emptyCoord}>{pad(firstName.length + i + 1)}</span>
                  </span>
                ))}
              </span>
              <span className={styles.nameRow} aria-hidden="true">
                {surname.split("").map((letter, i) => (
                  <span
                    key={i}
                    className={`${styles.nameCell} ${
                      i === 4 || i === 8 ? styles.nameCellGrey : ""
                    } ${i === surname.length - 1 ? styles.nameCellInk : ""}`}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            </h1>
            <Dimension label={`${surname.length} modules — name set out on grid`} />

            <div className={styles.heroGrid}>
              <div className={styles.heroText}>
                <p className={styles.role}>{LANDING.ROLE}</p>
                <p className={styles.intro}>{LANDING.CONTENT}…</p>
                <p className={styles.extras}>{LANDING.EXTRAS}</p>
                <p className={styles.educationLine}>
                  <span className={styles.cellLabel}>Education</span>
                  {EDUCATION.TITLE} — {EDUCATION.DEGREE}
                </p>
              </div>
              <figure className={styles.construction}>
                <ConstructionField />
                <figcaption className={styles.caption}>
                  Fig. 19.0 — setting-out geometry. Compass, diagonals and centre
                  lines on the module; the grid is the drawing.
                </figcaption>
              </figure>
            </div>

            <nav className={styles.contactBlock} aria-label="Contact links">
              {contactLinks.map(([label, href], i) => (
                <a
                  key={label}
                  className={styles.contactCell}
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  <span className={styles.cellLabel}>C{pad(i + 1)}</span>
                  <span className={styles.contactLabel}>{label} ↗</span>
                </a>
              ))}
            </nav>
          </header>

          <section className={styles.section} aria-labelledby="s19-keywords">
            <SectionHead
              coord="A"
              id="s19-keywords"
              title="Keywords"
              meta={`${LANDING.KEYWORDS.length} entries · one per module cell`}
            />
            <p className={styles.sectionNote}>
              The intro sentence, completed by the index below: software that is —
            </p>
            <ul className={styles.keywordGrid}>
              {LANDING.KEYWORDS.map((keyword, i) => (
                <li key={keyword} className={styles.keywordCell}>
                  <span className={styles.cellLabel}>A{pad(i + 1)}</span>
                  <span className={styles.keywordWord}>{keyword}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section} aria-labelledby="s19-projects">
            <SectionHead
              coord="B"
              id="s19-projects"
              title="Projects"
              meta={`${PRODUCTS.length} drawings · set out on 12 columns`}
            />
            <div className={styles.projectList}>
              {PRODUCTS.map((product, index) => {
                const layout = projectLayout[index];
                const ref = `B-${pad(index + 1)}`;
                const thumbnail =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
                return (
                  <article
                    key={product.TITLE}
                    className={`${styles.project} ${index % 2 === 1 ? styles.projectFlip : ""}`}
                    style={
                      {
                        "--proj-width": layout.width,
                        "--proj-offset": layout.offset,
                      } as CSSProperties
                    }
                  >
                    <div className={styles.projectHead}>
                      <span className={styles.refChip} aria-hidden="true">
                        {ref}
                      </span>
                      <h3 className={styles.projectTitle}>{product.TITLE}</h3>
                      <span className={styles.projectMeta}>
                        {layout.width} modules wide · offset {layout.offset}
                      </span>
                    </div>
                    <Dimension label={`${layout.width} modules`} />
                    <div className={styles.projectBody}>
                      <figure className={styles.projectFigure}>
                        <div className={styles.figureField}>
                          {thumbnail ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              className={styles.thumbnail}
                              src={thumbnail}
                              alt={`Screenshot of ${product.TITLE}`}
                              loading="lazy"
                            />
                          ) : (
                            <PlanDiagram index={index} title={product.TITLE} />
                          )}
                          <span className={styles.figureOverlay} aria-hidden="true" />
                        </div>
                        <figcaption className={styles.caption}>
                          Fig. {ref} —{" "}
                          {thumbnail
                            ? "photograph greyed, cut by module lines"
                            : "drawn plan diagram, no photograph on file"}
                          .
                        </figcaption>
                      </figure>
                      <div className={styles.projectText}>
                        {product.CONTENT.map((paragraph) => (
                          <p key={paragraph.slice(0, 32)} className={styles.projectPara}>
                            {paragraph}
                          </p>
                        ))}
                        <ul
                          className={styles.stackCells}
                          aria-label={`${product.TITLE} stack`}
                        >
                          {product.STACK.map((tech) => (
                            <li key={tech} className={styles.stackCell}>
                              {prettyTechName(tech)}
                            </li>
                          ))}
                        </ul>
                        <div className={styles.projectLinks}>
                          {product.LINKS.LINK ? (
                            <a
                              className={styles.linkCell}
                              href={product.LINKS.LINK}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <span className={styles.cellLabel}>{ref}.1</span> Live ↗
                            </a>
                          ) : null}
                          {product.LINKS.CODE ? (
                            <a
                              className={styles.linkCell}
                              href={product.LINKS.CODE}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <span className={styles.cellLabel}>{ref}.2</span> Code ↗
                            </a>
                          ) : null}
                          {product.LINKS.VIDEO ? (
                            <a
                              className={styles.linkCell}
                              href={product.LINKS.VIDEO}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <span className={styles.cellLabel}>{ref}.3</span> Video ↗
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="s19-about">
            <SectionHead
              coord="C"
              id="s19-about"
              title={ABOUT.TITLE}
              meta="3 measured cells · printed in full"
            />
            <div className={styles.aboutGrid}>
              {aboutPassages.map((passage, i) => (
                <article key={i} className={styles.aboutCell}>
                  <div className={styles.aboutHead}>
                    <span className={styles.refChip} aria-hidden="true">
                      C-{pad(i + 1)}
                    </span>
                    <span className={styles.projectMeta}>
                      {i === 1 ? "third-person note" : "first-person note"}
                    </span>
                  </div>
                  {passage.split("\n\n").map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className={styles.aboutPara}>
                      {paragraph}
                    </p>
                  ))}
                </article>
              ))}
            </div>
            <Dimension label="3 cells · equal measure" />
            <div className={styles.educationCell}>
              <span className={styles.cellLabel}>Education</span>
              <span className={styles.educationValue}>
                {EDUCATION.TITLE} — {EDUCATION.DEGREE}
              </span>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="s19-stack">
            <SectionHead
              coord="D"
              id="s19-stack"
              title="Module index"
              meta={`${TECHSTACK.ICONS.length} modules · full stack`}
            />
            <ul className={styles.moduleGrid}>
              {TECHSTACK.ICONS.map((tech, i) => (
                <li key={tech} className={styles.moduleCell}>
                  <span className={styles.cellLabel}>{moduleCoord(i)}</span>
                  <span className={styles.moduleName}>{prettyTechName(tech)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section} aria-labelledby="s19-blog">
            <SectionHead
              coord="E"
              id="s19-blog"
              title="Grid references"
              meta={`${BLOGPOSTS.length} published notes`}
            />
            <ul className={styles.blogList}>
              {BLOGPOSTS.map((post, i) => (
                <li key={post.LINK} className={styles.blogRow}>
                  <span className={styles.refChip} aria-hidden="true">
                    E-{pad(i + 1)}
                  </span>
                  <a
                    className={styles.blogLink}
                    href={post.LINK}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {post.TITLE}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <footer className={styles.colophon}>
            <Dimension label="End of sheet 19" />
            <div className={styles.colophonGrid}>
              <div className={styles.titleCell}>
                <span className={styles.cellLabel}>Subject</span>
                <span className={styles.cellValue}>{LANDING.NAME}</span>
              </div>
              <div className={styles.titleCell}>
                <span className={styles.cellLabel}>Role</span>
                <span className={styles.cellValue}>{LANDING.ROLE}</span>
              </div>
              <nav className={styles.colophonLinks} aria-label="Contact links">
                {contactLinks.map(([label, href]) => (
                  <a
                    key={label}
                    className={styles.colophonLink}
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                  >
                    {label} ↗
                  </a>
                ))}
              </nav>
            </div>
          </footer>
        </main>

        <FavoritesFooter />
        <StylePager currentStyle={19} archive />
      </div>
    </>
  );
}
