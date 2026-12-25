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
import styles from "../../styles/Style22.module.css";

/* Style 22, Experimental poster, Path A.
   A diary kept in posters, translated to a page: eight product sheets,
   no two sharing a layout (A to H), a ground, or a treatment. One hue
   family (pink to deep red), neutrals, Archivo regular set tight, the
   line of feeling said once and lying on the picture, a credits row
   that never repeats its form. Texture lives inside the pictures only;
   grounds, flat parts and letters stay flat. */

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

/* The subject's own words, verbatim from ABOUT.CONTENT1, said once. */
const FEELING_LINE = "I like turning ideas into reality.";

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
    .split("\n\n")
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

/* Layout, ground and treatment per sheet: no two sheets share any of
   the three, as a set in this look is made. */
const SHEETS = [
  { layout: "A", layoutName: "object on flat", treatment: "mapped into one hue" },
  { layout: "C", layoutName: "whisper", treatment: "blurred, one window sharp" },
  { layout: "F", layoutName: "stacked block", treatment: "cut out" },
  { layout: "B", layoutName: "giant word", treatment: "one-ink screen" },
  { layout: "E", layoutName: "scattered line", treatment: "washed print" },
  { layout: "G", layoutName: "half and half", treatment: "threshold" },
  { layout: "H", layoutName: "cut-out on picture", treatment: "pixelled" },
  { layout: "D", layoutName: "band", treatment: "burned to light" },
] as const;

function Barcode() {
  const bars = [3, 1, 2, 1, 4, 2, 1, 3, 1, 1, 2, 4, 1, 2, 3, 1];
  let x = 0;
  return (
    <svg
      className={styles.barcode}
      viewBox="0 0 64 28"
      aria-hidden="true"
      focusable="false">
      {bars.map((width, index) => {
        const barX = x;
        x += width + 1.6;
        return <rect key={index} x={barX} y="0" width={width} height="28" />;
      })}
    </svg>
  );
}

/* The credits row: No., the copyright, the name, and nothing about the
   subject. Its form changes on every sheet and never repeats. */
function CreditsRow({ variant }: { variant: number }) {
  const cells: [string, string][] = [
    ["No.", "022"],
    ["©", "All rights reserved."],
    ["Name", LANDING.NAME],
  ];
  const order =
    variant % 3 === 0
      ? cells
      : variant % 3 === 1
        ? [cells[2], cells[0]]
        : [cells[1], cells[2]];
  const barred = variant % 2 === 1;
  return (
    <div
      className={`${styles.credits} ${barred ? styles.creditsBarred : ""}`}
      aria-hidden="true">
      {order.map(([label, value]) => (
        <span key={label} className={styles.creditCell}>
          <b>{label}</b>
          <span>{value}</span>
        </span>
      ))}
      {variant === 4 ? <Barcode /> : null}
    </div>
  );
}

function ContactList({ label }: { label: string }) {
  return (
    <nav className={styles.contacts} aria-label={label}>
      {contactLinks.map(([name, href]) => (
        <a
          key={name}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer">
          {name}
          <span aria-hidden="true"> ↗</span>
        </a>
      ))}
    </nav>
  );
}

/* The hero picture: one object close, a cursor cut out of the sheet and
   cropped by the right trim. It does what the line says: a click is
   where an idea becomes a thing. */
function HeroCursor() {
  return (
    <svg
      className={styles.cursor}
      viewBox="0 0 420 560"
      role="img"
      aria-label="A computer cursor, cut out in flat pink and cropped by the edge of the sheet">
      <path
        d="M70 30 L70 430 L168 338 L228 500 L306 468 L246 310 L380 310 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* One drawn picture per sheet without a thumbnail, pushed through that
   sheet's one treatment. Bold flat shapes; the treatment does the work. */
function SheetPicture({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 640 520",
    "aria-hidden": true as const,
    focusable: false as const,
    className: styles.pictureSvg,
  };
  switch (index) {
    case 2: /* Shelter Donation Manager: a roof and a heart, cut out */
      return (
        <svg {...common}>
          <path
            d="M40 300 L320 60 L600 300 L540 300 L320 130 L100 300 Z"
            fill="currentColor"
          />
          <path
            d="M320 470 C180 380 150 300 205 252 C250 214 305 240 320 282 C335 240 390 214 435 252 C490 300 460 380 320 470 Z"
            fill="currentColor"
          />
        </svg>
      );
    case 3: /* Scrabble Buddy: tiles in a one-ink dot screen */
      return (
        <svg {...common}>
          <defs>
            <pattern
              id="s22-screen"
              width="13"
              height="13"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)">
              <circle cx="4" cy="4" r="3.6" fill="currentColor" />
            </pattern>
          </defs>
          {[
            ["S", 70, 60], ["C", 225, 60], ["R", 380, 60],
            ["A", 148, 215], ["B", 303, 215], ["B", 458, 215],
            ["L", 70, 370], ["E", 225, 370], ["?", 380, 370],
          ].map(([letter, x, y]) => (
            <g key={`${letter}-${x}-${y}`}>
              <rect
                x={Number(x)}
                y={Number(y)}
                width="132"
                height="132"
                fill="url(#s22-screen)"
              />
              <text
                x={Number(x) + 66}
                y={Number(y) + 92}
                textAnchor="middle"
                fontSize="76"
                fontWeight="700"
                fill="currentColor">
                {letter}
              </text>
            </g>
          ))}
        </svg>
      );
    case 4: /* Audiobook Generator: a waveform, washed pale */
      return (
        <svg {...common}>
          {[36, 118, 200, 282, 364, 446, 528].map((x, i) => {
            const heights = [150, 300, 440, 240, 400, 200, 320];
            const height = heights[i];
            return (
              <rect
                key={x}
                x={x}
                y={260 - height / 2}
                width="52"
                height={height}
                rx="26"
                fill="currentColor"
                opacity={i === 2 ? 1 : 0.32 + i * 0.07}
              />
            );
          })}
        </svg>
      );
    case 5: /* Smart Autofill: a form at two levels, cursor crossing */
      return (
        <svg {...common}>
          <rect x="90" y="40" width="380" height="440" fill="currentColor" />
          <g className={styles.pictureKnockout}>
            <rect x="132" y="96" width="296" height="42" />
            <rect x="132" y="172" width="296" height="42" />
            <rect x="132" y="248" width="190" height="42" />
            <rect x="132" y="376" width="296" height="56" />
          </g>
          <path
            d="M400 300 L400 492 L462 432 L502 512 L548 492 L508 408 L584 408 Z"
            className={styles.pictureAccent}
          />
        </svg>
      );
    case 6: /* Icon Ether: shapes coming apart into pixels */
      return (
        <svg {...common}>
          {Array.from({ length: 12 }, (_, row) =>
            Array.from({ length: 16 }, (_, col) => {
              const cx = col * 40 + 20;
              const cy = row * 44 + 22;
              const inCircle = (cx - 200) ** 2 + (cy - 190) ** 2 < 130 ** 2;
              const inSquare = cx > 400 && cx < 580 && cy > 60 && cy < 240;
              const inBand = cy > 350 && cy < 470 && (cx + cy) % 160 < 84;
              if (!inCircle && !inSquare && !inBand) return null;
              const fade = ((col * 7 + row * 13) % 5) / 5;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={col * 40 + 3}
                  y={row * 44 + 3}
                  width="34"
                  height="38"
                  fill="currentColor"
                  opacity={0.45 + fade * 0.55}
                />
              );
            })
          )}
        </svg>
      );
    case 7: /* Bord: a film strip burned to light */
      return (
        <svg {...common}>
          <defs>
            <pattern
              id="s22-burn-edge"
              width="16"
              height="16"
              patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="3" fill="currentColor" />
            </pattern>
          </defs>
          <rect x="215" y="-10" width="230" height="540" fill="currentColor" />
          <g className={styles.pictureKnockout}>
            {[36, 156, 276, 396].map((y) => (
              <rect key={y} x="258" y={y} width="144" height="88" />
            ))}
            {[30, 92, 154, 216, 278, 340, 402, 464].map((y) => (
              <g key={y}>
                <rect x="230" y={y} width="16" height="24" />
                <rect x="414" y={y} width="16" height="24" />
              </g>
            ))}
          </g>
          <ellipse cx="330" cy="200" rx="105" ry="72" fill="url(#s22-burn-edge)" />
          <ellipse cx="330" cy="200" rx="72" ry="46" className={styles.pictureKnockout} />
          <ellipse cx="300" cy="430" rx="88" ry="58" fill="url(#s22-burn-edge)" />
          <ellipse cx="300" cy="430" rx="54" ry="34" className={styles.pictureKnockout} />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="320" cy="260" r="190" fill="currentColor" />
        </svg>
      );
  }
}

const aboutEntries = [
  { mark: "1", text: ABOUT.CONTENT1 },
  { mark: "2", text: ABOUT.CONTENT2 },
  { mark: "3", text: ABOUT.CONTENT3 },
];

export function Style22() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 22: Experimental poster`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* The day's sheet: the line, the cursor, the name at the trim */}
        <header className={`${styles.sheet} ${styles.hero}`}>
          <div className={styles.heroTop}>
            <p className={styles.sheetMark}>
              Style 22 · Experimental poster
            </p>
            <nav className={styles.index} aria-label="On this page">
              <a href="#s22-work">Work</a>
              <a href="#s22-about">About</a>
              <a href="#s22-stack">Stack</a>
              <a href="#s22-writing">Writing</a>
            </nav>
          </div>

          <span className={styles.heroDisc} aria-hidden="true" />
          <HeroCursor />

          <h1 className={styles.name}>
            <span>{firstName}</span>
            <span className={styles.nameSecond}>{restName.join(" ")}</span>
          </h1>
          <p className={styles.role}>{LANDING.ROLE}</p>

          <p className={styles.feeling}>{FEELING_LINE}</p>

          <div className={styles.heroText}>
            <p className={styles.intro}>
              {LANDING.CONTENT} accessible, fast, secure, and thoughtfully
              written.
            </p>
            <p className={styles.bodyText}>{LANDING.EXTRAS}</p>
            <p className={styles.educationLine}>
              <span>Education</span>
              <strong>
                {EDUCATION.TITLE}, {EDUCATION.DEGREE}
              </strong>
            </p>
            <ContactList label="Contact links" />
          </div>

          <p className={styles.keywords}>
            <span className={styles.keywordsLabel}>Keywords</span>
            {LANDING.KEYWORDS.join(" · ")}
          </p>

          <CreditsRow variant={0} />
        </header>

        {/* Eight sheets, eight layouts, eight treatments */}
        <section id="s22-work" aria-label="Projects">
          {PRODUCTS.map((product, index) => {
            const sheet = SHEETS[index];
            const thumbnail =
              "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
            return (
              <article
                key={product.TITLE}
                className={`${styles.sheet} ${styles[`sheet${index}`]}`}
                aria-labelledby={`s22-product-${index}`}>
                <p className={styles.sheetMark} aria-hidden="true">
                  {sheet.layout} · {sheet.layoutName} · {sheet.treatment}
                </p>

                <h2
                  id={`s22-product-${index}`}
                  className={`${styles.productTitle} ${styles[`title${index}`]}`}
                  aria-label={index === 2 || index === 4 ? product.TITLE : undefined}>
                  {index === 2 ? (
                    <>
                      <span>Shelter</span>
                      <span>Donation</span>
                      <span>Manager</span>
                    </>
                  ) : index === 4 ? (
                    <>
                      <span>Audiobook</span>
                      <span className={styles.titleScattered}>Generator</span>
                    </>
                  ) : (
                    product.TITLE
                  )}
                </h2>

                <figure className={styles.picture}>
                  {index === 0 && thumbnail ? (
                    <span className={styles.mapWrap}>
                      <img
                        src={thumbnail}
                        alt={`${product.TITLE} preview, mapped into one pink hue`}
                        loading="lazy"
                      />
                    </span>
                  ) : index === 1 && thumbnail ? (
                    <span className={styles.blurWrap}>
                      <img
                        className={styles.blurBase}
                        src={thumbnail}
                        alt={`${product.TITLE} preview, blurred with one sharp window`}
                        loading="lazy"
                      />
                      <img
                        className={styles.blurWindow}
                        src={thumbnail}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                      />
                    </span>
                  ) : (
                    <SheetPicture index={index} />
                  )}
                  <figcaption className={styles.caption}>
                    {product.TITLE}, {sheet.treatment}.
                  </figcaption>
                </figure>

                <div className={styles.productText}>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph} className={styles.bodyText}>
                      {paragraph}
                    </p>
                  ))}
                  <p className={styles.stackLine}>
                    <span>Stack</span>
                    {product.STACK.map(prettyTechName).join(" · ")}
                  </p>
                  <div className={styles.productLinks}>
                    {product.LINKS.LINK ? (
                      <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                        Live<span aria-hidden="true"> ↗</span>
                      </a>
                    ) : null}
                    {product.LINKS.CODE ? (
                      <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                        Code<span aria-hidden="true"> ↗</span>
                      </a>
                    ) : null}
                    {product.LINKS.VIDEO ? (
                      <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                        Video<span aria-hidden="true"> ↗</span>
                      </a>
                    ) : null}
                  </div>
                </div>

                <CreditsRow variant={index + 1} />
              </article>
            );
          })}
        </section>

        {/* About: three entries, read at full size */}
        <section
          id="s22-about"
          className={`${styles.sheet} ${styles.about}`}
          aria-labelledby="s22-about-title">
          <p className={styles.sheetMark} aria-hidden="true">
            About · three entries
          </p>
          <span className={styles.aboutCopy} aria-hidden="true">
            ©
          </span>
          <h2 id="s22-about-title" className={styles.sectionTitle}>
            {ABOUT.TITLE.charAt(0) + ABOUT.TITLE.slice(1).toLowerCase()}
          </h2>
          <div className={styles.aboutGrid}>
            {aboutEntries.map((entry) => (
              <div key={entry.mark} className={styles.aboutEntry}>
                <p className={styles.aboutMark} aria-hidden="true">
                  {entry.mark}
                </p>
                {paragraphs(entry.text).map((paragraph) => (
                  <p key={paragraph} className={styles.bodyText}>
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <p className={styles.educationLine}>
            <span>Education</span>
            <strong>
              {EDUCATION.TITLE}, {EDUCATION.DEGREE}
            </strong>
          </p>
          <CreditsRow variant={9} />
        </section>

        {/* The stack, set as one tight block on the hue */}
        <section
          id="s22-stack"
          className={`${styles.sheet} ${styles.stackSheet}`}
          aria-labelledby="s22-stack-title">
          <p className={styles.sheetMark} aria-hidden="true">
            Stack · {TECHSTACK.ICONS.length} tools
          </p>
          <h2 id="s22-stack-title" className={styles.stackTitle}>
            Stack
          </h2>
          <p className={styles.stackAll}>
            {TECHSTACK.ICONS.map(prettyTechName).join(" · ")}
          </p>
          <CreditsRow variant={10} />
        </section>

        {/* Writing, and the way back to the person */}
        <footer
          id="s22-writing"
          className={`${styles.sheet} ${styles.foot}`}
          aria-labelledby="s22-writing-title">
          <p className={styles.sheetMark} aria-hidden="true">
            Writing · {BLOGPOSTS.length} pieces
          </p>
          <h2 id="s22-writing-title" className={styles.sectionTitle}>
            Writing
          </h2>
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
          <div className={styles.footPerson}>
            <p className={styles.footName}>{LANDING.NAME}</p>
            <p className={styles.role}>{LANDING.ROLE}</p>
            <p className={styles.educationLine}>
              <span>Education</span>
              <strong>
                {EDUCATION.TITLE}, {EDUCATION.DEGREE}
              </strong>
            </p>
            <ContactList label="Contact links, again" />
          </div>
          <CreditsRow variant={11} />
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={22} />
    </>
  );
}
