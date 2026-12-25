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
import styles from "../../styles/Style19.module.css";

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

function ContactLinks({ className }: { className: string }) {
  return (
    <>
      {contactLinks.map(([label, href]) => (
        <a
          key={label}
          className={className}
          href={href}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noreferrer" }
            : {})}
        >
          {label}
        </a>
      ))}
    </>
  );
}

function SectionHead({
  id,
  title,
  meta,
}: {
  id: string;
  title: string;
  meta: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <div className={styles.sectionBand}>
        <h2 id={id} className={styles.sectionTitle}>
          {title}
        </h2>
      </div>
      <p className={styles.sectionMeta}>{meta}</p>
    </div>
  );
}

/* Figure field widths in whole cells, alternating so no two
   neighbouring projects take the same measure. */
const figureCells = [3, 2, 2, 3, 2, 3, 3, 2] as const;

export function Style19() {
  const [firstName, surname] = LANDING.NAME.split(" ");
  const aboutPassages = [ABOUT.CONTENT1, ABOUT.CONTENT2, ABOUT.CONTENT3];
  const heroThumbnail =
    "THUMBNAIL" in PRODUCTS[0].LINKS ? PRODUCTS[0].LINKS.THUMBNAIL : undefined;

  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 19: Visible Grid`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className={styles.page}>
        <main>
          {/* Title on the lines: five big square cells, the lattice
              complete over the greyed photograph field, running off
              every edge and cutting through the giant light type. */}
          <header className={styles.hero}>
            {heroThumbnail ? (
              <div className={styles.heroField} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={styles.greyed}
                  src={heroThumbnail}
                  alt=""
                  loading="eager"
                />
              </div>
            ) : null}
            <div className={styles.heroType}>
              <h1 className={styles.name}>
                <span>{firstName}</span>
                <span>{surname}</span>
              </h1>
              <p className={styles.role}>{LANDING.ROLE}</p>
            </div>
            <div className={styles.heroStrip}>
              <nav className={styles.stripLinks} aria-label="Contact links">
                <ContactLinks className={styles.stripLink} />
              </nav>
              <p className={styles.stripFacts}>
                {PRODUCTS.length} projects · {TECHSTACK.ICONS.length} tools ·{" "}
                {BLOGPOSTS.length} articles
              </p>
            </div>
          </header>

          <section className={styles.intro} aria-label="Introduction">
            <p className={styles.introSentence}>
              {LANDING.CONTENT} {LANDING.KEYWORDS.join(", ")}.
            </p>
            <p className={styles.introExtras}>{LANDING.EXTRAS}</p>
          </section>

          <section className={styles.section} aria-labelledby="s19-projects">
            <SectionHead
              id="s19-projects"
              title="Projects"
              meta={`${PRODUCTS.length} projects. Screenshots are greyed back so the lines read across them; where there is no screenshot, a solid block counts the stack.`}
            />
            <div>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS
                    ? product.LINKS.THUMBNAIL
                    : undefined;
                const cells = figureCells[index];
                const flip = index % 2 === 1;
                return (
                  <article key={product.TITLE} className={styles.project}>
                    <div className={styles.projectBand}>
                      <span className={styles.projectNumber} aria-hidden="true">
                        {index + 1}
                      </span>
                      <h3 className={styles.projectTitle}>{product.TITLE}</h3>
                    </div>
                    <div
                      className={`${styles.projectBody} ${
                        flip ? styles.projectFlip : ""
                      } ${cells === 3 ? styles.figureWide : styles.figureNarrow}`}
                    >
                      <figure className={styles.figure}>
                        <div
                          className={`${styles.figureField} ${
                            thumbnail ? "" : styles.figureBlock
                          }`}
                        >
                          {thumbnail ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              className={styles.greyed}
                              src={thumbnail}
                              alt={`Screenshot of ${product.TITLE}, printed in grey under the grid`}
                              loading="lazy"
                            />
                          ) : (
                            <div className={styles.blockCount}>
                              <span className={styles.blockNumber}>
                                {product.STACK.length}
                              </span>
                              <span className={styles.blockWord}>
                                tools in the stack
                              </span>
                              <span className={styles.blockBars} aria-hidden="true">
                                {product.STACK.map((tech) => (
                                  <span key={tech} className={styles.blockBar} />
                                ))}
                              </span>
                            </div>
                          )}
                        </div>
                        <figcaption className={styles.caption}>
                          {thumbnail
                            ? `${product.TITLE}, greyed to a field of the grid.`
                            : `No screenshot of ${product.TITLE} on file, so the block carries the count.`}
                        </figcaption>
                      </figure>
                      <div className={styles.projectText}>
                        {product.CONTENT.map((paragraph) => (
                          <p
                            key={paragraph.slice(0, 32)}
                            className={styles.projectPara}
                          >
                            {paragraph}
                          </p>
                        ))}
                        <p className={styles.stackLine}>
                          <span className={styles.stackLabel}>Stack</span>{" "}
                          {product.STACK.map(prettyTechName).join(", ")}
                        </p>
                        <div className={styles.projectLinks}>
                          {product.LINKS.LINK ? (
                            <a
                              className={styles.projectLink}
                              href={product.LINKS.LINK}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Live <span aria-hidden="true">↗</span>
                            </a>
                          ) : null}
                          {product.LINKS.CODE ? (
                            <a
                              className={styles.projectLink}
                              href={product.LINKS.CODE}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Code <span aria-hidden="true">↗</span>
                            </a>
                          ) : null}
                          {product.LINKS.VIDEO ? (
                            <a
                              className={styles.projectLink}
                              href={product.LINKS.VIDEO}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Video <span aria-hidden="true">↗</span>
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="s19-about">
            <SectionHead
              id="s19-about"
              title="About"
              meta="Three notes, printed in full."
            />
            <div className={styles.aboutGrid}>
              {aboutPassages.map((passage, i) => (
                <div key={i} className={styles.aboutColumn}>
                  {passage.split("\n\n").map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 32)}
                      className={styles.aboutPara}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>
            <p className={styles.education}>
              <span className={styles.educationLabel}>Education</span>
              {EDUCATION.TITLE} — {EDUCATION.DEGREE}
            </p>
          </section>

          <section className={styles.section} aria-labelledby="s19-tools">
            <SectionHead
              id="s19-tools"
              title="Tools"
              meta={`The full stack, ${TECHSTACK.ICONS.length} tools.`}
            />
            <p className={styles.toolList}>
              {TECHSTACK.ICONS.map(prettyTechName).join(", ")}.
            </p>
          </section>

          <section className={styles.section} aria-labelledby="s19-writing">
            <SectionHead
              id="s19-writing"
              title="Writing"
              meta={`${BLOGPOSTS.length} published pieces.`}
            />
            <ul className={styles.blogList}>
              {BLOGPOSTS.map((post) => (
                <li key={post.LINK}>
                  <a
                    className={styles.blogLink}
                    href={post.LINK}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{post.TITLE}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <footer className={styles.colophon}>
            <nav className={styles.stripLinks} aria-label="Contact links">
              <ContactLinks className={styles.stripLink} />
            </nav>
            <p className={styles.stripFacts}>Style 19 · Visible grid</p>
          </footer>
        </main>

        <FavoritesFooter />
        <StylePager currentStyle={19} />
      </div>
    </>
  );
}
