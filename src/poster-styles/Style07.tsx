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
import styles from "../../styles/Style07.module.css";

/*
  Style 7, X-ray hard tech, Path A.
  Art direction from charles-create-graphics, hard-tech branch,
  DIAGRAM sheet: one mechanism seen through, whole and as large
  as the sheet allows, three leaders to the joints the sheet
  names, a parts table whose last row is the one figure in
  orange, and no giant number. Sheet #0a0a0b under a 27px dot
  field and one grain; the one colour is safety orange #ff5512
  and it only marks where the eye should go: the lit wrist, the
  square at the end of each leader, the band's words, the table's
  last row. Type is white #f2f0ea, data grey #a5a199 in mono
  capitals. Two left edges and no third: the margin, and the
  table's value column.
  Picture substitution: no generated or stock machine (scope:
  thumbnails, type, CSS and inline SVG only). The mechanism is
  drawn in inline SVG as one articulated delivery arm, base to
  gripper, translucent white shells over named internals:
  harmonic drives, stator windings, cable runs, tendon lines,
  flange bolts. Its joints are the hats the portfolio itself
  names: engineering at the base, QA, project management and
  UX/UI at the elbow, delivery at the wrist. Only the wrist,
  the joint the one figure is about, burns at full strength;
  the named joints either side of it sit at half, and the
  gripper, which the sheet does not name, is a quiet grey ring.
  Every figure is a true count from the portfolio data.
*/

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

const techNames: Record<string, string> = {
  typescript: "TypeScript",
  javascript: "JavaScript",
  nextdotjs: "Next.js",
  react: "React",
  nodedotjs: "Node.js",
  socketdotio: "Socket.IO",
  html5: "HTML5",
  css3: "CSS3",
  github: "GitHub",
  figma: "Figma",
  yarn: "Yarn",
  npm: "npm",
  auth0: "Auth0",
  docker: "Docker",
  netlify: "Netlify",
  vercel: "Vercel",
  amazonaws: "AWS",
  d3dotjs: "D3.js",
  python: "Python",
  svelte: "Svelte",
  express: "Express",
  mysql: "MySQL",
  digitalocean: "DigitalOcean",
  mongodb: "MongoDB",
  git: "Git",
  postgresql: "PostgreSQL",
  microsoftazure: "Azure",
  googlecloud: "Google Cloud",
  heroku: "Heroku",
  pnpm: "pnpm",
  visualstudiocode: "VS Code",
  bootstrap: "Bootstrap",
  gitlab: "GitLab",
  bitbucket: "Bitbucket",
  android: "Android",
  androidstudio: "Android Studio",
  swift: "Swift",
  mui: "MUI",
  jira: "Jira",
  playwright: "Playwright",
  tonejs: "Tone.js",
  airtable: "Airtable",
};

function prettyTechName(name: string) {
  const key = name.toLowerCase();
  return (
    techNames[key] || name.replace(/^\w/, (letter) => letter.toUpperCase())
  );
}

function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

type Product = (typeof PRODUCTS)[number];

function productLinks(product: Product) {
  return product.LINKS as {
    VIDEO?: string;
    THUMBNAIL?: string;
    CODE?: string;
    LINK?: string;
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/* Joint centres, in the drawing's own coordinates. The rings and
   leaders are placed from these numbers and no others, the way
   the look places a ring from the glow it measured. */
const JOINTS = {
  base: { x: 318, y: 688, r: 47 },
  elbow: { x: 474, y: 428, r: 41 },
  wrist: { x: 296, y: 196, r: 35 },
  gripper: { x: 196, y: 118, r: 17 },
} as const;

function teeth(cx: number, cy: number, rOuter: number, rInner: number, count: number) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return (
      <line
        key={i}
        x1={cx + Math.cos(a) * rInner}
        y1={cy + Math.sin(a) * rInner}
        x2={cx + Math.cos(a) * rOuter}
        y2={cy + Math.sin(a) * rOuter}
        className={styles.tooth}
      />
    );
  });
}

function bolts(cx: number, cy: number, r: number, count: number, phase = 0) {
  return Array.from({ length: count }, (_, i) => {
    const a = phase + (i / count) * Math.PI * 2;
    return (
      <circle
        key={i}
        cx={cx + Math.cos(a) * r}
        cy={cy + Math.sin(a) * r}
        r={3.4}
        className={styles.bolt}
      />
    );
  });
}

function Joint({
  joint,
  strength,
}: {
  joint: { x: number; y: number; r: number };
  strength: "full" | "half" | "quiet";
}) {
  const { x, y, r } = joint;
  return (
    <g>
      {strength === "full" ? (
        <>
          <circle cx={x} cy={y} r={r * 2.15} className={styles.glowHalo} />
          <circle cx={x} cy={y} r={r * 1.25} className={styles.glowCore} />
        </>
      ) : null}
      <circle cx={x} cy={y} r={r} className={styles.housing} />
      {teeth(x, y, r - 3, r - 11, 36)}
      <circle cx={x} cy={y} r={r - 14} className={styles.race} />
      <circle cx={x} cy={y} r={r * 0.46} className={styles.stator} />
      {teeth(x, y, r * 0.46, r * 0.34, 18)}
      <circle
        cx={x}
        cy={y}
        r={r * 0.2}
        className={
          strength === "full"
            ? styles.litCore
            : strength === "half"
              ? styles.halfCore
              : styles.quietCore
        }
      />
      {bolts(x, y, r + 9, 6, Math.PI / 6)}
      <circle
        cx={x}
        cy={y}
        r={r + 17}
        className={strength === "quiet" ? styles.quietRing : styles.leaderRing}
      />
    </g>
  );
}

function Machine() {
  const { base, elbow, wrist, gripper } = JOINTS;
  return (
    <svg
      className={styles.machine}
      viewBox="0 0 680 840"
      role="img"
      aria-label="Drawn X-ray of one articulated delivery arm seen through its shells: base actuator, elbow actuator and a wrist actuator lit in safety orange, ending in a gripper holding a product screen. Leader lines run from the three named joints to their labels."
    >
      <defs>
        <radialGradient id="s7-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff5512" stopOpacity="0.85" />
          <stop offset="42%" stopColor="#ff5512" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#ff5512" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s7-shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f2f0ea" stopOpacity="0.16" />
          <stop offset="55%" stopColor="#f2f0ea" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#f2f0ea" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="s7-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="88%" stopColor="#fff" />
          <stop offset="100%" stopColor="#000" />
        </linearGradient>
        <mask id="s7-tail">
          <rect x="0" y="0" width="680" height="840" fill="url(#s7-fade)" />
        </mask>
      </defs>

      <g mask="url(#s7-tail)">
        {/* The product screen the gripper holds, tipped toward the
            light, its interface reduced to bars and one lit cell. */}
        <g transform="rotate(-11 150 74)">
          <rect x="42" y="18" width="216" height="118" rx="6" className={styles.screen} />
          <rect x="58" y="36" width="118" height="10" className={styles.screenBar} />
          <rect x="58" y="58" width="184" height="6" className={styles.screenLine} />
          <rect x="58" y="74" width="152" height="6" className={styles.screenLine} />
          <rect x="58" y="96" width="52" height="22" className={styles.screenCell} />
          <rect x="120" y="96" width="52" height="22" className={styles.screenCellLit} />
          <rect x="182" y="96" width="52" height="22" className={styles.screenCell} />
        </g>

        {/* Forearm shell, elbow to wrist, with its cable runs and
            tendon lines inside. Light from the upper left: the
            bright edge is the top one. */}
        <path
          d={`M ${elbow.x - 34} ${elbow.y - 52} L ${wrist.x + 44} ${wrist.y + 30} L ${wrist.x - 6} ${wrist.y - 46} L ${elbow.x + 58} ${elbow.y + 6} Z`}
          className={styles.shell}
        />
        <path
          d={`M ${elbow.x - 6} ${elbow.y - 34} C 420 340, 372 282, ${wrist.x + 22} ${wrist.y + 8}`}
          className={styles.cable}
        />
        <path
          d={`M ${elbow.x + 16} ${elbow.y - 8} C 438 356, 392 296, ${wrist.x + 34} ${wrist.y + 22}`}
          className={styles.cable}
        />
        <path
          d={`M ${elbow.x - 26} ${elbow.y - 44} L ${wrist.x + 2} ${wrist.y - 34}`}
          className={styles.shellEdge}
        />
        {/* Forearm motor housing, wound stator showing through. */}
        <g transform="rotate(53 408 316)">
          <rect x="368" y="282" width="80" height="68" rx="8" className={styles.motor} />
          {Array.from({ length: 6 }, (_, i) => (
            <line
              key={i}
              x1={380 + i * 12}
              y1="290"
              x2={380 + i * 12}
              y2="342"
              className={styles.winding}
            />
          ))}
        </g>

        {/* Upper arm shell, base to elbow. */}
        <path
          d={`M ${base.x - 58} ${base.y - 20} L ${elbow.x - 58} ${elbow.y + 34} L ${elbow.x + 30} ${elbow.y - 62} L ${base.x + 52} ${base.y - 58} Z`}
          className={styles.shell}
        />
        <path
          d={`M ${base.x - 22} ${base.y - 40} C 356 580, 398 512, ${elbow.x - 30} ${elbow.y + 22}`}
          className={styles.cable}
        />
        <path
          d={`M ${base.x + 8} ${base.y - 52} C 384 566, 424 500, ${elbow.x - 2} ${elbow.y - 6}`}
          className={styles.cable}
        />
        <path
          d={`M ${base.x - 50} ${base.y - 28} L ${elbow.x - 50} ${elbow.y + 26}`}
          className={styles.shellEdge}
        />
        {/* Upper-arm drive housing and its bearing stack. */}
        <g transform="rotate(-59 398 556)">
          <rect x="352" y="518" width="92" height="76" rx="8" className={styles.motor} />
          {Array.from({ length: 7 }, (_, i) => (
            <line
              key={i}
              x1={364 + i * 12}
              y1="526"
              x2={364 + i * 12}
              y2="586"
              className={styles.winding}
            />
          ))}
        </g>
        <circle cx="438" cy="486" r="17" className={styles.bearing} />
        <circle cx="438" cy="486" r="8" className={styles.bearing} />
        {bolts(438, 486, 12.5, 6)}

        {/* Gripper: two tendon fingers closing on the screen's
            lower edge. The joint is not named, so it stays quiet. */}
        <path
          d={`M ${wrist.x - 18} ${wrist.y - 26} C 262 148, 236 128, ${gripper.x + 26} ${gripper.y + 4}`}
          className={styles.finger}
        />
        <path
          d={`M ${wrist.x - 34} ${wrist.y - 6} C 258 162, 224 146, ${gripper.x - 2} ${gripper.y + 22}`}
          className={styles.finger}
        />
        <path
          d={`M ${gripper.x + 26} ${gripper.y + 4} C 214 104, 206 92, 196 76`}
          className={styles.finger}
        />
        <path
          d={`M ${gripper.x - 2} ${gripper.y + 22} C 186 128, 172 118, 158 104`}
          className={styles.finger}
        />

        {/* Base mount: a bolted plinth the arm stands on, fading
            out above the sheet's tail hairline. */}
        <path
          d={`M ${base.x - 118} 812 L ${base.x - 74} ${base.y + 34} L ${base.x + 74} ${base.y + 34} L ${base.x + 118} 812 Z`}
          className={styles.plinth}
        />
        <line x1={base.x - 118} y1="812" x2={base.x + 118} y2="812" className={styles.plinthFoot} />
        <circle cx={base.x - 88} cy="790" r="5" className={styles.bolt} />
        <circle cx={base.x + 88} cy="790" r="5" className={styles.bolt} />
        <circle cx={base.x - 52} cy="752" r="5" className={styles.bolt} />
        <circle cx={base.x + 52} cy="752" r="5" className={styles.bolt} />

        <Joint joint={base} strength="half" />
        <Joint joint={elbow} strength="half" />
        <Joint joint={wrist} strength="full" />
        <Joint joint={gripper} strength="quiet" />

        {/* Leaders. Each line starts on its ring's edge, turns
            once at most, and ends in the orange square. A dark
            casing under every line keeps it whole where it
            crosses a pale shell. */}
        <g className={styles.leaders} aria-hidden="true">
          <path d={`M ${wrist.x - wrist.r - 17} ${wrist.y} H 168`} className={styles.leaderCase} />
          <path d={`M ${wrist.x - wrist.r - 17} ${wrist.y} H 168`} className={styles.leaderLine} />
          <rect x="156" y={wrist.y - 6} width="12" height="12" className={styles.leaderSquare} />

          <path
            d={`M ${elbow.x + elbow.r + 17} ${elbow.y} H 592`}
            className={styles.leaderCase}
          />
          <path
            d={`M ${elbow.x + elbow.r + 17} ${elbow.y} H 592`}
            className={styles.leaderLine}
          />
          <rect x="592" y={elbow.y - 6} width="12" height="12" className={styles.leaderSquare} />

          <path
            d={`M ${base.x - base.r - 17} ${base.y} H 168`}
            className={styles.leaderCase}
          />
          <path
            d={`M ${base.x - base.r - 17} ${base.y} H 168`}
            className={styles.leaderLine}
          />
          <rect x="156" y={base.y - 6} width="12" height="12" className={styles.leaderSquare} />
        </g>
      </g>
    </svg>
  );
}

const jointLabels = [
  {
    id: "wrist",
    part: "Wrist actuator",
    figure: `${PRODUCTS.length} products shipped`,
    className: "labelWrist",
  },
  {
    id: "elbow",
    part: "Elbow actuator",
    figure: "4 hats, one SDLC",
    className: "labelElbow",
  },
  {
    id: "base",
    part: "Base actuator",
    figure: "Engineering, first",
    className: "labelBase",
  },
] as const;

/* A small linkage for products with no thumbnail: three joints
   and the bars between them, posed differently each time, one
   joint lit. Not a frame, not a cutaway: the product as a
   mechanism, in the sheet's own drawing. */
const linkPoses: ReadonlyArray<readonly [number, number, number, number, number, number]> = [
  [52, 150, 150, 62, 262, 118],
  [48, 66, 158, 140, 268, 58],
  [56, 158, 168, 158, 238, 54],
  [44, 104, 146, 44, 270, 132],
  [58, 52, 140, 148, 264, 96],
  [50, 140, 176, 70, 252, 150],
];

function Linkage({ index, title }: { index: number; title: string }) {
  const [x1, y1, x2, y2, x3, y3] = linkPoses[index % linkPoses.length];
  const lit = index % 3;
  const points = [
    [x1, y1],
    [x2, y2],
    [x3, y3],
  ] as const;
  return (
    <svg
      className={styles.linkage}
      viewBox="0 0 320 200"
      role="img"
      aria-label={`Drawn linkage diagram for ${title}: three joints and the bars between them, one joint lit in orange`}
    >
      <path
        d={`M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3}`}
        className={styles.linkBarCase}
      />
      <path d={`M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3}`} className={styles.linkBar} />
      <path
        d={`M ${x1} ${y1} C ${(x1 + x2) / 2} ${Math.min(y1, y2) - 34}, ${(x2 + x3) / 2} ${Math.min(y2, y3) - 34}, ${x3} ${y3}`}
        className={styles.linkTendon}
      />
      {points.map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={i === 1 ? 21 : 16} className={styles.housing} />
          {teeth(cx, cy, (i === 1 ? 21 : 16) - 2, (i === 1 ? 21 : 16) - 7, 24)}
          <circle
            cx={cx}
            cy={cy}
            r={5}
            className={i === lit ? styles.litCore : styles.halfCore}
          />
        </g>
      ))}
    </svg>
  );
}

function SectionHead({
  id,
  label,
  title,
  count,
}: {
  id: string;
  label: string;
  title: string;
  count: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <p className={styles.sectionLabel}>{label}</p>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      <p className={styles.sectionCount}>{count}</p>
    </div>
  );
}

export function StyleSeven() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  const lastName = restName.join(" ");

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} · ${LANDING.ROLE} · Style 07`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,400..900;1,62..125,400..700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* The diagram sheet. Corners first, as the look sets
            them: maker top left, the sheet's code top right,
            what the drawing is bottom left, the sheet count
            bottom right. */}
        <header className={styles.hero}>
          <div className={styles.frameTop}>
            <p>{LANDING.NAME}</p>
            <p>Sheet 07 · Joint map</p>
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.heroType}>
              <p className={styles.band}>{LANDING.ROLE}</p>
              <h1 className={styles.name}>
                <span>{firstName}</span>
                <span>{lastName}</span>
              </h1>
              <p className={styles.introLead}>
                {LANDING.CONTENT} {LANDING.KEYWORDS[0]}.
              </p>
              <p className={styles.intro}>{LANDING.META_DESCRIPTION}</p>

              <dl className={styles.specTable}>
                <div>
                  <dt>Role</dt>
                  <dd>{LANDING.ROLE}</dd>
                </div>
                <div>
                  <dt>School</dt>
                  <dd>{EDUCATION.TITLE}</dd>
                </div>
                <div>
                  <dt>Degree</dt>
                  <dd>{EDUCATION.DEGREE}</dd>
                </div>
                <div>
                  <dt>Writing</dt>
                  <dd>{BLOGPOSTS.length} posts</dd>
                </div>
                <div className={styles.specSum}>
                  <dt>Tools</dt>
                  <dd>{TECHSTACK.ICONS.length} in the stack</dd>
                </div>
              </dl>

              <nav className={styles.contacts} aria-label="Contact links">
                {contactLinks.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    {label}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                ))}
              </nav>
            </div>

            <figure className={styles.figure}>
              <div className={styles.machineWrap}>
                <Machine />
                {jointLabels.map((label) => (
                  <p
                    key={label.id}
                    aria-hidden="true"
                    className={`${styles.jointLabel} ${styles[label.className]}`}
                  >
                    <strong>{label.part}</strong>
                    <span>{label.figure}</span>
                  </p>
                ))}
              </div>
              <figcaption className={styles.jointList}>
                {jointLabels.map((label) => (
                  <span key={label.id}>
                    <strong>{label.part}</strong> {label.figure}
                  </span>
                ))}
              </figcaption>
            </figure>
          </div>

          <div className={styles.frameBottom}>
            <p>Joint map</p>
            <p>Sheet 07 / 34</p>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="s7-keywords">
          <SectionHead
            id="s7-keywords"
            label="Tolerances"
            title="What the software is"
            count={`${LANDING.KEYWORDS.length} terms`}
          />
          <p className={styles.keywords}>
            {LANDING.KEYWORDS.map((keyword, i) => (
              <span key={keyword} className={i % 5 === 3 ? styles.keywordAlt : undefined}>
                {keyword}
                {i < LANDING.KEYWORDS.length - 1 ? (
                  <span className={styles.keywordSquare} aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </p>
        </section>

        <section className={styles.section} aria-labelledby="s7-work">
          <SectionHead
            id="s7-work"
            label="Mechanisms"
            title="Products"
            count={`${pad(PRODUCTS.length)} shipped`}
          />
          <div className={styles.products}>
            {PRODUCTS.map((product, index) => {
              const links = productLinks(product);
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.product} ${index % 2 ? styles.productFlip : ""}`}
                >
                  <p className={styles.productNo} aria-hidden="true">
                    {pad(index + 1)}
                  </p>
                  <figure className={styles.productFigure}>
                    {links.THUMBNAIL ? (
                      <img
                        className={styles.productThumb}
                        src={links.THUMBNAIL}
                        alt={`${product.TITLE} interface thumbnail`}
                        loading="lazy"
                      />
                    ) : (
                      <Linkage index={index} title={product.TITLE} />
                    )}
                    <span className={styles.figureSquare} aria-hidden="true" />
                  </figure>
                  <div className={styles.productBody}>
                    <h3 className={styles.productTitle}>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.productText}>
                        {paragraph}
                      </p>
                    ))}
                    <p className={styles.productStack}>
                      {product.STACK.map(prettyTechName).join(" · ")}
                    </p>
                    <p className={styles.productLinks}>
                      {links.LINK ? (
                        <a href={links.LINK} target="_blank" rel="noreferrer">
                          Live site<span aria-hidden="true"> ↗</span>
                        </a>
                      ) : null}
                      {links.CODE ? (
                        <a href={links.CODE} target="_blank" rel="noreferrer">
                          Code<span aria-hidden="true"> ↗</span>
                        </a>
                      ) : null}
                      {links.VIDEO ? (
                        <a href={links.VIDEO} target="_blank" rel="noreferrer">
                          Video<span aria-hidden="true"> ↗</span>
                        </a>
                      ) : null}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s7-about">
          <SectionHead
            id="s7-about"
            label="Service record"
            title={ABOUT.TITLE.charAt(0) + ABOUT.TITLE.slice(1).toLowerCase()}
            count="3 passages"
          />
          <p className={styles.aboutLead}>{LANDING.EXTRAS}</p>
          <div className={styles.aboutGrid}>
            {[ABOUT.CONTENT1, ABOUT.CONTENT2, ABOUT.CONTENT3].map((passage, i) => (
              <div key={i} className={styles.aboutPassage}>
                <p className={styles.aboutNo} aria-hidden="true">
                  {pad(i + 1)}
                </p>
                {paragraphs(passage).map((paragraph) => (
                  <p key={paragraph} className={styles.aboutText}>
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <p className={styles.education}>
            <span>Education</span>
            <strong>{EDUCATION.TITLE}</strong>
            {EDUCATION.DEGREE}
          </p>
        </section>

        <section className={styles.section} aria-labelledby="s7-stack">
          <SectionHead
            id="s7-stack"
            label="Parts list"
            title="Tech stack"
            count={`${TECHSTACK.ICONS.length} tools`}
          />
          <ul className={styles.stackList}>
            {TECHSTACK.ICONS.map((tech) => (
              <li key={tech}>{prettyTechName(tech)}</li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="s7-writing">
          <SectionHead
            id="s7-writing"
            label="Field notes"
            title="Writing"
            count={`${pad(BLOGPOSTS.length)} posts`}
          />
          <ol className={styles.blogList}>
            {BLOGPOSTS.map((post, i) => (
              <li key={post.LINK}>
                <span aria-hidden="true">{pad(i + 1)}</span>
                <a href={post.LINK} target="_blank" rel="noreferrer">
                  {post.TITLE}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <footer className={styles.colophon}>
          <div>
            <p className={styles.colophonLabel}>End of sheet</p>
            <p className={styles.colophonName}>
              {LANDING.NAME} · {LANDING.ROLE}
            </p>
            <p className={styles.colophonNote}>
              One mechanism, drawn in code. The wrist is the joint that ships.
            </p>
          </div>
          <nav className={styles.contacts} aria-label="Contact links, repeated">
            {contactLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
              >
                {label}
                <span aria-hidden="true"> ↗</span>
              </a>
            ))}
          </nav>
          <p className={styles.colophonSheet}>Sheet 07 / 34</p>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={7} />
    </>
  );
}
