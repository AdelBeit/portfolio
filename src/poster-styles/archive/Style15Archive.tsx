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
import styles from "../../../styles/archive/Style15Archive.module.css";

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

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/* Original code-drawn builder character. Not a portrait, not an existing
   character: spiked charcoal hair with a vermilion rim edge, screentone
   cheek shadow, high-collared jacket with a code-bracket patch, cropped
   hard by the hero panel trim over radiating speed lines. */
function BuilderFigure() {
  const speedLines = Array.from({ length: 28 }, (_, i) => {
    const angle = (i / 28) * Math.PI * 2;
    const inner = 215 + (i % 4) * 26;
    const outer = 560;
    return {
      x1: 320 + Math.cos(angle) * inner,
      y1: 330 + Math.sin(angle) * inner,
      x2: 320 + Math.cos(angle) * outer,
      y2: 330 + Math.sin(angle) * outer,
      wide: i % 5 === 0,
    };
  });
  const hair =
    "M150 345 L112 175 L202 238 L182 102 L276 188 L298 48 L368 168 L452 58 L458 192 L548 122 L502 262 L572 306 L474 338 L436 292 L398 356 L352 268 L306 362 L262 272 L222 358 L196 282 Z";
  return (
    <svg
      className={styles.figure}
      viewBox="0 0 640 760"
      role="img"
      aria-label="Original drawn anime-style builder character with spiked hair and a high-collared jacket, printed in vermilion and charcoal">
      <defs>
        <pattern id="s15-tone" width="11" height="11" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2.4" className={styles.toneDot} />
        </pattern>
        <pattern id="s15-tone-red" width="13" height="13" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="3" className={styles.toneDotRed} />
        </pattern>
      </defs>

      <g aria-hidden="true" className={styles.speedLines}>
        {speedLines.map((line, i) => (
          <line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            strokeWidth={line.wide ? 7 : 3}
          />
        ))}
      </g>
      <circle cx="320" cy="330" r="238" fill="url(#s15-tone-red)" className={styles.haloTone} aria-hidden="true" />
      <text x="18" y="150" className={styles.bracketGhost} aria-hidden="true">
        {"</>"}
      </text>

      {/* vermilion rim-light copy of the hair silhouette, offset behind */}
      <path d={hair} transform="translate(14 -10)" className={styles.hairRim} aria-hidden="true" />

      {/* jacket / shoulders, cropped by the panel bottom */}
      <path
        d="M96 760 C116 628 202 556 320 550 C438 556 532 628 556 760 Z"
        className={styles.jacket}
      />
      <path d="M252 556 L320 668 L388 556 L352 540 L320 596 L288 540 Z" className={styles.collar} />
      <path d="M288 548 L320 604 L352 548 L340 760 L300 760 Z" className={styles.shirt} />
      <line x1="320" y1="604" x2="320" y2="760" className={styles.zipper} />
      <path d="M118 760 L470 586 L506 640 L196 760 Z" className={styles.strap} aria-hidden="true" />
      <g aria-hidden="true">
        <rect x="150" y="648" width="104" height="58" className={styles.patch} />
        <text x="202" y="688" textAnchor="middle" className={styles.patchText}>
          {"</>"}
        </text>
      </g>

      {/* neck and face */}
      <path d="M288 478 L288 556 C288 580 352 580 352 556 L352 478 Z" className={styles.skin} />
      <path d="M288 478 L352 478 L352 516 C330 532 306 528 288 512 Z" className={styles.neckShadow} />
      <ellipse cx="196" cy="356" rx="24" ry="40" className={styles.skin} />
      <ellipse cx="444" cy="356" rx="24" ry="40" className={styles.skin} />
      <circle cx="452" cy="398" r="8" className={styles.stud} aria-hidden="true" />
      <path
        d="M320 168 C402 168 446 232 443 326 C440 420 396 494 320 526 C244 494 200 420 197 326 C194 232 238 168 320 168 Z"
        className={styles.skin}
      />
      <path
        d="M392 196 C430 240 444 300 440 372 C436 442 404 496 356 518 C398 440 402 300 392 196 Z"
        fill="url(#s15-tone)"
        aria-hidden="true"
      />

      {/* brows, eyes, nose, mouth */}
      <path d="M226 338 L308 322 L312 340 L234 356 Z" className={styles.brow} />
      <path d="M414 338 L332 322 L328 340 L406 356 Z" className={styles.brow} />
      <path d="M232 372 L302 358 L294 392 L246 396 Z" className={styles.eyeWhite} />
      <path d="M408 372 L338 358 L346 392 L394 396 Z" className={styles.eyeWhite} />
      <circle cx="270" cy="376" r="15" className={styles.iris} />
      <circle cx="370" cy="376" r="15" className={styles.iris} />
      <circle cx="270" cy="376" r="7" className={styles.pupil} />
      <circle cx="370" cy="376" r="7" className={styles.pupil} />
      <circle cx="275" cy="370" r="3.4" className={styles.highlight} />
      <circle cx="375" cy="370" r="3.4" className={styles.highlight} />
      <path d="M228 374 L306 356" className={styles.lash} />
      <path d="M412 374 L334 356" className={styles.lash} />
      <path d="M322 392 L312 434 L330 440" className={styles.nose} />
      <path d="M282 472 C306 486 340 486 362 468" className={styles.mouth} />
      <path d="M238 428 L272 436 M402 428 L368 436" className={styles.cheekLine} aria-hidden="true" />

      {/* hair mass over the forehead, strand lines in the one hue */}
      <path d={hair} className={styles.hair} />
      <g aria-hidden="true" className={styles.strands}>
        <path d="M262 272 L300 150" />
        <path d="M352 268 L372 140" />
        <path d="M222 358 L238 220" />
        <path d="M398 356 L430 214" />
        <path d="M306 362 L322 210" />
      </g>
      <path
        d="M150 345 L112 175 L202 238 L182 102 L276 188"
        className={styles.hairEdge}
        aria-hidden="true"
      />
    </svg>
  );
}

const motifShapes: ReactNode[] = [
  /* Jamroom: equaliser bars and notes */
  <g key="m0">
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={52 + i * 38} y={150 - [70, 112, 52, 128, 84, 104][i]} width="24" height={[70, 112, 52, 128, 84, 104][i]} className={i % 2 ? "motifRed" : "motifInk"} />
    ))}
    <circle cx="272" cy="52" r="15" className="motifRed" />
    <rect x="283" y="14" width="7" height="42" className="motifInk" />
    <path d="M283 14 L312 26 L312 44 L283 32 Z" className="motifInk" />
  </g>,
  /* Shift Calendarizer: calendar grid, one day stamped */
  <g key="m1">
    <rect x="66" y="34" width="188" height="152" className="motifPaper" />
    <rect x="66" y="34" width="188" height="34" className="motifRed" />
    {[0, 1, 2, 3].map((r) =>
      [0, 1, 2, 3, 4].map((c) => (
        <rect key={`${r}-${c}`} x={80 + c * 34} y={82 + r * 24} width="22" height="14" className={r === 1 && c === 2 ? "motifRed" : "motifTone"} />
      ))
    )}
    <path d="M196 118 L210 134 L238 100" className="motifCheck" />
  </g>,
  /* Shelter Donation Manager: donation box */
  <g key="m2">
    <path d="M96 96 L224 96 L240 196 L80 196 Z" className="motifInk" />
    <rect x="86" y="76" width="148" height="22" className="motifRed" />
    <rect x="132" y="84" width="56" height="7" className="motifPaperPlain" />
    <circle cx="160" cy="44" r="24" className="motifRed" />
    <text x="160" y="55" textAnchor="middle" className="motifCoin">$</text>
    <path d="M160 168 C138 146 124 132 124 118 C124 106 140 102 160 118 C180 102 196 106 196 118 C196 132 182 146 160 168 Z" className="motifPaperPlain" />
  </g>,
  /* Scrabble Buddy: letter tiles */
  <g key="m3">
    {["S", "C", "R", "A", "B"].map((letter, i) => (
      <g key={letter + i} transform={`translate(${34 + i * 52} ${i % 2 ? 84 : 62}) rotate(${i % 2 ? 5 : -5} 23 23)`}>
        <rect width="46" height="46" className={i === 2 ? "motifRed" : "motifPaper"} />
        <text x="23" y="33" textAnchor="middle" className={i === 2 ? "motifTileLight" : "motifTile"}>{letter}</text>
      </g>
    ))}
    <rect x="34" y="168" width="252" height="12" className="motifInk" />
    <rect x="34" y="188" width="176" height="12" className="motifTone" />
  </g>,
  /* Audiobook Generator: open book, waveform rising */
  <g key="m4">
    <path d="M160 62 C128 42 88 40 52 52 L52 178 C88 166 128 168 160 188 C192 168 232 166 268 178 L268 52 C232 40 192 42 160 62 Z" className="motifPaper" />
    <line x1="160" y1="62" x2="160" y2="188" className="motifSpine" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <rect key={i} x={76 + i * 24} y={118 - [18, 34, 52, 70, 52, 34, 18][i] / 2} width="11" height={[18, 34, 52, 70, 52, 34, 18][i]} className={i === 3 ? "motifRed" : "motifInk"} />
    ))}
  </g>,
  /* Smart Autofill: form fields, cursor arrow */
  <g key="m5">
    <rect x="62" y="26" width="168" height="168" className="motifPaper" />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x="82" y={52 + i * 44} width="128" height="26" className="motifField" />
        <rect x="90" y={61 + i * 44} width={[92, 64, 104][i]} height="8" className={i === 1 ? "motifRed" : "motifInk"} />
      </g>
    ))}
    <path d="M216 128 L216 196 L236 176 L248 204 L264 196 L252 168 L278 168 Z" className="motifRed" />
  </g>,
  /* Icon Ether: particles in orbit */
  <g key="m6">
    <ellipse cx="160" cy="110" rx="122" ry="58" className="motifOrbit" />
    <ellipse cx="160" cy="110" rx="122" ry="58" transform="rotate(38 160 110)" className="motifOrbit" />
    <circle cx="160" cy="110" r="26" className="motifRed" />
    <text x="160" y="120" textAnchor="middle" className="motifCoin">{"</>"}</text>
    {[[52, 66], [268, 60], [84, 168], [244, 164], [160, 26], [160, 194]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={i % 2 ? 10 : 14} className={i % 2 ? "motifInk" : "motifPaper"} />
    ))}
  </g>,
  /* Bord: film strip / watchlist screen */
  <g key="m7">
    <rect x="52" y="40" width="216" height="140" className="motifInk" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={66 + i * 50} y="52" width="30" height="16" className="motifPaperPlain" />
        <rect x={66 + i * 50} y="152" width="30" height="16" className="motifPaperPlain" />
      </g>
    ))}
    <path d="M138 84 L138 138 L188 111 Z" className="motifRed" />
    <rect x="86" y="192" width="148" height="10" className="motifTone" />
  </g>,
];

function ChapterMotif({ index, title }: { index: number; title: string }) {
  return (
    <svg
      className={styles.motif}
      viewBox="0 0 320 220"
      role="img"
      aria-label={`Drawn duotone motif for ${title}`}>
      <defs>
        <pattern id={`s15-motif-tone-${index}`} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2.2" className={styles.toneDot} />
        </pattern>
      </defs>
      <rect width="320" height="220" fill={`url(#s15-motif-tone-${index})`} aria-hidden="true" />
      <g className={styles.motifArt}>{motifShapes[index]}</g>
    </svg>
  );
}

function ContactStrip({ label }: { label: string }) {
  return (
    <nav className={styles.contactStrip} aria-label={label}>
      {contactLinks.map(([name, href]) => (
        <a key={name} href={href} target="_blank" rel="noreferrer">
          {name}
          <span aria-hidden="true"> ↗</span>
        </a>
      ))}
    </nav>
  );
}

export function Style15Archive() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  const surname = restName.join(" ");
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 15: Duotone Anime`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed:wght@500;600;700&family=Barlow:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className={styles.page}>
        <main className={styles.sheet}>
          {/* ---------- Hero panel ---------- */}
          <header className={styles.hero}>
            <div className={styles.spineBar}>
              <span>Vol. 15</span>
              <span className={styles.spineNote}>One-hue manga print · vermilion + charcoal</span>
              <span>{LANDING.ROLE}</span>
            </div>

            <div className={styles.heroPanel}>
              <p className={styles.verticalCaption} aria-hidden="true">
                Portfolio volume — printed in one hue
              </p>
              <div className={styles.figureWrap}>
                <BuilderFigure />
                <p className={styles.figureCaption}>
                  Original drawn builder character. Not a portrait of {firstName}.
                </p>
              </div>

              <div className={styles.heroText}>
                <p className={styles.kicker}>
                  {LANDING.ROLE} · {PRODUCTS.length} chapters · {TECHSTACK.ICONS.length} tools
                </p>
                <div className={styles.speechBubble}>
                  <p>
                    {LANDING.CONTENT}{" "}
                    <strong>accessible, lightweight, scalable, fast, secure, responsive</strong>{" "}
                    — the full list is printed below.
                  </p>
                </div>
                <div className={styles.narratorBox}>
                  <p className={styles.narratorLabel}>Narrator</p>
                  <p>{LANDING.EXTRAS}</p>
                </div>
              </div>

              <h1 className={styles.name} aria-label={LANDING.NAME}>
                <span className={styles.nameFirst} aria-hidden="true">
                  {firstName}
                </span>
                <span className={styles.nameLast} aria-hidden="true">
                  {surname}
                </span>
              </h1>
              <p className={styles.volumeNote}>
                Volume and chapter numbers are design labels. Every other number on this
                sheet is a true count from the portfolio data.
              </p>
            </div>

            <ContactStrip label="Contact links" />

            <div className={styles.keywordWall}>
              <p className={styles.keywordIntro}>
                {LANDING.CONTENT} software that is —{" "}
                <span className={styles.keywordCount}>
                  all {LANDING.KEYWORDS.length} qualities, verbatim:
                </span>
              </p>
              <ul className={styles.keywords}>
                {LANDING.KEYWORDS.map((keyword, i) => (
                  <li key={keyword} className={i % 3 === 0 ? styles.keywordHot : undefined}>
                    {keyword}
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {/* ---------- Chapters ---------- */}
          <section className={styles.section} aria-labelledby="s15-chapters">
            <div className={styles.sectionHead}>
              <p className={styles.sectionKicker}>The story so far</p>
              <h2 id="s15-chapters" className={styles.sectionTitle}>
                Chapters <span>01–{pad(PRODUCTS.length)}</span>
              </h2>
              <p className={styles.sectionNote}>
                Eight projects, printed as manga chapters. Thumbnails are duotoned into
                the same vermilion run; the rest are drawn motifs.
              </p>
            </div>

            {PRODUCTS.map((product, index) => {
              const thumbnail =
                "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.chapter} ${index % 2 ? styles.chapterFlip : ""}`}>
                  <div className={styles.chapterTab} aria-hidden="true">
                    Chapter {pad(index + 1)}
                  </div>
                  <figure className={styles.chapterFigure}>
                    {thumbnail ? (
                      <span className={styles.thumbWrap}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumbnail}
                          alt={`Screenshot thumbnail for ${product.TITLE}`}
                          loading="lazy"
                        />
                      </span>
                    ) : (
                      <ChapterMotif index={index} title={product.TITLE} />
                    )}
                    <figcaption>
                      {thumbnail
                        ? `${product.TITLE}, screenshot printed in one hue.`
                        : `${product.TITLE}, drawn chapter motif.`}
                    </figcaption>
                  </figure>
                  <div className={styles.chapterBody}>
                    <h3 className={styles.chapterTitle}>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.captionPanel}>
                        {paragraph}
                      </p>
                    ))}
                    <p className={styles.stackLabel}>
                      Equipment used · {product.STACK.length} items
                    </p>
                    <ul className={styles.stackTags}>
                      {product.STACK.map((tech) => (
                        <li key={tech}>{prettyTechName(tech)}</li>
                      ))}
                    </ul>
                    <div className={styles.chapterLinks}>
                      {product.LINKS.LINK ? (
                        <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                          Read live ↗
                        </a>
                      ) : null}
                      {product.LINKS.CODE ? (
                        <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                          Source code ↗
                        </a>
                      ) : null}
                      {product.LINKS.VIDEO ? (
                        <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                          Watch demo ↗
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          {/* ---------- Character file / about ---------- */}
          <section className={styles.section} aria-labelledby="s15-origin">
            <div className={styles.sectionHead}>
              <p className={styles.sectionKicker}>Character file</p>
              <h2 id="s15-origin" className={styles.sectionTitle}>
                Origin <span>story</span>
              </h2>
              <p className={styles.sectionNote}>
                {ABOUT.TITLE}, in the character&rsquo;s own panels. The drawn figure on
                the cover is an original character, not a portrait.
              </p>
            </div>

            <div className={styles.originGrid}>
              <div className={styles.originBlock}>
                <h3 className={styles.originLabel}>Speech panels · first person</h3>
                {paragraphs(ABOUT.CONTENT1).map((paragraph) => (
                  <p key={paragraph} className={styles.speechPanel}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className={styles.originBlock}>
                <h3 className={styles.originLabel}>Narrator panels · third person</h3>
                {paragraphs(ABOUT.CONTENT2).map((paragraph) => (
                  <p key={paragraph} className={styles.narratorPanel}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className={styles.originBlock}>
                <h3 className={styles.originLabel}>Diary panels · off duty</h3>
                {paragraphs(ABOUT.CONTENT3).map((paragraph) => (
                  <p key={paragraph} className={styles.diaryPanel}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className={styles.trainingStamp}>
              <p className={styles.stampLabel}>Training arc</p>
              <p className={styles.stampSchool}>{EDUCATION.TITLE}</p>
              <p className={styles.stampDegree}>{EDUCATION.DEGREE}</p>
            </div>
          </section>

          {/* ---------- Equipment index / stack ---------- */}
          <section className={styles.section} aria-labelledby="s15-equipment">
            <div className={styles.sectionHead}>
              <p className={styles.sectionKicker}>Character sheet</p>
              <h2 id="s15-equipment" className={styles.sectionTitle}>
                Equipment <span>index</span>
              </h2>
              <p className={styles.sectionNote}>
                All {TECHSTACK.ICONS.length} tools in the kit, slot by slot. Slots are an
                index only, not a proficiency rating.
              </p>
            </div>
            <ol className={styles.equipmentGrid}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li key={tech} className={index % 5 === 0 ? styles.slotHot : undefined}>
                  <span className={styles.slotNumber} aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                  <span className={styles.slotName}>{prettyTechName(tech)}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- Bonus chapters / blog ---------- */}
          <section className={styles.section} aria-labelledby="s15-bonus">
            <div className={styles.sectionHead}>
              <p className={styles.sectionKicker}>After the main story</p>
              <h2 id="s15-bonus" className={styles.sectionTitle}>
                Bonus <span>chapters</span>
              </h2>
            </div>
            <div className={styles.bonusGrid}>
              {BLOGPOSTS.map((post, index) => (
                <article key={post.LINK} className={styles.bonusPanel}>
                  <p className={styles.bonusTab} aria-hidden="true">
                    Bonus {pad(index + 1)}
                  </p>
                  <h3 className={styles.bonusTitle}>
                    <a href={post.LINK} target="_blank" rel="noreferrer">
                      {post.TITLE} <span aria-hidden="true">↗</span>
                    </a>
                  </h3>
                </article>
              ))}
            </div>
          </section>

          <footer className={styles.colophon}>
            <p className={styles.colophonName}>
              {LANDING.NAME} · {LANDING.ROLE}
            </p>
            <p>
              Vol. 15, one-hue print: vermilion and charcoal on grey stock, grain through
              every ink. Character drawn in code for this sheet.
            </p>
            <ContactStrip label="Contact links, colophon" />
          </footer>
        </main>
        <FavoritesFooter />
        <StylePager currentStyle={15} archive />
      </div>
    </>
  );
}
