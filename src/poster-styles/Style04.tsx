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
import styles from "../../styles/Style04.module.css";

/* Style 4, Space photography, Path A.
   Art direction from charles-create-graphics (space-age + poster):
   a DARK SHEET in bone ink on #101114, one second ink (gold) carried
   only by the tether cord, and the OFFSET press: Archivo alone,
   clean finish, facts as a caption whose first sentence is the idea.
   The photograph is substituted (no stock, no paid picture): the
   plate is drawn in SVG as a grain limb in bone greys under a black
   sky with no stars, because the exposure is set for the lit limb.
   The wordmark stands on the limb line and the limb crosses the
   feet of its second line, so type and picture meet once. */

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

/* Back plate: black sky, the craft mass at the right edge cut by the
   trim, and the gold cord. The cord is the only second ink on the
   sheet; it leaves the frame at the top right and again at the foot,
   so it crosses the picture's edge instead of tinting it. */
function PlateBack() {
  return (
    <svg
      className={`${styles.plate} ${styles.plateBack}`}
      viewBox="0 0 1440 920"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <defs>
        <linearGradient id="s4-hull" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#cfc8b4" />
          <stop offset="38%" stopColor="#8d8776" />
          <stop offset="72%" stopColor="#4a463c" />
          <stop offset="100%" stopColor="#23211b" />
        </linearGradient>
        <linearGradient id="s4-cord" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f0cd7e" />
          <stop offset="45%" stopColor="#d9a83f" />
          <stop offset="100%" stopColor="#9a6f1e" />
        </linearGradient>
        <filter id="s4-grain-back">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.16" />
          </feComponentTransfer>
        </filter>
      </defs>

      {/* The craft, cropped hard by the right trim: a ridged cone
          with its hatch open, lit from the left, shadow to the right. */}
      <g>
        <path
          d="M1132 318 L1246 150 L1448 118 L1448 402 L1262 430 Z"
          fill="url(#s4-hull)"
        />
        <path
          d="M1168 300 L1268 168 M1210 322 L1304 158 M1256 344 L1344 150 M1306 366 L1388 146"
          stroke="#17150f"
          strokeOpacity="0.35"
          strokeWidth="5"
          fill="none"
        />
        <ellipse cx="1226" cy="292" rx="74" ry="96" fill="#100f0c" />
        <ellipse
          cx="1226"
          cy="292"
          rx="74"
          ry="96"
          fill="none"
          stroke="#d8d0ba"
          strokeOpacity="0.55"
          strokeWidth="4"
        />
        <ellipse cx="1206" cy="268" rx="34" ry="52" fill="#2c2a22" />
      </g>

      {/* The cord: out of the hatch, one loose loop through the dark,
          off the top right, and its tail crossing the limb to the
          foot of the sheet. Highlight streak keeps it tonal, never a
          flat fill. */}
      <path
        d="M1218 318 C 1120 398, 1046 352, 1064 252 C 1078 170, 1172 138, 1288 176 C 1372 201, 1416 168, 1452 96"
        fill="none"
        stroke="url(#s4-cord)"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M1218 313 C 1124 390, 1052 346, 1069 250 C 1083 172, 1174 143, 1286 180"
        fill="none"
        stroke="#ffe9b0"
        strokeOpacity="0.75"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M1218 318 C 1130 470, 1196 640, 1124 790 C 1088 866, 1044 900, 1002 928"
        fill="none"
        stroke="url(#s4-cord)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M1213 322 C 1132 468, 1190 638, 1120 786"
        fill="none"
        stroke="#ffe9b0"
        strokeOpacity="0.6"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <rect width="1440" height="920" filter="url(#s4-grain-back)" />
    </svg>
  );
}

/* Front plate: the limb alone, in the same box and slice as the back
   plate, laid over the wordmark so its rim crosses the feet of the
   second line. Bone greys only; the dark half falls to the sheet. */
function PlateFront() {
  return (
    <svg
      className={`${styles.plate} ${styles.plateFront}`}
      viewBox="0 0 1440 920"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <defs>
        <radialGradient id="s4-limb" cx="34%" cy="6%" r="95%">
          <stop offset="0%" stopColor="#6e695b" />
          <stop offset="26%" stopColor="#454136" />
          <stop offset="55%" stopColor="#26241d" />
          <stop offset="82%" stopColor="#161511" />
          <stop offset="100%" stopColor="#101114" />
        </radialGradient>
        <clipPath id="s4-limb-clip">
          <circle cx="640" cy="1508" r="1012" />
        </clipPath>
        <filter id="s4-grain-front">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.2" />
          </feComponentTransfer>
        </filter>
      </defs>
      <circle cx="640" cy="1508" r="1012" fill="url(#s4-limb)" />
      {/* Cloud deck: soft tonal bands, uneven, following the rim. */}
      <g clipPath="url(#s4-limb-clip)" fill="#efe9db">
        <ellipse cx="330" cy="560" rx="430" ry="34" opacity="0.1" />
        <ellipse cx="820" cy="612" rx="520" ry="42" opacity="0.07" />
        <ellipse cx="180" cy="668" rx="360" ry="30" opacity="0.06" />
        <ellipse cx="980" cy="724" rx="470" ry="48" opacity="0.045" />
        <ellipse cx="420" cy="800" rx="560" ry="54" opacity="0.035" />
      </g>
      <circle
        cx="640"
        cy="1508"
        r="1012"
        fill="none"
        stroke="#efe9db"
        strokeOpacity="0.5"
        strokeWidth="2.5"
      />
      <g clipPath="url(#s4-limb-clip)">
        <rect width="1440" height="920" filter="url(#s4-grain-front)" />
      </g>
    </svg>
  );
}

function SectionHead({
  id,
  title,
  count,
}: {
  id: string;
  title: string;
  count: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      <p className={styles.sectionCount}>{count}</p>
    </div>
  );
}

export function StyleFour() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  const lastName = restName.join(" ");

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} · ${LANDING.ROLE} · Style 04`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,400..900;1,62..125,400..700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <header className={styles.hero}>
          <PlateBack />
          <div className={styles.heroTop}>
            <p className={styles.heroRole}>{LANDING.ROLE}</p>
            <p className={styles.heroMark}>Style 04 of 34</p>
          </div>
          <h1 className={styles.wordmark}>
            <span className={styles.wordmarkLine}>{firstName}</span>
            <span className={styles.wordmarkLine}>{lastName}</span>
          </h1>
          <PlateFront />
          <div className={styles.heroFoot}>
            <p className={styles.caption}>
              Eight products built end to end, from a jam session for 10+
              people at once to a dictionary of 13,000 words. The record
              below is the whole of it: the work, the words, and how to
              reach him.
              <span className={styles.credit}>
                Space photography · Set in Archivo
              </span>
            </p>
            <nav className={styles.contacts} aria-label="Contact links">
              <ul>
                {contactLinks.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>

        <section className={styles.intro} aria-label="Introduction">
          <p className={styles.introLead}>
            {LANDING.CONTENT}{" "}
            <span className={styles.introKeyword}>{LANDING.KEYWORDS[0]}.</span>
          </p>
          <p className={styles.introText}>{LANDING.EXTRAS}</p>
        </section>

        <section className={styles.section} aria-labelledby="s4-work">
          <SectionHead
            id="s4-work"
            title="Work"
            count={`${PRODUCTS.length} products`}
          />
          <div className={styles.workList}>
            {PRODUCTS.map((product, index) => {
              const links = [
                ["Live site", product.LINKS.LINK],
                ["Code", product.LINKS.CODE],
                ["Video", product.LINKS.VIDEO],
              ].filter(([, href]) => Boolean(href)) as Array<[string, string]>;
              const thumbnail =
                "THUMBNAIL" in product.LINKS
                  ? (product.LINKS as { THUMBNAIL?: string }).THUMBNAIL
                  : undefined;
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.product} ${
                    index % 2 === 1 ? styles.productFlip : ""
                  }`}>
                  <div className={styles.productPlate}>
                    {thumbnail ? (
                      <figure className={styles.thumbFigure}>
                        {/* Existing portfolio thumbnail, printed in one
                            bone ink under grain like the hero plate. */}
                        <img
                          className={styles.thumb}
                          src={thumbnail}
                          alt={`${product.TITLE} thumbnail`}
                          loading="lazy"
                        />
                        <span className={styles.thumbGrain} aria-hidden="true" />
                      </figure>
                    ) : (
                      <p className={styles.plateNumeral} aria-hidden="true">
                        {index + 1}
                      </p>
                    )}
                  </div>
                  <div className={styles.productText}>
                    <p className={styles.productIndex}>
                      {index + 1} of {PRODUCTS.length}
                    </p>
                    <h3 className={styles.productTitle}>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.bodyText}>
                        {paragraph}
                      </p>
                    ))}
                    <p className={styles.stackLine}>
                      {product.STACK.map(prettyTechName).join(" · ")}
                    </p>
                    <ul
                      className={styles.linkList}
                      aria-label={`${product.TITLE} links`}>
                      {links.map(([label, href]) => (
                        <li key={label}>
                          <a href={href} target="_blank" rel="noreferrer">
                            {label}
                            <span aria-hidden="true"> ↗</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s4-keywords">
          <SectionHead
            id="s4-keywords"
            title="Keywords"
            count={`${LANDING.KEYWORDS.length} words`}
          />
          <p className={styles.keywordRun}>
            {LANDING.KEYWORDS.map((keyword, index) => (
              <span key={keyword}>
                <span
                  className={
                    index % 3 === 1 ? styles.keywordQuiet : undefined
                  }>
                  {keyword}
                </span>
                {index < LANDING.KEYWORDS.length - 1 ? (
                  <span className={styles.keywordDot} aria-hidden="true">
                    {" · "}
                  </span>
                ) : (
                  "."
                )}
              </span>
            ))}
          </p>
        </section>

        <section className={styles.section} aria-labelledby="s4-about">
          <SectionHead id="s4-about" title="About" count="Three passages" />
          <div className={styles.aboutGrid}>
            <aside className={styles.education} aria-label="Education">
              <p className={styles.educationSchool}>{EDUCATION.TITLE}</p>
              <p className={styles.educationDegree}>{EDUCATION.DEGREE}</p>
            </aside>
            <div className={styles.aboutText}>
              {[ABOUT.CONTENT1, ABOUT.CONTENT2, ABOUT.CONTENT3].map(
                (passage, passageIndex) => (
                  <div key={passageIndex} className={styles.passage}>
                    {paragraphs(passage).map((paragraph) => (
                      <p key={paragraph} className={styles.bodyText}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s4-stack">
          <SectionHead
            id="s4-stack"
            title="Tech stack"
            count={`${TECHSTACK.ICONS.length} tools`}
          />
          <ul className={styles.stackIndex}>
            {TECHSTACK.ICONS.map((icon) => (
              <li key={icon}>{prettyTechName(icon)}</li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="s4-writing">
          <SectionHead
            id="s4-writing"
            title="Writing"
            count={`${BLOGPOSTS.length} links`}
          />
          <ul className={styles.blogList}>
            {BLOGPOSTS.map((post) => (
              <li key={post.LINK}>
                <a href={post.LINK} target="_blank" rel="noreferrer">
                  {post.TITLE}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <footer className={styles.foot}>
          <p className={styles.footName}>{LANDING.NAME}</p>
          <nav aria-label="Contact links">
            <ul className={styles.footContacts}>
              {contactLinks.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className={styles.footCredit}>
            Style 04 of 34 · Space photography · One second ink, on the cord
            alone
          </p>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={4} />
    </>
  );
}
