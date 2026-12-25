import Head from "next/head";
import type { ReactNode } from "react";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../../data/portfolio.data";
import { FavoritesFooter, StylePager } from "../StylePager";
import styles from "../../../styles/archive/Style16Archive.module.css";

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

/*
 * One original abstract printed face, drawn once in code. It is rendered
 * inside seven torn strip windows; each window crops a horizontal slice of
 * the same 800 x 900 print, then the strip is offset, rotated, and scaled
 * so the reassembled face is visibly put back wrong at the eyes.
 */
function FacePrint({ idSuffix }: { idSuffix: number }) {
  return (
    <svg
      className={styles.faceSvg}
      viewBox="0 0 800 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <defs>
        <pattern id={`s16dots-${idSuffix}`} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="3.2" fill="#1c2733" opacity="0.55" />
        </pattern>
        <pattern id={`s16dotsRed-${idSuffix}`} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="4" fill="#a63a2e" opacity="0.6" />
        </pattern>
      </defs>

      {/* print field */}
      <rect x="0" y="0" width="800" height="900" fill="#e9dfca" />
      <circle cx="620" cy="300" r="300" fill="#c98a2d" opacity="0.5" />
      <circle cx="150" cy="640" r="240" fill="#496f6a" opacity="0.42" />
      <rect x="0" y="0" width="300" height="330" fill={`url(#s16dotsRed-${idSuffix})`} opacity="0.5" />
      <rect x="540" y="560" width="260" height="340" fill={`url(#s16dots-${idSuffix})`} opacity="0.45" />
      <text x="36" y="120" className={styles.printLetter} transform="rotate(-8 36 120)">
        A
      </text>
      <text x="668" y="856" className={styles.printLetterSmall} transform="rotate(6 668 856)">
        16
      </text>
      <path d="M40 860 h90 M85 815 v90" stroke="#1c2733" strokeWidth="5" opacity="0.7" />
      <circle cx="85" cy="860" r="34" fill="none" stroke="#1c2733" strokeWidth="4" opacity="0.7" />

      {/* shoulders and garment */}
      <path
        d="M120 900 C150 790 260 742 400 742 C540 742 650 790 680 900 Z"
        fill="#496f6a"
        stroke="#1c2733"
        strokeWidth="7"
      />
      <path d="M318 748 L400 838 L482 748 L448 736 L400 792 L352 736 Z" fill="#e9dfca" stroke="#1c2733" strokeWidth="6" />
      <path d="M170 900 C210 828 290 792 400 792" fill="none" stroke="#1c2733" strokeWidth="5" opacity="0.65" />
      <rect x="548" y="812" width="86" height="58" fill="#a63a2e" stroke="#1c2733" strokeWidth="6" transform="rotate(-5 591 841)" />
      <text x="566" y="852" className={styles.patchText} transform="rotate(-5 591 841)">
        {"</>"}
      </text>

      {/* neck */}
      <path d="M348 640 h104 v118 c0 34 -104 34 -104 0 Z" fill="#dfc9a4" stroke="#1c2733" strokeWidth="7" />
      <path d="M352 676 c28 22 68 22 96 0" fill="none" stroke="#1c2733" strokeWidth="5" opacity="0.55" />

      {/* head */}
      <path
        d="M400 92 C540 92 618 206 612 360 C607 500 548 648 452 692 C418 707 382 707 348 692 C252 648 193 500 188 360 C182 206 260 92 400 92 Z"
        fill="#ecd9b8"
        stroke="#1c2733"
        strokeWidth="8"
      />
      {/* shadow side of the face, hatched print tone */}
      <path
        d="M612 360 C607 500 548 648 452 692 C500 560 520 380 500 210 C560 240 608 292 612 360 Z"
        fill="#496f6a"
        opacity="0.38"
      />
      <g stroke="#1c2733" strokeWidth="4" opacity="0.5">
        <path d="M528 470 l52 -18 M520 512 l58 -20 M508 554 l56 -20 M492 596 l52 -18" />
        <path d="M226 470 l-34 -12 M232 512 l-36 -13 M244 554 l-34 -12" />
      </g>
      {/* cheek print */}
      <circle cx="282" cy="520" r="46" fill="#a63a2e" opacity="0.4" />
      <circle cx="522" cy="520" r="40" fill="#a63a2e" opacity="0.32" />

      {/* hair mass, cropped by the top of the print */}
      <path
        d="M176 330 C150 150 250 40 400 34 C560 28 656 140 626 330 C600 240 560 196 512 214 C540 160 520 128 470 142 C420 96 320 96 272 150 C226 132 196 190 214 246 C192 262 182 292 176 330 Z"
        fill="#1c2733"
      />
      <g stroke="#e9dfca" strokeWidth="5" opacity="0.75" fill="none">
        <path d="M250 150 C310 96 420 84 500 118" />
        <path d="M226 206 C300 138 440 124 540 168" />
        <path d="M286 108 C350 70 452 66 522 96" />
      </g>
      <path d="M176 330 C150 150 250 40 400 34" fill="none" stroke="#a63a2e" strokeWidth="10" opacity="0.85" />

      {/* ear */}
      <path d="M196 430 c-38 -8 -58 30 -44 66 c12 32 44 44 62 30" fill="#ecd9b8" stroke="#1c2733" strokeWidth="7" />
      <path d="M188 452 c-18 2 -24 24 -12 40" fill="none" stroke="#1c2733" strokeWidth="5" />

      {/* brows */}
      <path d="M238 342 C282 318 340 318 372 340" fill="none" stroke="#1c2733" strokeWidth="17" strokeLinecap="round" />
      <path d="M432 340 C464 318 522 318 566 342" fill="none" stroke="#1c2733" strokeWidth="17" strokeLinecap="round" />

      {/* eyes: the band that gets torn through */}
      <g>
        <path d="M244 392 C276 362 334 362 366 392 C334 420 276 420 244 392 Z" fill="#f4ecd9" stroke="#1c2733" strokeWidth="7" />
        <circle cx="305" cy="391" r="27" fill="#1c2733" />
        <circle cx="305" cy="391" r="12" fill="#a63a2e" />
        <circle cx="314" cy="382" r="6" fill="#f4ecd9" />
        <path d="M438 392 C470 362 528 362 560 392 C528 420 470 420 438 392 Z" fill="#f4ecd9" stroke="#1c2733" strokeWidth="7" />
        <circle cx="499" cy="391" r="27" fill="#1c2733" />
        <circle cx="499" cy="391" r="12" fill="#496f6a" />
        <circle cx="508" cy="382" r="6" fill="#f4ecd9" />
        <path d="M250 428 c34 14 76 14 110 0 M444 428 c34 14 76 14 110 0" fill="none" stroke="#1c2733" strokeWidth="5" opacity="0.6" />
      </g>

      {/* nose */}
      <path d="M402 404 C394 462 384 502 372 532 C388 552 424 552 436 534" fill="none" stroke="#1c2733" strokeWidth="8" strokeLinecap="round" />
      <circle cx="382" cy="540" r="6" fill="#1c2733" />
      <circle cx="428" cy="540" r="6" fill="#1c2733" />

      {/* lips */}
      <path
        d="M322 612 C356 586 386 596 402 610 C418 596 448 586 482 612 C452 652 352 652 322 612 Z"
        fill="#a63a2e"
        stroke="#1c2733"
        strokeWidth="7"
      />
      <path d="M322 612 C370 624 434 624 482 612" fill="none" stroke="#1c2733" strokeWidth="6" />
      <path d="M360 664 c26 12 58 12 84 0" fill="none" stroke="#1c2733" strokeWidth="5" opacity="0.55" />
    </svg>
  );
}

/* Slice windows into the 800 x 900 print. The eye slice is the wrong one. */
const faceStrips = [
  { y: 0, h: 150, tear: "tearA", shift: "stripShift1" },
  { y: 146, h: 150, tear: "tearB", shift: "stripShift2" },
  { y: 292, h: 148, tear: "tearC", shift: "stripShift3" },
  { y: 436, h: 140, tear: "tearD", shift: "stripShift4" },
  { y: 572, h: 140, tear: "tearB", shift: "stripShift5" },
  { y: 708, h: 108, tear: "tearC", shift: "stripShift6" },
  { y: 812, h: 88, tear: "tearA", shift: "stripShift7" },
] as const;

function TornPiece({
  tear,
  className,
  children,
}: {
  tear: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`${styles.pieceWrap} ${styles[tear]} ${className || ""}`}>
      <div className={styles.pieceCore} aria-hidden="true" />
      <div className={styles.piece}>{children}</div>
    </div>
  );
}

function ProjectMotif({ index }: { index: number }) {
  const ink = "#1c2733";
  const red = "#a63a2e";
  const ochre = "#c98a2d";
  const teal = "#496f6a";
  const paper = "#f0e7d3";
  const motifs: ReactNode[] = [
    // Jamroom: equaliser bars with a play head
    <g key="m">
      {[70, 130, 95, 165, 120, 185, 105, 150, 85, 140].map((h, i) => (
        <rect key={i} x={36 + i * 34} y={220 - h} width="20" height={h} fill={i % 3 === 0 ? red : i % 3 === 1 ? teal : ink} />
      ))}
      <circle cx="200" cy="72" r="34" fill="none" stroke={ink} strokeWidth="8" />
      <path d="M190 54 l30 18 -30 18 Z" fill={red} />
    </g>,
    // Shift Calendarizer: calendar grid with one circled day
    <g key="m">
      <rect x="70" y="36" width="260" height="190" fill={paper} stroke={ink} strokeWidth="8" />
      <rect x="70" y="36" width="260" height="44" fill={red} />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <rect key={`${r}-${c}`} x={92 + c * 48} y={98 + r * 32} width="30" height="18" fill={r === 1 && c === 3 ? ochre : teal} opacity={r === 1 && c === 3 ? 1 : 0.55} />
        ))
      )}
      <circle cx="251" cy="139" r="26" fill="none" stroke={red} strokeWidth="7" />
    </g>,
    // Shelter Donation Manager: form fields and a heart
    <g key="m">
      <rect x="56" y="40" width="288" height="186" fill={paper} stroke={ink} strokeWidth="8" />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x="82" y={66 + r * 48} width="150" height="26" fill="none" stroke={ink} strokeWidth="5" />
          <rect x="248" y={66 + r * 48} width="70" height="26" fill={r === 2 ? red : teal} opacity={r === 2 ? 1 : 0.6} />
        </g>
      ))}
      <path d="M200 118 c-26 -30 -72 -8 -60 24 c8 22 36 36 60 54 c24 -18 52 -32 60 -54 c12 -32 -34 -54 -60 -24 Z" fill={red} stroke={ink} strokeWidth="6" transform="translate(96 -58) scale(0.62)" />
    </g>,
    // Scrabble Buddy: letter tiles
    <g key="m">
      {[
        ["S", 52, 70, -6],
        ["C", 128, 52, 4],
        ["R", 204, 72, -3],
        ["A", 90, 148, 5],
        ["B", 166, 140, -5],
        ["!", 242, 150, 7],
      ].map(([letter, x, y, rot]) => (
        <g key={String(letter)} transform={`rotate(${rot} ${Number(x) + 32} ${Number(y) + 32})`}>
          <rect x={Number(x)} y={Number(y)} width="64" height="64" fill={paper} stroke={ink} strokeWidth="7" />
          <text x={Number(x) + 32} y={Number(y) + 46} textAnchor="middle" className={styles.motifLetter}>
            {letter}
          </text>
        </g>
      ))}
    </g>,
    // Audiobook Generator: waveform into an open book
    <g key="m">
      {[40, 78, 52, 96, 64, 110, 58, 88, 46, 72].map((h, i) => (
        <rect key={i} x={44 + i * 32} y={92 - h / 2} width="16" height={h} fill={i % 2 ? teal : red} />
      ))}
      <path d="M70 226 C120 200 170 200 200 222 C230 200 280 200 330 226 L330 156 C280 132 230 132 200 152 C170 132 120 132 70 156 Z" fill={paper} stroke={ink} strokeWidth="8" />
      <path d="M200 152 v70" stroke={ink} strokeWidth="6" />
    </g>,
    // Smart Autofill: cursor filling fields
    <g key="m">
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x="52" y={44 + r * 62} width="250" height="38" fill={paper} stroke={ink} strokeWidth="6" />
          <rect x="68" y={58 + r * 62} width={r === 0 ? 150 : r === 1 ? 196 : 110} height="11" fill={teal} />
        </g>
      ))}
      <path d="M268 150 L268 232 L292 210 L306 244 L326 236 L312 202 L344 202 Z" fill={ink} stroke={paper} strokeWidth="5" />
      <circle cx="268" cy="150" r="10" fill={red} />
    </g>,
    // Icon Ether: scattered particles bouncing
    <g key="m">
      {[
        [80, 70, 26, red],
        [170, 48, 18, teal],
        [268, 84, 30, ochre],
        [120, 160, 20, ink],
        [224, 178, 24, red],
        [322, 168, 16, teal],
        [66, 214, 14, ochre],
        [316, 44, 13, ink],
      ].map(([cx, cy, r, fill], i) => (
        <circle key={i} cx={Number(cx)} cy={Number(cy)} r={Number(r)} fill={String(fill)} stroke={ink} strokeWidth="5" />
      ))}
      <path d="M80 70 L170 48 L268 84 L224 178 L120 160 L80 70" fill="none" stroke={ink} strokeWidth="4" strokeDasharray="8 9" opacity="0.7" />
    </g>,
    // Bord: film frames
    <g key="m">
      <rect x="36" y="52" width="328" height="156" fill={ink} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={58 + i * 108} y="76" width="88" height="108" fill={i === 1 ? red : paper} />
          <circle cx={102 + i * 108} cy="116" r="20" fill={i === 1 ? paper : teal} />
          <path d={`M${58 + i * 108} 184 l30 -34 l24 22 l18 -16 l16 28 Z`} fill={i === 1 ? ink : ochre} />
        </g>
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={52 + i * 40} y="60" width="18" height="10" fill={paper} />
      ))}
    </g>,
  ];
  return (
    <svg viewBox="0 0 400 260" className={styles.motifSvg} aria-hidden="true" focusable="false">
      <rect x="0" y="0" width="400" height="260" fill="#e9dfca" />
      <circle cx="340" cy="36" r="70" fill={ochre} opacity="0.45" />
      <circle cx="40" cy="232" r="58" fill={teal} opacity="0.4" />
      {motifs[index % motifs.length]}
    </svg>
  );
}

export function Style16Archive() {
  const keywordBands = [
    LANDING.KEYWORDS.slice(0, 9),
    LANDING.KEYWORDS.slice(9, 18),
    LANDING.KEYWORDS.slice(18),
  ];
  const aboutPassages = [
    { label: "Fragment A — in his own words", text: ABOUT.CONTENT1 },
    { label: "Fragment B — the pasted biography", text: ABOUT.CONTENT2 },
    { label: "Fragment C — in his own words again", text: ABOUT.CONTENT3 },
  ];

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 16: Torn Paper Portrait`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className={styles.board}>
        <main className={styles.sheet}>
          <header className={styles.hero}>
            <div className={styles.topStrip}>
              <span>Style 16 — design label</span>
              <span>Torn paper portrait, pasted back wrong</span>
              <span>
                {PRODUCTS.length} fragments / {TECHSTACK.ICONS.length} tools /{" "}
                {LANDING.KEYWORDS.length} qualities
              </span>
            </div>

            <p className={styles.roleStrip}>
              <span>{LANDING.ROLE}</span>
              <span aria-hidden="true">·</span>
              <span>one poster, torn through the eyes</span>
            </p>

            <figure className={styles.faceFigure}>
              <div className={styles.faceWrap} aria-hidden="true">
                {faceStrips.map((strip) => (
                  <div
                    key={strip.y}
                    className={`${styles.stripWrap} ${styles[strip.tear]} ${styles[strip.shift]}`}
                    style={{ aspectRatio: `800 / ${strip.h}` }}>
                    <div className={styles.pieceCore} />
                    <div className={styles.stripWindow}>
                      <div
                        className={styles.stripPrint}
                        style={{
                          aspectRatio: "800 / 900",
                          transform: `translateY(${(-strip.y / 900) * 100}%)`,
                        }}>
                        <FacePrint idSuffix={strip.y} />
                      </div>
                    </div>
                  </div>
                ))}
                <div className={styles.missingCorner} aria-hidden="true" />
              </div>
              <figcaption className={styles.faceCaption}>
                Original drawn character, printed large and torn through the
                eyes. Not a portrait of Adele; the strips were pasted back
                wrong on purpose.
              </figcaption>
            </figure>

            <h1 className={styles.name} aria-label={LANDING.NAME}>
              <span className={styles.nameFirst}>Adele</span>
              <span className={styles.nameLast}>Beitvashahi</span>
            </h1>

            <TornPiece tear="tearC" className={styles.introPiece}>
              <p className={styles.intro}>
                {LANDING.CONTENT}{" "}
                <strong>
                  {LANDING.KEYWORDS.slice(0, 6).join(", ")}
                </strong>
                , and {LANDING.KEYWORDS[10]}.
              </p>
              <p className={styles.extras}>{LANDING.EXTRAS}</p>
            </TornPiece>

            <nav className={styles.contactSlips} aria-label="Contact links">
              {contactLinks.map(([label, href], i) => (
                <a
                  key={label}
                  href={href}
                  className={`${styles.contactSlip} ${styles[`slipTilt${(i % 3) + 1}`]}`}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer">
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>

            <div className={styles.keywordBands} role="group" aria-label="Engineering qualities, complete list">
              {keywordBands.map((band, bandIndex) => (
                <p
                  key={bandIndex}
                  className={`${styles.keywordBand} ${styles[`bandShift${bandIndex + 1}`]}`}>
                  {band.map((keyword, i) => (
                    <span key={keyword}>
                      <small>{String(bandIndex * 9 + i + 1).padStart(2, "0")}</small>{" "}
                      {keyword}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </header>

          <section className={styles.section} aria-labelledby="s16-work">
            <div className={styles.sectionHead}>
              <span className={styles.sectionLabel}>Pasted back, piece by piece</span>
              <h2 id="s16-work">Work, in fragments</h2>
              <span className={styles.sectionCount}>{PRODUCTS.length} torn layers</span>
            </div>

            <div className={styles.projects}>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
                return (
                  <TornPiece
                    key={product.TITLE}
                    tear={["tearA", "tearB", "tearC", "tearD"][index % 4]}
                    className={`${styles.projectPiece} ${
                      index % 2 ? styles.projectFlip : ""
                    } ${styles[`layerTilt${(index % 3) + 1}`]}`}>
                    <article className={styles.project}>
                      <figure className={styles.projectFigure}>
                        {thumbnail ? (
                          <img
                            className={styles.projectImage}
                            src={thumbnail}
                            alt={`${product.TITLE} preview`}
                            loading="lazy"
                          />
                        ) : (
                          <ProjectMotif index={index} />
                        )}
                        <figcaption>
                          {thumbnail
                            ? "Print fragment, torn from the poster"
                            : "Drawn fragment, no print on file"}
                        </figcaption>
                      </figure>
                      <div className={styles.projectBody}>
                        <p className={styles.fragmentLabel}>
                          Fragment {String(index + 1).padStart(2, "0")} of{" "}
                          {PRODUCTS.length}
                        </p>
                        <h3>{product.TITLE}</h3>
                        {product.CONTENT.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                        <p className={styles.stackLabel}>
                          Pasted on with {product.STACK.length}{" "}
                          {product.STACK.length === 1 ? "tool" : "tools"}
                        </p>
                        <ul
                          className={styles.stackSlips}
                          aria-label={`${product.TITLE} technology stack`}>
                          {product.STACK.map((tech) => (
                            <li key={tech}>{prettyTechName(tech)}</li>
                          ))}
                        </ul>
                        <div className={styles.projectLinks}>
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
                  </TornPiece>
                );
              })}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="s16-about">
            <div className={styles.sectionHead}>
              <span className={styles.sectionLabel}>Reassembled, gaps showing</span>
              <h2 id="s16-about">About, pasted together</h2>
              <span className={styles.sectionCount}>3 fragments, in order</span>
            </div>
            <div className={styles.aboutGrid}>
              {aboutPassages.map((passage, passageIndex) => (
                <TornPiece
                  key={passage.label}
                  tear={["tearB", "tearD", "tearA"][passageIndex]}
                  className={`${styles.aboutPiece} ${styles[`layerTilt${passageIndex + 1}`]}`}>
                  <article className={styles.aboutFragment}>
                    <h3>{passage.label}</h3>
                    {passage.text.split("\n\n").map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </article>
                </TornPiece>
              ))}
            </div>
            <TornPiece tear="tearC" className={styles.educationPiece}>
              <div className={styles.education}>
                <span>Education slip</span>
                <strong>{EDUCATION.TITLE}</strong>
                <p>{EDUCATION.DEGREE}</p>
              </div>
            </TornPiece>
          </section>

          <section className={styles.section} aria-labelledby="s16-stack">
            <div className={styles.sectionHead}>
              <span className={styles.sectionLabel}>Torn index slips</span>
              <h2 id="s16-stack">The tool drawer</h2>
              <span className={styles.sectionCount}>
                {TECHSTACK.ICONS.length} slips, numbered
              </span>
            </div>
            <ol className={styles.indexSlips}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li
                  key={tech}
                  className={styles[`slipTilt${(index % 3) + 1}`]}>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  {prettyTechName(tech)}
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section} aria-labelledby="s16-blog">
            <div className={styles.sectionHead}>
              <span className={styles.sectionLabel}>Loose pieces</span>
              <h2 id="s16-blog">Writing fragments</h2>
              <span className={styles.sectionCount}>{BLOGPOSTS.length} pieces</span>
            </div>
            <div className={styles.blogGrid}>
              {BLOGPOSTS.map((post, index) => (
                <TornPiece
                  key={post.LINK}
                  tear={index % 2 ? "tearD" : "tearB"}
                  className={`${styles.blogPiece} ${styles[`layerTilt${index + 1}`]}`}>
                  <article className={styles.blogFragment}>
                    <p className={styles.fragmentLabel}>
                      Loose piece {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3>
                      <a href={post.LINK} target="_blank" rel="noreferrer">
                        {post.TITLE} <span aria-hidden="true">↗</span>
                      </a>
                    </h3>
                  </article>
                </TornPiece>
              ))}
            </div>
          </section>

          <footer className={styles.colophon}>
            <div>
              <p className={styles.colophonName}>{LANDING.NAME}</p>
              <p>
                {LANDING.ROLE} — poster torn, pasted back, still readable.
              </p>
            </div>
            <nav aria-label="Contact links, repeated">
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
          </footer>
        </main>
        <FavoritesFooter />
        <StylePager currentStyle={16} archive />
      </div>
    </>
  );
}


