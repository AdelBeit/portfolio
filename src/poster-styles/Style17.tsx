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
import styles from "../../styles/Style17.module.css";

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

function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

const [firstName, ...restName] = LANDING.NAME.split(" ");
const surname = restName.join(" ");
/* One tile per surname letter. The ink flips at every tile and plate edge;
   exactly one cell carries the accent. */
const letterTiles = [
  "tileWhite",
  "tileBlack",
  "tileWhite",
  "tileDots",
  "tileBlack",
  "tileAccent",
  "tileWhite",
  "tileStripes",
  "tileBlack",
  "tileWhite",
  "tileBlack",
] as const;

/* Clean black-and-white programme plates, drawn in code. */
function HeroPlate() {
  return (
    <svg
      className={styles.plateSvg}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <rect width="400" height="300" fill="#0a0a0a" />
      {[150, 122, 94, 66, 38].map((r, i) => (
        <circle
          key={r}
          cx="200"
          cy="150"
          r={r}
          fill="none"
          stroke={i % 2 ? "#0a0a0a" : "#ffffff"}
          strokeWidth="13"
        />
      ))}
      <rect x="0" y="142" width="400" height="16" fill="#ffffff" />
      <rect x="192" y="0" width="16" height="300" fill="#0a0a0a" />
      <circle cx="200" cy="150" r="17" fill="#c8102e" />
    </svg>
  );
}

function EntryPlate({ index }: { index: number }) {
  const common = {
    className: styles.plateSvg,
    viewBox: "0 0 400 300",
    preserveAspectRatio: "xMidYMid slice",
    "aria-hidden": true,
    focusable: false,
  } as const;

  switch (index % 8) {
    case 0: /* Jamroom: sound rings cut by equaliser bars */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#ffffff" />
          {[128, 100, 72, 44].map((r) => (
            <circle key={r} cx="132" cy="150" r={r} fill="none" stroke="#0a0a0a" strokeWidth="10" />
          ))}
          <circle cx="132" cy="150" r="16" fill="#0a0a0a" />
          {[70, 150, 105, 190, 85, 160, 120].map((h, i) => (
            <rect key={i} x={268 + i * 18} y={150 - h / 2} width="10" height={h} fill="#0a0a0a" />
          ))}
        </svg>
      );
    case 1: /* Shift Calendarizer: calendar grid, one day marked */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#0a0a0a" />
          {Array.from({ length: 7 }, (_, c) =>
            Array.from({ length: 5 }, (_, r) => (
              <rect
                key={`${c}-${r}`}
                x={34 + c * 48}
                y={34 + r * 48}
                width="40"
                height="40"
                fill={c === 4 && r === 2 ? "#c8102e" : (c + r) % 3 === 0 ? "#8a8a8a" : "#ffffff"}
              />
            ))
          )}
        </svg>
      );
    case 2: /* Shelter Donation Manager: roof line over form rows */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#ffffff" />
          <path d="M40 118 L200 34 L360 118 L360 140 L200 58 L40 140 Z" fill="#0a0a0a" />
          {[168, 204, 240].map((y, i) => (
            <g key={y}>
              <rect x="84" y={y} width="232" height="24" fill="none" stroke="#0a0a0a" strokeWidth="5" />
              <rect x="96" y={y + 7} width={[150, 96, 188][i]} height="10" fill="#0a0a0a" />
            </g>
          ))}
        </svg>
      );
    case 3: /* Scrabble Buddy: letter tiles on a board grid */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#e8e8e8" />
          {Array.from({ length: 8 }, (_, i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="300" stroke="#0a0a0a" strokeWidth="2" />
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 50} x2="400" y2={i * 50} stroke="#0a0a0a" strokeWidth="2" />
          ))}
          {["W", "O", "R", "D", "S"].map((letter, i) => (
            <g key={letter}>
              <rect x={52 + i * 60} y="122" width="54" height="54" fill={i === 2 ? "#c8102e" : "#0a0a0a"} />
              <text x={79 + i * 60} y="160" textAnchor="middle" fontSize="32" fontWeight="900" fill="#ffffff">
                {letter}
              </text>
            </g>
          ))}
        </svg>
      );
    case 4: /* Audiobook Generator: waveform over book lines */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#0a0a0a" />
          {[46, 92, 140, 78, 168, 110, 58, 132, 88, 150, 66, 100].map((h, i) => (
            <rect key={i} x={38 + i * 28} y={118 - h / 2} width="15" height={h} fill="#ffffff" />
          ))}
          {[216, 242, 268].map((y, i) => (
            <rect key={y} x="38" y={y} width={[324, 268, 196][i]} height="9" fill="#8a8a8a" />
          ))}
        </svg>
      );
    case 5: /* Smart Autofill: form fields and a cursor */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#ffffff" />
          {[44, 104, 164].map((y, i) => (
            <g key={y}>
              <rect x="44" y={y} width="250" height="42" fill="none" stroke="#0a0a0a" strokeWidth="6" />
              <rect x="60" y={y + 15} width={[170, 120, 205][i]} height="12" fill="#0a0a0a" />
            </g>
          ))}
          <rect x="44" y="232" width="130" height="40" fill="#0a0a0a" />
          <path d="M286 196 L286 272 L308 252 L322 284 L338 276 L324 246 L352 246 Z" fill="#c8102e" />
        </svg>
      );
    case 6: /* Icon Ether: scattered hard shapes */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#0a0a0a" />
          <circle cx="86" cy="78" r="34" fill="#ffffff" />
          <rect x="168" y="40" width="66" height="66" fill="#8a8a8a" />
          <path d="M322 36 L366 112 L278 112 Z" fill="#ffffff" />
          <rect x="52" y="168" width="92" height="20" fill="#ffffff" />
          <circle cx="214" cy="206" r="42" fill="none" stroke="#ffffff" strokeWidth="12" />
          <rect x="300" y="176" width="58" height="58" fill="#c8102e" />
          <path d="M70 248 h64 M102 216 v64" stroke="#ffffff" strokeWidth="14" />
        </svg>
      );
    default: /* Bord: film frames in a strip */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#ffffff" />
          <rect x="0" y="62" width="400" height="176" fill="#0a0a0a" />
          {[24, 116, 208, 300].map((x, i) => (
            <g key={x}>
              <rect x={x} y="92" width="76" height="116" fill={i === 1 ? "#8a8a8a" : "#ffffff"} />
              <circle cx={x + 38} cy="138" r="20" fill="#0a0a0a" />
              <rect x={x + 12} y="176" width="52" height="9" fill="#0a0a0a" />
            </g>
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i}>
              <rect x={14 + i * 40} y="72" width="18" height="12" fill="#ffffff" />
              <rect x={14 + i * 40} y="216" width="18" height="12" fill="#ffffff" />
            </g>
          ))}
        </svg>
      );
  }
}

function SectionHead({
  part,
  title,
  count,
}: {
  part: string;
  title: string;
  count: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <p className={styles.sectionPart}>{part}</p>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <p className={styles.sectionCount}>{count}</p>
    </div>
  );
}

export function Style17() {
  const intro = `${LANDING.CONTENT} ${LANDING.KEYWORDS[0]}, ${LANDING.KEYWORDS[1]}, and ${LANDING.KEYWORDS[2]}.`;
  const notes = [ABOUT.CONTENT1, ABOUT.CONTENT2, ABOUT.CONTENT3];
  const runningOrder = [
    ["01", "Programme entries", `${PRODUCTS.length} works`, "#works"],
    ["02", "Programme notes", "About + education", "#notes"],
    ["03", "Lineup index", `${TECHSTACK.ICONS.length} technologies`, "#lineup"],
    ["04", "Schedule", `${BLOGPOSTS.length} entries`, "#schedule"],
  ] as const;

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 17: Editorial Brutalism`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.masthead}>
            <span>Festival programme</span>
            <span>Exhibition sheet</span>
            <span>Style 17 / Editorial brutalism</span>
            <span>
              {PRODUCTS.length} works · {LANDING.KEYWORDS.length} keywords ·{" "}
              {TECHSTACK.ICONS.length} technologies
            </span>
          </div>

          <h1 className={styles.name} aria-label={LANDING.NAME}>
            <span className={styles.firstRow} aria-hidden="true">
              <span className={styles.firstName}>{firstName}</span>
              <span className={styles.heroPlate}>
                <HeroPlate />
              </span>
              <span className={styles.heroCount}>
                {String(PRODUCTS.length).padStart(2, "0")}
                <small>works</small>
              </span>
            </span>
            <span className={styles.surnameRow} aria-hidden="true">
              {surname.split("").map((letter, i) => (
                <span
                  key={i}
                  className={`${styles.letterCell} ${styles[letterTiles[i % letterTiles.length]]}`}>
                  {letter}
                </span>
              ))}
            </span>
          </h1>

          <div className={styles.heroTiles}>
            <div className={`${styles.tile} ${styles.roleTile}`}>
              <p className={styles.tileLabel}>Performer / Role</p>
              <p className={styles.role}>{LANDING.ROLE}</p>
              <p className={styles.roleFact}>
                {EDUCATION.TITLE}
                <br />
                {EDUCATION.DEGREE}
              </p>
            </div>

            <div className={`${styles.tile} ${styles.introTile}`}>
              <p className={styles.tileLabel}>Programme introduction</p>
              <p className={styles.intro}>{intro}</p>
              <p className={styles.extras}>{LANDING.EXTRAS}</p>
            </div>

            <nav className={`${styles.tile} ${styles.contactTile}`} aria-label="Contact links">
              <p className={styles.tileLabel}>Box office / Contact</p>
              <ul className={styles.contactList}>
                {contactLinks.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer">
                      <span>{label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className={styles.keywordBlock}>
            <p className={styles.keywordLabel}>
              Index of qualities — {LANDING.KEYWORDS.length} entries
            </p>
            <ol className={styles.keywordGrid}>
              {LANDING.KEYWORDS.map((keyword, i) => (
                <li key={keyword}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {keyword}
                </li>
              ))}
            </ol>
          </div>

          <nav className={styles.runningOrder} aria-label="Running order">
            {runningOrder.map(([number, title, count, href]) => (
              <a key={number} href={href}>
                <span className={styles.orderNumber}>{number}</span>
                <span className={styles.orderTitle}>{title}</span>
                <span className={styles.orderCount}>{count}</span>
              </a>
            ))}
          </nav>
        </header>

        <section id="works" className={styles.section} aria-label="Programme entries">
          <SectionHead
            part="Part 01"
            title="Programme"
            count={`Entries 01–${String(PRODUCTS.length).padStart(2, "0")}`}
          />
          <div className={styles.entryGrid}>
            {PRODUCTS.map((product, i) => {
              const thumbnail =
                "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
              const wide = i === 0 || i === 3 || i === 6;
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.entry} ${wide ? styles.entryWide : ""}`}>
                  <div
                    className={`${styles.entryNumber} ${
                      i === 4 ? styles.entryNumberAccent : i % 2 ? styles.entryNumberWhite : ""
                    }`}
                    aria-hidden="true">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <small>Entry</small>
                  </div>
                  <figure className={styles.entryPlate}>
                    {thumbnail ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        className={styles.thumbnail}
                        src={thumbnail}
                        alt={`${product.TITLE} thumbnail`}
                        loading="lazy"
                      />
                    ) : (
                      <EntryPlate index={i} />
                    )}
                    <figcaption>
                      Plate {String(i + 1).padStart(2, "0")} —{" "}
                      {thumbnail ? "project still, printed black and white" : "drawn plate"}
                    </figcaption>
                  </figure>
                  <div className={styles.entryBody}>
                    <h3 className={styles.entryTitle}>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.entryText}>
                        {paragraph}
                      </p>
                    ))}
                    <p className={styles.stackLabel}>
                      Lineup — {product.STACK.length}{" "}
                      {product.STACK.length === 1 ? "technology" : "technologies"}
                    </p>
                    <ul className={styles.stackList}>
                      {product.STACK.map((tech) => (
                        <li key={tech}>{prettyTechName(tech)}</li>
                      ))}
                    </ul>
                    <div className={styles.entryLinks}>
                      {product.LINKS.LINK ? (
                        <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                          Live ↗
                        </a>
                      ) : null}
                      {product.LINKS.CODE ? (
                        <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                          Code ↗
                        </a>
                      ) : null}
                      {product.LINKS.VIDEO ? (
                        <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                          Video ↗
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="notes" className={styles.section} aria-label="Programme notes">
          <SectionHead part="Part 02" title="Notes" count="About + education" />
          <div className={styles.notesGrid}>
            {notes.map((note, i) => (
              <article
                key={i}
                className={`${styles.note} ${i === 1 ? styles.noteBlack : ""} ${
                  i === 0 ? styles.noteWide : ""
                }`}>
                <p className={styles.noteLabel}>
                  Programme note {String(i + 1).padStart(2, "0")}
                  {i === 1 ? " — in the third person" : ""}
                </p>
                {paragraphs(note).map((paragraph) => (
                  <p key={paragraph} className={styles.noteText}>
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
            <article className={`${styles.note} ${styles.educationBlock}`}>
              <p className={styles.noteLabel}>Education</p>
              <p className={styles.educationTitle}>{EDUCATION.TITLE}</p>
              <p className={styles.educationDegree}>{EDUCATION.DEGREE}</p>
            </article>
          </div>
        </section>

        <section id="lineup" className={styles.section} aria-label="Lineup index">
          <SectionHead
            part="Part 03"
            title="Lineup"
            count={`${TECHSTACK.ICONS.length} technologies`}
          />
          <ol className={styles.lineupGrid}>
            {TECHSTACK.ICONS.map((tech, i) => (
              <li key={tech}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {prettyTechName(tech)}
              </li>
            ))}
          </ol>
        </section>

        <section id="schedule" className={styles.section} aria-label="Schedule">
          <SectionHead
            part="Part 04"
            title="Schedule"
            count={`${BLOGPOSTS.length} entries`}
          />
          <div className={styles.scheduleHead} aria-hidden="true">
            <span>Slot</span>
            <span>Entry</span>
            <span>Title</span>
            <span>Link</span>
          </div>
          <ul className={styles.scheduleList}>
            {BLOGPOSTS.map((post, i) => (
              <li key={post.LINK} className={styles.scheduleRow}>
                <span className={styles.slot}>{i === 0 ? "Slot A" : "Slot B"}</span>
                <span className={styles.scheduleNumber}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <a
                  className={styles.scheduleTitle}
                  href={post.LINK}
                  target="_blank"
                  rel="noreferrer">
                  {post.TITLE}
                </a>
                <span className={styles.scheduleArrow} aria-hidden="true">
                  ↗
                </span>
              </li>
            ))}
          </ul>
        </section>

        <footer className={styles.colophon}>
          <div className={styles.colophonName}>
            <p className={styles.tileLabel}>End of programme</p>
            <p className={styles.colophonTitle}>{LANDING.NAME}</p>
            <p className={styles.colophonRole}>{LANDING.ROLE}</p>
          </div>
          <nav className={styles.colophonContacts} aria-label="Contact links">
            {contactLinks.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                {label} ↗
              </a>
            ))}
          </nav>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={17} />
    </>
  );
}

export default Style17;
