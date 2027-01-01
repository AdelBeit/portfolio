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
import styles from "../../styles/Style10.module.css";

/* Style 10: Neo-Swiss.
   A Swiss studio poster system: one off-white sheet on a grey wall, a
   visible twelve-column grid, flush-left grotesk type, black-and-white
   plates, and one hot red-orange spent only on measured colour fields.
   The fields encode true counts from the record: the proportion bar
   under the hero is sized by the real numbers of products, keywords,
   stack entries, contacts, and blog posts, and each project's red
   measure bar is its real stack count against the largest stack. */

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
  VIDEO?: string;
  THUMBNAIL?: string;
  CODE?: string;
  LINK?: string;
};

const productCount = PRODUCTS.length;
const keywordCount = LANDING.KEYWORDS.length;
const stackCount = TECHSTACK.ICONS.length;
const contactCount = contactLinks.length;
const blogCount = BLOGPOSTS.length;
const maxStack = Math.max(...PRODUCTS.map((product) => product.STACK.length));

/* The measured colour field: segment widths are true portfolio counts. */
const proportion = [
  { label: "Products", value: productCount, tone: "red" },
  { label: "Qualities", value: keywordCount, tone: "ink" },
  { label: "Stack entries", value: stackCount, tone: "grey" },
  { label: "Contacts", value: contactCount, tone: "pale" },
  { label: "Blog posts", value: blogCount, tone: "black" },
] as const;
const proportionTotal = proportion.reduce((sum, part) => sum + part.value, 0);

/* Hero plate: a drawn monochrome field. Diagonal architectural planes in
   black, white, and greys under halftone grain, the grainy monochrome
   photograph of the brief translated without a photograph. */
function HeroPlate() {
  return (
    <svg
      className={styles.heroPlateArt}
      viewBox="0 0 480 560"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Drawn monochrome field of diagonal planes with halftone grain">
      <defs>
        <pattern id="s10-halftone" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill="#111110" opacity="0.55" />
        </pattern>
        <pattern id="s10-halftone-fine" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="#f5f3ee" opacity="0.7" />
        </pattern>
        <linearGradient id="s10-grade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3c3c3a" />
          <stop offset="0.55" stopColor="#171716" />
          <stop offset="1" stopColor="#000000" />
        </linearGradient>
      </defs>
      <rect width="480" height="560" fill="url(#s10-grade)" />
      <polygon points="0,560 300,120 480,120 480,560" fill="#262625" />
      <polygon points="0,560 180,300 480,300 480,560" fill="#111110" />
      <polygon points="300,120 480,0 480,120" fill="#8f8f8a" />
      <polygon points="0,0 300,120 0,300" fill="#c9c7c0" />
      <polygon points="0,0 150,0 0,150" fill="#f5f3ee" />
      <rect x="0" y="292" width="480" height="3" fill="#f5f3ee" />
      <rect x="172" y="120" width="3" height="440" fill="#f5f3ee" opacity="0.85" />
      <circle cx="352" cy="196" r="58" fill="#f5f3ee" />
      <circle cx="352" cy="196" r="58" fill="url(#s10-halftone)" />
      <circle cx="352" cy="196" r="30" fill="#111110" />
      <rect width="480" height="560" fill="url(#s10-halftone-fine)" opacity="0.16" />
      <rect x="0" y="452" width="480" height="108" fill="url(#s10-halftone)" opacity="0.35" />
    </svg>
  );
}

/* Drawn black-and-white concrete-art plates for projects with no
   thumbnail on file. Each is drawn for its project; each carries one
   small red element so the hot colour stays measured. */
function DrawnPlate({ index, title }: { index: number; title: string }) {
  const label = `Drawn monochrome plate for ${title}, no thumbnail on file`;
  const common = {
    className: styles.plateArt,
    viewBox: "0 0 400 300",
    role: "img",
    "aria-label": label,
  } as const;

  switch (index) {
    case 0:
      /* Jamroom: instrument bars of unequal height, one red disc. */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#eceae4" />
          {[46, 118, 74, 168, 96, 196, 62, 142, 84, 124].map((h, i) => (
            <rect key={i} x={28 + i * 36} y={252 - h} width="20" height={h} fill={i % 3 === 0 ? "#111110" : "#6d6d68"} />
          ))}
          <rect x="20" y="252" width="360" height="4" fill="#111110" />
          <circle cx="330" cy="58" r="26" fill="#d92e04" />
        </svg>
      );
    case 1:
      /* Shift Calendarizer: a calendar grid, one day marked red. */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#f5f3ee" />
          <rect x="40" y="34" width="320" height="34" fill="#111110" />
          {Array.from({ length: 35 }, (_, i) => {
            const col = i % 7;
            const row = Math.floor(i / 7);
            return (
              <rect
                key={i}
                x={40 + col * 46}
                y={80 + row * 38}
                width="40"
                height="32"
                fill={i === 17 ? "#d92e04" : i % 5 === 0 ? "#b9b7b0" : "#e2e0d9"}
              />
            );
          })}
        </svg>
      );
    case 2:
      /* Shelter Donation Manager: form columns and checkboxes. */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#f5f3ee" />
          <rect x="36" y="30" width="150" height="16" fill="#111110" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <rect x="36" y={70 + row * 48} width="64" height="8" fill="#8f8f8a" />
              <rect x="36" y={86 + row * 48} width="220" height="22" fill="none" stroke="#111110" strokeWidth="3" />
              <rect x="288" y={86 + row * 48} width="22" height="22" fill={row === 1 ? "#d92e04" : "none"} stroke="#111110" strokeWidth="3" />
            </g>
          ))}
          <rect x="36" y="266" width="110" height="14" fill="#111110" />
        </svg>
      );
    case 3:
      /* Scrabble Buddy: a letter-tile grid, one tile red. */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#e8e6df" />
          {Array.from({ length: 48 }, (_, i) => {
            const col = i % 8;
            const row = Math.floor(i / 8);
            const filled = [3, 11, 12, 19, 26, 27, 34, 41].includes(i);
            return (
              <g key={i}>
                <rect
                  x={28 + col * 44}
                  y={24 + row * 44}
                  width="38"
                  height="38"
                  fill={i === 26 ? "#d92e04" : filled ? "#111110" : "#f5f3ee"}
                  stroke="#111110"
                  strokeWidth="2"
                />
                {filled ? (
                  <rect x={40 + col * 44} y={36 + row * 44} width="14" height="14" fill={i === 26 ? "#f5f3ee" : "#f5f3ee"} />
                ) : null}
              </g>
            );
          })}
        </svg>
      );
    case 4:
      /* Audiobook Generator: waveform columns around a centre line. */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#111110" />
          <rect x="16" y="148" width="368" height="3" fill="#f5f3ee" />
          {[30, 64, 110, 52, 148, 88, 176, 70, 128, 44, 158, 96, 60, 138, 82, 116, 50, 92].map((h, i) => (
            <rect
              key={i}
              x={24 + i * 20}
              y={150 - h / 2}
              width="11"
              height={h}
              fill={i === 6 ? "#d92e04" : i % 2 === 0 ? "#f5f3ee" : "#8f8f8a"}
            />
          ))}
        </svg>
      );
    case 5:
      /* Smart Autofill: field rows filled in sequence, red marker. */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#f5f3ee" />
          {[0, 1, 2, 3, 4].map((row) => (
            <g key={row}>
              <rect x="40" y={36 + row * 50} width="320" height="34" fill="none" stroke="#111110" strokeWidth="3" />
              <rect x="48" y={47 + row * 50} width={[210, 150, 260, 110, 190][row]} height="12" fill={row < 3 ? "#111110" : "#b9b7b0"} />
            </g>
          ))}
          <polygon points="316,196 352,232 332,234 344,262 330,268 318,240 300,254" fill="#d92e04" />
        </svg>
      );
    case 6:
      /* Icon Ether: scattered discs of unequal size and tone. */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#eceae4" />
          {[
            [70, 70, 34, "#111110"],
            [150, 48, 16, "#8f8f8a"],
            [238, 84, 44, "#c9c7c0"],
            [330, 56, 20, "#111110"],
            [96, 168, 22, "#6d6d68"],
            [196, 150, 14, "#111110"],
            [300, 176, 36, "#8f8f8a"],
            [58, 248, 18, "#c9c7c0"],
            [168, 238, 40, "#111110"],
            [282, 252, 16, "#6d6d68"],
            [352, 238, 26, "#c9c7c0"],
          ].map(([cx, cy, r, fill], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={fill as string} />
          ))}
          <circle cx="238" cy="84" r="12" fill="#d92e04" />
        </svg>
      );
    default:
      /* Bord: film-frame strips, one frame red. */
      return (
        <svg {...common}>
          <rect width="400" height="300" fill="#111110" />
          {[0, 1].map((strip) => (
            <g key={strip}>
              <rect x="0" y={44 + strip * 118} width="400" height="86" fill="#262625" />
              {[0, 1, 2, 3].map((frame) => (
                <rect
                  key={frame}
                  x={22 + frame * 96}
                  y={58 + strip * 118}
                  width="80"
                  height="58"
                  fill={strip === 0 && frame === 2 ? "#d92e04" : frame % 2 === 0 ? "#c9c7c0" : "#6d6d68"}
                />
              ))}
              {Array.from({ length: 10 }, (_, i) => (
                <rect key={i} x={14 + i * 40} y={50 + strip * 118} width="16" height="8" fill="#f5f3ee" />
              ))}
            </g>
          ))}
        </svg>
      );
  }
}

function SectionHead({
  id,
  number,
  title,
  note,
  offsetClass,
}: {
  id: string;
  number: string;
  title: string;
  note: string;
  offsetClass: string;
}) {
  return (
    <div className={`${styles.sectionHead} ${offsetClass}`}>
      <p className={styles.sectionNumber} aria-hidden="true">
        {number}
      </p>
      <div className={styles.sectionHeadText}>
        <h2 id={id} className={styles.sectionTitle}>
          {title}
        </h2>
        <p className={styles.sectionNote}>{note}</p>
      </div>
    </div>
  );
}

export function Style10() {
  return (
    <div className={styles.page}>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 10: Neo-Swiss`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter+Tight:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.sheet}>
        {/* Register bar and numbered column scale: the grid, printed. */}
        <header className={styles.register}>
          <p className={styles.registerCell}>Style 10</p>
          <p className={styles.registerCell}>Neo-Swiss</p>
          <p className={`${styles.registerCell} ${styles.registerWide}`}>
            {LANDING.NAME} — {LANDING.ROLE}
          </p>
          <p className={styles.registerCell}>
            {productCount} products / {stackCount} tools
          </p>
        </header>
        <div className={styles.columnScale} aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i}>{String(i + 1).padStart(2, "0")}</span>
          ))}
        </div>

        {/* Hero: name and fact on the left eight columns, red record
            field and monochrome plate on the right four. */}
        <section className={styles.hero} aria-label="Introduction">
          <div className={styles.heroMain}>
            <p className={styles.kicker}>
              {LANDING.ROLE} <span className={styles.kickerRule} aria-hidden="true" /> Portfolio
            </p>
            <h1 className={styles.name}>
              <span className={styles.nameLine}>Adele</span>
              <span className={`${styles.nameLine} ${styles.nameLineIndent}`}>
                Beitvashahi
              </span>
            </h1>
            <p className={styles.fact}>
              {productCount} products. {stackCount} tools. {keywordCount}{" "}
              qualities. One engineer.
            </p>
            <div className={styles.heroColumns}>
              <p className={styles.intro}>
                {LANDING.CONTENT} {LANDING.KEYWORDS.slice(0, 3).join(", ")},
                and the rest of the record is set out below.
              </p>
              <p className={styles.extras}>{LANDING.EXTRAS}</p>
            </div>
          </div>

          <div className={styles.heroSide}>
            <div className={styles.recordField}>
              <p className={styles.recordTitle}>Record</p>
              <table className={styles.recordTable}>
                <caption className={styles.visuallyHidden}>
                  Portfolio record in figures
                </caption>
                <tbody>
                  <tr>
                    <th scope="row">Role</th>
                    <td>{LANDING.ROLE}</td>
                  </tr>
                  <tr>
                    <th scope="row">Education</th>
                    <td>
                      {EDUCATION.DEGREE}, {EDUCATION.TITLE}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Products</th>
                    <td>{productCount}</td>
                  </tr>
                  <tr>
                    <th scope="row">Stack entries</th>
                    <td>{stackCount}</td>
                  </tr>
                  <tr>
                    <th scope="row">Qualities</th>
                    <td>{keywordCount}</td>
                  </tr>
                  <tr>
                    <th scope="row">Blog posts</th>
                    <td>{blogCount}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <figure className={styles.heroPlate}>
              <HeroPlate />
              <figcaption className={styles.plateCaption}>
                Plate 10.0 — monochrome field, drawn. No photograph on file.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Measured colour field: widths are true counts. */}
        <section className={styles.measure} aria-label="The portfolio in proportion">
          <div className={styles.measureBar} aria-hidden="true">
            {proportion.map((part) => (
              <span
                key={part.label}
                className={`${styles.measureSegment} ${styles[`tone-${part.tone}`]}`}
                style={{ width: `${(part.value / proportionTotal) * 100}%` }}
              />
            ))}
          </div>
          <ul className={styles.measureLegend}>
            {proportion.map((part, i) => (
              <li key={part.label} className={styles.measureItem}>
                <span
                  className={`${styles.measureSwatch} ${styles[`tone-${part.tone}`]}`}
                  aria-hidden="true"
                />
                <span className={styles.measureIndex}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {part.label} <strong>{part.value}</strong>
              </li>
            ))}
            <li className={styles.measureNote}>
              Field widths are true counts, {proportionTotal} entries in all.
            </li>
          </ul>
        </section>

        {/* Contacts as a ruled index. */}
        <nav className={styles.contacts} aria-label="Contact links">
          {contactLinks.map(([label, href], i) => (
            <a
              key={label}
              className={styles.contactLink}
              href={href}
              target="_blank"
              rel="noreferrer">
              <span className={styles.contactIndex}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={styles.contactLabel}>{label}</span>
              <span className={styles.contactArrow} aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </nav>

        {/* Keywords: the numbered index completing the intro sentence. */}
        <section className={styles.keywords} aria-label="Qualities index">
          <p className={styles.indexHead}>
            Index of qualities — {keywordCount} entries, in the order given
          </p>
          <ol className={styles.keywordGrid}>
            {LANDING.KEYWORDS.map((keyword, i) => (
              <li key={keyword} className={styles.keywordItem}>
                <span className={styles.keywordIndex}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {keyword}
              </li>
            ))}
          </ol>
        </section>

        {/* 01 Work */}
        <section className={styles.section} aria-labelledby="s10-work">
          <SectionHead
            id="s10-work"
            number="01"
            title="Work"
            note={`${productCount} products, plates 10.1 to 10.${productCount}. Black and white plates, one red measure per product.`}
            offsetClass={styles.offsetNone}
          />
          <div className={styles.products}>
            {PRODUCTS.map((product, i) => {
              const links = product.LINKS as ProductLinks;
              const plateNumber = `10.${i + 1}`;
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.product} ${i % 2 === 1 ? styles.productAlt : ""}`}>
                  <p className={styles.productNumeral} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <figure className={styles.productPlate}>
                    {links.THUMBNAIL ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        className={styles.plateImage}
                        src={links.THUMBNAIL}
                        alt={`${product.TITLE} project thumbnail`}
                        loading="lazy"
                      />
                    ) : (
                      <DrawnPlate index={i} title={product.TITLE} />
                    )}
                    <figcaption className={styles.plateCaption}>
                      Plate {plateNumber} —{" "}
                      {links.THUMBNAIL
                        ? "thumbnail, printed black and white"
                        : "drawn plate, no thumbnail on file"}
                    </figcaption>
                  </figure>
                  <div className={styles.productText}>
                    <h3 className={styles.productTitle}>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.productBody}>
                        {paragraph}
                      </p>
                    ))}
                    <div
                      className={styles.stackMeasure}
                      role="img"
                      aria-label={`Stack of ${product.STACK.length} entries, the largest stack is ${maxStack}`}>
                      <span
                        className={styles.stackMeasureFill}
                        style={{
                          width: `${(product.STACK.length / maxStack) * 100}%`,
                        }}
                      />
                    </div>
                    <p className={styles.stackMeasureNote}>
                      Red measure: stack of {product.STACK.length}, against a
                      largest stack of {maxStack}.
                    </p>
                  </div>
                  <div className={styles.productMeta}>
                    <p className={styles.metaHead}>
                      Stack — {product.STACK.length}
                    </p>
                    <ul className={styles.metaStack}>
                      {product.STACK.map((tech) => (
                        <li key={tech}>{prettyTechName(tech)}</li>
                      ))}
                    </ul>
                    <p className={styles.metaHead}>Links</p>
                    <ul className={styles.metaLinks}>
                      {links.LINK ? (
                        <li>
                          <a href={links.LINK} target="_blank" rel="noreferrer">
                            Live <span aria-hidden="true">↗</span>
                          </a>
                        </li>
                      ) : null}
                      {links.CODE ? (
                        <li>
                          <a href={links.CODE} target="_blank" rel="noreferrer">
                            Code <span aria-hidden="true">↗</span>
                          </a>
                        </li>
                      ) : null}
                      {links.VIDEO ? (
                        <li>
                          <a href={links.VIDEO} target="_blank" rel="noreferrer">
                            Video <span aria-hidden="true">↗</span>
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

        {/* 02 About */}
        <section className={styles.section} aria-labelledby="s10-about">
          <SectionHead
            id="s10-about"
            number="02"
            title="About"
            note="Three statements, set as factual columns. The second is written about Adele, the first and third by Adele."
            offsetClass={styles.offsetOne}
          />
          <div className={styles.aboutGrid}>
            {[
              ["2.1", "Statement", ABOUT.CONTENT1],
              ["2.2", "Statement, third person", ABOUT.CONTENT2],
              ["2.3", "Statement", ABOUT.CONTENT3],
            ].map(([number, label, text]) => (
              <article key={number} className={styles.aboutColumn}>
                <p className={styles.aboutHead}>
                  <span className={styles.aboutNumber}>{number}</span> {label}
                </p>
                {paragraphs(text).map((paragraph) => (
                  <p key={paragraph} className={styles.aboutBody}>
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
            <aside className={styles.educationField} aria-label="Education">
              <p className={styles.educationHead}>Education</p>
              <p className={styles.educationDegree}>{EDUCATION.DEGREE}</p>
              <p className={styles.educationSchool}>{EDUCATION.TITLE}</p>
            </aside>
          </div>
        </section>

        {/* 03 Stack */}
        <section className={styles.section} aria-labelledby="s10-stack">
          <SectionHead
            id="s10-stack"
            number="03"
            title="Stack"
            note={`${stackCount} entries, numbered in the order given. Tabulated, not tagged.`}
            offsetClass={styles.offsetTwo}
          />
          <ol className={styles.stackGrid}>
            {TECHSTACK.ICONS.map((tech, i) => (
              <li key={tech} className={styles.stackItem}>
                <span className={styles.stackIndex}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.stackName}>{prettyTechName(tech)}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 04 Index: blog */}
        <section className={styles.section} aria-labelledby="s10-index">
          <SectionHead
            id="s10-index"
            number="04"
            title="Index"
            note={`${blogCount} published entries, in the order given.`}
            offsetClass={styles.offsetOne}
          />
          <ol className={styles.blogList}>
            {BLOGPOSTS.map((post, i) => (
              <li key={post.LINK} className={styles.blogItem}>
                <span className={styles.blogIndex} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.blogTitle}>
                  <a href={post.LINK} target="_blank" rel="noreferrer">
                    {post.TITLE}{" "}
                    <span className={styles.blogArrow} aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </h3>
              </li>
            ))}
          </ol>
        </section>

        {/* Colophon: black field, white type. */}
        <footer className={styles.colophon}>
          <p className={styles.colophonName}>
            {LANDING.NAME} — {LANDING.ROLE}
          </p>
          <p className={styles.colophonNote}>
            Style 10, Neo-Swiss. Set flush left on a twelve-column grid. One
            hot colour, measured against the record: {productCount} products,{" "}
            {keywordCount} qualities, {stackCount} stack entries, {contactCount}{" "}
            contacts, {blogCount} blog posts.
          </p>
          <nav className={styles.colophonLinks} aria-label="Contact links, repeated">
            {contactLinks.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                {label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={10} />
    </div>
  );
}
