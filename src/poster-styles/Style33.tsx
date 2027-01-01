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
import styles from "../../styles/Style33.module.css";

/* Style 33, Museum archive placard, Path A.
   Not a gallery wall: the registrar's flat file, opened on the table.
   One oversized tombstone placard, a finding aid, then eight object
   files in tabbed archival folders, curatorial index cards, a holdings
   index and reading-room request slips. There is no catalogue reference
   for this look in charles-create-graphics, so none is claimed. No
   museum, donor, date or provenance is invented; file numbers are
   design labels, every other number is a true count from the data, and
   every label carries portfolio content only. */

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
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function fileNo(index: number) {
  return `33/${String(index + 1).padStart(2, "0")}`;
}

/* True count: in how many of the eight object files a holding is used. */
function useCount(tech: string) {
  return PRODUCTS.filter((product) =>
    product.STACK.some(
      (entry) => entry.toLowerCase() === tech.toLowerCase()
    )
  ).length;
}

const curatorialNotes = [
  { label: "Note A", heading: "In the artist's own words", text: ABOUT.CONTENT1 },
  { label: "Note B", heading: "Catalogue entry, third person", text: ABOUT.CONTENT2 },
  { label: "Note C", heading: "On practice and curiosity", text: ABOUT.CONTENT3 },
] as const;

export function StyleThirtyThree() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 33: Museum Archive Placard`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* The tombstone placard, enlarged to poster size */}
        <header className={styles.placard}>
          <div className={styles.placardTop}>
            <p className={styles.fileStamp}>
              Object file 33 · Portfolio, kept as an archive
            </p>
            <p className={styles.fileStamp} aria-hidden="true">
              {PRODUCTS.length} objects · {TECHSTACK.ICONS.length} holdings ·{" "}
              {BLOGPOSTS.length} notes
            </p>
          </div>

          <h1 className={styles.name}>{LANDING.NAME}</h1>
          <p className={styles.role}>{LANDING.ROLE}</p>

          <p className={styles.intro}>
            {LANDING.CONTENT}{" "}
            <em>accessible, lightweight, scalable, fast, secure,</em> and
            thoughtfully written.
          </p>
          <p className={styles.extras}>{LANDING.EXTRAS}</p>

          <dl className={styles.tombstone}>
            <div>
              <dt>Medium</dt>
              <dd>{LANDING.KEYWORDS.join(" · ")}</dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>
                {EDUCATION.TITLE}, {EDUCATION.DEGREE}
              </dd>
            </div>
            <div>
              <dt>Contents</dt>
              <dd>
                {PRODUCTS.length} object files, {curatorialNotes.length}{" "}
                curatorial notes, {TECHSTACK.ICONS.length} holdings,{" "}
                {BLOGPOSTS.length} reading notes
              </dd>
            </div>
          </dl>

          <nav className={styles.stamps} aria-label="Contact links">
            {contactLinks.map(([label, href]) => (
              <a
                key={label}
                className={styles.stamp}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer">
                {label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </header>

        {/* Finding aid */}
        <section className={styles.section} aria-labelledby="s33-finding">
          <div className={styles.sectionHead}>
            <span className={styles.sectionTag}>Finding aid</span>
            <h2 id="s33-finding">Contents of the file</h2>
            <span className={styles.sectionCount}>
              Files {fileNo(0)} to {fileNo(PRODUCTS.length - 1)}
            </span>
          </div>
          <ol className={styles.findingAid}>
            {PRODUCTS.map((product, index) => (
              <li key={product.TITLE}>
                <a href={`#s33-file-${index + 1}`}>
                  <span className={styles.findingNo}>{fileNo(index)}</span>
                  <span className={styles.findingTitle}>{product.TITLE}</span>
                  <span className={styles.findingDots} aria-hidden="true" />
                  <span className={styles.findingMeta}>
                    {product.STACK.length}{" "}
                    {product.STACK.length === 1 ? "material" : "materials"} ·{" "}
                    {product.CONTENT.length}{" "}
                    {product.CONTENT.length === 1 ? "paragraph" : "paragraphs"}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* Object files */}
        <section className={styles.section} aria-labelledby="s33-objects">
          <div className={styles.sectionHead}>
            <span className={styles.sectionTag}>Object files</span>
            <h2 id="s33-objects">Eight works, filed</h2>
            <span className={styles.sectionCount}>
              {PRODUCTS.length} folders
            </span>
          </div>

          <div className={styles.folders}>
            {PRODUCTS.map((product, index) => {
              const thumbnail =
                "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
              return (
                <article
                  key={product.TITLE}
                  id={`s33-file-${index + 1}`}
                  className={`${styles.folder} ${styles[`tab${index % 4}`]}`}>
                  <p className={styles.folderTab} aria-hidden="true">
                    {fileNo(index)} — {product.TITLE}
                  </p>
                  <div className={styles.folderSheet}>
                    <div className={styles.folderGrid}>
                      <div className={styles.label}>
                        <p className={styles.labelNo}>
                          File {fileNo(index)} of {PRODUCTS.length}
                        </p>
                        <h3 className={styles.objectTitle}>{product.TITLE}</h3>
                        <p className={styles.objectByline}>
                          {LANDING.NAME}, {LANDING.ROLE.toLowerCase()}
                        </p>
                        <p className={styles.medium}>
                          <span>Medium</span>
                          {product.STACK.map(prettyTechName).join(", ")}
                        </p>
                        <ul className={styles.seeAlso}>
                          {product.LINKS.LINK ? (
                            <li>
                              <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                                See also: the live work <span aria-hidden="true">↗</span>
                              </a>
                            </li>
                          ) : null}
                          {product.LINKS.CODE ? (
                            <li>
                              <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                                See also: the source <span aria-hidden="true">↗</span>
                              </a>
                            </li>
                          ) : null}
                          {product.LINKS.VIDEO ? (
                            <li>
                              <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                                See also: moving image <span aria-hidden="true">↗</span>
                              </a>
                            </li>
                          ) : null}
                        </ul>
                      </div>

                      <figure className={styles.sleeve}>
                        {thumbnail ? (
                          <img
                            className={styles.sleeveImage}
                            src={thumbnail}
                            alt={`${product.TITLE} preview`}
                            loading="lazy"
                          />
                        ) : (
                          <div className={styles.noPhoto} aria-hidden="true">
                            <span className={styles.noPhotoInitials}>
                              {product.TITLE.split(" ")
                                .map((word) => word[0])
                                .join("")}
                            </span>
                            <span className={styles.noPhotoLine}>
                              {product.STACK.map(prettyTechName).join(" · ")}
                            </span>
                          </div>
                        )}
                        <figcaption className={styles.sleeveCaption}>
                          {fileNo(index)} ·{" "}
                          {thumbnail
                            ? "Photograph of the work, in sleeve"
                            : "No photograph on file; label specimen only"}
                        </figcaption>
                      </figure>
                    </div>

                    <div className={styles.folderBody}>
                      {product.CONTENT.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Curatorial notes */}
        <section className={styles.section} aria-labelledby="s33-notes">
          <div className={styles.sectionHead}>
            <span className={styles.sectionTag}>Curatorial file</span>
            <h2 id="s33-notes">Notes on the artist</h2>
            <span className={styles.sectionCount}>
              {curatorialNotes.length} cards, in full
            </span>
          </div>
          <div className={styles.cards}>
            {curatorialNotes.map((note) => (
              <article key={note.label} className={styles.indexCard}>
                <p className={styles.cardLabel}>{note.label}</p>
                <h3>{note.heading}</h3>
                {note.text.split("\n\n").map((paragraph) => (
                  <p key={paragraph} className={styles.cardBody}>
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
            <article className={`${styles.indexCard} ${styles.educationCard}`}>
              <p className={styles.cardLabel}>Education</p>
              <h3>{EDUCATION.TITLE}</h3>
              <p className={styles.cardBody}>{EDUCATION.DEGREE}</p>
              <p className={styles.cardBody}>
                Filed with {PRODUCTS.length} object files and{" "}
                {TECHSTACK.ICONS.length} holdings under {LANDING.NAME},{" "}
                {LANDING.ROLE.toLowerCase()}.
              </p>
            </article>
          </div>
        </section>

        {/* Holdings index */}
        <section className={styles.section} aria-labelledby="s33-holdings">
          <div className={styles.sectionHead}>
            <span className={styles.sectionTag}>Holdings</span>
            <h2 id="s33-holdings">Index of materials</h2>
            <span className={styles.sectionCount}>
              {TECHSTACK.ICONS.length} entries
            </span>
          </div>
          <p className={styles.holdingsNote}>
            Every material and instrument on record, in portfolio order. The
            figure after each entry is the true count of object files above
            that use it; a dash means it is held but not used in these eight
            works.
          </p>
          <ol className={styles.holdings}>
            {TECHSTACK.ICONS.map((tech, index) => {
              const count = useCount(tech);
              return (
                <li key={tech}>
                  <span className={styles.holdingNo}>
                    H.{String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.holdingName}>
                    {prettyTechName(tech)}
                  </span>
                  <span className={styles.findingDots} aria-hidden="true" />
                  <span
                    className={styles.holdingCount}
                    aria-label={
                      count === 0
                        ? "not used in the eight object files"
                        : `used in ${count} of the eight object files`
                    }>
                    {count === 0 ? "—" : `×${count}`}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Reading room */}
        <section className={styles.section} aria-labelledby="s33-reading">
          <div className={styles.sectionHead}>
            <span className={styles.sectionTag}>Reading room</span>
            <h2 id="s33-reading">Notes on request</h2>
            <span className={styles.sectionCount}>{BLOGPOSTS.length} slips</span>
          </div>
          <div className={styles.slips}>
            {BLOGPOSTS.map((post, index) => (
              <a
                key={post.LINK}
                className={styles.slip}
                href={post.LINK}
                target="_blank"
                rel="noreferrer">
                <span className={styles.slipNo}>
                  Request slip {String(index + 1).padStart(2, "0")} of{" "}
                  {BLOGPOSTS.length}
                </span>
                <span className={styles.slipTitle}>{post.TITLE}</span>
                <span className={styles.slipAction}>
                  Request this note <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Checkout card */}
        <footer className={styles.checkout}>
          <p className={styles.fileStamp}>End of file 33 · Return to shelf</p>
          <p className={styles.checkoutName}>{LANDING.NAME}</p>
          <p className={styles.role}>{LANDING.ROLE}</p>
          <nav className={styles.stamps} aria-label="Contact links">
            {contactLinks.map(([label, href]) => (
              <a
                key={label}
                className={styles.stamp}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer">
                {label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
          <p className={styles.colophon}>
            All works remain the artist&rsquo;s own, recorded here as a
            portfolio in the manner of a museum archive. File numbers are
            design labels; no museum, lender, donor or acquisition is
            implied, and no date or provenance is claimed.
          </p>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={33} />
    </>
  );
}
