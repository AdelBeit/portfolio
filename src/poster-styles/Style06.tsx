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
import styles from "../../styles/Style06.module.css";

/*
  Style 6, Motion-blur micrographics, Path A.
  Art direction from charles-create-graphics, sports-micrographics
  branch, COLUMN layout: one mono column of small white paperwork
  down the dark left third, the subject compact on the right
  two-thirds and smeared along its travel, graded into one amber
  hue over lifted blacks, a four-line slogan, dash, outlined pill
  with a solid mark and a three-letter code on the opposite margin,
  and no numeral. Faces are the look's own: Geist for labels and
  display, Martian Mono at width 112.5% for data. White type only,
  no accent colour; the one second colour is the scene's cream.
  Picture substitution: no athlete photograph is used (no stock, no
  paid picture, no private photo). The subject is drawn in inline
  SVG as the eight products themselves, eight window frames in a
  compact cascade, each dissolving left into long soft ribbons the
  way a slow shutter draws limbs, with one firm cream edge, the
  strap the look allows to stay sharp. The engineer is filed as
  equipment under test, which is the look's document idea, and every
  figure in the column is a true count from the portfolio data.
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
  tonejs: "Tone.js",
  playwright: "Playwright",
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

function pad(value: number) {
  return String(value).padStart(2, "0");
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

/* The eight frames. Positions are decided, not a grid: the cascade
   falls to the right, gaps uneven, two frames cut by the top and
   right edges the way the look crops its athlete. Each frame trails
   ribbons to the left, longest where the frame is largest. */
const frames = [
  { x: 1010, y: 64, w: 300, h: 168, trail: 430 },
  { x: 862, y: 196, w: 252, h: 142, trail: 360 },
  { x: 1152, y: 282, w: 322, h: 180, trail: 500 },
  { x: 940, y: 420, w: 228, h: 128, trail: 318 },
  { x: 1210, y: 512, w: 286, h: 158, trail: 452 },
  { x: 1018, y: 636, w: 244, h: 136, trail: 344 },
  { x: 1302, y: 726, w: 300, h: 166, trail: 478 },
  { x: 1104, y: 852, w: 262, h: 146, trail: 392 },
];

function HeroField() {
  return (
    <svg
      className={styles.field}
      viewBox="0 0 1600 1080"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false">
      <defs>
        <linearGradient id="s6-ground" x1="0" y1="0" x2="1" y2="0.24">
          <stop offset="0" className={styles.groundDark} />
          <stop offset="0.34" className={styles.groundMid} />
          <stop offset="0.72" className={styles.groundLit} />
          <stop offset="1" className={styles.groundEdge} />
        </linearGradient>
        <linearGradient id="s6-ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f0dfbc" stopOpacity="0" />
          <stop offset="0.72" stopColor="#e8c88f" stopOpacity="0.5" />
          <stop offset="1" stopColor="#f6ead0" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="s6-ribbon-dark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1d1005" stopOpacity="0" />
          <stop offset="1" stopColor="#1d1005" stopOpacity="0.72" />
        </linearGradient>
        <filter id="s6-soft-x" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="34 3" />
        </filter>
        <filter id="s6-soft-frame" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7 1.4" />
        </filter>
        <filter id="s6-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect x="0" y="0" width="1600" height="1080" fill="url(#s6-ground)" />

      {/* Ground streaking the same way as the subject: long soft
          ribbons, uneven heights and spacing, brighter to the right
          where the light is, dark ribbons between them. */}
      <g className={styles.driftSlow} filter="url(#s6-soft-x)">
        {(
          [
            [118, 26, 0.34],
            [238, 12, 0.22],
            [352, 40, 0.4],
            [486, 16, 0.26],
            [612, 30, 0.36],
            [748, 12, 0.2],
            [884, 44, 0.42],
            [1018, 18, 0.28],
          ] as const
        ).map(([y, h, o]) => (
          <rect
            key={y}
            x="240"
            y={y}
            width="1420"
            height={h}
            fill="url(#s6-ribbon)"
            opacity={o}
          />
        ))}
      </g>
      <g className={styles.driftFast} filter="url(#s6-soft-x)">
        {(
          [
            [176, 18, 0.5],
            [428, 24, 0.55],
            [684, 16, 0.48],
            [956, 28, 0.52],
          ] as const
        ).map(([y, h, o]) => (
          <rect
            key={y}
            x="180"
            y={y}
            width="1480"
            height={h}
            fill="url(#s6-ribbon-dark)"
            opacity={o}
          />
        ))}
      </g>

      {/* The subject: eight product frames smeared along travel.
          A blurred copy sits behind each frame, offset left, so the
          frame dissolves into its ribbons instead of sitting crisp
          on streaked ground. */}
      {frames.map((frame, index) => (
        <g key={index}>
          <rect
            x={frame.x - frame.trail}
            y={frame.y + frame.h * 0.16}
            width={frame.trail}
            height={frame.h * 0.2}
            fill="url(#s6-ribbon)"
            opacity="0.55"
            filter="url(#s6-soft-x)"
          />
          <rect
            x={frame.x - frame.trail * 0.72}
            y={frame.y + frame.h * 0.58}
            width={frame.trail * 0.72}
            height={frame.h * 0.13}
            fill="url(#s6-ribbon)"
            opacity="0.4"
            filter="url(#s6-soft-x)"
          />
          <g
            transform={`translate(${-frame.w * 0.34} 0)`}
            opacity="0.38"
            filter="url(#s6-soft-frame)">
            <rect
              x={frame.x}
              y={frame.y}
              width={frame.w}
              height={frame.h}
              className={styles.frameGhost}
            />
          </g>
          <rect
            x={frame.x}
            y={frame.y}
            width={frame.w}
            height={frame.h}
            className={styles.frameBody}
          />
          <line
            x1={frame.x}
            y1={frame.y + 30}
            x2={frame.x + frame.w}
            y2={frame.y + 30}
            className={styles.frameBar}
          />
          <circle
            cx={frame.x + 18}
            cy={frame.y + 15}
            r="4.5"
            className={styles.frameDot}
          />
          <rect
            x={frame.x + 34}
            y={frame.y + 52}
            width={frame.w * 0.52}
            height="13"
            className={styles.frameLine}
          />
          <rect
            x={frame.x + 34}
            y={frame.y + 78}
            width={frame.w * 0.36}
            height="13"
            className={styles.frameLineFaint}
          />
          {index === 2 ? (
            /* The one firm part: a cream strap across the largest
               frame, sharp while everything else moves. */
            <rect
              x={frame.x + frame.w - 26}
              y={frame.y - 6}
              width="15"
              height={frame.h + 12}
              className={styles.frameStrap}
            />
          ) : null}
        </g>
      ))}

      {/* Film grain over the picture only, never inside the type. */}
      <rect
        x="0"
        y="0"
        width="1600"
        height="1080"
        filter="url(#s6-grain)"
        opacity="0.055"
        className={styles.grain}
      />
    </svg>
  );
}

/* The solid invented mark for the pill: a filled ribbon knot, no
   outline icon, no curve borrowed from a known brand. */
function PillMark() {
  return (
    <svg
      className={styles.pillMark}
      viewBox="0 0 72 36"
      aria-hidden="true"
      focusable="false">
      <path d="M2 26 L30 8 L44 8 L22 26 Z" />
      <path d="M26 28 L54 10 L70 10 L42 28 Z" opacity="0.62" />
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

export function StyleSix() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} · ${LANDING.ROLE} · Style 06`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Martian+Mono:wdth,wght@112.5,400;112.5,500;112.5,600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* The poster sheet. Peak: the smeared cascade. The mono
            column files it from the dark left third; the slogan
            lockup answers from the right margin; the name stands
            on the bottom margin with its own smear behind it. */}
        <header className={styles.hero}>
          <HeroField />

          <div className={styles.column}>
            <section className={styles.colSection} aria-label="Field-test sheet">
              <p className={styles.colHead}>Field-test sheet</p>
              <span className={styles.colDash} aria-hidden="true" />
              <dl className={styles.colPairs}>
                <div>
                  <dt>Subject</dt>
                  <dd>{LANDING.NAME}</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>{LANDING.ROLE}</dd>
                </div>
                <div>
                  <dt>Style</dt>
                  <dd>06 of 34</dd>
                </div>
                <div>
                  <dt>State</dt>
                  <dd>In transit</dd>
                </div>
              </dl>
            </section>

            <section
              className={`${styles.colSection} ${styles.colModules}`}
              aria-label="Modules under test">
              <p className={styles.colHead}>Modules / {pad(PRODUCTS.length)}</p>
              <ol className={styles.colList}>
                {PRODUCTS.map((product, index) => (
                  <li key={product.TITLE}>
                    <span>{pad(index + 1)}</span>
                    {product.TITLE}
                  </li>
                ))}
              </ol>
            </section>

            <section className={styles.colSection} aria-label="Counts">
              <dl className={styles.colPairs}>
                <div>
                  <dt>Products</dt>
                  <dd>{pad(PRODUCTS.length)}</dd>
                </div>
                <div>
                  <dt>Tools</dt>
                  <dd>{pad(TECHSTACK.ICONS.length)}</dd>
                </div>
                <div>
                  <dt>Qualities</dt>
                  <dd>{pad(LANDING.KEYWORDS.length)}</dd>
                </div>
                <div>
                  <dt>Notes</dt>
                  <dd>{pad(BLOGPOSTS.length)}</dd>
                </div>
              </dl>
            </section>

            <section
              className={`${styles.colSection} ${styles.colAddress}`}
              aria-label="Addresses on file">
              <p>github.com/adelbeit</p>
              <p>linkedin.com/in/adel-beitvashahi</p>
              <p>dev.to/adelbeit</p>
            </section>

            <section className={styles.colSection} aria-label="Education">
              <p className={styles.colHead}>Education</p>
              <p>{EDUCATION.TITLE}</p>
              <p>{EDUCATION.DEGREE}</p>
            </section>

            <section
              className={`${styles.colSection} ${styles.colExposure}`}
              aria-label="Exposure">
              <p className={styles.colHead}>Exposure 1/15 s</p>
              <span className={styles.hatch} aria-hidden="true" />
              <p>Grade / one amber hue</p>
            </section>
          </div>

          <div className={styles.lockup}>
            <p className={styles.slogan}>
              <span>{pad(PRODUCTS.length)} products on file</span>
              <span>{pad(TECHSTACK.ICONS.length)} tools in the kit</span>
              <span>One engineer</span>
              <span>Still in transit</span>
            </p>
            <span className={styles.lockupDash} aria-hidden="true" />
            <div className={styles.pill}>
              <PillMark />
              <span className={styles.pillDivider} aria-hidden="true" />
              <span className={styles.pillCode}>ABT</span>
            </div>
          </div>

          <div className={styles.nameBlock}>
            <p className={styles.heroRole}>
              {LANDING.ROLE} · Style 06 of 34
            </p>
            <h1 className={styles.wordmark}>
              <span className={styles.wordmarkGhost} aria-hidden="true">
                {LANDING.NAME}
              </span>
              <span className={styles.wordmarkLine}>
                {firstName} {restName.join(" ")}
              </span>
            </h1>
          </div>
        </header>

        <section className={styles.intro} aria-label="Introduction">
          <p className={styles.introLabel}>Subject notes</p>
          <div className={styles.introBody}>
            <p className={styles.introLead}>
              {LANDING.CONTENT}{" "}
              <em>
                {LANDING.KEYWORDS[0]}, {LANDING.KEYWORDS[3]},{" "}
                {LANDING.KEYWORDS[4]},
              </em>{" "}
              and {LANDING.KEYWORDS[6]}.
            </p>
            <p className={styles.introText}>{LANDING.EXTRAS}</p>
            <nav className={styles.contacts} aria-label="Contact">
              {contactLinks.map(([label, href]) => (
                <a key={label} href={href}>
                  {label}
                  <span aria-hidden="true"> ↗</span>
                </a>
              ))}
            </nav>
          </div>
          <div className={styles.keywordBlock}>
            <p className={styles.keywordHead}>
              Qualities index / {pad(LANDING.KEYWORDS.length)}
            </p>
            <ol className={styles.keywords}>
              {LANDING.KEYWORDS.map((keyword, index) => (
                <li key={keyword}>
                  <span className={styles.keywordIndex}>{pad(index + 1)}</span>
                  <span className={styles.keywordWord}>{keyword}</span>
                  <span
                    className={styles.keywordTrail}
                    style={{ width: `${18 + ((index * 37) % 64)}%` }}
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s6-work">
          <SectionHead
            id="s6-work"
            label="Modules"
            title="Work"
            count={`${pad(PRODUCTS.length)} under test`}
          />
          <div className={styles.works}>
            {PRODUCTS.map((product, index) => {
              const links = productLinks(product);
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.work} ${
                    index % 2 === 1 ? styles.workOffset : ""
                  }`}>
                  <div className={styles.workRail}>
                    <p className={styles.workIndex}>
                      Module {pad(index + 1)} / {pad(PRODUCTS.length)}
                    </p>
                    <p className={styles.workRailCount}>
                      Stack {pad(product.STACK.length)}
                    </p>
                    <p className={styles.workLinks}>
                      {links.LINK ? <a href={links.LINK}>Live site</a> : null}
                      {links.CODE ? <a href={links.CODE}>Code</a> : null}
                      {links.VIDEO ? <a href={links.VIDEO}>Video</a> : null}
                    </p>
                  </div>
                  <div className={styles.workBody}>
                    <h3 className={styles.workTitle}>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.workText}>
                        {paragraph}
                      </p>
                    ))}
                    <p className={styles.workStack}>
                      {product.STACK.map(prettyTechName).join(" · ")}
                    </p>
                  </div>
                  <figure className={styles.workFigure}>
                    {links.THUMBNAIL ? (
                      <>
                        <img
                          className={styles.workGhost}
                          src={links.THUMBNAIL}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                        />
                        <img
                          className={styles.workThumb}
                          src={links.THUMBNAIL}
                          alt={`${product.TITLE} interface thumbnail`}
                          loading="lazy"
                        />
                      </>
                    ) : (
                      <div className={styles.workPlate} aria-hidden="true">
                        <span className={styles.plateInitial}>
                          {product.TITLE.charAt(0)}
                        </span>
                        <span className={styles.plateTrail} />
                        <span className={styles.plateTrailShort} />
                      </div>
                    )}
                    <figcaption>
                      {product.TITLE} · frame {pad(index + 1)}
                    </figcaption>
                  </figure>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s6-about">
          <SectionHead
            id="s6-about"
            label="Subject"
            title="About"
            count="3 passages, in full"
          />
          <div className={styles.aboutGrid}>
            {[
              { label: "Passage 01 / first person", text: ABOUT.CONTENT1 },
              { label: "Passage 02 / third person", text: ABOUT.CONTENT2 },
              { label: "Passage 03 / first person", text: ABOUT.CONTENT3 },
            ].map((passage) => (
              <div key={passage.label} className={styles.aboutCol}>
                <h3 className={styles.aboutLabel}>{passage.label}</h3>
                {paragraphs(passage.text).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </div>
          <p className={styles.education}>
            <span className={styles.educationLabel}>Education / on file</span>
            <strong>{EDUCATION.TITLE}</strong>
            <span>{EDUCATION.DEGREE}</span>
          </p>
        </section>

        <section className={styles.section} aria-labelledby="s6-stack">
          <SectionHead
            id="s6-stack"
            label="Kit"
            title="Tech stack"
            count={`${pad(TECHSTACK.ICONS.length)} entries`}
          />
          <ol className={styles.stack}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech}>
                <span>{pad(index + 1)}</span>
                {prettyTechName(tech)}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="s6-writing">
          <SectionHead
            id="s6-writing"
            label="Notes"
            title="Writing"
            count={`${pad(BLOGPOSTS.length)} published`}
          />
          <div className={styles.posts}>
            {BLOGPOSTS.map((post, index) => (
              <a key={post.LINK} className={styles.post} href={post.LINK}>
                <span className={styles.postIndex}>Note {pad(index + 1)}</span>
                <span className={styles.postTitle}>{post.TITLE}</span>
                <span className={styles.postArrow} aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        <footer className={styles.foot}>
          <span className={styles.footHatch} aria-hidden="true" />
          <p className={styles.footName}>{LANDING.NAME}</p>
          <p className={styles.footRole}>
            {LANDING.ROLE} · {EDUCATION.TITLE} · Style 06 of 34
          </p>
          <nav className={styles.footContacts} aria-label="Contact">
            {contactLinks.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <p className={styles.footCounts}>
            {pad(PRODUCTS.length)} products · {pad(TECHSTACK.ICONS.length)}{" "}
            tools · {pad(LANDING.KEYWORDS.length)} qualities · subject still
            moving
          </p>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={6} />
    </>
  );
}
