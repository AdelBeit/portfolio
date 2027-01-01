import Head from "next/head";
import type { ReactNode } from "react";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../data/portfolio.data";
import { FavoritesFooter, StylePager } from "./StylePager";
import styles from "../../styles/Style15.module.css";

/*
  Style 15, Duotone anime, Path A.
  Art direction from charles-create-graphics, duotone anime branch
  (one-hue-anime.md, layout C, name in a column): one hue at a print's
  values (violet) with a charcoal on a charcoal grit ground, one drawn
  face of an original character cropped hard with one eye showing and
  one hard light, pushed into flat bands (charcoal, hue, tint) with a
  dot screen in the half-tones, the hair's silhouette breaking into
  the name, the name in condensed capitals as big as the sheet allows
  in a face with its own character (Saira Extra Condensed Black, worn),
  Archivo small type, and one grain through every ink. The poster
  rules are translated onto the full website content below the hero.
  No generated picture, no stock, no private photo: the character is
  drawn in code, original, not a portrait and not any existing
  character. The only pictures are the two project thumbnails already
  in the portfolio data, graded into the same violet ink.
*/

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

/*
  The picture. One original character in profile, cropped hard by the
  top, left and bottom of the hero and by the title column on the
  right: one eye showing, one hard light from the front so the back
  of the face is one solid shadow shape with a dot screen along its
  edge, hair a flat violet mass with charcoal shadow shapes and tint
  strand lines, three long strands running right across the name and
  off the sheet. Flat bands only: charcoal, violet, tint, paper.
  Edges are chewed by a displacement filter, the print's own damage,
  never a wear layer laid over the sheet.
*/
function ProfileFigure() {
  const facePath =
    "M452 96 C540 104 592 186 590 286 C589 322 578 348 592 378 " +
    "C612 420 648 448 652 470 C654 486 622 494 602 492 " +
    "C614 508 618 522 606 536 C618 550 616 566 600 576 " +
    "C612 596 622 622 612 646 C598 680 548 706 496 712 " +
    "C478 760 472 840 476 920 L318 920 C330 800 338 700 344 600 " +
    "C350 470 356 300 386 190 C402 132 424 92 452 96 Z";
  return (
    <svg
      className={styles.figure}
      viewBox="0 0 1200 920"
      role="img"
      aria-label="Original drawn anime-style character in profile, one eye showing, printed in violet and charcoal with long hair strands crossing the name"
      preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern
          id="s15a-screen"
          width="13"
          height="13"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)">
          <circle cx="4" cy="4" r="3.1" className={styles.screenDot} />
        </pattern>
        <pattern
          id="s15a-screen-hue"
          width="17"
          height="17"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)">
          <circle cx="5" cy="5" r="3.4" className={styles.screenDotHue} />
        </pattern>
        <clipPath id="s15a-face-clip">
          <path d={facePath} />
        </clipPath>
        <filter id="s15a-chew" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.016 0.021"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" />
        </filter>
      </defs>

      {/* dot-screen wedge and hard diagonal bars behind the head */}
      <g aria-hidden="true">
        <polygon points="0,0 820,0 0,600" fill="url(#s15a-screen-hue)" className={styles.backScreen} />
        <polygon points="0,920 560,920 240,640 0,760" className={styles.backBar} />
        <polygon points="700,920 1200,920 1200,800 880,920" className={styles.backBar} />
      </g>

      {/* back strands, behind the face */}
      <g aria-hidden="true" filter="url(#s15a-chew)">
        <path
          d="M470 300 C700 250 950 300 1210 240 L1210 300 C940 370 700 370 478 392 Z"
          className={styles.strandDeep}
        />
        <path
          d="M450 620 C700 660 960 620 1210 700 L1210 770 C940 720 690 760 462 712 Z"
          className={styles.strandDeep}
        />
      </g>

      {/* shoulder and collar, cropped by the foot of the hero */}
      <g aria-hidden="true">
        <path
          d="M-20 920 C40 800 210 724 400 730 C500 734 570 800 610 920 Z"
          className={styles.shoulder}
        />
        <path
          d="M300 742 L470 920 L390 920 L250 770 Z"
          className={styles.collar}
        />
      </g>

      {/* the face: tint lights, one solid shadow, screen at its edge */}
      <path d={facePath} className={styles.face} />
      <g clipPath="url(#s15a-face-clip)" aria-hidden="true">
        <path
          d="M300 60 L470 920 L300 920 C318 640 330 320 356 120 C366 76 330 52 300 60 Z"
          className={styles.faceShadow}
        />
        <polygon
          points="356,120 430,920 470,920 396,110"
          fill="url(#s15a-screen)"
          className={styles.shadowScreen}
        />
        <path
          d="M430 700 C500 706 566 684 612 646 C590 716 520 760 452 756 C430 740 424 718 430 700 Z"
          className={styles.jawShadow}
        />
        <polygon
          points="452,756 612,646 640,720 500,820"
          fill="url(#s15a-screen)"
          className={styles.shadowScreen}
        />
      </g>
      <path d={facePath} className={styles.faceLine} aria-hidden="true" />

      {/* ear, half under the hair */}
      <g aria-hidden="true">
        <ellipse cx="408" cy="462" rx="34" ry="54" className={styles.ear} />
        <path d="M398 430 C420 446 422 478 402 498" className={styles.earLine} />
      </g>

      {/* the one eye, brow, nose and mouth lines */}
      <g aria-hidden="true">
        <path d="M472 322 C540 292 596 292 626 314" className={styles.brow} />
        <path
          d="M484 382 C528 344 578 342 610 374 C574 404 522 406 484 382 Z"
          className={styles.eyeWhite}
        />
        <circle cx="562" cy="374" r="27" className={styles.iris} />
        <circle cx="562" cy="374" r="12" className={styles.pupil} />
        <circle cx="572" cy="361" r="6" className={styles.highlight} />
        <path d="M476 384 C530 334 586 332 618 370" className={styles.lash} />
        <path d="M592 420 C612 448 634 462 640 474" className={styles.noseLine} />
        <path d="M588 536 C600 542 610 542 618 536" className={styles.mouthLine} />
        <path
          d="M592 552 C604 566 604 576 594 584 C606 580 614 566 606 552 Z"
          className={styles.lip}
        />
      </g>

      {/* hair mass: flat violet, charcoal shadow, tint strand lines.
          The fringe spikes stop above the brow; the back is cropped
          by the left and top edges of the sheet. */}
      <g filter="url(#s15a-chew)" aria-hidden="true">
        <path
          d="M-30 -30 L640 -30 L606 120 L628 268 L540 168 L552 312 L472 196 L462 348 L408 232 C396 360 402 470 438 560 L372 520 L392 668 L300 580 L296 740 L196 622 L150 790 L70 640 L-30 720 Z"
          className={styles.hair}
        />
        <path
          d="M-30 -30 L300 -30 C260 220 250 470 296 740 L196 622 L150 790 L70 640 L-30 720 Z"
          className={styles.hairShadow}
        />
        <polygon
          points="300,-30 430,-30 360,560 296,740"
          fill="url(#s15a-screen)"
          className={styles.hairScreen}
        />
        <g className={styles.hairLines}>
          <path d="M120 40 C180 260 210 470 196 640" />
          <path d="M250 30 C300 240 330 440 330 600" />
          <path d="M420 20 C450 160 462 300 458 430" />
          <path d="M540 30 C560 120 572 200 570 280" />
        </g>
      </g>

      {/* front strands: the silhouette breaking into the name and
          running off the right edge of the sheet */}
      <g filter="url(#s15a-chew)" aria-hidden="true">
        <path
          d="M596 196 C820 138 1020 178 1210 132 L1210 196 C1010 252 800 258 606 282 Z"
          className={styles.strand}
        />
        <path
          d="M618 330 C850 318 1040 376 1210 352 L1210 424 C1020 458 830 434 620 404 Z"
          className={styles.strand}
        />
        <path
          d="M618 404 C830 434 1020 458 1210 424 L1210 452 C1010 492 820 466 624 436 Z"
          className={styles.strandDeep}
        />
        <path
          d="M584 524 C820 566 1010 544 1210 606 L1210 674 C990 628 800 654 590 602 Z"
          className={styles.strand}
        />
        <g className={styles.strandLines}>
          <path d="M620 228 C840 188 1020 208 1200 172" />
          <path d="M640 368 C860 366 1030 404 1200 392" />
          <path d="M612 562 C830 592 1000 584 1200 638" />
        </g>
      </g>
    </svg>
  );
}

/*
  Flat print compositions for the six projects with no thumbnail in
  the data: hard shapes in the sheet's inks with a dot screen corner,
  each one different, none of them a literal icon.
*/
const motifShapes: ReactNode[] = [
  /* Shelter Donation Manager: disc over a roof chevron, lit doorway */
  <g key="m0">
    <circle cx="452" cy="118" r="86" className={styles.motifHue} />
    <path d="M70 300 L320 150 L570 300 L570 356 L320 216 L70 356 Z" className={styles.motifChar} />
    <rect x="282" y="286" width="76" height="114" className={styles.motifTint} />
  </g>,
  /* Scrabble Buddy: a letter grid, one tile turned */
  <g key="m1">
    {[0, 1, 2].map((row) =>
      [0, 1, 2, 3, 4].map((col) => (
        <rect
          key={`${row}-${col}`}
          x={86 + col * 96}
          y={62 + row * 96}
          width="78"
          height="78"
          className={
            row === 1 && col === 2
              ? styles.motifHue
              : (row + col) % 3 === 0
                ? styles.motifTint
                : styles.motifDeep
          }
          transform={row === 1 && col === 2 ? "rotate(-7 317 197)" : undefined}
        />
      ))
    )}
  </g>,
  /* Audiobook Generator: arcs opening over a bar of sound */
  <g key="m2">
    {[150, 112, 74].map((r) => (
      <path
        key={r}
        d={`M ${320 - r} 300 A ${r} ${r} 0 0 1 ${320 + r} 300`}
        className={styles.motifArc}
      />
    ))}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <rect
        key={i}
        x={196 + i * 38}
        y={330 - [26, 48, 70, 92, 70, 48, 26][i]}
        width="20"
        height={[26, 48, 70, 92, 70, 48, 26][i]}
        className={i === 3 ? styles.motifHue : styles.motifTint}
      />
    ))}
  </g>,
  /* Smart Autofill: stacked field bars, one cursor */
  <g key="m3">
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x="92" y={66 + i * 78} width="380" height="52" className={styles.motifDeep} />
        <rect
          x="112"
          y={84 + i * 78}
          width={[270, 180, 320, 140][i]}
          height="16"
          className={i === 2 ? styles.motifHue : styles.motifTint}
        />
      </g>
    ))}
    <path d="M452 238 L452 356 L492 316 L516 372 L548 356 L524 300 L574 300 Z" className={styles.motifHue} />
  </g>,
  /* Icon Ether: scattered particles on ruled lines */
  <g key="m4">
    <g className={styles.motifRules}>
      <path d="M70 110 L570 70" />
      <path d="M70 220 L570 260" />
      <path d="M70 330 L570 300" />
    </g>
    {[
      [130, 104, 26],
      [300, 88, 16],
      [470, 76, 34],
      [210, 232, 20],
      [400, 248, 28],
      [540, 258, 15],
      [150, 324, 18],
      [330, 312, 36],
      [500, 302, 22],
    ].map(([cx, cy, r], i) => (
      <circle
        key={i}
        cx={cx}
        cy={cy}
        r={r}
        className={i % 3 === 0 ? styles.motifHue : i % 3 === 1 ? styles.motifTint : styles.motifDeep}
      />
    ))}
  </g>,
  /* Bord: offset slabs, one lit screen */
  <g key="m5">
    <rect x="82" y="64" width="430" height="252" className={styles.motifDeep} />
    <rect x="128" y="96" width="430" height="252" className={styles.motifChar} />
    <path d="M300 160 L300 290 L410 225 Z" className={styles.motifHue} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={150 + i * 104} y="112" width="52" height="14" className={styles.motifTint} />
    ))}
  </g>,
];

function ProjectMotif({ index, title }: { index: number; title: string }) {
  return (
    <svg
      className={styles.motif}
      viewBox="0 0 640 400"
      role="img"
      aria-label={`Drawn violet print composition for ${title}`}
      preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern
          id={`s15a-motif-screen-${index}`}
          width="13"
          height="13"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)">
          <circle cx="4" cy="4" r="3" className={styles.screenDotHue} />
        </pattern>
      </defs>
      <rect width="640" height="400" className={styles.motifGround} />
      <polygon
        points={index % 2 ? "640,0 640,400 360,400" : "0,400 0,0 280,0"}
        fill={`url(#s15a-motif-screen-${index})`}
        aria-hidden="true"
      />
      {motifShapes[index]}
    </svg>
  );
}

function ContactLinks({ label }: { label: string }) {
  return (
    <nav className={styles.contacts} aria-label={label}>
      {contactLinks.map(([name, href]) => (
        <a key={name} href={href} target="_blank" rel="noreferrer">
          {name}
          <span aria-hidden="true"> ↗</span>
        </a>
      ))}
    </nav>
  );
}

export default function Style15() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  const surname = restName.join(" ");
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME}: Style 15, Duotone Anime`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,400..900;1,62..125,400..900&family=Saira+Extra+Condensed:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </Head>

      {/* worn-edge filter for the display type, defined once */}
      <svg className={styles.filterDefs} aria-hidden="true" focusable="false">
        <defs>
          <filter id="s15a-worn" x="-3%" y="-3%" width="106%" height="106%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.055 0.09"
              numOctaves="2"
              seed="11"
              result="noise"
            />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" />
          </filter>
        </defs>
      </svg>

      <div className={styles.page}>
        <main>
          {/* ---------- Hero: layout C, name in a column ---------- */}
          <header className={styles.hero}>
            <div className={styles.heroTop}>
              <p className={styles.heroLabel}>
                {LANDING.ROLE}
                <span className={styles.heroLabelRule} aria-hidden="true" />
                Style 15 of 34
              </p>
              <h1 className={styles.name} aria-label={LANDING.NAME}>
                <span className={styles.nameFirst} aria-hidden="true">
                  {firstName}
                </span>
                <span className={styles.nameLast} aria-hidden="true">
                  {surname}
                </span>
              </h1>
              <ProfileFigure />
              <p className={styles.figureNote}>
                An original character, drawn in code for this sheet. Not a
                portrait of {firstName}.
              </p>
            </div>

            <div className={styles.heroFoot}>
              <div className={styles.heroIntro}>
                <p className={styles.intro}>{LANDING.CONTENT}</p>
                <ContactLinks label="Contact links" />
              </div>
              <div className={styles.heroSynopsis}>
                <p className={styles.counts}>
                  {PRODUCTS.length} projects · {TECHSTACK.ICONS.length} tools ·{" "}
                  {LANDING.KEYWORDS.length} qualities, printed below
                </p>
                <p className={styles.synopsis}>{LANDING.EXTRAS}</p>
              </div>
            </div>
          </header>

          {/* ---------- Keywords ---------- */}
          <section className={styles.keywordsSection} aria-labelledby="s15a-keywords">
            <h2 id="s15a-keywords" className={styles.smallHead}>
              Software that is
            </h2>
            <ul className={styles.keywords}>
              {LANDING.KEYWORDS.map((keyword, i) => (
                <li
                  key={keyword}
                  className={
                    i % 5 === 2
                      ? styles.keywordHue
                      : i % 5 === 4
                        ? styles.keywordTint
                        : undefined
                  }>
                  {keyword}
                  {i < LANDING.KEYWORDS.length - 1 ? (
                    <span className={styles.keywordSep} aria-hidden="true">
                      {" /"}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- Work ---------- */}
          <section className={styles.workSection} aria-labelledby="s15a-work">
            <div className={styles.workHead}>
              <p className={styles.smallHead}>The work</p>
              <h2 id="s15a-work" className={styles.bigHead}>
                Projects
              </h2>
              <p className={styles.headNote}>
                {PRODUCTS.length} projects, printed in the same violet ink.
                Two carry their own screenshots, graded into the hue; the
                rest are drawn compositions.
              </p>
            </div>

            <div className={styles.projects}>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
                return (
                  <article
                    key={product.TITLE}
                    className={`${styles.project} ${styles[`project${index + 1}`]}`}>
                    <figure className={styles.projectFigure}>
                      {thumbnail ? (
                        <span className={styles.thumbWrap}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={thumbnail}
                            alt={`Screenshot thumbnail for ${product.TITLE}`}
                            loading="lazy"
                          />
                          <span className={styles.thumbInk} aria-hidden="true" />
                        </span>
                      ) : (
                        <ProjectMotif index={index - 2} title={product.TITLE} />
                      )}
                      <figcaption>
                        {thumbnail
                          ? `${product.TITLE}, screenshot graded into violet.`
                          : `${product.TITLE}, drawn print composition.`}
                      </figcaption>
                    </figure>
                    <p className={styles.projectIndex} aria-hidden="true">
                      {pad(index + 1)}
                    </p>
                    <h3 className={styles.projectTitle}>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.projectBody}>
                        {paragraph}
                      </p>
                    ))}
                    <p className={styles.stackLine}>
                      <span className={styles.stackLabel}>Stack</span>
                      {product.STACK.map(prettyTechName).join(" / ")}
                    </p>
                    <div className={styles.projectLinks}>
                      {product.LINKS.LINK ? (
                        <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                          Live site <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      {product.LINKS.CODE ? (
                        <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                          Source <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      {product.LINKS.VIDEO ? (
                        <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                          Demo video <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ---------- About, on grey stock ---------- */}
          <section className={styles.aboutSection} aria-labelledby="s15a-about">
            <div className={styles.aboutHead}>
              <p className={styles.smallHeadDark}>The person</p>
              <h2 id="s15a-about" className={styles.bigHeadDark}>
                {ABOUT.TITLE}
              </h2>
            </div>
            <div className={styles.aboutGrid}>
              <div className={`${styles.aboutBlock} ${styles.aboutBlock1}`}>
                {paragraphs(ABOUT.CONTENT1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className={`${styles.aboutBlock} ${styles.aboutBlock2}`}>
                {paragraphs(ABOUT.CONTENT2).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className={`${styles.aboutBlock} ${styles.aboutBlock3}`}>
                {paragraphs(ABOUT.CONTENT3).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className={styles.education}>
              <p className={styles.smallHeadDark}>Education</p>
              <p className={styles.educationSchool}>{EDUCATION.TITLE}</p>
              <p className={styles.educationDegree}>{EDUCATION.DEGREE}</p>
            </div>
          </section>

          {/* ---------- Tech stack ---------- */}
          <section className={styles.stackSection} aria-labelledby="s15a-stack">
            <div className={styles.stackHead}>
              <p className={styles.smallHead}>The kit</p>
              <h2 id="s15a-stack" className={styles.bigHead}>
                Tech stack
              </h2>
              <p className={styles.headNote}>
                All {TECHSTACK.ICONS.length} tools, numbered as an index
                only, not a proficiency rating.
              </p>
            </div>
            <ol className={styles.stackGrid}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li key={tech}>
                  <span className={styles.stackNumber} aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                  <span className={styles.stackName}>{prettyTechName(tech)}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- Writing ---------- */}
          <section className={styles.blogSection} aria-labelledby="s15a-writing">
            <p className={styles.smallHead}>After the work</p>
            <h2 id="s15a-writing" className={styles.bigHead}>
              Writing
            </h2>
            <div className={styles.posts}>
              {BLOGPOSTS.map((post) => (
                <article key={post.LINK} className={styles.post}>
                  <p className={styles.postMeta}>
                    {post.LINK.includes("dev.to") ? "dev.to" : "GitHub"}
                  </p>
                  <h3 className={styles.postTitle}>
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
            <p className={styles.colophonNote}>
              Style 15 of 34, duotone anime: one violet ink and a charcoal
              on charcoal grit, one grain through every ink. The character
              and the print compositions are drawn in code; no photograph
              was generated or borrowed, and no existing character is
              copied. The only pictures are the two project screenshots
              above, graded into the hue.
            </p>
            <ContactLinks label="Contact links, colophon" />
          </footer>
        </main>
        <FavoritesFooter />
        <StylePager currentStyle={15} />
      </div>
    </>
  );
}
