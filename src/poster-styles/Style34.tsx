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
import styles from "../../styles/Style34.module.css";

/* Style 34, Persian tile and miniature, Path A.
   A courtyard tile wall in daylight, laid in horizontal courses on a
   warm plaster ground. This look has no row in the charles-create-graphics
   catalogue, so no catalogue reference exists and none is claimed; the
   design authority is unreasonable-craft plus polish, recorded in the log.
   Every motif is original geometry drawn for this page: two-square
   eight-point stars, crosses and simple floral sprigs. No artwork is
   copied, no sacred text is used, no calligraphy is used as decoration,
   and no Persian word appears at all. Pattern never sits behind body
   text: pattern tiles carry no words, and every word sits on a plain
   glazed tile. Numbers are true counts from the portfolio data. Where a
   work has no thumbnail, its plate is a ring of floral sprigs, one sprig
   for each tool in that work's stack, and the caption says so. */

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

/* Glaze rotation for the product courses. Colour is decoration on the
   course strip and plate only; text stays on the plain tile. */
const glazes = ["cobalt", "turq", "madder", "saffron", "pistachio", "aubergine"] as const;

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

/* True count: in how many of the eight works a tool appears. */
function useCount(tech: string) {
  const wanted = tech.toLowerCase();
  return PRODUCTS.filter((product) =>
    product.STACK.some((entry) => entry.toLowerCase() === wanted)
  ).length;
}

/* Eight-point star built from two squares, one turned 45 degrees.
   Plain geometry, drawn here, not traced from any tile. */
function Star({
  cx,
  cy,
  r,
  className,
  coreClassName,
}: {
  cx: number;
  cy: number;
  r: number;
  className?: string;
  coreClassName?: string;
}) {
  const s = r * Math.SQRT1_2;
  return (
    <g>
      <rect x={cx - s} y={cy - s} width={s * 2} height={s * 2} className={className} />
      <rect
        x={cx - s}
        y={cy - s}
        width={s * 2}
        height={s * 2}
        transform={`rotate(45 ${cx} ${cy})`}
        className={className}
      />
      <circle cx={cx} cy={cy} r={r * 0.3} className={coreClassName} />
      <circle cx={cx} cy={cy} r={r * 0.12} className={className} />
    </g>
  );
}

/* One original floral sprig: a curved stem, two leaves, a five-petal
   flower. Drawn pointing up from the origin. */
function Sprig({ transform, className }: { transform: string; className?: string }) {
  return (
    <g transform={transform} className={className}>
      <path className={styles.sprigStem} d="M0 0 C 3 -14, -3 -26, 0 -40" />
      <path className={styles.sprigLeaf} d="M0 -14 C -12 -16, -18 -24, -19 -34 C -9 -32, -2 -25, 0 -14 Z" />
      <path className={styles.sprigLeaf} d="M0 -22 C 12 -24, 18 -32, 19 -42 C 9 -40, 2 -33, 0 -22 Z" />
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          className={styles.sprigPetal}
          cx="0"
          cy="-52"
          rx="5.5"
          ry="10"
          transform={`rotate(${angle} 0 -44)`}
        />
      ))}
      <circle cx="0" cy="-44" r="4" className={styles.sprigCore} />
    </g>
  );
}

/* The hero pattern panel: a star-and-cross tessellation in four glazes.
   It carries no text. */
function PatternPanel() {
  const cells: Array<{ x: number; y: number; kind: number }> = [];
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      cells.push({ x: col * 100 + 50, y: row * 100 + 50, kind: (row + col) % 3 });
    }
  }
  return (
    <svg
      className={styles.patternSvg}
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <rect x="0" y="0" width="400" height="400" className={styles.panelGround} />
      {cells.map((cell) => (
        <g key={`${cell.x}-${cell.y}`}>
          <rect
            x={cell.x - 47}
            y={cell.y - 47}
            width="94"
            height="94"
            className={cell.kind === 0 ? styles.panelTileA : cell.kind === 1 ? styles.panelTileB : styles.panelTileC}
          />
          {cell.kind === 2 ? (
            <Sprig transform={`translate(${cell.x} ${cell.y + 34}) scale(0.92)`} />
          ) : (
            <Star
              cx={cell.x}
              cy={cell.y}
              r={34}
              className={cell.kind === 0 ? styles.panelStarA : styles.panelStarB}
              coreClassName={styles.panelCore}
            />
          )}
          <circle cx={cell.x - 47} cy={cell.y - 47} r="4" className={styles.panelDot} />
        </g>
      ))}
    </svg>
  );
}

/* A thin pattern course between sections. Decoration only. */
function PatternCourse() {
  return (
    <div className={styles.course} aria-hidden="true">
      <svg
        className={styles.courseSvg}
        viewBox="0 0 1200 36"
        preserveAspectRatio="xMidYMid slice"
        focusable="false">
        {Array.from({ length: 20 }).map((_, i) => {
          const x = i * 60 + 30;
          return i % 2 === 0 ? (
            <Star
              key={i}
              cx={x}
              cy={18}
              r={15}
              className={styles.courseStar}
              coreClassName={styles.courseCore}
            />
          ) : (
            <g key={i}>
              <rect x={x - 5} y="3" width="10" height="30" className={styles.courseCross} />
              <rect x={x - 15} y="13" width="30" height="10" className={styles.courseCross} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* Plate for a work with no thumbnail: a ring of sprigs around a star,
   one sprig per tool in the stack. The caption states the count. */
function SprigPlate({ count, glaze }: { count: number; glaze: string }) {
  return (
    <svg
      className={`${styles.plateSvg} ${styles[`plate_${glaze}`]}`}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <rect x="0" y="0" width="400" height="300" className={styles.plateGround} />
      <rect x="14" y="14" width="372" height="272" className={styles.plateFrame} />
      <rect x="26" y="26" width="348" height="248" className={styles.plateFrameThin} />
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
        const x = 200 + 118 * Math.cos(angle);
        const y = 150 + 82 * Math.sin(angle);
        const tilt = (angle * 180) / Math.PI + 90;
        return (
          <Sprig
            key={i}
            transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${tilt.toFixed(1)}) scale(0.78)`}
          />
        );
      })}
      <Star cx={200} cy={150} r={46} className={styles.plateStar} coreClassName={styles.plateCore} />
    </svg>
  );
}

function SectionHead({
  id,
  course,
  title,
  note,
}: {
  id: string;
  course: string;
  title: string;
  note: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <p className={styles.sectionCourse}>{course}</p>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      <p className={styles.sectionNote}>{note}</p>
    </div>
  );
}

export function StyleThirtyFour() {
  const introKeywords = LANDING.KEYWORDS.slice(0, 6);
  const aboutPassages = [
    { label: "First tile, in his own words", text: ABOUT.CONTENT1 },
    { label: "Second tile, as others describe him", text: ABOUT.CONTENT2 },
    { label: "Third tile, in his own words again", text: ABOUT.CONTENT3 },
  ];

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME}, Poster Style 34: Persian Tile and Miniature`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700&family=Marcellus&family=Spectral:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <div className={styles.wall}>
          <p className={styles.topCourse}>
            <span>Style 34</span>
            <span className={styles.topDiamond} aria-hidden="true" />
            <span>Persian tile and miniature</span>
            <span className={styles.topDiamond} aria-hidden="true" />
            <span>
              {PRODUCTS.length} works, {LANDING.KEYWORDS.length} qualities,{" "}
              {TECHSTACK.ICONS.length} tools
            </span>
            <span className={styles.topRule}>
              Pattern tiles carry no words. Every word sits on a plain tile.
            </span>
          </p>

          <header className={styles.hero}>
            <div className={styles.heroTile}>
              <p className={styles.kicker}>A portfolio laid in glazed tile</p>
              <h1 className={styles.name}>
                <span>Adele</span>
                <span>Beitvashahi</span>
              </h1>
              <p className={styles.role}>{LANDING.ROLE}</p>
              <p className={styles.intro}>
                {LANDING.CONTENT}{" "}
                <em>
                  {introKeywords.slice(0, -1).join(", ")}, and{" "}
                  {introKeywords[introKeywords.length - 1]}
                </em>
                .
              </p>
              <p className={styles.extras}>{LANDING.EXTRAS}</p>
            </div>
            <figure className={styles.heroPattern}>
              <PatternPanel />
              <figcaption className={styles.heroCaption}>
                Star, cross and sprig, drawn for this wall. Original geometry,
                copied from no tile.
              </figcaption>
            </figure>
          </header>

          <nav className={styles.contacts} aria-label="Contact links">
            {contactLinks.map(([label, href], index) => (
              <a
                key={label}
                className={`${styles.contactTile} ${styles[`contact_${glazes[index % glazes.length]}`]}`}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer">
                {label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>

          <section className={styles.bandSection} aria-labelledby="s34-qualities">
            <h2 id="s34-qualities" className={styles.visuallyHidden}>
              Engineering qualities
            </h2>
            <p className={styles.bandLabel}>
              The inscription course: {LANDING.KEYWORDS.length} qualities, in the
              order given
            </p>
            <p className={styles.band}>
              {LANDING.KEYWORDS.map((keyword, index) => (
                <span key={keyword} className={styles.bandItem}>
                  {index > 0 ? (
                    <span className={styles.bandDiamond} aria-hidden="true" />
                  ) : null}
                  {keyword}
                </span>
              ))}
            </p>
          </section>

          <PatternCourse />

          <section className={styles.section} aria-labelledby="s34-works">
            <SectionHead
              id="s34-works"
              course="Course one"
              title="Eight works, tile by tile"
              note="A screenshot where the data has one. Where it has none, a plate of sprigs, one for each tool in the stack."
            />
            <div className={styles.works}>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
                const glaze = glazes[index % glazes.length];
                return (
                  <article key={product.TITLE} className={styles.work}>
                    <div
                      className={`${styles.workCourse} ${styles[`course_${glaze}`]}`}
                      aria-hidden="true"
                    />
                    <figure className={styles.workFigure}>
                      {thumbnail ? (
                        <img
                          className={styles.workImage}
                          src={thumbnail}
                          alt={`${product.TITLE} preview`}
                          loading="lazy"
                        />
                      ) : (
                        <SprigPlate count={product.STACK.length} glaze={glaze} />
                      )}
                      <figcaption className={styles.workCaption}>
                        {thumbnail
                          ? "The work itself, set into the wall."
                          : `No screenshot on file. Plate of ${product.STACK.length} sprigs, one for each tool below.`}
                      </figcaption>
                    </figure>
                    <div className={styles.workBody}>
                      <p className={styles.workNumber}>
                        Tile {String(index + 1).padStart(2, "0")} of{" "}
                        {String(PRODUCTS.length).padStart(2, "0")}
                      </p>
                      <h3 className={styles.workTitle}>{product.TITLE}</h3>
                      {product.CONTENT.map((paragraph) => (
                        <p key={paragraph} className={styles.workText}>
                          {paragraph}
                        </p>
                      ))}
                      <p className={styles.stackLabel}>
                        Made with {product.STACK.length}{" "}
                        {product.STACK.length === 1 ? "tool" : "tools"}
                      </p>
                      <ul
                        className={styles.stack}
                        aria-label={`${product.TITLE} technology stack`}>
                        {product.STACK.map((tech) => (
                          <li key={tech}>{prettyTechName(tech)}</li>
                        ))}
                      </ul>
                      <div className={styles.workLinks}>
                        {product.LINKS.LINK ? (
                          <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                            Visit it <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                        {product.LINKS.CODE ? (
                          <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                            Read the code <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                        {product.LINKS.VIDEO ? (
                          <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                            Watch the demo <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <PatternCourse />

          <section className={styles.section} aria-labelledby="s34-about">
            <SectionHead
              id="s34-about"
              course="Course two"
              title="About the maker"
              note="Three plain tiles. The corner stars are decoration and sit clear of the words."
            />
            <div className={styles.aboutGrid}>
              {aboutPassages.map((passage) => (
                <article key={passage.label} className={styles.aboutTile}>
                  <svg
                    className={styles.cornerStar}
                    viewBox="0 0 60 60"
                    aria-hidden="true"
                    focusable="false">
                    <Star
                      cx={30}
                      cy={30}
                      r={26}
                      className={styles.cornerStarFill}
                      coreClassName={styles.cornerStarCore}
                    />
                  </svg>
                  <h3 className={styles.aboutLabel}>{passage.label}</h3>
                  {passage.text.split("\n\n").map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className={styles.aboutText}>
                      {paragraph}
                    </p>
                  ))}
                </article>
              ))}
            </div>
            <div className={styles.educationTile}>
              <p className={styles.educationLabel}>Education</p>
              <p className={styles.educationSchool}>{EDUCATION.TITLE}</p>
              <p className={styles.educationDegree}>{EDUCATION.DEGREE}</p>
            </div>
          </section>

          <PatternCourse />

          <section className={styles.section} aria-labelledby="s34-tools">
            <SectionHead
              id="s34-tools"
              course="Course three"
              title="Every tool in the box"
              note={`${TECHSTACK.ICONS.length} tools in the order given. The filled squares count the works above that use each one, out of ${PRODUCTS.length}.`}
            />
            <ol className={styles.toolGrid}>
              {TECHSTACK.ICONS.map((tech) => {
                const uses = useCount(tech);
                return (
                  <li key={tech} className={styles.toolTile}>
                    <span className={styles.toolName}>{prettyTechName(tech)}</span>
                    <span
                      className={styles.toolSquares}
                      role="img"
                      aria-label={
                        uses === 0
                          ? "Used in none of the eight works above"
                          : `Used in ${uses} of the ${PRODUCTS.length} works above`
                      }>
                      {PRODUCTS.map((product, i) => (
                        <span
                          key={product.TITLE}
                          className={`${styles.toolSquare} ${i < uses ? styles.toolSquareFilled : ""}`}
                        />
                      ))}
                    </span>
                    <span className={styles.toolUses}>
                      {uses === 0 ? "in the box" : `${uses} of ${PRODUCTS.length}`}
                    </span>
                  </li>
                );
              })}
            </ol>
          </section>

          <PatternCourse />

          <section className={styles.section} aria-labelledby="s34-notes">
            <SectionHead
              id="s34-notes"
              course="Course four"
              title="Notes left in the grout"
              note="Two pieces of writing, titles in full."
            />
            <div className={styles.notes}>
              {BLOGPOSTS.map((post, index) => (
                <a
                  key={post.LINK}
                  className={`${styles.noteTile} ${index % 2 ? styles.noteTileAlt : ""}`}
                  href={post.LINK}
                  target="_blank"
                  rel="noreferrer">
                  <span className={styles.noteLabel}>
                    Note {String(index + 1).padStart(2, "0")} of{" "}
                    {String(BLOGPOSTS.length).padStart(2, "0")}
                  </span>
                  <span className={styles.noteTitle}>{post.TITLE}</span>
                  <span className={styles.noteRead}>
                    Read it <span aria-hidden="true">↗</span>
                  </span>
                </a>
              ))}
            </div>
          </section>

          <footer className={styles.footerBand}>
            <p className={styles.footerName}>{LANDING.NAME}</p>
            <p className={styles.footerRole}>
              {LANDING.ROLE}, {EDUCATION.TITLE}
            </p>
            <nav className={styles.footerLinks} aria-label="Contact links">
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
            <p className={styles.footerNote}>
              The stars, crosses and sprigs on this wall were drawn for this page.
              No artwork was copied, and no calligraphy is used as decoration.
            </p>
          </footer>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={34} />
    </>
  );
}
