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
import styles from "../../styles/Style24.module.css";

/* Style 24, Brutalist typography, Path A.
   Layout B, side and foot, on black stock with one cobalt ink.
   The phrase is FULL STACK: STACK turned up the right-hand column,
   FULL across the foot of the opening sheet in the widest cut.
   The move is acted out outside the trade, on a freight stack:
   one cobalt container lifted whole out of a wall of grey ones.
   Every product plate is the same load diagram at small scale:
   one slab per tool in its stack, one slab pulled out in cobalt.
   Heavy compressed grotesk (Roboto Flex at weight 900, the widths
   the look's display face is cut in), JetBrains Mono for every
   small line, Noto Sans JP Black for the gloss. No shadow, no
   tilt, no rounded corner: hard rectangles butt edge to edge. */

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

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function paragraphs(text: string) {
  return text
    .split("\n\n")
    .map((part) => part.trim())
    .filter(Boolean);
}

/* The diagram in the label column: the move again, in line work.
   Five bars in a stack, the middle one pulled out of line. */
function StackDiagram() {
  const bars = [0, 1, 2, 3, 4];
  return (
    <svg
      className={styles.diagramSvg}
      viewBox="0 0 280 200"
      aria-hidden="true"
      focusable="false">
      {bars.map((i) => {
        const pulled = i === 2;
        return (
          <rect
            key={i}
            x={pulled ? 84 : 16}
            y={14 + i * 36}
            width="180"
            height="26"
            fill={pulled ? "#1030d8" : "none"}
            stroke="#100f0e"
            strokeWidth="5"
          />
        );
      })}
      <path
        d="M16 99 H66 M54 86 L68 99 L54 112"
        stroke="#100f0e"
        strokeWidth="6"
        fill="none"
      />
    </svg>
  );
}

/* The main picture: a wall of grey freight containers cut by the
   trim on both sides, one cobalt container lifted whole out of
   the stack on crane cables. Drawn, because this page may use
   thumbnails, type, CSS and inline SVG only. */
function ContainerStack() {
  const greys = ["#2b2a27", "#3c3a35", "#211f1d", "#4a4741", "#33312d"];
  const rows = [0, 1, 2];
  const cols = [-1, 0, 1, 2, 3];
  const boxW = 380;
  const boxH = 150;
  return (
    <svg
      className={styles.stackSvg}
      viewBox="0 0 1600 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <rect width="1600" height="500" fill="#141312" />
      {rows.map((row) =>
        cols.map((col) => {
          const x = col * boxW + (row % 2 ? -70 : 30);
          const y = 36 + row * (boxH + 8);
          const isGap = row === 1 && col === 1;
          if (isGap) return null;
          const fill = greys[(row * 3 + col + 6) % greys.length];
          return (
            <g key={`${row}-${col}`}>
              <rect
                x={x}
                y={y}
                width={boxW - 10}
                height={boxH}
                fill={fill}
                stroke="#0c0b0a"
                strokeWidth="6"
              />
              {Array.from({ length: 9 }, (_, i) => (
                <line
                  key={i}
                  x1={x + 34 + i * 40}
                  y1={y + 12}
                  x2={x + 34 + i * 40}
                  y2={y + boxH - 12}
                  stroke="#0c0b0a"
                  strokeWidth="5"
                  opacity="0.55"
                />
              ))}
              <rect x={x + 14} y={y + 14} width="54" height="20" fill="#eae2d6" opacity="0.75" />
            </g>
          );
        })
      )}
      {/* The gap the cobalt unit came out of, left dark. */}
      <rect x={410} y={194} width={boxW - 10} height={boxH} fill="#0c0b0a" />
      {/* Crane cables and the one coloured thing, whole. */}
      <line x1="700" y1="0" x2="560" y2="128" stroke="#eae2d6" strokeWidth="5" />
      <line x1="700" y1="0" x2="900" y2="128" stroke="#eae2d6" strokeWidth="5" />
      <rect x="520" y="128" width="420" height="150" fill="#1030d8" stroke="#0c0b0a" strokeWidth="7" />
      {Array.from({ length: 10 }, (_, i) => (
        <line
          key={i}
          x1={556 + i * 40}
          y1="142"
          x2={556 + i * 40}
          y2="264"
          stroke="#0c0b0a"
          strokeWidth="5"
          opacity="0.5"
        />
      ))}
      <rect x="536" y="144" width="64" height="22" fill="#eae2d6" />
      <rect x="0" y="486" width="1600" height="14" fill="#0c0b0a" />
    </svg>
  );
}

/* One product plate: its stack as a load diagram, one slab per
   tool, the middle slab pulled out in cobalt and every slab
   named. The stack is also set in words beside the plate. */
function LoadDiagram({ stack, dark }: { stack: string[]; dark: boolean }) {
  const n = stack.length;
  const pulled = Math.floor(n / 2);
  const slabH = Math.min(64, 300 / n);
  const top = (320 - slabH * n) / 2;
  const ink = dark ? "#eae2d6" : "#100f0e";
  return (
    <svg
      className={styles.loadSvg}
      viewBox="0 0 440 320"
      aria-hidden="true"
      focusable="false">
      {stack.map((tech, i) => {
        const isPulled = i === pulled;
        const x = isPulled ? 118 : 18;
        const y = top + i * slabH;
        return (
          <g key={tech}>
            <rect
              x={x}
              y={y + 3}
              width="300"
              height={slabH - 6}
              fill={isPulled ? "#1030d8" : "none"}
              stroke={ink}
              strokeWidth="5"
            />
            <text
              x={x + 16}
              y={y + slabH / 2}
              dominantBaseline="central"
              className={styles.loadLabel}
              fill={isPulled ? "#eae2d6" : ink}>
              {prettyTechName(tech).toUpperCase()}
            </text>
          </g>
        );
      })}
      <path
        d={`M18 ${top + pulled * slabH + slabH / 2} H100 M86 ${top + pulled * slabH + slabH / 2 - 13} L102 ${top + pulled * slabH + slabH / 2} L86 ${top + pulled * slabH + slabH / 2 + 13}`}
        stroke={ink}
        strokeWidth="6"
        fill="none"
      />
    </svg>
  );
}

const aboutTexts = [
  { label: "First person", text: ABOUT.CONTENT1 },
  { label: "Third person", text: ABOUT.CONTENT2 },
  { label: "First person, again", text: ABOUT.CONTENT3 },
];

export default function Style24() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 24: Brutalist Typography`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@600;800&family=Noto+Sans+JP:wght@900&text=%E7%A9%8D%E5%B1%A4&family=Roboto+Flex:opsz,wdth,wght@8..144,25..151,400..1000&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* Opening sheet: layout B. Label cell and name on the left,
            a butted column of cells on the right holding the gloss,
            STACK turned up its length, and the diagram. */}
        <header className={styles.hero}>
          <div className={styles.heroMain}>
            <div className={styles.labelCell}>
              <p className={styles.folio}>
                <span>24 / 34</span>
                <span>Brutalist typography</span>
              </p>
              <p className={styles.tagline}>Every layer carries weight</p>
              <p className={styles.labelFacts}>
                {PRODUCTS.length} products · {TECHSTACK.ICONS.length} tools ·{" "}
                {LANDING.KEYWORDS.length} qualities
              </p>
              <p className={styles.labelFacts}>
                {EDUCATION.TITLE} — {EDUCATION.DEGREE}
              </p>
            </div>

            <h1 className={styles.name}>
              <span>Adele</span>
              <span>Beitvashahi</span>
            </h1>

            <p className={styles.role}>{LANDING.ROLE}</p>
            <p className={styles.intro}>
              {LANDING.CONTENT} {LANDING.KEYWORDS.slice(0, 4).join(", ")} and{" "}
              {LANDING.KEYWORDS[6]}.
            </p>
          </div>

          <div className={styles.sideColumn} aria-hidden="true">
            <div className={styles.glossCell}>
              <span className={styles.gloss} lang="ja">
                積層
              </span>
              <span className={styles.glossWord}>Stack, in layers</span>
            </div>
            <div className={styles.turnedCell}>
              <span className={styles.turnedWord}>Stack</span>
            </div>
            <div className={styles.diagramCell}>
              <StackDiagram />
              <span className={styles.diagramWord}>One unit out of line</span>
            </div>
          </div>
        </header>

        <figure className={styles.pictureBand}>
          <ContainerStack />
          <figcaption className={styles.pictureCaption}>
            The stack, and the one unit lifted out of it. The cobalt
            container is the only coloured thing on the sheet.
          </figcaption>
        </figure>

        {/* FULL across the foot of the opening sheet, widest cut,
            with the correspondence butted against it. */}
        <div className={styles.footSlab}>
          <span className={styles.footWord} aria-hidden="true">
            Full
          </span>
          <nav className={styles.contactBlock} aria-label="Contact links">
            <span className={styles.contactHead}>Correspondence</span>
            {contactLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer">
                {label} ↗
              </a>
            ))}
          </nav>
        </div>

        {/* The intro sentence finishes as a wall of qualities. */}
        <section className={styles.keywords} aria-labelledby="s24-qualities">
          <h2 id="s24-qualities" className={styles.wallHead}>
            Qualities
            <span className={styles.wallGloss}>
              {LANDING.KEYWORDS.length} of them, set wall to wall
            </span>
          </h2>
          <ul className={styles.keywordWall}>
            {LANDING.KEYWORDS.map((keyword, index) => (
              <li
                key={keyword}
                className={index % 6 === 4 ? styles.keywordInk : undefined}>
                {keyword}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.work} aria-labelledby="s24-work">
          <h2 id="s24-work" className={`${styles.sectionWord} ${styles.wordLeft}`}>
            Work
            <span className={styles.sectionGloss}>
              {PRODUCTS.length} products, each plate its stack as a load
              diagram, one layer pulled out
            </span>
          </h2>

          {PRODUCTS.map((product, index) => {
            const thumbnail =
              "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
            const cobaltSlab = product.TITLE === "Smart Autofill";
            const dark = cobaltSlab || index % 2 === 1;
            return (
              <article
                key={product.TITLE}
                className={`${styles.product} ${
                  cobaltSlab
                    ? styles.productCobalt
                    : dark
                      ? styles.productDark
                      : styles.productLight
                } ${index % 2 ? styles.productFlip : ""} ${
                  index === 0 ? styles.productLead : ""
                }`}>
                <div className={styles.productBody}>
                  <p className={styles.productNo}>
                    {pad(index + 1)} / {pad(PRODUCTS.length)}
                    {cobaltSlab ? " — the layer you cannot see" : ""}
                  </p>
                  <h3 className={styles.productTitle}>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph} className={styles.productText}>
                      {paragraph}
                    </p>
                  ))}
                  <p className={styles.productStack}>
                    <span>Stack</span>
                    {product.STACK.map(prettyTechName).join(" · ")}
                  </p>
                  <div className={styles.productLinks}>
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
                <figure className={styles.plate}>
                  <div className={styles.plateStep}>
                    {thumbnail ? (
                      <img
                        src={thumbnail}
                        alt={`${product.TITLE} preview, printed at hard black-and-white contrast`}
                        loading="lazy"
                      />
                    ) : null}
                    <LoadDiagram stack={product.STACK} dark={dark && !cobaltSlab} />
                  </div>
                  <figcaption>
                    {thumbnail
                      ? "Thumbnail at a hard print's contrast, over its load diagram"
                      : `Load diagram: ${product.STACK.length} layers, one pulled out`}
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </section>

        <section className={styles.about} aria-labelledby="s24-about">
          <h2 id="s24-about" className={`${styles.sectionWord} ${styles.wordRight}`}>
            About
            <span className={styles.sectionGloss}>
              {ABOUT.TITLE.toLowerCase()}, in full, three ways
            </span>
          </h2>
          <p className={styles.extras}>{LANDING.EXTRAS}</p>
          <div className={styles.aboutGrid}>
            {aboutTexts.map((entry, index) => (
              <article
                key={entry.label}
                className={`${styles.aboutCell} ${
                  index === 1 ? styles.aboutDark : styles.aboutLight
                }`}>
                <h3>{entry.label}</h3>
                {paragraphs(entry.text).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ))}
          </div>
          <p className={styles.educationSlab}>
            <span>Education</span>
            <strong>{EDUCATION.TITLE}</strong>
            {EDUCATION.DEGREE}
          </p>
        </section>

        <section className={styles.tools} aria-labelledby="s24-tools">
          <h2 id="s24-tools" className={`${styles.sectionWord} ${styles.wordLeft}`}>
            Tools
            <span className={styles.sectionGloss}>
              {TECHSTACK.ICONS.length} on file, manifest order
            </span>
          </h2>
          <ol className={styles.manifest}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech}>
                <span className={styles.manifestNo}>{pad(index + 1)}</span>
                {prettyTechName(tech)}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.writing} aria-labelledby="s24-writing">
          <h2 id="s24-writing" className={`${styles.sectionWord} ${styles.wordRight}`}>
            Writing
            <span className={styles.sectionGloss}>
              {BLOGPOSTS.length} published notes
            </span>
          </h2>
          <ol className={styles.writingList}>
            {BLOGPOSTS.map((post, index) => (
              <li key={post.LINK}>
                <span className={styles.writingNo}>{pad(index + 1)}</span>
                <a href={post.LINK} target="_blank" rel="noreferrer">
                  {post.TITLE} ↗
                </a>
              </li>
            ))}
          </ol>
        </section>

        <footer className={styles.foot}>
          <p className={styles.footName}>{LANDING.NAME}</p>
          <p className={styles.footRole}>
            {LANDING.ROLE} — {EDUCATION.TITLE}, {EDUCATION.DEGREE}
          </p>
          <nav className={styles.footContacts} aria-label="Contact links, again">
            {contactLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer">
                {label} ↗
              </a>
            ))}
          </nav>
          <p className={styles.colophon}>
            Style 24 of 34. Black stock, one cobalt ink, heavy compressed
            capitals and mono. Full stack: every layer carries weight, and
            one unit is always out of line.
          </p>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={24} />
    </>
  );
}
