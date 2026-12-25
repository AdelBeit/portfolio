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
import styles from "../../styles/Style21.module.css";

/* Style 21, grainy gradient, Path A. Structure C, dark over light:
   near-black holds the top of the sheet and the light rises under it
   as one lens. The name stands in the dark, cut unevenly by the right
   trim, and the red core rises to its baseline. Below the pale seam
   the field cools to teal, then to a deep teal-black ground, and the
   rest of the page is read by that light. One field, one core, once:
   no picture in the field, no orb, no rings, no gradient per product. */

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
    figma: "Figma",
    git: "Git",
    playwright: "Playwright",
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function paragraphs(text: string) {
  return text.split("\n\n").map((part) => part.trim()).filter(Boolean);
}

function Contacts({ label }: { label: string }) {
  return (
    <nav className={styles.contacts} aria-label={label}>
      {contactLinks.map(([text, href]) => (
        <a
          key={text}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer">
          {text}
        </a>
      ))}
    </nav>
  );
}

/* The field, drawn: bowed bands blurred into one another, lighter at
   the sides than the middle, one red core, a pale seam, then teal.
   One faint monochrome grain over field and ground alike, under the
   type, which stays clean. */
function Field() {
  return (
    <svg
      className={styles.field}
      viewBox="0 0 1440 1020"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      <defs>
        <filter id="s21-soften" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="46" />
        </filter>
        <filter id="s21-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <rect width="1440" height="1020" fill="#180c0c" />
      <g filter="url(#s21-soften)">
        <path d="M-160 330 Q720 430 1600 330 L1600 1180 L-160 1180 Z" fill="#5b1408" />
        <path d="M-160 500 Q720 415 1600 500 L1600 1180 L-160 1180 Z" fill="#b45170" />
        <path d="M-160 618 Q720 520 1600 618 L1600 1180 L-160 1180 Z" fill="#f23c14" />
        <path d="M-160 742 Q720 672 1600 742 L1600 1180 L-160 1180 Z" fill="#cfc8be" />
        <path d="M-160 806 Q720 742 1600 806 L1600 1180 L-160 1180 Z" fill="#60999d" />
        <path d="M-160 918 Q720 862 1600 918 L1600 1180 L-160 1180 Z" fill="#243d3d" />
        <ellipse cx="-60" cy="640" rx="430" ry="360" fill="#e7a97b" opacity="0.22" />
        <ellipse cx="1500" cy="640" rx="430" ry="360" fill="#e7a97b" opacity="0.22" />
        <ellipse cx="720" cy="600" rx="520" ry="330" fill="#180c0c" opacity="0.3" />
      </g>
      <rect width="1440" height="1020" filter="url(#s21-grain)" opacity="0.07" />
    </svg>
  );
}

export function Style21() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  const lastName = restName.join(" ");
  const aboutBlocks = [
    LANDING.EXTRAS,
    ...paragraphs(ABOUT.CONTENT1),
    ...paragraphs(ABOUT.CONTENT2),
    ...paragraphs(ABOUT.CONTENT3),
  ];

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 21: Grainy Gradient`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@200;300;400;500&family=Bodoni+Moda:opsz,wght@6..96,400..600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <header className={styles.hero}>
          <Field />
          <div className={styles.heroInner}>
            <p className={styles.facts}>
              {LANDING.ROLE}
              <br />
              {PRODUCTS.length} products, {TECHSTACK.ICONS.length} tools
              <br />
              {EDUCATION.TITLE}
            </p>

            <h1 className={styles.name} aria-label={LANDING.NAME}>
              <span className={styles.nameFirst} aria-hidden="true">{firstName}</span>
              <span className={styles.nameLast} aria-hidden="true">{lastName}</span>
            </h1>

            <div className={styles.heroFoot}>
              <p className={styles.intro}>
                {LANDING.CONTENT}{" "}
                <em>accessible, scalable, beautiful, reliable,</em> and
                thoughtfully written.
              </p>
              <Contacts label="Contact links" />
            </div>
          </div>
        </header>

        <section className={styles.keywords} aria-labelledby="s21-keywords">
          <h2 id="s21-keywords" className={styles.sectionHead}>Qualities</h2>
          <p className={styles.keywordRun}>
            {LANDING.KEYWORDS.map((keyword, index) => (
              <span key={keyword}>
                {keyword}
                {index < LANDING.KEYWORDS.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </section>

        <section className={styles.work} aria-labelledby="s21-work">
          <h2 id="s21-work" className={styles.sectionHead}>Work</h2>
          {PRODUCTS.map((product, index) => {
            const thumbnail =
              "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
            return (
              <article
                key={product.TITLE}
                className={index % 2 === 0 ? styles.product : styles.productShifted}>
                <p className={styles.productCount}>
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(PRODUCTS.length).padStart(2, "0")}
                </p>
                <h3 className={styles.productTitle}>{product.TITLE}</h3>
                {thumbnail ? (
                  <figure className={styles.figure}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumbnail}
                      alt={`${product.TITLE} screenshot`}
                      loading="lazy"
                    />
                  </figure>
                ) : null}
                {product.CONTENT.map((paragraph) => (
                  <p key={paragraph} className={styles.body}>{paragraph}</p>
                ))}
                <p className={styles.stackRun}>
                  {product.STACK.map(prettyTechName).join(", ")}
                </p>
                <p className={styles.productLinks}>
                  <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">Live</a>
                  <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">Code</a>
                  {product.LINKS.VIDEO ? (
                    <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">Video</a>
                  ) : null}
                </p>
              </article>
            );
          })}
        </section>

        <section className={styles.about} aria-labelledby="s21-about">
          <h2 id="s21-about" className={styles.sectionHead}>
            {ABOUT.TITLE.charAt(0) + ABOUT.TITLE.slice(1).toLowerCase()}
          </h2>
          <div className={styles.aboutColumns}>
            <div className={styles.aboutMain}>
              {aboutBlocks.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className={styles.body}>{paragraph}</p>
              ))}
            </div>
            <aside className={styles.education} aria-label="Education">
              <p className={styles.factLabel}>Education</p>
              <p className={styles.educationName}>{EDUCATION.TITLE}</p>
              <p className={styles.body}>{EDUCATION.DEGREE}</p>
              <p className={styles.factLabel}>Role</p>
              <p className={styles.body}>{LANDING.ROLE}</p>
            </aside>
          </div>
        </section>

        <section className={styles.stack} aria-labelledby="s21-stack">
          <h2 id="s21-stack" className={styles.sectionHead}>Tools</h2>
          <p className={styles.stackAll}>
            {TECHSTACK.ICONS.map(prettyTechName).join(", ")}.
          </p>
        </section>

        <footer className={styles.foot} aria-labelledby="s21-writing">
          <h2 id="s21-writing" className={styles.sectionHead}>Writing</h2>
          <div className={styles.blogList}>
            {BLOGPOSTS.map((post) => (
              <a
                key={post.LINK}
                className={styles.blogLink}
                href={post.LINK}
                target="_blank"
                rel="noreferrer">
                {post.TITLE}
              </a>
            ))}
          </div>
          <p className={styles.colophon}>
            {LANDING.NAME}, {LANDING.ROLE}. {EDUCATION.DEGREE},{" "}
            {EDUCATION.TITLE}.
          </p>
          <Contacts label="Contact links, again" />
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={21} />
    </>
  );
}
