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
import styles from "../../styles/Style16.module.css";

/* Style 16, Torn paper portrait, Path A.
   Art direction from charles-create-graphics, torn-portrait look:
   device A, the eye strip. The subject splits into a look: one face,
   large and close, torn through the eyes, and the eyes laid back
   larger, turned, off centre. One break only. Real paper at the tear:
   a grey core on the strip's top edge alone, swinging in width, no
   core below, only a contact shadow. One saturated ink, ultramarine,
   takes the title and nothing else. The title is woven: ADELE passes
   under the strip and loses the same slice of its feet to the torn
   edge; BEITVASHAHI lies across the chin, on the collage, not beside
   it. Off-white sheet, black-and-white print, high-key.
   Substitution, stated plainly: no photograph may be used here (no
   private photo, no stock, no paid or generated picture), so the face
   is drawn in code as a high-key monochrome print with its grain in
   it. It is an invented sitter, not a portrait of Adele, and it is
   not passed off as a photograph. Every word is the portfolio's own. */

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

/* One invented face, drawn once, printed high-key in black and white.
   Light from the upper left: the lit side of the face is near paper,
   the shadow side a mid grey, the darks held off pure black. Grain
   and a dot screen sit inside the print, strongest in the mid-tones;
   the core, the shadow and the type stay clean. The same drawing is
   cropped by the eye strip at a larger scale, so the pieces line up
   as one print put back wrong. */
function FacePrint({
  idSuffix,
  viewBox = "0 0 900 1100",
}: {
  idSuffix: string;
  viewBox?: string;
}) {
  const grain = `s16grain-${idSuffix}`;
  const dots = `s16dots-${idSuffix}`;
  const stubble = `s16stubble-${idSuffix}`;
  return (
    <svg
      className={styles.faceSvg}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <defs>
        <pattern id={grain} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1.6" cy="2.2" r="1.05" fill="#17181a" opacity="0.5" />
          <circle cx="5.2" cy="5.6" r="0.8" fill="#17181a" opacity="0.34" />
        </pattern>
        <pattern
          id={dots}
          width="13"
          height="13"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)">
          <circle cx="3.4" cy="3.4" r="2.5" fill="#17181a" opacity="0.62" />
        </pattern>
        <pattern id={stubble} width="11" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2.4" cy="2.6" r="1.25" fill="#2a2c2e" opacity="0.66" />
          <circle cx="7.8" cy="6.4" r="1" fill="#2a2c2e" opacity="0.5" />
        </pattern>
        <clipPath id={`s16face-${idSuffix}`}>
          <path d="M452 96 C596 96 688 218 682 392 C677 552 612 716 512 772 C474 793 428 793 390 772 C290 716 225 552 220 392 C214 218 308 96 452 96 Z" />
        </clipPath>
      </defs>

      {/* the print's own ground: a wall, lit from the upper left */}
      <rect x="0" y="0" width="900" height="1100" fill="#e2e3dd" />
      <path d="M0 0 H560 L300 1100 H0 Z" fill="#e9eae4" />
      <path d="M700 0 H900 V1100 H640 C720 760 740 380 700 0 Z" fill="#d4d6cf" />
      <rect x="0" y="0" width="900" height="1100" fill={`url(#${grain})`} opacity="0.16" />

      {/* shoulders: a dark sweater, ribbed, cut by the sheet's foot */}
      <path
        d="M96 1100 C128 946 272 862 452 862 C632 862 776 946 808 1100 Z"
        fill="#1d1e20"
      />
      <g stroke="#3a3c3e" strokeWidth="7" opacity="0.8">
        <path d="M196 1100 C226 990 320 918 452 908" fill="none" />
        <path d="M708 1100 C678 990 584 918 452 908" fill="none" />
        <path d="M452 908 V1100" fill="none" opacity="0.55" />
      </g>
      <path d="M352 868 L452 972 L552 868 L512 850 L452 916 L392 850 Z" fill="#d9d7cd" />
      <path d="M352 868 L452 972 L552 868" fill="none" stroke="#17181a" strokeWidth="7" />

      {/* neck, its shadow under the jaw */}
      <path d="M392 716 h120 v150 c0 40 -120 40 -120 0 Z" fill="#cfccc0" />
      <path d="M392 716 h120 v62 c-38 30 -82 30 -120 0 Z" fill="#8f938e" />
      <rect x="392" y="716" width="120" height="150" fill={`url(#${dots})`} opacity="0.28" />

      {/* head: lit plane, shadow plane, no outline doing the work */}
      <path
        d="M452 96 C596 96 688 218 682 392 C677 552 612 716 512 772 C474 793 428 793 390 772 C290 716 225 552 220 392 C214 218 308 96 452 96 Z"
        fill="#e0ddd2"
      />
      <g clipPath={`url(#s16face-${idSuffix})`}>
        <path
          d="M682 392 C677 552 612 716 512 772 C566 620 588 420 566 226 C636 264 678 320 682 392 Z"
          fill="#a9ada6"
        />
        <path
          d="M220 392 C225 552 290 716 390 772 C330 640 306 470 322 300 C262 322 224 352 220 392 Z"
          fill="#c9c6ba"
          opacity="0.75"
        />
        <ellipse cx="330" cy="560" rx="74" ry="52" fill="#c4c1b4" opacity="0.8" />
        <ellipse cx="580" cy="556" rx="62" ry="48" fill="#969b94" opacity="0.75" />
        {/* jaw stubble, denser where the light leaves */}
        <path
          d="M262 560 C300 690 372 772 452 780 C532 772 604 690 642 560 C620 700 548 806 452 812 C356 806 284 700 262 560 Z"
          fill={`url(#${stubble})`}
          opacity="0.55"
        />
        <rect x="200" y="80" width="500" height="740" fill={`url(#${grain})`} opacity="0.3" />
        <rect x="540" y="200" width="170" height="600" fill={`url(#${dots})`} opacity="0.3" />
      </g>

      {/* ear, the one the crop keeps */}
      <path
        d="M228 452 c-44 -10 -68 34 -52 76 c14 37 50 50 70 34"
        fill="#d5d2c6"
        stroke="#4a4d4a"
        strokeWidth="6"
      />
      <path d="M220 478 c-20 2 -28 28 -14 46" fill="none" stroke="#4a4d4a" strokeWidth="5" />

      {/* hair: one dark mass, swept, cut by the top of the print */}
      <path
        d="M206 372 C176 168 292 40 462 30 C640 20 736 156 700 372 C676 268 628 214 566 230 C598 168 574 128 516 146 C458 96 346 96 292 158 C240 138 208 204 230 268 C214 298 208 334 206 372 Z"
        fill="#17181a"
      />
      <g stroke="#55585a" strokeWidth="6" fill="none" opacity="0.85">
        <path d="M272 168 C344 104 470 92 562 132" />
        <path d="M248 232 C332 156 486 140 598 190" />
        <path d="M322 116 C396 72 508 68 586 104" />
        <path d="M236 300 C300 224 420 196 540 224" opacity="0.6" />
      </g>
      <path
        d="M206 372 C176 168 292 40 462 30"
        fill="none"
        stroke="#3d3f41"
        strokeWidth="9"
      />

      {/* brows: the left one raised, a moment, not a pose */}
      <path
        d="M272 356 C318 328 382 326 418 350"
        fill="none"
        stroke="#17181a"
        strokeWidth="19"
        strokeLinecap="round"
      />
      <path
        d="M488 350 C524 330 588 330 632 356"
        fill="none"
        stroke="#17181a"
        strokeWidth="19"
        strokeLinecap="round"
      />

      {/* eyes, glancing to the sheet's left: the line the tear crosses */}
      <g>
        <path
          d="M280 408 C314 374 378 374 412 408 C378 438 314 438 280 408 Z"
          fill="#f2f1ed"
          stroke="#17181a"
          strokeWidth="7"
        />
        <circle cx="330" cy="407" r="29" fill="#242628" />
        <circle cx="330" cy="407" r="13" fill="#0b0c0a" />
        <circle cx="340" cy="397" r="6.5" fill="#f2f1ed" />
        <path d="M280 408 C314 374 378 374 412 408" fill="none" stroke="#17181a" strokeWidth="11" />
        <path
          d="M492 408 C526 374 590 374 624 408 C590 438 526 438 492 408 Z"
          fill="#f2f1ed"
          stroke="#17181a"
          strokeWidth="7"
        />
        <circle cx="542" cy="407" r="29" fill="#242628" />
        <circle cx="542" cy="407" r="13" fill="#0b0c0a" />
        <circle cx="552" cy="397" r="6.5" fill="#f2f1ed" />
        <path d="M492 408 C526 374 590 374 624 408" fill="none" stroke="#17181a" strokeWidth="11" />
        <path
          d="M288 446 c34 15 80 15 116 0 M500 446 c34 15 80 15 116 0"
          fill="none"
          stroke="#6d716c"
          strokeWidth="5"
          opacity="0.8"
        />
      </g>

      {/* nose: a shadow plane and the light on its bridge */}
      <path d="M452 420 C442 486 430 532 416 564 C434 586 474 586 488 566" fill="none" stroke="#4a4d4a" strokeWidth="8" strokeLinecap="round" />
      <path d="M452 420 C470 486 482 530 488 566 L452 566 Z" fill="#b4b7ae" opacity="0.8" />
      <circle cx="426" cy="572" r="6.5" fill="#2a2c2e" />
      <circle cx="478" cy="572" r="6.5" fill="#2a2c2e" />

      {/* mouth, mid-word: parted, teeth showing, lower lip lit */}
      <path
        d="M362 652 C400 622 434 632 452 648 C470 632 504 622 542 652 C514 700 390 700 362 652 Z"
        fill="#55524e"
        stroke="#242628"
        strokeWidth="7"
      />
      <path d="M384 648 C420 664 484 664 520 648 L508 672 C476 684 428 684 396 672 Z" fill="#f2f1ed" />
      <path d="M362 652 C410 668 494 668 542 652" fill="none" stroke="#17181a" strokeWidth="6" />
      <path d="M404 714 c30 13 66 13 96 0" fill="none" stroke="#8f938e" strokeWidth="6" />
    </svg>
  );
}

/* A project with no thumbnail on file gets a printed piece instead:
   its number giant in the serif, a dot screen, the ink. No icon set,
   no invented screenshot. */
function NumberPiece({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 640 420"
      className={styles.pieceSvg}
      aria-hidden="true"
      focusable="false">
      <defs>
        <pattern id={`s16np-${index}`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="3.6" cy="3.6" r="2.7" fill="#17181a" opacity="0.55" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="640" height="420" fill="#e2e3dd" />
      <rect x="330" y="0" width="310" height="420" fill={`url(#s16np-${index})`} opacity="0.5" />
      <circle cx="540" cy="70" r="120" fill="#0e11b8" opacity="0.92" />
      <text x="36" y="356" className={styles.pieceNumber}>
        {String(index + 1).padStart(2, "0")}
      </text>
    </svg>
  );
}

export function Style16() {
  const aboutPassages = [
    { label: "In his own words", text: ABOUT.CONTENT1 },
    { label: "The biography, as written", text: ABOUT.CONTENT2 },
    { label: "In his own words again", text: ABOUT.CONTENT3 },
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
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,400..900;1,62..125,400..900&family=Bodoni+Moda:ital,opsz,wght@0,6..96,520..900;1,6..96,520..900&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className={styles.sheet}>
        <main>
          {/* The poster. One face, one break, the title in the damage. */}
          <header className={styles.hero}>
            <div className={styles.heroTop}>
              <p >
                {LANDING.ROLE}
                <span>{EDUCATION.TITLE}</span>
              </p>
              <p className={styles.cornerRight}>
                Style 16
                <span>Torn paper portrait</span>
              </p>
            </div>

            <figure className={styles.portrait}>
              <div className={styles.basePrint} aria-hidden="true">
                <FacePrint idSuffix="base" />
              </div>

              <h1 className={styles.name} aria-label={LANDING.NAME}>
                <span className={styles.nameFirst} aria-hidden="true">
                  Adele
                </span>
                <span className={styles.nameLast} aria-hidden="true">
                  Beitvashahi
                </span>
              </h1>

              {/* The eye strip: the same print at about 1.7x, turned,
                  off centre, core on its top edge only. */}
              <div className={styles.eyeStrip} aria-hidden="true">
                <div className={styles.stripCore} />
                <div className={styles.stripShadow} />
                <div className={styles.stripPrint}>
                  <FacePrint idSuffix="strip" viewBox="196 300 520 236" />
                </div>
              </div>

              <figcaption className={styles.caption}>
                One face, torn through the eyes and put back wrong. The
                face is drawn in code as a monochrome print, an invented
                sitter, not a photograph and not a portrait of Adele.
              </figcaption>
            </figure>

            <div className={styles.heroFoot}>
              <div >
                <p className={styles.intro}>
                  {LANDING.CONTENT}{" "}
                  <em>{LANDING.KEYWORDS[0]}</em>,{" "}
                  <em>{LANDING.KEYWORDS[3]}</em>,{" "}
                  <em>{LANDING.KEYWORDS[13]}</em>.
                </p>
                <nav className={styles.contacts} aria-label="Contact links">
                  {contactLinks.map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer">
                      {label}
                    </a>
                  ))}
                </nav>
              </div>
              <p className={styles.extras}>{LANDING.EXTRAS}</p>
            </div>

            {/* The keywords as a film's credits: one narrow column,
                condensed capitals, one weight, centred. */}
            <section className={styles.credits} aria-labelledby="s16-keywords">
              <h2 id="s16-keywords" className={styles.creditsHead}>
                Software that is
              </h2>
              <ol className={styles.creditsList}>
                {LANDING.KEYWORDS.map((keyword) => (
                  <li key={keyword}>{keyword}</li>
                ))}
              </ol>
            </section>
          </header>

          <section className={styles.section} aria-labelledby="s16-work">
            <div className={styles.sectionHead}>
              <p className={styles.sectionLabel}>The work</p>
              <h2 id="s16-work">
                Eight pieces,
                <em> laid back in order</em>
              </h2>
              <p className={styles.sectionCount}>{PRODUCTS.length} projects</p>
            </div>

            <div className={styles.projects}>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
                return (
                  <article
                    key={product.TITLE}
                    className={`${styles.project} ${
                      index % 2 ? styles.projectAlt : ""
                    }`}>
                    <figure className={styles.projectFigure}>
                      <div
                        className={`${styles.tornPiece} ${
                          styles[`tilt${(index % 3) + 1}`]
                        }`}>
                        <div className={styles.pieceCore} aria-hidden="true" />
                        <div className={styles.pieceShadow} aria-hidden="true" />
                        <div className={styles.piecePrint}>
                          {thumbnail ? (
                            <img
                              className={styles.projectImage}
                              src={thumbnail}
                              alt={`${product.TITLE} preview`}
                              loading="lazy"
                            />
                          ) : (
                            <NumberPiece index={index} />
                          )}
                        </div>
                      </div>
                      <figcaption>
                        {thumbnail
                          ? `${product.TITLE}, printed in black and white`
                          : `${product.TITLE}, no print on file; its number instead`}
                      </figcaption>
                    </figure>

                    <div className={styles.projectBody}>
                      <p className={styles.projectIndex}>
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(PRODUCTS.length).padStart(2, "0")}
                      </p>
                      <h3>{product.TITLE}</h3>
                      {product.CONTENT.map((paragraph) => (
                        <p key={paragraph} className={styles.projectText}>
                          {paragraph}
                        </p>
                      ))}
                      <ul
                        className={styles.stack}
                        aria-label={`${product.TITLE} technology stack`}>
                        {product.STACK.map((tech) => (
                          <li key={tech}>{prettyTechName(tech)}</li>
                        ))}
                      </ul>
                      <div className={styles.projectLinks}>
                        {product.LINKS.LINK ? (
                          <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                            Live
                          </a>
                        ) : null}
                        {product.LINKS.CODE ? (
                          <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                            Code
                          </a>
                        ) : null}
                        {product.LINKS.VIDEO ? (
                          <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                            Video
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="s16-about">
            <div className={styles.sectionHead}>
              <p className={styles.sectionLabel}>About</p>
              <h2 id="s16-about">
                The same person,
                <em> in three printings</em>
              </h2>
              <p className={styles.sectionCount}>3 passages</p>
            </div>

            <div className={styles.aboutGrid}>
              {aboutPassages.map((passage, passageIndex) => (
                <article
                  key={passage.label}
                  className={`${styles.aboutPassage} ${
                    passageIndex === 1 ? styles.aboutMiddle : ""
                  }`}>
                  <h3>{passage.label}</h3>
                  {passage.text.split("\n\n").map((paragraph, i) => (
                    <p
                      key={paragraph}
                      className={
                        passageIndex === 0 && i === 0 ? styles.aboutLead : undefined
                      }>
                      {paragraph}
                    </p>
                  ))}
                </article>
              ))}
            </div>

            <div className={styles.education}>
              <p className={styles.sectionLabel}>Education</p>
              <p className={styles.educationTitle}>{EDUCATION.TITLE}</p>
              <p className={styles.educationDegree}>{EDUCATION.DEGREE}</p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="s16-stack">
            <div className={styles.sectionHead}>
              <p className={styles.sectionLabel}>Tech stack</p>
              <h2 id="s16-stack">
                {TECHSTACK.ICONS.length} tools,
                <em> credited</em>
              </h2>
              <p className={styles.sectionCount}>In the order given</p>
            </div>
            <ol className={styles.toolCredits}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li key={tech}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {prettyTechName(tech)}
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section} aria-labelledby="s16-blog">
            <div className={styles.sectionHead}>
              <p className={styles.sectionLabel}>Writing</p>
              <h2 id="s16-blog">
                Loose pieces,
                <em> still legible</em>
              </h2>
              <p className={styles.sectionCount}>{BLOGPOSTS.length} posts</p>
            </div>
            <div className={styles.blogList}>
              {BLOGPOSTS.map((post, index) => (
                <article key={post.LINK} className={styles.blogPost}>
                  <p className={styles.projectIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3>
                    <a href={post.LINK} target="_blank" rel="noreferrer">
                      {post.TITLE}
                    </a>
                  </h3>
                </article>
              ))}
            </div>
          </section>

          <footer className={styles.colophon}>
            <p className={styles.colophonName}>{LANDING.NAME}</p>
            <p className={styles.colophonRole}>
              {LANDING.ROLE}. One ink, one break, put back wrong and still
              readable.
            </p>
            <nav className={styles.contacts} aria-label="Contact links, repeated">
              {contactLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer">
                  {label}
                </a>
              ))}
            </nav>
          </footer>
        </main>
        <FavoritesFooter />
        <StylePager currentStyle={16} />
      </div>
    </>
  );
}

export default Style16;
