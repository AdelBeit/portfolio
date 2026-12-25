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
import styles from "../../styles/Style23.module.css";

/* Style 23, Spectrum gradient, Path A.
   Layout A, Horizon, on warm paper. The light is a dawn: first light
   for work that turns ideas into reality. One spectrum sunrise lies
   flat along a crisp edge across the whole width, hottest at its
   source just left of centre, dimmer and cooler toward the sides,
   its near-white core a lens at the source and never a band. Below
   the edge a short dark band carries the dense block of facts. A
   second sunrise, as bright and fading farther, stands whole inside
   the sheet at the foot. Archivo light and regular only, capitals
   for the name, no mono, no bold, type never in the core. */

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
    github: "GitHub",
    yarn: "Yarn",
    npm: "npm",
    react: "React",
    typescript: "TypeScript",
    javascript: "JavaScript",
    express: "Express",
    python: "Python",
    playwright: "Playwright",
    bootstrap: "Bootstrap",
    docker: "Docker",
    git: "Git",
    netlify: "Netlify",
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function ContactList({ label, dark }: { label: string; dark?: boolean }) {
  return (
    <nav
      className={dark ? styles.contactDark : styles.contactRow}
      aria-label={label}
    >
      {contactLinks.map(([name, href]) => (
        <a key={name} href={href} target="_blank" rel="noreferrer">
          {name}
        </a>
      ))}
    </nav>
  );
}

/* Drawn figures for the products without a thumbnail. Ink line only,
   one small warm mark each; the spectrum stays in the two sunrises
   and is never spent as a colour code for the work. */
function ProductFigure({ index, title }: { index: number; title: string }) {
  const thumbnail = (
    PRODUCTS[index].LINKS as { THUMBNAIL?: string }
  ).THUMBNAIL;
  if (thumbnail) {
    return (
      <figure className={styles.figure}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.thumb}
          src={thumbnail}
          alt={`${title} demo thumbnail`}
          loading="lazy"
        />
        <figcaption className={styles.caption}>
          {title}, demo thumbnail
        </figcaption>
      </figure>
    );
  }

  const common = {
    viewBox: "0 0 400 260",
    className: styles.motif,
    "aria-hidden": true,
    focusable: false,
  } as const;
  const accent = "#c94a33";

  let drawing = null;
  if (index === 2) {
    /* Shelter Donation Manager: a roof over a form, one heart. */
    drawing = (
      <svg {...common}>
        <polyline
          points="70,108 200,34 330,108"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect x="104" y="108" width="192" height="118" fill="none" stroke="currentColor" />
        <line x1="128" y1="140" x2="272" y2="140" stroke="currentColor" opacity="0.55" />
        <line x1="128" y1="168" x2="232" y2="168" stroke="currentColor" opacity="0.55" />
        <line x1="128" y1="196" x2="196" y2="196" stroke="currentColor" opacity="0.55" />
        <path
          d="M200 92c-6-12-28-12-28 3 0 12 16 19 28 29 12-10 28-17 28-29 0-15-22-15-28-3z"
          fill={accent}
        />
      </svg>
    );
  } else if (index === 3) {
    /* Scrabble Buddy: tiles waiting for a word, one tile placed. */
    const tiles = [];
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 7; col += 1) {
        tiles.push(
          <rect
            key={`${row}-${col}`}
            x={52 + col * 44}
            y={42 + row * 46}
            width="36"
            height="38"
            fill={row === 1 && col === 4 ? accent : "none"}
            stroke="currentColor"
            opacity={row === 1 && col === 4 ? 1 : 0.6}
          />
        );
      }
    }
    drawing = <svg {...common}>{tiles}</svg>;
  } else if (index === 4) {
    /* Audiobook Generator: a voice as uneven bars. */
    const heights = [34, 62, 96, 140, 108, 168, 124, 186, 142, 92, 158, 116, 74, 128, 88, 52, 36];
    drawing = (
      <svg {...common}>
        {heights.map((height, i) => (
          <line
            key={i}
            x1={44 + i * 20}
            y1={130 - height / 2}
            x2={44 + i * 20}
            y2={130 + height / 2}
            stroke={i === 7 ? accent : "currentColor"}
            strokeWidth={i === 7 ? 5 : 3}
            opacity={i === 7 ? 1 : 0.7}
          />
        ))}
      </svg>
    );
  } else if (index === 5) {
    /* Smart Autofill: fields, and the cursor that fills them. */
    drawing = (
      <svg {...common}>
        <rect x="72" y="36" width="256" height="188" fill="none" stroke="currentColor" />
        <rect x="96" y="62" width="208" height="30" fill="none" stroke="currentColor" opacity="0.6" />
        <rect x="96" y="108" width="208" height="30" fill="none" stroke="currentColor" opacity="0.6" />
        <rect x="96" y="154" width="128" height="30" fill="none" stroke="currentColor" opacity="0.6" />
        <line x1="108" y1="77" x2="238" y2="77" stroke="currentColor" opacity="0.8" />
        <line x1="108" y1="123" x2="196" y2="123" stroke="currentColor" opacity="0.8" />
        <polygon points="252,168 252,216 266,202 276,224 286,220 276,198 294,198" fill={accent} />
      </svg>
    );
  } else if (index === 6) {
    /* Icon Ether: shapes adrift, none of them touching. */
    drawing = (
      <svg {...common}>
        <circle cx="86" cy="70" r="22" fill="none" stroke="currentColor" />
        <rect x="168" y="42" width="38" height="38" fill="none" stroke="currentColor" opacity="0.7" />
        <polygon points="292,36 322,88 262,88" fill="none" stroke="currentColor" opacity="0.7" />
        <circle cx="132" cy="168" r="13" fill={accent} />
        <polygon points="226,140 252,172 226,204 200,172" fill="none" stroke="currentColor" />
        <rect x="306" y="150" width="30" height="30" fill="none" stroke="currentColor" opacity="0.7" transform="rotate(18 321 165)" />
        <circle cx="64" cy="214" r="9" fill="none" stroke="currentColor" opacity="0.7" />
        <line x1="330" y1="216" x2="362" y2="216" stroke="currentColor" opacity="0.7" />
        <line x1="346" y1="200" x2="346" y2="232" stroke="currentColor" opacity="0.7" />
      </svg>
    );
  } else {
    /* Bord: frames on a list, one marked to watch. */
    drawing = (
      <svg {...common}>
        {[0, 1, 2].map((row) => (
          <g key={row}>
            <rect x="64" y={38 + row * 70} width="104" height="54" fill="none" stroke="currentColor" opacity="0.75" />
            <line x1="192" y1={56 + row * 70} x2="336" y2={56 + row * 70} stroke="currentColor" opacity="0.6" />
            <line x1="192" y1={78 + row * 70} x2="288" y2={78 + row * 70} stroke="currentColor" opacity="0.6" />
          </g>
        ))}
        <polygon points="104,52 104,78 128,65" fill={accent} />
      </svg>
    );
  }

  return (
    <figure className={styles.figure}>
      {drawing}
      <figcaption className={styles.caption}>{title}, drawn</figcaption>
    </figure>
  );
}

const aboutNotes = [
  { label: "In his words", text: ABOUT.CONTENT1 },
  { label: "Working with others", text: ABOUT.CONTENT2 },
  { label: "Outside the work", text: ABOUT.CONTENT3 },
];

export default function Style23() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  return (
    <div className={styles.page}>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 23: Spectrum gradient`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.main}>
        {/* First light. The name stands in the outer fade; the core
            stays below it, at the source, untouched by type. */}
        <header className={styles.hero}>
          <div className={styles.heroField}>
          <div className={styles.sunrise} aria-hidden="true">
            <div className={styles.grain} />
          </div>
          <div className={styles.heroTop}>
            <p className={styles.role}>{LANDING.ROLE}</p>
            <nav className={styles.indexNav} aria-label="On this page">
              <a href="#s23-work">Work</a>
              <a href="#s23-about">About</a>
              <a href="#s23-stack">Stack</a>
              <a href="#s23-writing">Writing</a>
            </nav>
          </div>

          <p className={styles.intro}>
            {LANDING.CONTENT}{" "}
            <span className={styles.keywords}>
              {LANDING.KEYWORDS.join(" · ")}.
            </span>
          </p>

          <h1 className={styles.name} aria-label={LANDING.NAME}>
            <span className={styles.nameFirst} aria-hidden="true">
              {firstName}
            </span>
            <span className={styles.nameRest} aria-hidden="true">
              {restName.join(" ")}
            </span>
          </h1>

          <div className={styles.horizon} aria-hidden="true" />
          </div>

          {/* Below the edge: the dense block, on near-black. */}
          <div className={styles.darkBand}>
            <p className={styles.extras}>{LANDING.EXTRAS}</p>
            <div className={styles.factColumn}>
              <p className={styles.factLine}>
                {PRODUCTS.length} products · {TECHSTACK.ICONS.length} tools
                · {LANDING.KEYWORDS.length} words for the work
              </p>
              <p className={styles.factLine}>
                {EDUCATION.TITLE}
                <br />
                {EDUCATION.DEGREE}
              </p>
              <ContactList label="Contact links" dark />
            </div>
          </div>
        </header>

        <section
          id="s23-work"
          className={styles.section}
          aria-labelledby="s23-work-title"
        >
          <div className={styles.sectionHead}>
            <p className={styles.sectionLabel}>Selected work</p>
            <h2 id="s23-work-title" className={styles.sectionTitle}>
              Work
            </h2>
            <p className={styles.sectionCount}>
              {PRODUCTS.length} products, in the order they are kept
            </p>
          </div>

          <div className={styles.products}>
            {PRODUCTS.map((product, index) => (
              <article
                key={product.TITLE}
                className={`${styles.product} ${
                  index % 2 === 1 ? styles.productFlipped : ""
                }`}
              >
                <div className={styles.productText}>
                  <p className={styles.productNumber} aria-hidden="true">
                    {pad(index + 1)}
                  </p>
                  <h3 className={styles.productTitle}>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph} className={styles.body}>
                      {paragraph}
                    </p>
                  ))}
                  <p className={styles.stackLine}>
                    <span className={styles.stackLabel}>Built with </span>
                    {product.STACK.map(prettyTechName).join(" · ")}
                  </p>
                  <p className={styles.productLinks}>
                    {product.LINKS.LINK ? (
                      <a
                        href={product.LINKS.LINK}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live site
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    ) : null}
                    {product.LINKS.CODE ? (
                      <a
                        href={product.LINKS.CODE}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Code
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    ) : null}
                    {product.LINKS.VIDEO ? (
                      <a
                        href={product.LINKS.VIDEO}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Demo video
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    ) : null}
                  </p>
                </div>
                <ProductFigure index={index} title={product.TITLE} />
              </article>
            ))}
          </div>
        </section>

        <section
          id="s23-about"
          className={styles.section}
          aria-labelledby="s23-about-title"
        >
          <div className={`${styles.sectionHead} ${styles.headOffset}`}>
            <p className={styles.sectionLabel}>{ABOUT.TITLE}</p>
            <h2 id="s23-about-title" className={styles.sectionTitle}>
              About
            </h2>
            <p className={styles.sectionCount}>Three notes, printed in full</p>
          </div>

          <div className={styles.aboutColumns}>
            {aboutNotes.map((note) => (
              <div key={note.label} className={styles.aboutColumn}>
                <h3 className={styles.aboutLabel}>{note.label}</h3>
                {paragraphs(note.text).map((paragraph) => (
                  <p key={paragraph} className={styles.body}>
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <p className={styles.educationLine}>
            <span className={styles.stackLabel}>Education </span>
            {EDUCATION.TITLE} — {EDUCATION.DEGREE}
          </p>
        </section>

        <section
          id="s23-stack"
          className={styles.section}
          aria-labelledby="s23-stack-title"
        >
          <div className={styles.sectionHead}>
            <p className={styles.sectionLabel}>The full stack</p>
            <h2 id="s23-stack-title" className={styles.sectionTitle}>
              Stack
            </h2>
            <p className={styles.sectionCount}>
              {TECHSTACK.ICONS.length} tools, named once each
            </p>
          </div>
          <p className={styles.stackAll}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <span key={tech}>
                {index > 0 ? (
                  <span className={styles.stackSep} aria-hidden="true">
                    {" · "}
                  </span>
                ) : null}
                {prettyTechName(tech)}
              </span>
            ))}
          </p>
        </section>

        <section
          id="s23-writing"
          className={styles.section}
          aria-labelledby="s23-writing-title"
        >
          <div className={`${styles.sectionHead} ${styles.headOffset}`}>
            <p className={styles.sectionLabel}>Published notes</p>
            <h2 id="s23-writing-title" className={styles.sectionTitle}>
              Writing
            </h2>
            <p className={styles.sectionCount}>{BLOGPOSTS.length} pieces</p>
          </div>
          <ol className={styles.blogList}>
            {BLOGPOSTS.map((post) => (
              <li key={post.LINK}>
                <a href={post.LINK} target="_blank" rel="noreferrer">
                  {post.TITLE}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* The second sunrise: as bright as the first, fading
            farther, whole inside the sheet. */}
        <footer className={styles.foot}>
          <div className={styles.footField}>
          <div className={styles.sunriseSecond} aria-hidden="true">
            <div className={styles.grain} />
          </div>
          <div className={styles.footText}>
            <p className={styles.footName}>{LANDING.NAME}</p>
            <p className={styles.footRole}>
              {LANDING.ROLE} — {EDUCATION.TITLE}, {EDUCATION.DEGREE}
            </p>
            <ContactList label="Contact links, again" />
          </div>
          <div className={styles.horizon} aria-hidden="true" />
          </div>
          <div className={styles.footBand}>
            <p className={styles.credit}>
              {LANDING.NAME} · {LANDING.ROLE} · Spectrum gradient, style 23
            </p>
          </div>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={23} />
    </div>
  );
}
