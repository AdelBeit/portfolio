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
import styles from "../../styles/Style03.module.css";

/* Style 3, Botanical plate, Path A.
   Art direction: a stipple engraving in colour, Paris about 1805, as the
   botanical look routes it. The branch is HUNG: cut stalks run off the
   top edge of the sheet, the mass fills the width, the title stands at
   the foot, and one trailing leaf crosses the title. The plate is drawn
   in code as stipple (dots dense in shadow, sparse in light) because no
   found or generated plate may be used here; it is a design drawing of
   no named species, carries no invented attribution, and every word on
   the sheet is the portfolio's own. One period face throughout:
   Bodoni Moda, the face the look gives an 1805 plate. */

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

/* ------------------------------------------------------------------ */
/* The plate, drawn in code: stipple, not wash                         */
/* ------------------------------------------------------------------ */

/* Deterministic variation so no two petals or leaves repeat exactly:
   a hand leaves a range, a pattern leaves a tell. */
function vary(seed: number, spread: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return ((value - Math.floor(value)) - 0.5) * 2 * spread;
}

const LEAF_GREENS = ["#33482e", "#40543a", "#2c4238", "#4c5c36", "#38503f"];
const PETAL_REDS = ["#a8321f", "#9c2a1a", "#b23c22", "#8f2517", "#aa3a24"];

/* One leaf: a pointed blade, stipple over it, midrib and side veins.
   Drawn pointing up from its base at the origin, length about 190. */
function Leaf({
  transform,
  seed,
  tone,
}: {
  transform: string;
  seed: number;
  tone?: string;
}) {
  const bend = vary(seed, 16);
  const blade = `M0 0 C ${-52 + bend} -46 ${-58 + bend} -128 ${bend} -196 C ${58 + bend} -128 ${52 + bend} -46 0 0 Z`;
  return (
    <g transform={transform}>
      <path d={blade} fill={tone || LEAF_GREENS[Math.abs(seed) % LEAF_GREENS.length]} />
      <path d={blade} fill="url(#stippleDark)" opacity="0.55" />
      <path
        d={`M0 -4 C ${bend * 0.4} -70 ${bend * 0.8} -140 ${bend} -190`}
        fill="none"
        stroke="#1e2b1c"
        strokeWidth="2.4"
      />
      <path
        d={`M${bend * 0.2} -52 Q -30 -72 -44 -104 M${bend * 0.45} -96 Q -24 -116 -36 -146 M${bend * 0.2} -52 Q 30 -72 44 -104 M${bend * 0.45} -96 Q 24 -116 36 -146`}
        fill="none"
        stroke="#22331f"
        strokeWidth="1.3"
        opacity="0.8"
      />
    </g>
  );
}

/* One petal, notched at the tip the way a stipple plate cuts it. */
function Petal({
  transform,
  seed,
  tone,
  length = 150,
}: {
  transform: string;
  seed: number;
  tone: string;
  length?: number;
}) {
  const w = length * (0.34 + vary(seed, 0.035));
  const blade = `M0 0 C ${-w} ${-length * 0.3} ${-w * 0.92} ${-length * 0.78} ${-length * 0.07} ${-length} L0 ${-length * 0.93} L${length * 0.07} ${-length} C ${w * 0.92} ${-length * 0.78} ${w} ${-length * 0.3} 0 0 Z`;
  return (
    <g transform={transform}>
      <path d={blade} fill={tone} />
      <path d={blade} fill="url(#stippleShade)" opacity="0.5" />
      <path
        d={`M0 -8 L0 ${-length * 0.86} M${-w * 0.42} ${-length * 0.3} Q ${-w * 0.5} ${-length * 0.6} ${-w * 0.3} ${-length * 0.84} M${w * 0.42} ${-length * 0.3} Q ${w * 0.5} ${-length * 0.6} ${w * 0.3} ${-length * 0.84}`}
        fill="none"
        stroke="#6d1a0e"
        strokeWidth="1.4"
        opacity="0.65"
      />
    </g>
  );
}

/* A bloom in three rings. Petals toward the upper left take the light
   colour; the far side is shaded down, near black between the rings. */
function Bloom({
  transform,
  seed,
  scale = 1,
}: {
  transform: string;
  seed: number;
  scale?: number;
}) {
  const rings = [
    { count: 9, length: 168, offset: 0 },
    { count: 8, length: 126, offset: 22 },
    { count: 6, length: 84, offset: 10 },
  ];
  return (
    <g transform={`${transform} scale(${scale})`}>
      {rings.map((ring, ringIndex) =>
        Array.from({ length: ring.count }, (_, i) => {
          const angle = ring.offset + (360 / ring.count) * i + vary(seed + ringIndex * 31 + i, 7);
          const lit = Math.cos(((angle + 45) * Math.PI) / 180) > 0.25;
          const tone = lit
            ? PETAL_REDS[(seed + i) % 3]
            : PETAL_REDS[3 + ((seed + i) % 2)];
          return (
            <Petal
              key={`${ringIndex}-${i}`}
              seed={seed * 7 + ringIndex * 13 + i}
              tone={tone}
              length={ring.length + vary(seed + i * 3, 12)}
              transform={`rotate(${angle})`}
            />
          );
        })
      )}
      <circle r="30" fill="#7c1d10" />
      <circle r="30" fill="url(#stippleShade)" opacity="0.7" />
      {Array.from({ length: 26 }, (_, i) => {
        const angle = (i / 26) * Math.PI * 2 + vary(seed + i, 0.2);
        const radius = 8 + ((i * 37) % 20);
        return (
          <circle
            key={i}
            cx={Math.cos(angle) * radius}
            cy={Math.sin(angle) * radius}
            r={2.6 + ((i * 13) % 3)}
            fill={i % 3 === 0 ? "#d9a441" : "#c98a2e"}
          />
        );
      })}
    </g>
  );
}

function Bud({ transform, seed }: { transform: string; seed: number }) {
  return (
    <g transform={transform}>
      <path
        d="M0 0 C -30 -22 -36 -74 0 -118 C 36 -74 30 -22 0 0 Z"
        fill={PETAL_REDS[seed % PETAL_REDS.length]}
      />
      <path
        d="M0 0 C -30 -22 -36 -74 0 -118 C 36 -74 30 -22 0 0 Z"
        fill="url(#stippleShade)"
        opacity="0.55"
      />
      <path
        d="M0 -6 C -8 -44 -6 -82 0 -110 M-18 -18 C -24 -52 -16 -86 -6 -104 M18 -18 C 24 -52 16 -86 6 -104"
        fill="none"
        stroke="#6d1a0e"
        strokeWidth="1.5"
        opacity="0.7"
      />
      <path
        d="M0 4 C -34 0 -52 -22 -56 -48 C -30 -44 -8 -26 0 4 Z M0 4 C 34 0 52 -22 56 -48 C 30 -44 8 -26 0 4 Z"
        fill="#33482e"
      />
    </g>
  );
}

function Fruit({ transform, seed }: { transform: string; seed: number }) {
  return (
    <g transform={transform}>
      <circle r="46" fill={seed % 2 ? "#b8862f" : "#a8321f"} />
      <circle r="46" fill="url(#stippleShade)" opacity="0.45" />
      <path
        d="M-30 -26 A 40 40 0 0 1 8 -40"
        fill="none"
        stroke="#f1e8d6"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path d="M0 -44 C 2 -58 8 -68 18 -76" fill="none" stroke="#3a2c1c" strokeWidth="4" />
      <Leaf transform="translate(16 -74) rotate(58) scale(0.42)" seed={seed + 5} />
    </g>
  );
}

/* Stipple patterns: dots dense enough to read as shadow at sheet size,
   sparse enough to leave the light. Two weights, offset, so the grain
   is never one even screen over the whole plate. */
function StippleDefs() {
  return (
    <defs>
      <pattern id="stippleShade" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
        <circle cx="1.6" cy="1.6" r="1.35" fill="#2a1408" />
        <circle cx="5.2" cy="5" r="1" fill="#2a1408" />
      </pattern>
      <pattern id="stippleDark" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
        <circle cx="1.4" cy="1.4" r="1.2" fill="#101a0e" />
        <circle cx="4.4" cy="4.2" r="0.9" fill="#101a0e" />
      </pattern>
    </defs>
  );
}

/* The hung branch. Stalks are cut by the top edge, well below their
   tips; the mass runs past both side edges through leaves, never
   nicking a tip; one trailing stem carries a leaf down over the title. */
function HungBranch() {
  const backLeaves: Array<[number, number, number, number]> = [
    [70, 330, -118, 1.5], [210, 260, -72, 1.65], [360, 210, -38, 1.55],
    [540, 190, -12, 1.6], [720, 200, 18, 1.55], [900, 230, 46, 1.6],
    [1060, 300, 82, 1.5], [1140, 430, 118, 1.35], [60, 470, -142, 1.3],
    [300, 430, -96, 1.35], [660, 420, 96, 1.3], [960, 470, 128, 1.25],
    [470, 470, -160, 1.2], [820, 500, 152, 1.15],
  ];
  return (
    <svg
      className={styles.branchArt}
      viewBox="0 0 1200 800"
      role="img"
      aria-label="Stipple-engraved style drawing made for this portfolio: a hanging branch of deep vermilion blooms, buds, fruit and dark leaves, its stalks cut by the top of the sheet.">
      <StippleDefs />
      {/* stalks, cut by the top edge */}
      <g fill="none" stroke="#3a2c1c" strokeLinecap="round">
        <path d="M560 -30 C 520 90 470 190 438 300" strokeWidth="13" />
        <path d="M610 -30 C 660 80 760 160 838 232" strokeWidth="11" />
        <path d="M520 -30 C 400 60 280 130 196 214" strokeWidth="10" />
        <path d="M650 -30 C 820 40 990 120 1096 226" strokeWidth="9" />
        <path d="M470 -30 C 330 30 170 90 66 178" strokeWidth="8" />
        <path d="M700 -30 C 880 10 1040 60 1160 140" strokeWidth="7" />
        {/* the trailing stem that meets the title */}
        <path d="M612 330 C 652 450 682 560 700 648" strokeWidth="6" />
        <path d="M438 470 C 408 545 392 600 382 644" strokeWidth="5" />
      </g>
      {backLeaves.map(([x, y, rotate, scale], i) => (
        <Leaf
          key={i}
          seed={i * 3 + 1}
          transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
        />
      ))}
      <Fruit transform="translate(1018 392)" seed={4} />
      <Fruit transform="translate(150 392) scale(0.82)" seed={7} />
      <Bud transform="translate(196 252) rotate(-24) scale(1.05)" seed={2} />
      <Bud transform="translate(1096 268) rotate(30) scale(0.95)" seed={5} />
      <Bud transform="translate(668 176) rotate(8) scale(0.8)" seed={8} />
      {/* lead bloom, then the second cut by the right edge through its mass */}
      <Bloom transform="translate(438 372)" seed={3} scale={1.18} />
      <Bloom transform="translate(852 300)" seed={11} scale={0.86} />
      <Bloom transform="translate(1196 486)" seed={17} scale={0.78} />
      <Bloom transform="translate(84 560)" seed={23} scale={0.62} />
      {/* front leaves, overlapping the blooms so no paper shows through */}
      <Leaf transform="translate(596 452) rotate(64) scale(1.05)" seed={41} />
      <Leaf transform="translate(292 500) rotate(-74) scale(1)" seed={43} />
      <Leaf transform="translate(742 428) rotate(112) scale(0.92)" seed={47} />
      {/* the meeting: trailing leaves over the title below */}
      <Leaf transform="translate(700 648) rotate(150) scale(0.62)" seed={53} />
      <Leaf transform="translate(382 644) rotate(-150) scale(0.55)" seed={59} />
      <Bud transform="translate(688 612) rotate(168) scale(0.5)" seed={61} />
    </svg>
  );
}

/* A plate crop for a work with no thumbnail: one motif cropped hard by
   the figure's edges, at a different scale and place each time. */
function PlateCrop({ variant }: { variant: number }) {
  const crops = [
    <g key="bloom" transform="translate(150 128)"><Bloom transform="translate(0 0)" seed={31} scale={0.92} /></g>,
    <g key="leaves">
      <Leaf transform="translate(70 250) rotate(-38) scale(1.25)" seed={67} />
      <Leaf transform="translate(190 260) rotate(24) scale(1.35)" seed={71} />
      <Leaf transform="translate(310 250) rotate(66) scale(1.15)" seed={73} />
    </g>,
    <g key="fruit">
      <Fruit transform="translate(128 118) scale(1.25)" seed={79} />
      <Fruit transform="translate(262 168) scale(0.95)" seed={83} />
      <Leaf transform="translate(330 262) rotate(96) scale(0.95)" seed={89} />
    </g>,
    <g key="bud">
      <Bud transform="translate(168 238) rotate(-10) scale(1.5)" seed={97} />
      <Leaf transform="translate(58 262) rotate(-64) scale(1.05)" seed={101} />
      <Leaf transform="translate(318 262) rotate(58) scale(1.05)" seed={103} />
    </g>,
  ];
  return (
    <svg
      className={styles.cropArt}
      viewBox="0 0 380 270"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      {/* stipple patterns are defined once, in the hero plate above */}
      {crops[variant % crops.length]}
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export function StyleThree() {
  const aboutFirst = ABOUT.CONTENT1.split("\n\n");
  const aboutThird = ABOUT.CONTENT2.split("\n\n");
  const aboutMore = ABOUT.CONTENT3.split("\n\n");
  const [firstName, ...restName] = LANDING.NAME.split(" ");

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 3: Botanical Plate`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..800;1,6..96,400..700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className={styles.sheet}>
        <main>
          {/* ---------- The poster: hung branch, title at the foot ---------- */}
          <header className={styles.poster}>
            <div className={styles.cornerLine} aria-hidden="true">
              <span>Pl. III</span>
              <span>Portfolio</span>
            </div>
            <HungBranch />
            <div className={styles.titleBlock}>
              <p className={styles.roleLine}>
                {LANDING.ROLE} <span aria-hidden="true">·</span>{" "}
                {EDUCATION.TITLE}
              </p>
              <h1 className={styles.title}>
                {firstName}
                <span>{restName.join(" ")}</span>
              </h1>
              <div className={styles.titleFoot}>
                <p className={styles.leadFact}>
                  {LANDING.CONTENT}{" "}
                  <em>accessible, lightweight, scalable, fast, secure and
                  responsive</em> — and thoughtfully written.
                </p>
                <nav className={styles.imprint} aria-label="Contact links">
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
            </div>
          </header>

          {/* ---------- The record: intro and keywords as a table ---------- */}
          <section className={styles.record} aria-labelledby="s3-record">
            <h2 id="s3-record" className={styles.sectionTitle}>
              The record
            </h2>
            <div className={styles.recordGrid}>
              <p className={styles.recordLead}>{LANDING.EXTRAS}</p>
              <div>
                <h3 className={styles.tableHead}>
                  Software that is — {LANDING.KEYWORDS.length} characters
                </h3>
                <ol className={styles.keywordTable}>
                  {LANDING.KEYWORDS.map((keyword, index) => (
                    <li key={keyword}>
                      <span className={styles.keywordNumber}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <em>{keyword}</em>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* ---------- The works, each a plate crop ---------- */}
          <section className={styles.works} aria-labelledby="s3-works">
            <div className={styles.worksHead}>
              <h2 id="s3-works" className={styles.sectionTitle}>
                Eight works
              </h2>
              <p>
                Each figured as it stands: a screenshot where one exists,
                a crop of the plate where none does.
              </p>
            </div>
            <div className={styles.worksGrid}>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
                const links = [
                  ["Live", product.LINKS.LINK],
                  ["Code", product.LINKS.CODE],
                  ["Video", product.LINKS.VIDEO],
                ].filter(([, href]) => href) as Array<[string, string]>;
                return (
                  <article
                    key={product.TITLE}
                    className={`${styles.work} ${styles[`work${index + 1}`]}`}
                    aria-labelledby={`s3-work-${index + 1}`}>
                    <figure className={styles.workFigure}>
                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={`${product.TITLE} preview`}
                          loading="lazy"
                        />
                      ) : (
                        <PlateCrop variant={index} />
                      )}
                      <figcaption>
                        Fig. {index + 1} — {product.TITLE}
                        {thumbnail ? ", as shipped" : ", plate crop"}
                      </figcaption>
                    </figure>
                    <p className={styles.workStack}>
                      {product.STACK.map((tech) => prettyTechName(tech)).join(" · ")}
                    </p>
                    <h3 id={`s3-work-${index + 1}`} className={styles.workTitle}>
                      {product.TITLE}
                    </h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.workText}>
                        {paragraph}
                      </p>
                    ))}
                    <p className={styles.workLinks}>
                      {links.map(([label, href]) => (
                        <a key={label} href={href} target="_blank" rel="noreferrer">
                          {label} <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ---------- About, in his own words and in the third person ---------- */}
          <section className={styles.about} aria-labelledby="s3-about">
            <h2 id="s3-about" className={styles.sectionTitle}>
              About the engineer
            </h2>
            <p className={styles.aboutLead}>{aboutFirst[0]}</p>
            <div className={styles.aboutGrid}>
              <div className={styles.aboutColumns}>
                {aboutFirst.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {aboutMore.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <aside className={styles.thirdPerson} aria-labelledby="s3-third">
                <h3 id="s3-third">In the third person</h3>
                {aboutThird.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <dl className={styles.education}>
                  <div>
                    <dt>Education</dt>
                    <dd>
                      {EDUCATION.TITLE}
                      <span>{EDUCATION.DEGREE}</span>
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </section>

          {/* ---------- Materials and published notes ---------- */}
          <section className={styles.materials} aria-labelledby="s3-materials">
            <div className={styles.worksHead}>
              <h2 id="s3-materials" className={styles.sectionTitle}>
                Materials
              </h2>
              <p>
                {TECHSTACK.ICONS.length} tools, entered in order. Nothing
                on this sheet is coloured that the plate does not hold.
              </p>
            </div>
            <ol className={styles.materialList}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li key={tech}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {prettyTechName(tech)}
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.notes} aria-labelledby="s3-notes">
            <h2 id="s3-notes" className={styles.sectionTitle}>
              Published notes
            </h2>
            <ol className={styles.noteList}>
              {BLOGPOSTS.map((post, index) => (
                <li key={post.LINK}>
                  <span aria-hidden="true">{index + 1}.</span>
                  <a href={post.LINK} target="_blank" rel="noreferrer">
                    {post.TITLE} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <footer className={styles.colophon}>
            <p className={styles.colophonLine}>
              End of Pl. III. <em>Build something useful, and press it well.</em>
            </p>
            <nav className={styles.imprint} aria-label="Contact links">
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
            <p className={styles.colophonSmall}>
              Style 3 of the portfolio poster series, for {LANDING.NAME}.
              The branch is drawn in code in the manner of a stipple
              engraving; it copies no plate and names no species.
            </p>
          </footer>
        </main>
      </div>
      <FavoritesFooter />
      <StylePager currentStyle={3} />
    </>
  );
}
