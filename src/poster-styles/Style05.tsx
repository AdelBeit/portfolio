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
import styles from "../../styles/Style05.module.css";

/*
  Style 5, Japanese Swiss, Path A.
  Art direction from charles-create-graphics (japanese-swiss + poster):
  bone paper, black ink, ONE red sun behind a monochrome ink landscape,
  true vertical Japanese from the top right, the English name hanging
  from the opposite corner in Archivo 700, and the facts drawn as a
  scale on the picture's darkest band with the red repeated once as a
  dot. The sun stands for the work itself being shown: eight products
  plotted on the scale under it, the dot on the eighth.
  Picture substitution: no photograph is used (no stock, no paid
  picture, no private photo). The landscape is drawn in inline SVG as
  ink ridges, nearest near-black, each farther ridge paler, sky left
  as bare paper, which is how the look's tone curve prints a photo.
  Japanese, checked as dictionary words beside their English:
  作品集 sakuhinshuu, collection of works (hero title);
  ソフトウェア技術者 sofutowea gijutsusha, software engineer (fact
  column); 作品 sakuhin, works; 紹介 shoukai, introduction;
  技術 gijutsu, technology; 記事 kiji, articles. All decorative to
  assistive technology because the English beside them says the same.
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

type Product = (typeof PRODUCTS)[number];

function productLinks(product: Product) {
  const links = product.LINKS as {
    VIDEO?: string;
    THUMBNAIL?: string;
    CODE?: string;
    LINK?: string;
  };
  return links;
}

/* The ink landscape. The near ridge's summit sits at 38% of the width,
   never centred, and the sun is centred on it in CSS, behind the land,
   so the ridge covers the disc's lower third. Farther ridges step
   paler the way ink wash holds distance; the sky stays bare paper. */
function InkRidges() {
  return (
    <svg
      className={styles.ridges}
      viewBox="0 0 1440 560"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className={styles.ridgeFar}
        d="M0 560 L0 388 L180 330 L360 372 L560 300 L760 348 L980 286 L1180 340 L1440 292 L1440 560 Z"
      />
      <path
        className={styles.ridgeMid}
        d="M0 560 L0 452 L220 392 L430 438 L640 372 L880 430 L1100 378 L1290 424 L1440 392 L1440 560 Z"
      />
      <path
        className={styles.ridgeNear}
        d="M0 560 L0 498 L150 452 L320 486 L470 408 L547 330 L640 430 L820 478 L1010 440 L1210 486 L1440 448 L1440 560 Z"
      />
      {/* Dry-brush breaks on the near ridge: short ink strokes that
          stop short of the edge, so the black is drawn, not filled. */}
      <g className={styles.brush} vectorEffect="non-scaling-stroke">
        <path d="M512 372 L486 420" />
        <path d="M540 356 L522 408" />
        <path d="M576 380 L596 428" />
        <path d="M430 442 L402 478" />
        <path d="M700 462 L726 492" />
        <path d="M1080 468 L1106 496" />
      </g>
    </svg>
  );
}

function SectionHead({
  id,
  english,
  japanese,
  count,
}: {
  id: string;
  english: string;
  japanese: string;
  count: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <h2 id={id} className={styles.sectionTitle}>
        {english}
      </h2>
      <p className={styles.sectionCount}>{count}</p>
      <span className={styles.sectionJp} lang="ja" aria-hidden="true">
        {japanese}
      </span>
    </div>
  );
}

export function StyleFive() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} · ${LANDING.ROLE} · Style 05`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;800&family=Noto+Sans+JP:wght@700;900&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* The poster. Peak: the red sun on the summit. Meeting: the
            ridge stands in front of the disc and crosses its rim; the
            Japanese title crosses the rim by more than a third of a
            glyph; the English name clears both. */}
        <header className={styles.hero}>
          <div className={styles.sun} aria-hidden="true" />
          <InkRidges />

          <div className={styles.heroType}>
            <p className={styles.heroRole}>
              {LANDING.ROLE} · Style 05 of 34
            </p>
            <h1 className={styles.wordmark}>
              <span>{firstName}</span>
              <span>{restName.join(" ")}</span>
            </h1>
          </div>

          <p className={styles.jpFact} lang="ja" aria-hidden="true">
            ソフトウェア技術者
          </p>
          <p className={styles.jpTitle} lang="ja" aria-hidden="true">
            作品集
          </p>

          {/* The facts, drawn on the darkest band: one tick per
              product, plotted at true positions, the red repeated
              once as the dot on the eighth. */}
          <div className={styles.scale}>
            <div className={styles.scaleLine} aria-hidden="true">
              {PRODUCTS.map((product, index) => (
                <span
                  key={product.TITLE}
                  className={styles.tick}
                  style={{
                    left: `${(index / (PRODUCTS.length - 1)) * 100}%`,
                  }}
                >
                  <span className={styles.tickLabel}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
              ))}
              <span className={styles.scaleDot} aria-hidden="true" />
            </div>
            <p className={styles.scaleFacts}>
              {PRODUCTS.length} products · {TECHSTACK.ICONS.length} tools
              · {EDUCATION.TITLE}
            </p>
          </div>
        </header>

        <section className={styles.intro} aria-label="Introduction">
          <p className={styles.introLead}>
            {LANDING.CONTENT}{" "}
            <span className={styles.introKeyword}>
              {LANDING.KEYWORDS[0]},
            </span>{" "}
            {LANDING.KEYWORDS[1]}, {LANDING.KEYWORDS[2]} and{" "}
            {LANDING.KEYWORDS[3]}.
          </p>
          <p className={styles.introText}>{LANDING.EXTRAS}</p>
          <nav className={styles.contacts} aria-label="Contact">
            {contactLinks.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <p className={styles.keywords}>
            {LANDING.KEYWORDS.map((keyword, index) => (
              <span key={keyword}>
                {keyword}
                {index < LANDING.KEYWORDS.length - 1 ? (
                  <span className={styles.keywordSep} aria-hidden="true">
                    {" "}
                    ·{" "}
                  </span>
                ) : (
                  "."
                )}
              </span>
            ))}
          </p>
        </section>

        <section className={styles.section} aria-labelledby="s5-work">
          <SectionHead
            id="s5-work"
            english="Work"
            japanese="作品"
            count={`${PRODUCTS.length} products`}
          />
          <div className={styles.works}>
            {PRODUCTS.map((product, index) => {
              const links = productLinks(product);
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.work} ${
                    index % 2 === 1 ? styles.workOffset : ""
                  }`}
                >
                  <p className={styles.workIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </p>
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
                    <p className={styles.workLinks}>
                      {links.LINK ? <a href={links.LINK}>Live site</a> : null}
                      {links.CODE ? <a href={links.CODE}>Code</a> : null}
                      {links.VIDEO ? <a href={links.VIDEO}>Video</a> : null}
                    </p>
                  </div>
                  {links.THUMBNAIL ? (
                    <figure className={styles.workFigure}>
                      {/* Existing product thumbnail, printed in mono so
                          the sheet keeps one ink and one red. */}
                      <img
                        src={links.THUMBNAIL}
                        alt={`${product.TITLE} interface thumbnail`}
                        loading="lazy"
                      />
                      <figcaption>
                        {product.TITLE}, {index + 1} of {PRODUCTS.length}
                      </figcaption>
                    </figure>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s5-about">
          <SectionHead
            id="s5-about"
            english={ABOUT.TITLE.charAt(0) + ABOUT.TITLE.slice(1).toLowerCase()}
            japanese="紹介"
            count={EDUCATION.DEGREE}
          />
          <div className={styles.aboutGrid}>
            <div className={styles.aboutLead}>
              {paragraphs(ABOUT.CONTENT1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className={styles.aboutCol}>
              {paragraphs(ABOUT.CONTENT2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className={styles.aboutCol}>
              {paragraphs(ABOUT.CONTENT3).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className={styles.education}>
                <span className={styles.educationSchool}>
                  {EDUCATION.TITLE}
                </span>
                <span>{EDUCATION.DEGREE}</span>
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="s5-stack">
          <SectionHead
            id="s5-stack"
            english="Tech stack"
            japanese="技術"
            count={`${TECHSTACK.ICONS.length} tools`}
          />
          <ul className={styles.stack}>
            {TECHSTACK.ICONS.map((icon) => (
              <li key={icon}>{prettyTechName(icon)}</li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="s5-writing">
          <SectionHead
            id="s5-writing"
            english="Writing"
            japanese="記事"
            count={`${BLOGPOSTS.length} links`}
          />
          <div className={styles.posts}>
            {BLOGPOSTS.map((post) => (
              <a key={post.LINK} className={styles.post} href={post.LINK}>
                <span>{post.TITLE}</span>
                <span className={styles.postArrow} aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        <footer className={styles.foot}>
          <p className={styles.footName}>{LANDING.NAME}</p>
          <p className={styles.footRole}>
            {LANDING.ROLE} · {EDUCATION.TITLE}
          </p>
          <nav className={styles.footContacts} aria-label="Contact">
            {contactLinks.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <span className={styles.footJp} lang="ja" aria-hidden="true">
            作品集
          </span>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={5} />
    </>
  );
}
