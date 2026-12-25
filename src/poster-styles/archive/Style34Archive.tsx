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
import styles from "../../../styles/archive/Style34Archive.module.css";

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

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

/* Eight-point star (khatam), the governing tile motif. */
function Star({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <polygon points="50,2 61.5,22.3 84,16 77.7,38.5 98,50 77.7,61.5 84,84 61.5,77.7 50,98 38.5,77.7 16,84 22.3,61.5 2,50 22.3,38.5 16,16 38.5,22.3" />
      <circle cx="50" cy="50" r="10" className={styles.starCore} />
    </svg>
  );
}

/* Arabesque vine: a climbing stem with spiral tendrils, split leaves and
   palmette buds, plotted by hand. `flip` mirrors it for the facing side. */
function Vine({ className, flip = false }: { className?: string; flip?: boolean }) {
  const leaves: Array<[number, number, number, number]> = [
    // x, y, rotation, scale
    [38, 470, -38, 1],
    [30, 392, 30, 0.9],
    [42, 316, -34, 1],
    [28, 240, 28, 0.85],
    [40, 168, -30, 0.9],
    [30, 104, 24, 0.75],
  ];
  const tendrils: Array<[number, number, number]> = [
    [52, 430, 1],
    [44, 352, -1],
    [54, 276, 1],
    [42, 204, -1],
    [50, 136, 1],
    [40, 74, -1],
  ];
  return (
    <svg
      className={className}
      viewBox="0 0 110 540"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path
        className={styles.vineStem}
        d="M34 536 C58 470 18 428 40 368 C60 314 20 276 40 220 C58 170 24 132 42 82 C54 48 40 24 52 6"
      />
      {tendrils.map(([x, y, dir]) => (
        <path
          key={`${x}-${y}`}
          className={styles.vineTendril}
          d={`M${x} ${y} c ${26 * dir} -4 ${34 * dir} -26 ${20 * dir} -38 c ${-11 * dir} -9 ${-26 * dir} -2 ${-24 * dir} 10 c ${2 * dir} 10 ${16 * dir} 11 ${18 * dir} 2`}
        />
      ))}
      {leaves.map(([x, y, rot, scale]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
          <path className={styles.vineLeaf} d="M0 0 C16 -8 26 -26 24 -48 C8 -40 -4 -22 0 0 Z" />
          <path className={styles.vineLeafVein} d="M1 -3 C8 -16 15 -30 21 -44" />
          <path className={styles.vineLeaf} d="M0 0 C-14 -6 -22 -20 -22 -38 C-8 -32 2 -18 0 0 Z" />
        </g>
      ))}
      {[
        [52, 448],
        [40, 294],
        [48, 150],
      ].map(([x, y]) => (
        <g key={`bud-${x}-${y}`} transform={`translate(${x} ${y})`}>
          <path className={styles.vineBud} d="M0 14 C-11 2 -11 -14 0 -26 C11 -14 11 2 0 14 Z" />
          <path className={styles.vineLeafVein} d="M0 10 L0 -20" />
          <circle cx="0" cy="-30" r="3.4" className={styles.vineDot} />
        </g>
      ))}
      {[
        [70, 398],
        [66, 238],
        [68, 96],
      ].map(([x, y]) => (
        <circle key={`dot-${x}-${y}`} cx={x} cy={y} r="3" className={styles.vineDot} />
      ))}
    </svg>
  );
}

/* Gold medallion: concentric star geometry for the arch crown. */
function Medallion({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="96" className={styles.medallionRing} />
      <circle cx="100" cy="100" r="82" className={styles.medallionRingThin} />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * Math.PI) / 8;
        const x = 100 + 89 * Math.cos(angle);
        const y = 100 + 89 * Math.sin(angle);
        return <circle key={i} cx={x} cy={y} r="3.2" className={styles.medallionDot} />;
      })}
      <polygon
        className={styles.medallionStar}
        points="100,22 118,68 155,45 132,82 178,100 132,118 155,155 118,132 100,178 82,132 45,155 68,118 22,100 68,82 45,45 82,68"
      />
      <polygon
        className={styles.medallionStarInner}
        points="100,52 111,80 134,66 120,89 148,100 120,111 134,134 111,120 100,148 89,120 66,134 80,111 52,100 80,89 66,66 89,80"
      />
      <circle cx="100" cy="100" r="17" className={styles.medallionCore} />
      <circle cx="100" cy="100" r="7" className={styles.medallionDot} />
    </svg>
  );
}

function Cypress({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path className={styles.sceneCypress} d="M0 0 C-9 -26 -8 -58 0 -88 C8 -58 9 -26 0 0 Z" />
      <path className={styles.sceneCypressLine} d="M0 -6 C-3 -30 -3 -56 0 -80" />
      <rect x="-1.6" y="0" width="3.2" height="9" className={styles.sceneTrunk} />
    </g>
  );
}

/* One drawn motif per project, set into the miniature garden. */
function SceneMotif({ index }: { index: number }) {
  switch (index) {
    case 0: // Jamroom: instruments and sound rings
      return (
        <g className={styles.motif}>
          <circle cx="200" cy="196" r="46" className={styles.motifRing} />
          <circle cx="200" cy="196" r="64" className={styles.motifRingFaint} />
          <path className={styles.motifFill} d="M178 226 v-52 l34 -9 v52" />
          <ellipse cx="168" cy="228" rx="13" ry="9" className={styles.motifGold} />
          <ellipse cx="202" cy="219" rx="13" ry="9" className={styles.motifGold} />
          <circle cx="248" cy="182" r="7" className={styles.motifRed} />
          <path className={styles.motifLine} d="M255 182 v-34 q14 3 16 16" />
          <circle cx="150" cy="176" r="6" className={styles.motifRed} />
          <path className={styles.motifLine} d="M156 176 v-30 q12 3 14 14" />
        </g>
      );
    case 1: // Shift Calendarizer: calendar leaf
      return (
        <g className={styles.motif}>
          <rect x="152" y="146" width="96" height="92" rx="6" className={styles.motifPaper} />
          <rect x="152" y="146" width="96" height="24" rx="6" className={styles.motifRed} />
          {[170, 196, 222].map((x) => (
            <circle key={x} cx={x} cy="146" r="5" className={styles.motifGold} />
          ))}
          {[186, 206, 224].map((y) =>
            [166, 188, 210].map((x) => (
              <rect key={`${x}-${y}`} x={x} y={y - 7} width="14" height="12" className={styles.motifCell} />
            ))
          )}
          <path className={styles.motifCheck} d="M188 206 l7 7 l13 -14" />
        </g>
      );
    case 2: // Shelter Donation Manager: house with a heart
      return (
        <g className={styles.motif}>
          <path className={styles.motifPaper} d="M146 238 v-56 l54 -40 l54 40 v56 Z" />
          <path className={styles.motifRed} d="M138 186 L200 136 L262 186 L248 186 L200 148 L152 186 Z" />
          <path
            className={styles.motifHeart}
            d="M200 226 c-22 -16 -30 -26 -30 -38 c0 -10 8 -17 17 -17 c6 0 11 3 13 8 c2 -5 7 -8 13 -8 c9 0 17 7 17 17 c0 12 -8 22 -30 38 Z"
          />
          <rect x="160" y="196" width="16" height="20" className={styles.motifCell} />
          <rect x="224" y="196" width="16" height="20" className={styles.motifCell} />
        </g>
      );
    case 3: // Scrabble Buddy: letter tiles
      return (
        <g className={styles.motif}>
          {[
            [140, 196, "S"],
            [178, 182, "C"],
            [216, 196, "R"],
            [254, 182, "A"],
          ].map(([x, y, letter]) => (
            <g key={letter as string}>
              <rect x={x as number} y={y as number} width="36" height="40" rx="4" className={styles.motifTile} />
              <text x={(x as number) + 18} y={(y as number) + 29} className={styles.motifLetter}>
                {letter}
              </text>
            </g>
          ))}
          <path className={styles.motifLine} d="M132 248 h140" />
        </g>
      );
    case 4: // Audiobook Generator: open book, sound arcs
      return (
        <g className={styles.motif}>
          <path className={styles.motifPaper} d="M200 176 c-22 -14 -48 -16 -68 -8 v64 c20 -8 46 -6 68 8 c22 -14 48 -16 68 -8 v-64 c-20 -8 -46 -6 -68 8 Z" />
          <path className={styles.motifLine} d="M200 176 v64" />
          {[188, 202, 216].map((y) => (
            <g key={y}>
              <path className={styles.motifTextLine} d={`M146 ${y} c14 -5 30 -5 42 2`} />
              <path className={styles.motifTextLine} d={`M212 ${y + 2} c12 -7 28 -7 42 -2`} />
            </g>
          ))}
          <path className={styles.motifArc} d="M172 138 a40 40 0 0 1 56 0" />
          <path className={styles.motifArc} d="M156 124 a62 62 0 0 1 88 0" />
          <circle cx="200" cy="150" r="6" className={styles.motifGold} />
        </g>
      );
    case 5: // Smart Autofill: form and cursor
      return (
        <g className={styles.motif}>
          <rect x="150" y="140" width="100" height="104" rx="6" className={styles.motifPaper} />
          {[162, 188, 214].map((y) => (
            <g key={y}>
              <rect x="164" y={y} width="52" height="14" className={styles.motifCell} />
              <path className={styles.motifCheck} d={`M226 ${y + 7} l5 5 l9 -10`} />
            </g>
          ))}
          <path className={styles.motifCursor} d="M232 214 l26 30 l-14 3 l7 16 l-9 4 l-7 -16 l-11 9 Z" />
        </g>
      );
    case 6: // Icon Ether: scattered star-icons
      return (
        <g className={styles.motif}>
          {[
            [150, 168, 16],
            [200, 146, 22],
            [252, 172, 15],
            [172, 216, 13],
            [228, 222, 18],
            [200, 196, 10],
          ].map(([x, y, r], i) => (
            <polygon
              key={i}
              className={i % 2 ? styles.motifStarTurq : styles.motifStarGold}
              points={`${x},${y - r} ${x + r * 0.24},${y - r * 0.24} ${x + r},${y} ${x + r * 0.24},${y + r * 0.24} ${x},${y + r} ${x - r * 0.24},${y + r * 0.24} ${x - r},${y} ${x - r * 0.24},${y - r * 0.24}`}
            />
          ))}
          <circle cx="200" cy="196" r="58" className={styles.motifRingFaint} />
        </g>
      );
    default: // Bord: film frames
      return (
        <g className={styles.motif}>
          <rect x="138" y="152" width="124" height="88" rx="6" className={styles.motifFilm} />
          {[162, 186, 210, 234].map((x) => (
            <g key={x}>
              <rect x={x} y="160" width="12" height="9" className={styles.motifSprocket} />
              <rect x={x} y="223" width="12" height="9" className={styles.motifSprocket} />
            </g>
          ))}
          <path className={styles.motifPlay} d="M188 176 l34 20 l-34 20 Z" />
          <path className={styles.motifLine} d="M150 248 h100" />
        </g>
      );
  }
}

/* A drawn miniature: flat horizon bands, gold sun, lapis hills, garden
   foreground, cypresses and a pavilion arch behind the project motif. */
function MiniatureScene({ index }: { index: number }) {
  return (
    <svg
      className={styles.sceneSvg}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <rect x="0" y="0" width="400" height="150" className={styles.sceneSky} />
      <circle cx="322" cy="58" r="27" className={styles.sceneSun} />
      <circle cx="322" cy="58" r="38" className={styles.sceneSunHalo} />
      {[
        [58, 44],
        [118, 30],
        [196, 52],
        [262, 34],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} className={styles.sceneBird} d={`M${x - 11} ${y} q11 -9 22 0 q11 -9 22 0`} />
      ))}
      <path className={styles.sceneHillsFar} d="M0 150 L64 104 L128 138 L196 96 L268 134 L336 102 L400 140 L400 300 L0 300 Z" />
      <path className={styles.sceneHillsNear} d="M0 196 L84 156 L168 188 L252 150 L330 186 L400 158 L400 300 L0 300 Z" />
      <rect x="0" y="238" width="400" height="62" className={styles.sceneGarden} />
      <path className={styles.sceneStream} d="M0 272 C90 258 150 286 230 272 C300 260 350 280 400 268 L400 300 L0 300 Z" />
      {[
        [36, 262],
        [88, 278],
        [316, 276],
        [364, 260],
        [128, 288],
        [276, 290],
      ].map(([x, y]) => (
        <g key={`flower-${x}-${y}`}>
          <circle cx={x} cy={y} r="4.4" className={styles.sceneFlower} />
          <circle cx={x} cy={y} r="1.7" className={styles.sceneFlowerCore} />
        </g>
      ))}
      <Cypress x={52} y={244} s={1.05} />
      <Cypress x={350} y={248} s={1.15} />
      <Cypress x={98} y={252} s={0.72} />
      <Cypress x={306} y={254} s={0.68} />
      <path className={styles.scenePavilion} d="M118 244 v-84 c0 -34 36 -58 82 -58 c46 0 82 24 82 58 v84" />
      <path className={styles.scenePavilionInner} d="M132 244 v-80 c0 -28 30 -48 68 -48 c38 0 68 20 68 48 v80" />
      <SceneMotif index={index} />
    </svg>
  );
}

function SectionHead({
  numeral,
  title,
  note,
  id,
}: {
  numeral: string;
  title: string;
  note: string;
  id: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <Star className={styles.sectionStar} />
      <p className={styles.sectionNumeral}>{numeral}</p>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      <p className={styles.sectionNote}>{note}</p>
      <Star className={styles.sectionStar} />
    </div>
  );
}

export function Style34Archive() {
  const aboutPassages = [ABOUT.CONTENT1, ABOUT.CONTENT2, ABOUT.CONTENT3];
  const aboutLabels = ["First leaf · in his own words", "Second leaf · as others describe him", "Third leaf · in his own words"];

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 34: Persian Tile and Miniature`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <div className={styles.folio}>
          {/* Tile-band header strip */}
          <div className={styles.tileStrip}>
            <span>Style 34</span>
            <Star className={styles.stripStar} />
            <span>Persian tile and miniature</span>
            <Star className={styles.stripStar} />
            <span>
              {PRODUCTS.length} scenes · {LANDING.KEYWORDS.length} qualities ·{" "}
              {TECHSTACK.ICONS.length} tiles in the index
            </span>
            <span className={styles.patternCartouche}>
              <span lang="fa" dir="rtl" aria-hidden="true">
                نقش
              </span>{" "}
              · pattern
            </span>
          </div>

          {/* Hero: arched tile panel beside a manuscript column */}
          <header className={styles.hero}>
            <div className={styles.archPanel}>
              <Vine className={`${styles.archVine} ${styles.archVineLeft}`} />
              <Vine className={`${styles.archVine} ${styles.archVineRight}`} flip />
              <Medallion className={styles.medallion} />
              <p className={styles.archKicker}>An illuminated portfolio</p>
              <h1 className={styles.name} aria-label={LANDING.NAME}>
                <span>Adele</span>
                <span>Beitvashahi</span>
              </h1>
              <div className={styles.archRule} aria-hidden="true">
                <Star className={styles.archRuleStar} />
              </div>
              <p className={styles.role}>{LANDING.ROLE}</p>
              <p className={styles.archCaption}>
                Set in glazed tile and manuscript gold, scene by scene.
              </p>
            </div>

            <div className={styles.manuscriptCol}>
              <p className={styles.intro}>
                {LANDING.CONTENT}{" "}
                <em>accessible, fast, secure, beautiful,</em> and thoughtfully
                written.
              </p>
              <p className={styles.extras}>{LANDING.EXTRAS}</p>

              <div className={styles.educationSeal}>
                <Star className={styles.sealStar} />
                <div>
                  <p className={styles.sealLabel}>Education</p>
                  <p className={styles.sealSchool}>{EDUCATION.TITLE}</p>
                  <p className={styles.sealDegree}>{EDUCATION.DEGREE}</p>
                </div>
              </div>

              <nav className={styles.contacts} aria-label="Contact links">
                {contactLinks.map(([label, href]) => (
                  <a
                    key={label}
                    className={styles.cartouche}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer">
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </nav>
            </div>
          </header>

          {/* Keyword tile frieze */}
          <section className={styles.friezeSection} aria-labelledby="s34-qualities">
            <h2 id="s34-qualities" className={styles.visuallyHidden}>
              Engineering qualities
            </h2>
            <ol className={styles.frieze}>
              {LANDING.KEYWORDS.map((keyword, index) => (
                <li
                  key={keyword}
                  className={`${styles.friezeTile} ${index % 3 === 1 ? styles.friezeTurq : ""} ${index % 3 === 2 ? styles.friezeIvory : ""}`}>
                  <span className={styles.friezeNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {keyword}
                </li>
              ))}
            </ol>
          </section>

          {/* Projects as miniature scenes */}
          <section className={styles.section} aria-labelledby="s34-scenes">
            <SectionHead
              id="s34-scenes"
              numeral="The miniature album"
              title="Eight scenes of work"
              note={`${PRODUCTS.length} arched frames, painted one project at a time`}
            />
            <div className={styles.scenes}>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
                return (
                  <article
                    key={product.TITLE}
                    className={`${styles.scene} ${index % 2 ? styles.sceneTurq : ""} ${index % 2 ? styles.sceneOffset : ""}`}>
                    <figure className={styles.sceneFrame}>
                      <div className={styles.sceneArch}>
                        {thumbnail ? (
                          <>
                            <img
                              className={styles.sceneImage}
                              src={thumbnail}
                              alt={`${product.TITLE} preview`}
                              loading="lazy"
                            />
                            <div className={styles.sceneBandTop} aria-hidden="true" />
                            <div className={styles.sceneBandBottom} aria-hidden="true" />
                          </>
                        ) : (
                          <MiniatureScene index={index} />
                        )}
                      </div>
                      <figcaption className={styles.sceneCaption}>
                        Scene {roman[index]} ·{" "}
                        {thumbnail ? "the work itself, framed as a miniature" : "drawn miniature, no print on file"}
                      </figcaption>
                    </figure>

                    <div className={styles.sceneBody}>
                      <p className={styles.sceneNumeral}>Scene {roman[index]}</p>
                      <h3 className={styles.sceneTitle}>{product.TITLE}</h3>
                      {product.CONTENT.map((paragraph) => (
                        <p key={paragraph} className={styles.sceneText}>
                          {paragraph}
                        </p>
                      ))}
                      <p className={styles.sceneStackLabel}>
                        Tiles used · {product.STACK.length}
                      </p>
                      <ul
                        className={styles.sceneStack}
                        aria-label={`${product.TITLE} technology stack`}>
                        {product.STACK.map((tech) => (
                          <li key={tech}>{prettyTechName(tech)}</li>
                        ))}
                      </ul>
                      <div className={styles.sceneLinks}>
                        {product.LINKS.LINK ? (
                          <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                            Visit the scene <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                        {product.LINKS.CODE ? (
                          <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                            Read the code <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                        {product.LINKS.VIDEO ? (
                          <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                            Watch it move <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* About as manuscript columns */}
          <section className={styles.section} aria-labelledby="s34-about">
            <SectionHead
              id="s34-about"
              numeral="The manuscript text"
              title="About the maker"
              note="Three leaves, ruled and margined like a folio"
            />
            <div className={styles.manuscript}>
              <Vine className={styles.marginVine} />
              <div className={styles.columns}>
                {aboutPassages.map((passage, index) => (
                  <article key={aboutLabels[index]} className={styles.column}>
                    <p className={styles.columnLabel}>{aboutLabels[index]}</p>
                    {passage.split("\n\n").map((paragraph, pIndex) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className={`${styles.columnText} ${pIndex === 0 ? styles.dropCap : ""}`}>
                        {paragraph}
                      </p>
                    ))}
                  </article>
                ))}
              </div>
              <Vine className={styles.marginVine} flip />
            </div>
            <div className={styles.educationNote}>
              <Star className={styles.sealStar} />
              <p>
                <strong>{EDUCATION.TITLE}</strong> · {EDUCATION.DEGREE}
              </p>
              <Star className={styles.sealStar} />
            </div>
          </section>

          {/* Stack as tile index */}
          <section className={styles.section} aria-labelledby="s34-stack">
            <SectionHead
              id="s34-stack"
              numeral="The tile index"
              title="Every glaze in the box"
              note={`${TECHSTACK.ICONS.length} tiles, numbered for the wall`}
            />
            <ol className={styles.tileIndex}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li
                  key={tech}
                  className={`${styles.indexTile} ${index % 4 === 1 ? styles.indexTurq : ""} ${index % 4 === 3 ? styles.indexIvory : ""}`}>
                  <span className={styles.indexNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.indexName}>{prettyTechName(tech)}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Blog as colophon folios */}
          <section className={styles.section} aria-labelledby="s34-colophon">
            <SectionHead
              id="s34-colophon"
              numeral="Colophon leaves"
              title="Notes from the margin"
              note="Written after the painting was done"
            />
            <div className={styles.folios}>
              {BLOGPOSTS.map((post, index) => (
                <a
                  key={post.LINK}
                  className={`${styles.folioLeaf} ${index % 2 ? styles.folioLeafTurq : ""}`}
                  href={post.LINK}
                  target="_blank"
                  rel="noreferrer">
                  <Star className={styles.folioStar} />
                  <span className={styles.folioLabel}>
                    Colophon leaf {roman[index]}
                  </span>
                  <span className={styles.folioTitle}>{post.TITLE}</span>
                  <span className={styles.folioRead}>
                    Read the leaf <span aria-hidden="true">↗</span>
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* Closing colophon band */}
          <footer className={styles.colophon}>
            <Medallion className={styles.colophonMedallion} />
            <p className={styles.colophonName}>{LANDING.NAME}</p>
            <p className={styles.colophonRole}>
              {LANDING.ROLE} · {EDUCATION.TITLE}
            </p>
            <nav className={styles.colophonLinks} aria-label="Contact links">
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
            <p className={styles.colophonEnd}>
              Here ends the folio. The tiles remain; the scenes are yours to visit.
            </p>
          </footer>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={34} archive />
    </>
  );
}
