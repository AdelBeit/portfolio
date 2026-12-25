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
import styles from "../../styles/Style09.module.css";

/*
  Style 9, Soft focus, Path A (screened way).
  Art direction from charles-create-graphics: the sheet carries a
  headline and facts to act on, so the opening tree sends it to the
  screened way, not the bare way. One photograph thrown out of focus
  until it is the sheet's colour, a screen of small white squares in
  one patch, hairline contour lines with one job, a light grotesk
  (Geist, the look's one face) set large and quiet, ink #26211d or
  white, never grey, no button, no pill, no glass chip.
  The idea, in the look's own shape: the lines are depth-of-field
  rings round the name, so the sheet reads as a focusing screen with
  the work held sharp below it. What stands at the rings' centre is
  printed plainly, as type: the name of the picture the ground was
  made from. No glass: the idea holds no object made of glass, and a
  pane here would only be a card for the words, which the look
  refuses. The dots sit in one patch over the brightest part of the
  ground and are kept out from behind every block of type; the
  headline sits on a seat in the ground's darkest colour.
  Picture substitution, stated on the sheet and in the colophon: the
  look wants one nature photograph (flowers, sky, leaves, water).
  Scope forbids stock, the private profile photo and paid
  generation, so the Jamroom thumbnail, the person's own picture,
  takes the defocus instead. It is shown again sharp in the work
  below, which is the focus pull the rings describe.
  Unreasonable-craft translates the poster onto the full site: the
  poster is the hero, and below it the same rings, dot screen,
  hairlines and one-face type carry the keywords, the eight
  products, about, education, the full stack and the writing, on
  the pale ground the photograph lifts to, so no small type ever
  sits on texture.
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

function techName(name: string) {
  return (
    techNames[name] ||
    name.replace(/^\w/, (letter) => letter.toUpperCase())
  );
}

function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

type ProductLinks = {
  LINK?: string;
  CODE?: string;
  VIDEO?: string;
  THUMBNAIL?: string;
};

/* The ground picture: the person's own Jamroom thumbnail. */
const groundPicture = (PRODUCTS[0].LINKS as ProductLinks).THUMBNAIL;

/*
  The contour lines: hairline rings round one centre, bent by
  drifting each ring's centre a little further as it grows, the way
  depth of field breathes. One place only, never across the sheet.
*/
function Rings({ className }: { className?: string }) {
  const radii = [46, 92, 146, 208, 278, 356, 442, 536];
  return (
    <svg
      className={className}
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      {radii.map((r, i) => (
        <ellipse
          key={r}
          cx={864 - i * 13}
          cy={330 + i * 9}
          rx={r}
          ry={r * 0.82}
          fill="none"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

/* A small set of rings for the products with no thumbnail: the same
   device at specimen size, centred on the product's first word. */
function SpecimenRings() {
  const radii = [34, 66, 104, 148, 198];
  return (
    <svg
      className={styles.specimenRings}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false">
      {radii.map((r, i) => (
        <ellipse
          key={r}
          cx={200 - i * 6}
          cy={150 + i * 4}
          rx={r}
          ry={r * 0.78}
          fill="none"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

function SectionHead({
  id,
  label,
  title,
  note,
}: {
  id: string;
  label: string;
  title: string;
  note?: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <p className={styles.label}>{label}</p>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      {note ? <p className={styles.sectionNote}>{note}</p> : null}
    </div>
  );
}

export function Style09() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  const lastName = restName.join(" ");

  return (
    <>
      <Head>
        <title>
          {LANDING.NAME}, {LANDING.ROLE} · Style 09, Soft focus
        </title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300..500&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* The poster: one picture out of focus, dots in one patch,
            rings round the name, headline on its seat. */}
        <header className={styles.poster}>
          <div className={styles.ground} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.groundPicture}
              src={groundPicture}
              alt=""
            />
            <div className={styles.dotScreen} />
            <Rings className={styles.rings} />
            <div className={styles.seat} />
            <div className={styles.grain} />
          </div>

          <div className={styles.posterTop}>
            <p className={styles.posterLabel}>Soft focus · screened</p>
            <p className={styles.posterLabel}>09 / 34</p>
          </div>

          {/* What stands at the rings' centre, printed plainly. */}
          <p className={styles.centreNote}>
            The ground is {PRODUCTS[0].TITLE}, thrown out of focus.
            <span>
              The look asks for flowers; the work stands in, and is
              shown sharp below.
            </span>
          </p>

          <div className={styles.posterFoot}>
            <h1 className={styles.headline}>
              {firstName}
              <br />
              {lastName}
            </h1>
            <p className={styles.sub}>
              {LANDING.ROLE}. {LANDING.CONTENT}{" "}
              {LANDING.KEYWORDS[0]}, {LANDING.KEYWORDS[1]} and{" "}
              {LANDING.KEYWORDS[2]}.
            </p>
            <div className={styles.factRow}>
              <p className={styles.fact}>
                {PRODUCTS.length} products · {TECHSTACK.ICONS.length}{" "}
                tools · {EDUCATION.TITLE}
              </p>
              <nav className={styles.contacts} aria-label="Contact links">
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

        {/* The keywords, set at uneven sizes in the one face: the
            landing line's whole list, nothing trimmed. */}
        <section
          className={styles.keywords}
          aria-labelledby="style9-keywords">
          <SectionHead
            id="style9-keywords"
            label={`The landing line · ${LANDING.KEYWORDS.length} words`}
            title="Software that is"
            note="Every word from the landing line, in its own order. The three in the poster above are the first three."
          />
          <ul className={styles.keywordField}>
            {LANDING.KEYWORDS.map((keyword, index) => (
              <li key={keyword} className={styles[`keyword${index % 4}`]}>
                {keyword}
              </li>
            ))}
          </ul>
          <p className={styles.extras}>{LANDING.EXTRAS}</p>
        </section>

        {/* The work, held sharp: thumbnails as they are, and where
            the data carries none, the rings round the first word. */}
        <section className={styles.work} aria-labelledby="style9-work">
          <SectionHead
            id="style9-work"
            label={`Products · ${PRODUCTS.length}`}
            title="The work, in focus"
            note="Two products carry a thumbnail in the data and are shown sharp. The other six are set as type inside the same rings, and say so."
          />
          <div className={styles.productList}>
            {PRODUCTS.map((product, index) => {
              const links = product.LINKS as ProductLinks;
              const number = String(index + 1).padStart(2, "0");
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.product} ${
                    index % 2 === 1 ? styles.productAlt : ""
                  }`}>
                  <figure className={styles.figure}>
                    {links.THUMBNAIL ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={links.THUMBNAIL}
                        alt={`${product.TITLE} project thumbnail`}
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className={styles.specimen}
                        role="img"
                        aria-label={`${product.TITLE}, set as type; no thumbnail in the data`}>
                        <SpecimenRings />
                        <span aria-hidden="true">
                          {product.TITLE.split(" ")[0]}
                        </span>
                      </div>
                    )}
                    <figcaption className={styles.caption}>
                      {number} ·{" "}
                      {links.THUMBNAIL
                        ? "thumbnail, sharp"
                        : "type specimen, no thumbnail in the data"}
                    </figcaption>
                  </figure>
                  <div className={styles.productText}>
                    <p className={styles.label}>
                      {number} of {PRODUCTS.length} ·{" "}
                      {product.STACK.length} tools
                    </p>
                    <h3 className={styles.productTitle}>
                      {product.TITLE}
                    </h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.body}>
                        {paragraph}
                      </p>
                    ))}
                    <p className={styles.stack}>
                      {product.STACK.map(techName).join(" · ")}
                    </p>
                    <p className={styles.productLinks}>
                      {links.LINK ? (
                        <a href={links.LINK} target="_blank" rel="noreferrer">
                          Live
                        </a>
                      ) : null}
                      {links.CODE ? (
                        <a href={links.CODE} target="_blank" rel="noreferrer">
                          Source
                        </a>
                      ) : null}
                      {links.VIDEO ? (
                        <a
                          href={links.VIDEO}
                          target="_blank"
                          rel="noreferrer">
                          Demo
                        </a>
                      ) : null}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* The person: first-person passages as the voice, the
            third-person passage labelled as what it is. */}
        <section className={styles.about} aria-labelledby="style9-about">
          <SectionHead
            id="style9-about"
            label={ABOUT.TITLE}
            title="The person, plainly"
          />
          <div className={styles.aboutGrid}>
            <div className={styles.aboutVoice}>
              {paragraphs(ABOUT.CONTENT1).map((paragraph) => (
                <p key={paragraph} className={styles.bodyLarge}>
                  {paragraph}
                </p>
              ))}
              {paragraphs(ABOUT.CONTENT3).map((paragraph) => (
                <p key={paragraph} className={styles.body}>
                  {paragraph}
                </p>
              ))}
            </div>
            <aside className={styles.aboutAside}>
              <p className={styles.label}>
                The same person, in the third person
              </p>
              {paragraphs(ABOUT.CONTENT2).map((paragraph) => (
                <p key={paragraph} className={styles.body}>
                  {paragraph}
                </p>
              ))}
              <div className={styles.education}>
                <p className={styles.label}>Education</p>
                <p className={styles.educationTitle}>{EDUCATION.TITLE}</p>
                <p className={styles.body}>{EDUCATION.DEGREE}</p>
              </div>
            </aside>
          </div>
        </section>

        {/* The full stack, all of it, as a quiet index. */}
        <section
          className={styles.stackSection}
          aria-labelledby="style9-stack">
          <SectionHead
            id="style9-stack"
            label={`Tech stack · ${TECHSTACK.ICONS.length} tools`}
            title="Everything in the kit"
            note="The whole list from the data, in its own order."
          />
          <ol className={styles.stackIndex}>
            {TECHSTACK.ICONS.map((tool, index) => (
              <li key={tool}>
                <span className={styles.stackNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {techName(tool)}
              </li>
            ))}
          </ol>
        </section>

        {/* Writing: the two links the data carries, set large. */}
        <section
          className={styles.writing}
          aria-labelledby="style9-writing">
          <SectionHead
            id="style9-writing"
            label={`Writing · ${BLOGPOSTS.length} links`}
            title="Written down"
          />
          <ol className={styles.writingList}>
            {BLOGPOSTS.map((post, index) => (
              <li key={post.LINK}>
                <a href={post.LINK} target="_blank" rel="noreferrer">
                  <span className={styles.stackNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{post.TITLE}</span>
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
              One picture, out of focus, under a screen of white squares
              and depth-of-field rings. The look asks for a nature
              photograph; no stock, private photo or generated picture
              was used, so the {PRODUCTS[0].TITLE} thumbnail is the
              ground, and the work below it is sharp.
            </p>
          </div>
          <nav
            className={styles.colophonContacts}
            aria-label="Contact links, repeated">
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
          <p className={styles.colophonMark}>Soft focus · 09 / 34</p>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={9} />
    </>
  );
}
