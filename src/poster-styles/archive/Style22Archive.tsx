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
import styles from "../../../styles/archive/Style22Archive.module.css";

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

/* The subject's own words, verbatim from ABOUT.CONTENT1. */
const FEELING_LINE = "infinitely curious, perpetually learning.";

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
  return text.split("\n\n").map((paragraph) => paragraph.trim()).filter(Boolean);
}

/* One treatment and one ground per print. The grid never changes. */
const PRINTS = [
  { treatment: "burned to light", ground: "groundCharcoal", kind: "treatBurnedThumb" },
  { treatment: "one-ink screen", ground: "groundWhite", kind: "treatScreenThumb" },
  { treatment: "cut out", ground: "groundCobalt", kind: "treatCutout" },
  { treatment: "mapped into one hue", ground: "groundCharcoal", kind: "treatHue" },
  { treatment: "blurred", ground: "groundWhite", kind: "treatBlur" },
  { treatment: "burned to light", ground: "groundCobalt", kind: "treatBurnedDrawn" },
  { treatment: "one-ink screen", ground: "groundCharcoal", kind: "treatScreenDrawn" },
  { treatment: "cut out", ground: "groundWhite", kind: "treatCutout" },
] as const;

function HeroHand() {
  return (
    <svg
      className={styles.hand}
      viewBox="0 0 700 860"
      role="img"
      aria-label="A large hand printed in one cobalt ink, partly burned to white">
      <defs>
        <pattern id="s22-halftone" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="3.4" fill="#ffffff" />
        </pattern>
      </defs>
      <g fill="currentColor">
        {/* fingers, wrist cropped by the bottom trim */}
        <rect x="528" y="238" width="58" height="232" rx="29" transform="rotate(13 557 470)" />
        <rect x="448" y="118" width="64" height="330" rx="32" transform="rotate(5 480 448)" />
        <rect x="358" y="66" width="68" height="382" rx="34" transform="rotate(-2 392 448)" />
        <rect x="262" y="104" width="62" height="338" rx="31" transform="rotate(-10 293 442)" />
        {/* thumb */}
        <rect x="96" y="356" width="64" height="252" rx="32" transform="rotate(-40 128 482)" />
        {/* palm and wrist */}
        <path d="M196 860 L214 486 Q218 402 300 388 L462 374 Q548 376 552 462 L540 860 Z" />
      </g>
      {/* palm lines, left white by the burn */}
      <g fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" opacity="0.8">
        <path d="M262 520 Q360 472 478 512" />
        <path d="M258 596 Q350 640 470 606" />
        <path d="M300 700 Q380 660 452 700" />
      </g>
      {/* the burn: white eating into ink, halftone at its edge */}
      <g fill="#ffffff">
        <ellipse cx="392" cy="96" rx="52" ry="66" />
        <ellipse cx="128" cy="372" rx="44" ry="56" transform="rotate(-40 128 372)" />
        <ellipse cx="408" cy="566" rx="92" ry="64" opacity="0.92" />
        <ellipse cx="548" cy="452" rx="40" ry="72" opacity="0.9" />
      </g>
      <g fill="url(#s22-halftone)">
        <ellipse cx="392" cy="178" rx="58" ry="42" />
        <ellipse cx="300" cy="500" rx="70" ry="52" />
        <ellipse cx="500" cy="626" rx="64" ry="48" />
      </g>
    </svg>
  );
}

/* One drawn object per print without a thumbnail. Bold flat shapes only,
   so the treatment, not the drawing, does the work. */
function PrintObject({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 600 600",
    "aria-hidden": true as const,
    focusable: false as const,
  };
  switch (index) {
    case 2: /* Shelter Donation Manager: a form and a coin */
      return (
        <svg {...common}>
          <g fill="currentColor">
            <rect x="120" y="70" width="320" height="460" rx="10" />
          </g>
          <g style={{ fill: "var(--bg)" }}>
            <rect x="162" y="128" width="236" height="34" />
            <rect x="162" y="196" width="236" height="34" />
            <rect x="162" y="264" width="150" height="34" />
            <rect x="162" y="402" width="236" height="52" />
          </g>
          <circle cx="452" cy="430" r="92" fill="currentColor" />
          <path d="M452 378 v104 M400 430 h104" style={{ stroke: "var(--bg)" }} strokeWidth="26" strokeLinecap="round" />
        </svg>
      );
    case 3: /* Scrabble Buddy: letter tiles */
      return (
        <svg {...common}>
          <g fill="currentColor" fontWeight="800" fontSize="92" textAnchor="middle">
            {[
              ["S", 92, 96], ["C", 232, 96], ["R", 372, 96],
              ["A", 162, 256], ["B", 302, 256], ["B", 442, 256],
              ["L", 92, 416], ["E", 232, 416], ["?", 372, 416],
            ].map(([letter, x, y]) => (
              <g key={`${letter}-${x}`}>
                <rect x={Number(x) - 62} y={Number(y) - 62} width="124" height="124" rx="14" />
                <text x={x} y={Number(y) + 34} style={{ fill: "var(--bg)" }}>{letter}</text>
              </g>
            ))}
          </g>
        </svg>
      );
    case 4: /* Audiobook Generator: an open book, waveform above it */
      return (
        <svg {...common}>
          <g fill="currentColor">
            {[70, 130, 190, 250, 310, 370, 430, 490].map((x, i) => (
              <rect key={x} x={x} y={150 - [34, 72, 108, 58, 122, 84, 44, 66][i]} width="30" height={[68, 144, 216, 116, 244, 168, 88, 132][i]} rx="15" />
            ))}
            <path d="M300 330 C220 282 130 282 62 312 L62 520 C130 490 220 490 300 538 C380 490 470 490 538 520 L538 312 C470 282 380 282 300 330 Z" />
          </g>
          <path d="M300 330 L300 538" style={{ stroke: "var(--bg)" }} strokeWidth="12" />
        </svg>
      );
    case 5: /* Smart Autofill: form fields and the cursor that fills them */
      return (
        <svg {...common}>
          <g fill="currentColor">
            <rect x="86" y="86" width="380" height="428" rx="10" />
          </g>
          <g style={{ fill: "var(--bg)" }}>
            <rect x="128" y="140" width="296" height="40" />
            <rect x="128" y="216" width="296" height="40" />
            <rect x="128" y="292" width="200" height="40" />
            <rect x="128" y="400" width="296" height="58" />
          </g>
          <path
            d="M392 330 L392 540 L452 478 L492 566 L540 544 L500 458 L576 458 Z"
            fill="currentColor"
            style={{ stroke: "var(--bg)" }}
            strokeWidth="14"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 6: /* Icon Ether: scattered icon shapes */
      return (
        <svg {...common}>
          <g fill="currentColor">
            <circle cx="128" cy="132" r="58" />
            <rect x="268" y="72" width="116" height="116" rx="18" />
            <path d="M478 66 L548 188 L408 188 Z" />
            <rect x="76" y="272" width="104" height="104" rx="52" />
            <circle cx="316" cy="330" r="66" />
            <path d="M452 268 h96 v96 h-96 Z M500 292 l0 48 M476 316 h48" />
            <path d="M96 452 q44 -64 88 0 q44 64 88 0" fill="none" stroke="currentColor" strokeWidth="30" strokeLinecap="round" />
            <rect x="356" y="440" width="150" height="104" rx="16" />
            <circle cx="150" cy="540" r="34" />
          </g>
          <g style={{ fill: "var(--bg)" }}>
            <circle cx="316" cy="330" r="28" />
            <rect x="392" y="478" width="78" height="28" />
          </g>
        </svg>
      );
    case 7: /* Bord: a film strip */
      return (
        <svg {...common}>
          <g fill="currentColor">
            <rect x="170" y="30" width="260" height="560" />
          </g>
          <g style={{ fill: "var(--bg)" }}>
            {[64, 196, 328, 460].map((y) => (
              <rect key={y} x="216" y={y} width="168" height="104" />
            ))}
            {[64, 132, 200, 268, 336, 404, 472, 540].map((y) => (
              <g key={y}>
                <rect x="184" y={y} width="18" height="26" />
                <rect x="398" y={y} width="18" height="26" />
              </g>
            ))}
          </g>
          <path d="M282 222 L282 282 L336 252 Z" fill="currentColor" />
          <path d="M282 486 L282 546 L336 516 Z" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="300" cy="300" r="190" fill="currentColor" />
        </svg>
      );
  }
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
          <span>{name}</span>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </nav>
  );
}

const transcript: { credit: string; text: string }[] = [
  ...paragraphs(ABOUT.CONTENT1).map((text, i) => ({
    credit: `first person · note 1.${i + 1}`,
    text,
  })),
  ...paragraphs(ABOUT.CONTENT2).map((text, i) => ({
    credit: `third person · note 2.${i + 1}`,
    text,
  })),
  ...paragraphs(ABOUT.CONTENT3).map((text, i) => ({
    credit: `first person · note 3.${i + 1}`,
    text,
  })),
];

export function Style22Archive() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 22: Experimental poster`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* Print 00 — the subject, burned to white in one ink */}
        <header className={`${styles.sheet} ${styles.groundWhite} ${styles.hero}`}>
          <div className={styles.trimLine}>
            <span>Style 22</span>
            <span>Experimental poster</span>
            <span>{PRODUCTS.length} prints</span>
            <span>{TECHSTACK.ICONS.length} credits</span>
          </div>

          <p className={styles.ghost} aria-hidden="true">Beitvashahi</p>

          <div className={styles.heroTop}>
            <div>
              <h1 className={styles.name}>{LANDING.NAME}</h1>
              <p className={styles.role}>{LANDING.ROLE}</p>
            </div>
            <p className={styles.heroTreatment} aria-hidden="true">
              print 00 · one ink · burned to light
            </p>
          </div>

          <figure className={styles.heroFigure}>
            <HeroHand />
          </figure>

          <div className={styles.heroCredits}>
            <p className={styles.intro}>
              {LANDING.CONTENT} accessible, fast, secure, and thoughtfully written.
            </p>
            <p className={styles.extras}>{LANDING.EXTRAS}</p>
            <p className={styles.educationCredit}>
              <span>Education</span>
              <strong>{EDUCATION.TITLE}</strong>
              {EDUCATION.DEGREE}
            </p>
            <ContactList label="Contact links" />
          </div>

          <p className={styles.feeling}>{FEELING_LINE}</p>

          <div className={styles.keywordCredits}>
            <span className={styles.creditLabel}>Keywords</span>
            <ul>
              {LANDING.KEYWORDS.map((keyword, index) => (
                <li key={keyword}>
                  {String(index + 1).padStart(2, "0")} {keyword}
                </li>
              ))}
            </ul>
          </div>
        </header>

        {/* Prints 01-08 */}
        <section aria-label="Projects as a print series">
          {PRODUCTS.map((product, index) => {
            const print = PRINTS[index];
            const thumbnail =
              "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
            const objectFirst = index % 2 === 0;
            return (
              <article
                key={product.TITLE}
                className={`${styles.sheet} ${styles[print.ground]} ${styles.printSheet}`}>
                <div className={styles.trimLine}>
                  <span>Print {String(index + 1).padStart(2, "0")}</span>
                  <span>{print.treatment}</span>
                  <span>{product.TITLE}</span>
                </div>

                <div className={`${styles.printBody} ${objectFirst ? "" : styles.printBodyFlip}`}>
                  <figure className={styles.printFigure}>
                    <div className={`${styles.objectWrap} ${styles[print.kind]}`}>
                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={`${product.TITLE} preview, ${print.treatment}`}
                          loading="lazy"
                        />
                      ) : (
                        <PrintObject index={index} />
                      )}
                      <span className={styles.treatmentVeil} aria-hidden="true" />
                      {print.kind === "treatBlur" ? (
                        <span className={styles.sharpDetail} aria-hidden="true" />
                      ) : null}
                    </div>
                    <figcaption className={styles.caption}>
                      {thumbnail
                        ? `${product.TITLE} preview, ${print.treatment}.`
                        : `Drawn object for ${product.TITLE}, ${print.treatment}.`}
                    </figcaption>
                  </figure>

                  <div className={styles.printText}>
                    <p className={styles.printKicker} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")} / {print.treatment}
                    </p>
                    <h2 className={styles.printTitle}>{product.TITLE}</h2>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.bodyText}>{paragraph}</p>
                    ))}
                    <p className={styles.stackCredit}>
                      <span>Stack</span>
                      {product.STACK.map(prettyTechName).join(" · ")}
                    </p>
                    <div className={styles.printLinks}>
                      {product.LINKS.LINK ? (
                        <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                          Live <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      {product.LINKS.CODE ? (
                        <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                          Code <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      {product.LINKS.VIDEO ? (
                        <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                          Video <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className={styles.footCredits} aria-hidden="true">
                  <span>{LANDING.NAME}</span>
                  <span>{product.TITLE}</span>
                  <span>{print.treatment}</span>
                  <span>stack {product.STACK.length}</span>
                  <span>print {String(index + 1).padStart(2, "0")} of {PRODUCTS.length}</span>
                </div>
              </article>
            );
          })}
        </section>

        {/* About — tiny-credit transcript */}
        <section
          className={`${styles.sheet} ${styles.groundCharcoal}`}
          aria-labelledby="s22-about">
          <div className={styles.trimLine}>
            <span>Transcript</span>
            <span>{ABOUT.TITLE.toLowerCase()}</span>
            <span>{transcript.length} credits</span>
          </div>
          <h2 id="s22-about" className={styles.sheetTitle}>About, in credits</h2>
          <div className={styles.transcript}>
            {transcript.map((row) => (
              <div key={row.credit} className={styles.transcriptRow}>
                <p className={styles.transcriptCredit}>{row.credit}</p>
                <p className={styles.bodyText}>{row.text}</p>
              </div>
            ))}
            <div className={styles.transcriptRow}>
              <p className={styles.transcriptCredit}>education</p>
              <p className={styles.bodyText}>
                <strong>{EDUCATION.TITLE}</strong> — {EDUCATION.DEGREE}
              </p>
            </div>
          </div>
        </section>

        {/* Stack — credit roll */}
        <section
          className={`${styles.sheet} ${styles.groundCobalt}`}
          aria-labelledby="s22-stack">
          <div className={styles.trimLine}>
            <span>Credit roll</span>
            <span>stack</span>
            <span>{TECHSTACK.ICONS.length} credits</span>
          </div>
          <h2 id="s22-stack" className={styles.sheetTitle}>The stack, credited</h2>
          <ol className={styles.creditRoll}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech}>
                <span>credit {String(index + 1).padStart(2, "0")}</span>
                <strong>{prettyTechName(tech)}</strong>
              </li>
            ))}
          </ol>
        </section>

        {/* Blog — colophon notes */}
        <section
          className={`${styles.sheet} ${styles.groundWhite}`}
          aria-labelledby="s22-blog">
          <div className={styles.trimLine}>
            <span>Colophon</span>
            <span>notes</span>
            <span>{BLOGPOSTS.length} notes</span>
          </div>
          <h2 id="s22-blog" className={styles.sheetTitle}>Colophon notes</h2>
          <ol className={styles.colophon}>
            {BLOGPOSTS.map((post, index) => (
              <li key={post.LINK}>
                <span className={styles.colophonNumber} aria-hidden="true">
                  note {String(index + 1).padStart(2, "0")}
                </span>
                <a href={post.LINK} target="_blank" rel="noreferrer">
                  {post.TITLE} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ol>
          <p className={styles.colophonNote}>
            Set in one tight grotesk. Printed in one ink on white, charcoal, and
            cobalt. Every object above was pushed through exactly one treatment.
          </p>
        </section>

        {/* Last print */}
        <footer className={`${styles.sheet} ${styles.groundCharcoal} ${styles.lastPrint}`}>
          <div className={styles.trimLine}>
            <span>Last print</span>
            <span>Style 22</span>
            <span>end of series</span>
          </div>
          <p className={styles.ghostSmall} aria-hidden="true">Beitvashahi</p>
          <div className={styles.lastPrintBody}>
            <div>
              <p className={styles.name}>{LANDING.NAME}</p>
              <p className={styles.role}>{LANDING.ROLE}</p>
              <p className={styles.feeling}>{FEELING_LINE}</p>
              <p className={styles.educationCredit}>
                <span>Education</span>
                <strong>{EDUCATION.TITLE}</strong>
                {EDUCATION.DEGREE}
              </p>
            </div>
            <ContactList label="Contact links, repeated" />
          </div>
          <div className={styles.footCredits} aria-hidden="true">
            <span>{PRODUCTS.length} prints</span>
            <span>{TECHSTACK.ICONS.length} stack credits</span>
            <span>{LANDING.KEYWORDS.length} keywords</span>
            <span>one ink</span>
          </div>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={22} archive />
    </>
  );
}
