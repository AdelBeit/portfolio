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
import styles from "../../../styles/archive/Style23Archive.module.css";

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

/* The eight project bands sample the column in spectrum order, red to violet. */
const BANDS = [
  { name: "Red", from: "#ff2418", to: "#ff6a00" },
  { name: "Orange", from: "#ff6a00", to: "#ffb300" },
  { name: "Yellow", from: "#ffb300", to: "#f5e663" },
  { name: "Green", from: "#8fe63a", to: "#1fd67c" },
  { name: "Cyan", from: "#1fd67c", to: "#00c2e8" },
  { name: "Blue", from: "#00a8e8", to: "#2456ff" },
  { name: "Indigo", from: "#2456ff", to: "#5a2bff" },
  { name: "Violet", from: "#5a2bff", to: "#a02bff" },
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

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/* Fine radial rays around the eclipse disc, drawn once in code. */
function CoronaRays() {
  const rays = Array.from({ length: 48 }, (_, i) => {
    const angle = (i / 48) * Math.PI * 2;
    const inner = 118;
    const outer = i % 4 === 0 ? 196 : i % 2 === 0 ? 168 : 146;
    return {
      x1: 200 + Math.cos(angle) * inner,
      y1: 200 + Math.sin(angle) * inner,
      x2: 200 + Math.cos(angle) * outer,
      y2: 200 + Math.sin(angle) * outer,
      opacity: i % 4 === 0 ? 0.5 : 0.26,
    };
  });
  return (
    <svg
      className={styles.coronaRays}
      viewBox="0 0 400 400"
      aria-hidden="true"
      focusable="false"
    >
      {rays.map((ray, i) => (
        <line
          key={i}
          x1={ray.x1}
          y1={ray.y1}
          x2={ray.x2}
          y2={ray.y2}
          stroke="#f4ead2"
          strokeWidth="1"
          opacity={ray.opacity}
        />
      ))}
    </svg>
  );
}

/* Individually drawn beam motifs for the plates without a thumbnail.
   Each uses only its own band of the spectrum. */
function BeamMotif({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 400 250",
    className: styles.motif,
    "aria-hidden": true,
    focusable: false,
  } as const;
  const ink = "#e8e2d4";
  const faint = "rgba(232,226,212,0.34)";

  switch (index) {
    case 2: /* Shelter Donation Manager: form fields under a prism */
      return (
        <svg {...common}>
          <polygon points="200,28 244,104 156,104" fill="none" stroke={ink} strokeWidth="1.5" />
          <line x1="60" y1="66" x2="178" y2="66" stroke="currentColor" strokeWidth="3" />
          <line x1="222" y1="78" x2="348" y2="52" stroke="currentColor" strokeWidth="2" opacity="0.85" />
          <line x1="222" y1="88" x2="348" y2="86" stroke="currentColor" strokeWidth="2" opacity="0.55" />
          <line x1="222" y1="98" x2="348" y2="120" stroke="currentColor" strokeWidth="2" opacity="0.3" />
          <rect x="96" y="132" width="208" height="92" fill="none" stroke={faint} />
          <rect x="114" y="148" width="172" height="14" fill="none" stroke={faint} />
          <rect x="114" y="172" width="110" height="14" fill="none" stroke={faint} />
          <rect x="114" y="196" width="64" height="16" fill="currentColor" opacity="0.9" />
          <path d="M322 196c-6-9-22-4-22 6 0 9 12 14 22 22 10-8 22-13 22-22 0-10-16-15-22-6z" fill="none" stroke={ink} strokeWidth="1.5" />
        </svg>
      );
    case 3: /* Scrabble Buddy: letter tiles caught in a beam */
      return (
        <svg {...common}>
          <polygon points="40,30 360,96 360,154 40,220" fill="currentColor" opacity="0.13" />
          {[
            [86, 84, "S"], [138, 84, "C"], [190, 84, "R"], [242, 84, "A"],
            [112, 140, "B"], [164, 140, "B"], [216, 140, "L"], [268, 140, "E"],
          ].map(([x, y, letter]) => (
            <g key={`${x}-${y}`}>
              <rect x={x as number} y={y as number} width="44" height="44" fill="#0b0c0f" stroke={ink} strokeWidth="1.25" />
              <text x={(x as number) + 22} y={(y as number) + 30} textAnchor="middle" fill={ink} fontSize="22" fontFamily="Jost, sans-serif">
                {letter}
              </text>
            </g>
          ))}
          <line x1="40" y1="30" x2="360" y2="96" stroke="currentColor" strokeWidth="2" />
          <line x1="40" y1="220" x2="360" y2="154" stroke="currentColor" strokeWidth="2" opacity="0.6" />
        </svg>
      );
    case 4: /* Audiobook Generator: waveform dispersing into a beam */
      return (
        <svg {...common}>
          <polygon points="196,125 368,44 368,206" fill="currentColor" opacity="0.12" />
          {Array.from({ length: 15 }, (_, i) => {
            const h = 26 + Math.abs(Math.sin(i * 1.35)) * 118;
            return (
              <rect
                key={i}
                x={44 + i * 11}
                y={125 - h / 2}
                width="5"
                height={h}
                fill={i > 10 ? "currentColor" : ink}
                opacity={0.45 + i * 0.035}
              />
            );
          })}
          <circle cx="322" cy="125" r="34" fill="none" stroke={ink} strokeWidth="1.5" />
          <polygon points="312,108 312,142 342,125" fill="currentColor" />
          <line x1="196" y1="125" x2="368" y2="44" stroke="currentColor" strokeWidth="2" />
          <line x1="196" y1="125" x2="368" y2="206" stroke="currentColor" strokeWidth="2" opacity="0.6" />
        </svg>
      );
    case 5: /* Smart Autofill: a beam scanning form fields, cursor at work */
      return (
        <svg {...common}>
          <rect x="70" y="36" width="260" height="178" fill="none" stroke={faint} />
          <line x1="70" y1="66" x2="330" y2="66" stroke={faint} />
          <circle cx="88" cy="51" r="4" fill="none" stroke={faint} />
          <circle cx="106" cy="51" r="4" fill="none" stroke={faint} />
          {[88, 122, 156].map((y, i) => (
            <g key={y}>
              <rect x="92" y={y} width={i === 1 ? 150 : 216} height="20" fill="none" stroke={faint} />
              <rect x="98" y={y + 6} width={70 + i * 34} height="8" fill="currentColor" opacity={0.85 - i * 0.2} />
            </g>
          ))}
          <polygon points="70,36 330,36 330,92 70,150" fill="currentColor" opacity="0.1" />
          <line x1="70" y1="150" x2="330" y2="92" stroke="currentColor" strokeWidth="2" />
          <polygon points="252,168 252,214 266,200 276,222 286,217 276,196 296,196" fill={ink} />
        </svg>
      );
    case 6: /* Icon Ether: scattered shapes refracting */
      return (
        <svg {...common}>
          <line x1="30" y1="125" x2="196" y2="125" stroke="currentColor" strokeWidth="3" />
          <polygon points="196,66 196,184 262,125" fill="none" stroke={ink} strokeWidth="1.5" />
          <line x1="238" y1="104" x2="372" y2="52" stroke="currentColor" strokeWidth="2" opacity="0.9" />
          <line x1="246" y1="125" x2="372" y2="125" stroke="currentColor" strokeWidth="2" opacity="0.55" />
          <line x1="238" y1="146" x2="372" y2="198" stroke="currentColor" strokeWidth="2" opacity="0.3" />
          <circle cx="86" cy="58" r="13" fill="none" stroke={ink} strokeWidth="1.5" />
          <rect x="128" y="176" width="24" height="24" fill="none" stroke={ink} strokeWidth="1.5" transform="rotate(18 140 188)" />
          <polygon points="312,66 330,96 294,96" fill="none" stroke={ink} strokeWidth="1.5" />
          <circle cx="330" cy="176" r="9" fill="currentColor" opacity="0.85" />
          <path d="M70 196l10-18 10 18-10 18z" fill="none" stroke={ink} strokeWidth="1.5" />
          <circle cx="150" cy="70" r="5" fill={ink} />
          <circle cx="292" cy="150" r="4" fill={ink} opacity="0.7" />
        </svg>
      );
    default: /* Bord: film frames in a beam */
      return (
        <svg {...common}>
          <polygon points="30,44 370,96 370,154 30,206" fill="currentColor" opacity="0.12" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={56 + i * 104} y="66" width="88" height="118" fill="#0b0c0f" stroke={ink} strokeWidth="1.25" />
              <rect x={66 + i * 104} y="82" width="68" height="72" fill="none" stroke={faint} />
              {i === 0 ? <circle cx="100" cy="118" r="17" fill="none" stroke="currentColor" strokeWidth="2" /> : null}
              {i === 1 ? <polygon points="186,96 186,140 224,118" fill="currentColor" /> : null}
              {i === 2 ? (
                <g stroke="currentColor" strokeWidth="2">
                  <line x1="282" y1="98" x2="318" y2="138" />
                  <line x1="318" y1="98" x2="282" y2="138" />
                </g>
              ) : null}
              {[76, 96, 116, 136, 156].map((y) => (
                <rect key={y} x={60 + i * 104} y={y} width="5" height="9" fill={faint} />
              ))}
            </g>
          ))}
          <line x1="30" y1="44" x2="370" y2="96" stroke="currentColor" strokeWidth="2" />
          <line x1="30" y1="206" x2="370" y2="154" stroke="currentColor" strokeWidth="2" opacity="0.6" />
        </svg>
      );
  }
}

function ProductPlate({
  product,
  index,
}: {
  product: (typeof PRODUCTS)[number];
  index: number;
}) {
  const band = BANDS[index % BANDS.length];
  const thumbnail = (product.LINKS as { THUMBNAIL?: string }).THUMBNAIL;
  const mirrored = index % 2 === 1;
  const plateStyle = {
    "--band-from": band.from,
    "--band-to": band.to,
    color: band.from,
  } as CSSProperties;

  return (
    <article
      className={`${styles.plate} ${mirrored ? styles.plateMirrored : ""}`}
      style={plateStyle}
    >
      <div className={styles.bandSlice} aria-hidden="true" />
      <figure className={styles.plateFigure}>
        {thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className={styles.plateImage}
            src={thumbnail}
            alt={`Screenshot of ${product.TITLE}`}
            loading="lazy"
          />
        ) : (
          <BeamMotif index={index} />
        )}
        <figcaption className={styles.plateCaption}>
          {thumbnail
            ? `Band ${pad(index + 1)} · ${band.name} · project screenshot`
            : `Band ${pad(index + 1)} · ${band.name} · drawn plate, no screenshot on file`}
        </figcaption>
      </figure>
      <div className={styles.plateBody}>
        <p className={styles.bandLabel}>
          Band {pad(index + 1)} / {pad(PRODUCTS.length)} — {band.name}
        </p>
        <h3 className={styles.plateTitle}>{product.TITLE}</h3>
        {product.CONTENT.map((paragraph) => (
          <p key={paragraph} className={styles.plateText}>
            {paragraph}
          </p>
        ))}
        <table className={styles.factTable}>
          <caption className={styles.srOnly}>
            {product.TITLE} stack and links
          </caption>
          <tbody>
            <tr>
              <th scope="row">Stack · {product.STACK.length}</th>
              <td>{product.STACK.map(prettyTechName).join(" · ")}</td>
            </tr>
            {product.LINKS.LINK ? (
              <tr>
                <th scope="row">Live</th>
                <td>
                  <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                    {product.LINKS.LINK.replace(/^https?:\/\//, "")} ↗
                  </a>
                </td>
              </tr>
            ) : null}
            {product.LINKS.CODE ? (
              <tr>
                <th scope="row">Code</th>
                <td>
                  <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                    {product.LINKS.CODE.replace(/^https?:\/\//, "")} ↗
                  </a>
                </td>
              </tr>
            ) : null}
            {product.LINKS.VIDEO ? (
              <tr>
                <th scope="row">Video</th>
                <td>
                  <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                    Watch the demo ↗
                  </a>
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </article>
  );
}

export function Style23Archive() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  const surname = restName.join(" ");
  const introKeywords = LANDING.KEYWORDS.slice(0, 3).join(", ");
  const stack = TECHSTACK.ICONS;

  return (
    <div className={styles.page}>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 23: Spectrum Gradient`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.main}>
        {/* ---------- Hero: one light on the centre line ---------- */}
        <header className={styles.hero}>
          <div className={styles.lightField} aria-hidden="true">
            <div className={styles.halo} />
            <div className={styles.columnGlow} />
            <div className={styles.column} />
            <div className={styles.eclipse}>
              <CoronaRays />
              <div className={styles.corona} />
              <div className={styles.disc} />
            </div>
          </div>

          <div className={styles.recordStrip}>
            <span>Style 23</span>
            <span>Spectrum gradient</span>
            <span>{PRODUCTS.length} bands</span>
            <span>{LANDING.KEYWORDS.length} keywords</span>
            <span>{stack.length} stack entries</span>
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.heroName}>
              <p className={styles.role}>{LANDING.ROLE}</p>
              <h1 className={styles.name}>
                <span>{firstName}</span>
                <span>{surname}</span>
              </h1>
              <p className={styles.intro}>
                {LANDING.CONTENT} {introKeywords}.
              </p>
              <nav className={styles.contactRow} aria-label="Contact links">
                {contactLinks.map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer">
                    {label} ↗
                  </a>
                ))}
              </nav>
            </div>

            <div className={styles.heroFacts}>
              <p className={styles.factLabel}>Subject summary</p>
              <p className={styles.extras}>{LANDING.EXTRAS}</p>
              <dl className={styles.factList}>
                <div>
                  <dt>Role</dt>
                  <dd>{LANDING.ROLE}</dd>
                </div>
                <div>
                  <dt>Education</dt>
                  <dd>
                    {EDUCATION.TITLE} — {EDUCATION.DEGREE}
                  </dd>
                </div>
                <div>
                  <dt>On file</dt>
                  <dd>
                    {PRODUCTS.length} projects · {stack.length} stack entries ·{" "}
                    {BLOGPOSTS.length} notes
                  </dd>
                </div>
              </dl>
            </div>
            <div className={styles.plinth} aria-hidden="true" />
          </div>

          <div className={styles.keywordBlock}>
            <p className={styles.factLabel}>
              Keyword index · {LANDING.KEYWORDS.length} entries
            </p>
            <ol className={styles.keywordList}>
              {LANDING.KEYWORDS.map((keyword, i) => (
                <li key={keyword}>
                  <span className={styles.keywordNumber}>{pad(i + 1)}</span>
                  {keyword}
                </li>
              ))}
            </ol>
          </div>
        </header>

        {/* ---------- Projects: spectral band plates ---------- */}
        <section className={styles.section} aria-labelledby="style23-work">
          <div className={styles.sectionHead}>
            <p className={styles.sectionKicker}>Sampled from the column, red to violet</p>
            <h2 id="style23-work" className={styles.sectionTitle}>
              Work
            </h2>
            <p className={styles.sectionCount}>
              {PRODUCTS.length} bands · spectrum order
            </p>
          </div>
          <div className={styles.plates}>
            {PRODUCTS.map((product, i) => (
              <ProductPlate key={product.TITLE} product={product} index={i} />
            ))}
          </div>
        </section>

        {/* ---------- About: one dense factual block ---------- */}
        <section className={styles.section} aria-labelledby="style23-about">
          <div className={styles.sectionHead}>
            <p className={styles.sectionKicker}>Dense factual block</p>
            <h2 id="style23-about" className={styles.sectionTitle}>
              About
            </h2>
            <p className={styles.sectionCount}>Three notes, printed in full</p>
          </div>
          <div className={styles.aboutBlock}>
            {[
              { label: "Note 01 · first person", text: ABOUT.CONTENT1 },
              { label: "Note 02 · third person", text: ABOUT.CONTENT2 },
              { label: "Note 03 · first person", text: ABOUT.CONTENT3 },
            ].map((note) => (
              <div key={note.label} className={styles.aboutColumn}>
                <h3 className={styles.aboutLabel}>{note.label}</h3>
                {paragraphs(note.text).map((paragraph) => (
                  <p key={paragraph} className={styles.aboutText}>
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
            <div className={styles.educationRow}>
              <span className={styles.factLabel}>Education</span>
              <p>
                {EDUCATION.TITLE} — {EDUCATION.DEGREE}
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Stack: wavelength index ---------- */}
        <section className={styles.section} aria-labelledby="style23-stack">
          <div className={styles.sectionHead}>
            <p className={styles.sectionKicker}>Wavelength index</p>
            <h2 id="style23-stack" className={styles.sectionTitle}>
              Stack
            </h2>
            <p className={styles.sectionCount}>
              {stack.length} entries · 700–380 nm design index scale
            </p>
          </div>
          <div className={styles.scaleBar} aria-hidden="true">
            <span>700 nm · red</span>
            <span>green</span>
            <span>violet · 380 nm</span>
          </div>
          <ol className={styles.stackIndex}>
            {stack.map((tech, i) => {
              const hue = Math.round((i / Math.max(stack.length - 1, 1)) * 272);
              const nm = Math.round(700 - (i / Math.max(stack.length - 1, 1)) * 320);
              return (
                <li key={tech}>
                  <span
                    className={styles.stackTick}
                    style={{ background: `hsl(${hue} 92% 58%)` }}
                    aria-hidden="true"
                  />
                  <span className={styles.stackNumber}>{pad(i + 1)}</span>
                  <span className={styles.stackName}>{prettyTechName(tech)}</span>
                  <span className={styles.stackNm}>{nm} nm</span>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ---------- Blog: afterglow notes ---------- */}
        <section className={styles.section} aria-labelledby="style23-notes">
          <div className={styles.sectionHead}>
            <p className={styles.sectionKicker}>Afterglow</p>
            <h2 id="style23-notes" className={styles.sectionTitle}>
              Notes
            </h2>
            <p className={styles.sectionCount}>{BLOGPOSTS.length} published notes</p>
          </div>
          <ol className={styles.afterglowList}>
            {BLOGPOSTS.map((post, i) => (
              <li key={post.LINK} className={styles.afterglowItem}>
                <span className={styles.afterglowNumber}>
                  Note {pad(i + 1)}
                </span>
                <a
                  className={styles.afterglowLink}
                  href={post.LINK}
                  target="_blank"
                  rel="noreferrer"
                >
                  {post.TITLE} ↗
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Colophon ---------- */}
        <footer className={styles.colophon}>
          <div className={styles.colophonLight} aria-hidden="true" />
          <p className={styles.colophonName}>{LANDING.NAME}</p>
          <p className={styles.colophonRole}>
            {LANDING.ROLE} · Style 23 · Spectrum gradient
          </p>
          <nav className={styles.contactRow} aria-label="Contact links">
            {contactLinks.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                {label} ↗
              </a>
            ))}
          </nav>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={23} archive />
    </div>
  );
}
