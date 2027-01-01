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
import styles from "../../styles/Style08.module.css";

/*
  Style 8, Magazine cover, Path A.
  Art direction from charles-create-graphics, magazine-cover branch,
  build A, the window: one picture reworked hard (blurred grey base),
  shown again sharp and in colour inside a hard-edged window in
  register, a second smaller window running off the right edge, one
  deep hue (cobalt) on frames, tabs and needle sparkles, a giant
  title word crossing the picture, the name, and three short lines
  that change style from line to line. No masthead, no issue, date,
  price, page numbers, cover-line decks or barcode: the look is a
  cover laid out by hand, never a newsstand cover, and every line
  on it is a true fact from the portfolio data.
  Cover-image substitution: the look wants one person's polished
  studio portrait. Scope forbids the private profile photo, stock
  and paid generation, so the Jamroom thumbnail stands in as the
  cover picture and takes the treatment instead; the windows show
  that same picture again, in register, as the look requires.
  Unreasonable-craft translates the cover onto the full site: the
  cover is the hero, and below it the same window, tab and sparkle
  system carries the intro, the eight products, about, education,
  the full stack and the writing.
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
  Figma: "Figma",
  Git: "Git",
};

function prettyTechName(name: string) {
  return (
    techNames[name] || name.replace(/^\w/, (letter) => letter.toUpperCase())
  );
}

function paragraphs(text: string) {
  return text
    .split(/\n\n+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function thumbnailOf(product: (typeof PRODUCTS)[number]) {
  return "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
}

/* Needle-thin four-point sparkle, the look's own mark: long rays
   round a tiny body, never a fat diamond. */
function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false">
      <path
        d="M50 0 L54.5 45.5 L100 50 L54.5 54.5 L50 100 L45.5 54.5 L0 50 L45.5 45.5 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* The window for a product with no thumbnail in the data: the
   product's own first word cropped hard by the frame, over a dot
   screen, with the hue block stepped behind one corner. Type is
   the picture; nothing is drawn that pretends to be a screenshot. */
function TypeWindow({ title, index }: { title: string; index: number }) {
  const word = title.split(" ")[0].toUpperCase();
  return (
    <div
      className={`${styles.typeWindow} ${styles[`tone${index % 3}`]}`}
      aria-hidden="true">
      <span className={styles.typeWindowWord}>{word}</span>
      <span className={styles.typeWindowDots} />
    </div>
  );
}

export function StyleEight() {
  const coverPicture = thumbnailOf(PRODUCTS[0]);
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  const lastName = restName.join(" ");

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME}, ${LANDING.ROLE} · Style 8, Magazine cover`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;700;900&family=Bebas+Neue&family=Playfair+Display:ital,wght@0,500;0,700;0,900;1,500;1,700;1,900&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* ============ THE COVER ============ */}
        <header className={styles.cover}>
          {coverPicture ? (
            <>
              {/* The base: the cover picture blurred and greyed, hard. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={styles.coverBase}
                src={coverPicture}
                alt=""
                aria-hidden="true"
              />
              {/* The window: the same picture sharp, in colour, in
                  register, clipped to the framed box. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={styles.coverWindowImg}
                src={coverPicture}
                alt=""
                aria-hidden="true"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={styles.coverWindowImgSmall}
                src={coverPicture}
                alt=""
                aria-hidden="true"
              />
            </>
          ) : null}
          <div className={styles.windowFrame} aria-hidden="true" />
          <div className={styles.windowFrameSmall} aria-hidden="true" />
          <span className={styles.pinTL} aria-hidden="true" />
          <span className={styles.pinBR} aria-hidden="true" />
          <Sparkle className={styles.sparkleA} />
          <Sparkle className={styles.sparkleB} />
          <Sparkle className={styles.sparkleC} />

          <p className={styles.titleWord} aria-hidden="true">
            SHIPPED
          </p>

          <div className={styles.coverType}>
            <p className={styles.lineTab}>{LANDING.ROLE}</p>
            <h1 className={styles.name}>
              <span className={styles.nameFirst}>{firstName}</span>{" "}
              <span className={styles.nameLast}>{lastName}</span>
            </h1>
            <p className={styles.lineSerif}>
              <a href="#work-1">ten-plus musicians, one virtual room</a>
            </p>
            <p className={styles.lineCondensed}>
              <a href="#work-4">13,000 words on call</a>
            </p>
            <p className={styles.lineOutline}>
              <a href="#work-2">screenshot in, calendar out</a>
            </p>
          </div>

          <div className={styles.coverFoot}>
            <p className={styles.coverNote}>
              The cover picture is the Jamroom thumbnail, blurred grey
              and shown again sharp in the window. No portrait, no
              issue, no price: a cover laid out by hand.
            </p>
            <nav className={styles.contacts} aria-label="Contact links">
              {contactLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer">
                  {label}
                  <span aria-hidden="true"> ↗</span>
                </a>
              ))}
            </nav>
          </div>
        </header>

        {/* ============ THE INTRO, AS A WALL OF LINES ============ */}
        <section className={styles.intro} aria-labelledby="s8-intro">
          <h2 id="s8-intro" className={styles.introLead}>
            {LANDING.CONTENT}
            <span className={styles.introLeadWord}> this:</span>
          </h2>
          <ul
            className={styles.keywordWall}
            aria-label="Qualities the software is built to be">
            {LANDING.KEYWORDS.map((keyword, i) => (
              <li
                key={keyword}
                className={`${styles.keyword} ${styles[`kw${i % 5}`]}`}>
                {keyword}
              </li>
            ))}
          </ul>
          <p className={styles.extras}>{LANDING.EXTRAS}</p>
        </section>

        {/* ============ THE WORK, WINDOW BY WINDOW ============ */}
        <section className={styles.work} aria-labelledby="s8-work">
          <div className={styles.sectionHead}>
            <p className={styles.sectionTab}>The work</p>
            <h2 id="s8-work" className={styles.sectionTitle}>
              Eight windows
            </h2>
            <Sparkle className={styles.sectionSparkle} />
          </div>

          {PRODUCTS.map((product, index) => {
            const thumbnail = thumbnailOf(product);
            return (
              <article
                key={product.TITLE}
                id={`work-${index + 1}`}
                className={`${styles.feature} ${styles[`feature${index % 4}`]}`}>
                <figure className={styles.featureWindow}>
                  {thumbnail ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      className={styles.featureImg}
                      src={thumbnail}
                      alt={`${product.TITLE} thumbnail from the portfolio`}
                      loading="lazy"
                    />
                  ) : (
                    <TypeWindow title={product.TITLE} index={index} />
                  )}
                  <Sparkle className={styles.featureSparkle} />
                  <figcaption className={styles.featureCaption}>
                    {thumbnail
                      ? `${product.TITLE}, as pictured in the portfolio.`
                      : `${product.TITLE}, set in type: the data carries no thumbnail for it.`}
                  </figcaption>
                </figure>
                <div className={styles.featureText}>
                  <h3 className={styles.featureTitle}>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                  <p className={styles.stackLine}>
                    <span className={styles.stackLabel}>Built with</span>{" "}
                    {product.STACK.map(prettyTechName).join(" · ")}
                  </p>
                  <p className={styles.linkRow}>
                    {product.LINKS.LINK ? (
                      <a
                        className={styles.linkTab}
                        href={product.LINKS.LINK}
                        target="_blank"
                        rel="noreferrer">
                        Live
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    ) : null}
                    {product.LINKS.CODE ? (
                      <a
                        className={styles.linkTab}
                        href={product.LINKS.CODE}
                        target="_blank"
                        rel="noreferrer">
                        Source
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    ) : null}
                    {product.LINKS.VIDEO ? (
                      <a
                        className={styles.linkTab}
                        href={product.LINKS.VIDEO}
                        target="_blank"
                        rel="noreferrer">
                        Demo
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    ) : null}
                  </p>
                </div>
              </article>
            );
          })}
        </section>

        {/* ============ THE PERSON ============ */}
        <section className={styles.person} aria-labelledby="s8-person">
          <div className={styles.sectionHead}>
            <p className={styles.sectionTab}>The person</p>
            <h2 id="s8-person" className={styles.sectionTitle}>
              Infinitely curious,
              <br />
              perpetually learning
            </h2>
          </div>
          <div className={styles.personGrid}>
            <article className={styles.voice}>
              <h3 className={styles.voiceHead}>In his own words</h3>
              {paragraphs(ABOUT.CONTENT1).map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
              {paragraphs(ABOUT.CONTENT3).map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </article>
            <aside className={styles.voiceAside}>
              <h3 className={styles.voiceHead}>As others put it</h3>
              {paragraphs(ABOUT.CONTENT2).map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
              <div className={styles.education}>
                <p className={styles.educationLabel}>Education</p>
                <p className={styles.educationSchool}>{EDUCATION.TITLE}</p>
                <p className={styles.educationDegree}>{EDUCATION.DEGREE}</p>
              </div>
            </aside>
          </div>
        </section>

        {/* ============ THE STACK, AS AN INDEX ============ */}
        <section className={styles.stack} aria-labelledby="s8-stack">
          <div className={styles.sectionHead}>
            <p className={styles.sectionTab}>The index</p>
            <h2 id="s8-stack" className={styles.sectionTitle}>
              {TECHSTACK.ICONS.length} tools
            </h2>
          </div>
          <ul className={styles.stackIndex}>
            {TECHSTACK.ICONS.map((tech) => (
              <li key={tech}>{prettyTechName(tech)}</li>
            ))}
          </ul>
        </section>

        {/* ============ THE WRITING ============ */}
        <section className={styles.writing} aria-labelledby="s8-writing">
          <div className={styles.sectionHead}>
            <p className={styles.sectionTab}>The writing</p>
            <h2 id="s8-writing" className={styles.sectionTitle}>
              In print
            </h2>
          </div>
          <ol className={styles.blogList}>
            {BLOGPOSTS.map((post) => (
              <li key={post.LINK}>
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
            <p className={styles.colophonName}>
              {LANDING.NAME} · {LANDING.ROLE}
            </p>
            <p className={styles.colophonNote}>
              One picture, reworked: blurred grey behind, sharp in the
              window, cobalt on every frame and tab. The portrait the
              look calls for is replaced by the work itself.
            </p>
          </div>
          <nav
            className={styles.contacts}
            aria-label="Contact links, repeated">
            {contactLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer">
                {label}
                <span aria-hidden="true"> ↗</span>
              </a>
            ))}
          </nav>
          <p className={styles.colophonCover}>Cover 08 / 34</p>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={8} />
    </>
  );
}
