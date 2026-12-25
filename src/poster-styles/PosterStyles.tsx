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
import styles from "../../styles/PosterStyles.module.css";

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

const featuredKeywords = LANDING.KEYWORDS.filter((keyword) =>
  [
    "accessible",
    "lightweight",
    "scalable",
    "fast",
    "secure",
    "responsive",
    "beautiful",
    "modular",
    "maintainable",
    "efficient",
    "future proof",
    "well tested",
  ].includes(keyword)
);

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

function PosterHead({ styleNumber, styleName }: { styleNumber: number; styleName: string }) {
  return (
    <Head>
      <title>{`${LANDING.NAME} — Poster Style ${styleNumber}: ${styleName}`}</title>
      <meta name="description" content={LANDING.META_DESCRIPTION} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Fraunces:opsz,wght@9..144,700;9..144,900&family=IBM+Plex+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
    </Head>
  );
}

function ProductLinks({ product }: { product: (typeof PRODUCTS)[number] }) {
  return (
    <div className={styles.productLinks}>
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
  );
}

export function StyleOne() {
  return (
    <>
      <PosterHead styleNumber={1} styleName="Utilitarian" />
      <main className={`${styles.page} ${styles.utilitarian}`}>
        <div className={styles.specBar}>
          <div>Document AB-001</div>
          <div>Portfolio / Working drawings</div>
          <div>Scale: 1 human</div>
          <div>Rev. 2026</div>
        </div>

        <header className={styles.uHero}>
          <div className={styles.uHeroMeta}>
            <p className={styles.uEyebrow}>Software engineer / Product builder</p>
            <p className={styles.uCoordinates}>39.1653° N<br />86.5264° W</p>
          </div>

          <h1 className={styles.uName} aria-label={LANDING.NAME}>
            <span>Adele</span>
            <span>Beitvashahi</span>
          </h1>

          <div className={styles.uHeroGrid}>
            <div className={styles.uRoleStamp}>
              <small>Classification</small>
              <strong>{LANDING.ROLE}</strong>
              <small>Approved for production</small>
            </div>
            <p className={styles.uIntro}>
              {LANDING.CONTENT} <mark>accessible, fast, secure,</mark> and
              thoughtfully written.
            </p>
            <nav className={styles.uContact} aria-label="Contact links">
              {contactLinks.map(([label, href]) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </div>

          <div className={styles.uKeywordRail} aria-label="Engineering qualities">
            {featuredKeywords.map((keyword, index) => (
              <span key={keyword}>
                {String(index + 1).padStart(2, "0")} / {keyword}
              </span>
            ))}
          </div>
        </header>

        <section className={styles.uSection} aria-labelledby="u-work">
          <div className={styles.uSectionHeading}>
            <span>Section A</span>
            <h2 id="u-work">Selected work</h2>
            <span>{PRODUCTS.length} assemblies</span>
          </div>

          <div className={styles.uProjects}>
            {PRODUCTS.map((product, index) => (
              <article className={styles.uProject} key={product.TITLE}>
                <div className={styles.uProjectNumber}>
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className={styles.uProjectMain}>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <ProductLinks product={product} />
                </div>
                <div className={styles.uProjectSpec}>
                  <span>Materials</span>
                  <ul>
                    {product.STACK.map((tech) => (
                      <li key={tech}>{prettyTechName(tech)}</li>
                    ))}
                  </ul>
                </div>
                {"THUMBNAIL" in product.LINKS && product.LINKS.THUMBNAIL ? (
                  <img
                    className={styles.uProjectImage}
                    src={product.LINKS.THUMBNAIL}
                    alt={`${product.TITLE} preview`}
                    loading="lazy"
                  />
                ) : (
                  <div className={styles.uProjectDiagram} aria-hidden="true">
                    <span>{product.TITLE.slice(0, 1)}</span>
                    <i />
                    <i />
                    <i />
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.uSection} ${styles.uAbout}`} aria-labelledby="u-about">
          <div className={styles.uSectionHeading}>
            <span>Section B</span>
            <h2 id="u-about">Operating notes</h2>
            <span>Read before assembly</span>
          </div>
          <div className={styles.uAboutGrid}>
            <div className={styles.uAboutLead}>
              <span>01</span>
              <p>{ABOUT.CONTENT1.split("\n\n")[0]}</p>
            </div>
            <div>
              <span>02</span>
              <p>{ABOUT.CONTENT1.split("\n\n")[1]}</p>
            </div>
            <div>
              <span>03</span>
              <p>{ABOUT.CONTENT3.split("\n\n")[0]}</p>
            </div>
            <div className={styles.uEducation}>
              <span>Education</span>
              <strong>{EDUCATION.TITLE}</strong>
              <p>{EDUCATION.DEGREE}</p>
            </div>
          </div>
        </section>

        <section className={styles.uSection} aria-labelledby="u-stack">
          <div className={styles.uSectionHeading}>
            <span>Section C</span>
            <h2 id="u-stack">Parts inventory</h2>
            <span>{TECHSTACK.ICONS.length} items</span>
          </div>
          <ol className={styles.uStack}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {prettyTechName(tech)}
              </li>
            ))}
          </ol>
        </section>

        <footer className={styles.uFooter}>
          <div>
            <span>Field notes</span>
            {BLOGPOSTS.map((post) => (
              <a key={post.LINK} href={post.LINK} target="_blank" rel="noreferrer">
                {post.TITLE} ↗
              </a>
            ))}
          </div>
          <p>
            End of document. <strong>Build something useful.</strong>
          </p>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={1} variant="utilitarian" />
    </>
  );
}

export function StyleTwo() {
  return (
    <>
      <PosterHead styleNumber={2} styleName="Supergraphics" />
      <main className={`${styles.page} ${styles.supergraphics}`}>
        <header className={styles.sHero}>
          <svg
            className={styles.sArcs}
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMin slice"
            aria-hidden="true">
            <path d="M-160 760 C260 160 1180 160 1600 760" />
            <path d="M-120 800 C300 280 1140 280 1560 800" />
            <path d="M-80 840 C340 400 1100 400 1520 840" />
            <path d="M-40 880 C380 520 1060 520 1480 880" />
            <path d="M0 920 C420 640 1020 640 1440 920" />
          </svg>

          <div className={styles.sTopLine}>
            <span>Adelbeit presents</span>
            <span>Poster style No. 2</span>
            <span>Est. curiosity</span>
          </div>

          <div className={styles.sSun} aria-hidden="true">
            <span>software</span>
            <strong>with<br />feeling</strong>
            <span>since forever</span>
          </div>

          <p className={styles.sRole}>{LANDING.ROLE}</p>
          <h1 className={styles.sName} aria-label={LANDING.NAME}>
            <span>Adele</span>
            <span>Beitvashahi</span>
          </h1>
          <p className={styles.sIntro}>
            {LANDING.CONTENT} <em>beautiful, modular, reliable,</em> and never
            gonna let you down.
          </p>

          <nav className={styles.sContact} aria-label="Contact links">
            {contactLinks.map(([label, href]) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                {label} ↗
              </a>
            ))}
          </nav>

          <div className={styles.sKeywordBand} aria-label="Engineering qualities">
            {featuredKeywords.slice(0, 8).map((keyword) => (
              <span key={keyword}>{keyword} ✦</span>
            ))}
          </div>
        </header>

        <section className={styles.sWork} aria-labelledby="s-work">
          <div className={styles.sSectionTitle}>
            <span>Fresh from the workshop</span>
            <h2 id="s-work">Things I made</h2>
            <p>Real products, useful tools, and a few delightful machines.</p>
          </div>

          <div className={styles.sProjects}>
            {PRODUCTS.map((product, index) => (
              <article
                className={`${styles.sProject} ${styles[`sProject${(index % 4) + 1}`]}`}
                key={product.TITLE}>
                <div className={styles.sProjectBadge}>
                  {String(index + 1).padStart(2, "0")}
                </div>
                {"THUMBNAIL" in product.LINKS && product.LINKS.THUMBNAIL ? (
                  <img
                    src={product.LINKS.THUMBNAIL}
                    alt={`${product.TITLE} preview`}
                    loading="lazy"
                  />
                ) : (
                  <div className={styles.sProjectArt} aria-hidden="true">
                    <span>{product.TITLE}</span>
                    <i />
                    <i />
                    <i />
                  </div>
                )}
                <div className={styles.sProjectCopy}>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <ul aria-label={`${product.TITLE} technology stack`}>
                    {product.STACK.map((tech) => (
                      <li key={tech}>{prettyTechName(tech)}</li>
                    ))}
                  </ul>
                  <ProductLinks product={product} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.sAbout} aria-labelledby="s-about">
          <div className={styles.sAboutCopy}>
            <span className={styles.sKicker}>Hello, hello</span>
            <h2 id="s-about">Curious by default.</h2>
            <p>{ABOUT.CONTENT1.split("\n\n")[0]}</p>
            <p>{ABOUT.CONTENT3.split("\n\n")[0]}</p>
            <p>{ABOUT.CONTENT3.split("\n\n")[2]}</p>
          </div>
          <aside className={styles.sEducation}>
            <span>School days</span>
            <strong>{EDUCATION.TITLE}</strong>
            <p>{EDUCATION.DEGREE}</p>
            <div aria-hidden="true">✦ ✦ ✦</div>
          </aside>
        </section>

        <section className={styles.sStack} aria-labelledby="s-stack">
          <div className={styles.sSectionTitle}>
            <span>The toolbox</span>
            <h2 id="s-stack">Good tools, well used</h2>
          </div>
          <ul>
            {TECHSTACK.ICONS.map((tech) => (
              <li key={tech}>{prettyTechName(tech)}</li>
            ))}
          </ul>
        </section>

        <footer className={styles.sFooter}>
          <p className={styles.sFooterLead}>Have an idea?</p>
          <h2>Let’s make it real.</h2>
          <div className={styles.sFooterLinks}>
            {contactLinks.map(([label, href]) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                {label} ↗
              </a>
            ))}
          </div>
          <div className={styles.sBlogLinks}>
            {BLOGPOSTS.map((post) => (
              <a key={post.LINK} href={post.LINK} target="_blank" rel="noreferrer">
                {post.TITLE} ↗
              </a>
            ))}
          </div>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={2} variant="supergraphics" />
    </>
  );
}
