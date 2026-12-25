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
import styles from "../../styles/Style31.module.css";

/* Style 31, Transit timetable, Path A.
   A printed pocket timetable in two inks: signal red and black on warm
   paper, bound at the left edge. There is no catalogue reference for this
   look in charles-create-graphics, so none is claimed. No real operator,
   route or departure fact appears anywhere: service numbers are design
   labels, and every other number printed is a true count computed from
   the portfolio data. The clock on the cover has no hands because this
   timetable shows no times. */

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
    playwright: "Playwright",
  };
  return (
    names[name.toLowerCase()] ||
    name.replace(/^./, (letter) => letter.toUpperCase())
  );
}

function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function thumbnailOf(product: (typeof PRODUCTS)[number]) {
  return "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
}

function connectionsOf(product: (typeof PRODUCTS)[number]) {
  const found: string[] = [];
  if (product.LINKS.LINK) found.push("Live");
  if (product.LINKS.CODE) found.push("Code");
  if (product.LINKS.VIDEO) found.push("Video");
  return found;
}

/* Service numbers calling at a technology, computed from the project
   stacks so the index never claims a service that does not call there. */
function servicesCallingAt(tech: string) {
  const wanted = tech.toLowerCase();
  return PRODUCTS.map((product, index) => ({ product, index }))
    .filter(({ product }) =>
      product.STACK.some((item) => item.toLowerCase() === wanted)
    )
    .map(({ index }) => index + 1);
}

const pad = (n: number) => String(n).padStart(2, "0");

/* The cover clock: twelve ticks and no hands. Decorative; the caption
   beside it says in words that no times are shown. */
function HandlessClock() {
  return (
    <svg
      className={styles.clock}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false">
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="5" />
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * Math.PI) / 6;
        const inner = i % 3 === 0 ? 40 : 46;
        return (
          <line
            key={i}
            x1={60 + inner * Math.sin(angle)}
            y1={60 - inner * Math.cos(angle)}
            x2={60 + 51 * Math.sin(angle)}
            y2={60 - 51 * Math.cos(angle)}
            stroke="currentColor"
            strokeWidth={i % 3 === 0 ? 5 : 3}
          />
        );
      })}
      <circle cx="60" cy="60" r="5" fill="currentColor" />
    </svg>
  );
}

/* Plate for a service with no screenshot: one printed bar per calling
   point in its stack, so the drawing states a true count. */
function CallsPlate({ calls, service }: { calls: number; service: number }) {
  return (
    <svg
      className={styles.plateSvg}
      viewBox="0 0 320 200"
      aria-hidden="true"
      focusable="false">
      <text x="24" y="62" className={styles.plateNumber}>
        {pad(service)}
      </text>
      {Array.from({ length: calls }, (_, i) => (
        <rect
          key={i}
          x={24 + i * 30}
          y={150 - (i % 3) * 22 - 34}
          width="16"
          height={(i % 3) * 22 + 34}
          className={styles.plateBar}
        />
      ))}
      <line x1="16" y1="150" x2="304" y2="150" className={styles.plateRule} />
      <text x="24" y="182" className={styles.plateCaption}>
        {calls} CALLING POINTS
      </text>
    </svg>
  );
}

export function StyleThirtyOne() {
  const [firstName, ...restName] = LANDING.NAME.split(" ");
  const clauses = [
    { label: "In the engineer's own words", text: ABOUT.CONTENT1 },
    { label: "A biographical note, third person", text: ABOUT.CONTENT2 },
    { label: "Further information, first person", text: ABOUT.CONTENT3 },
  ];

  return (
    <div className={styles.page}>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 31: Transit timetable`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Libre+Franklin:ital,wght@0,400;0,500;0,700;0,800;0,900;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.sheet}>
        {/* Cover */}
        <header className={styles.cover}>
          <div className={styles.coverTop}>
            <p>Portfolio timetable</p>
            <p className={styles.coverTopMid}>All services</p>
            <p>
              No. <span className={styles.tabular}>31</span>
            </p>
          </div>

          <div className={styles.redBand}>
            <p>
              Timetable <span className={styles.tabular}>31</span>
              <span aria-hidden="true"> — </span>
              {PRODUCTS.length} services, no times shown
            </p>
            <HandlessClock />
          </div>

          <div className={styles.coverGrid}>
            <div className={styles.coverTitle}>
              <h1 className={styles.name}>
                <span>{firstName}</span>
                <span>{restName.join(" ")}</span>
              </h1>
              <p className={styles.role}>
                {LANDING.ROLE}
                <span className={styles.roleArrow} aria-hidden="true">
                  {" "}
                  →
                </span>
              </p>
              <p className={styles.introLead}>
                {LANDING.CONTENT}{" "}
                <em>
                  {LANDING.KEYWORDS.slice(0, 3).join(", ")}
                </em>{" "}
                — the full index of {LANDING.KEYWORDS.length} qualities is
                printed below.
              </p>
            </div>

            <aside className={styles.validity} aria-label="What this timetable contains">
              <h2 className={styles.validityHead}>Contents in figures</h2>
              <dl className={styles.validityList}>
                <div>
                  <dt>Services</dt>
                  <dd>{PRODUCTS.length}</dd>
                </div>
                <div>
                  <dt>Calling points indexed</dt>
                  <dd>{TECHSTACK.ICONS.length}</dd>
                </div>
                <div>
                  <dt>Qualities listed</dt>
                  <dd>{LANDING.KEYWORDS.length}</dd>
                </div>
                <div>
                  <dt>Notices posted</dt>
                  <dd>{BLOGPOSTS.length}</dd>
                </div>
                <div>
                  <dt>Departure times</dt>
                  <dd>None</dd>
                </div>
              </dl>
              <p className={styles.validityNote}>
                Every figure above is a true count from the portfolio. Service
                numbers are design labels, nothing more.
              </p>
            </aside>
          </div>
        </header>

        {/* How to read it, contacts, introduction */}
        <section className={styles.frontMatter} aria-label="Introduction and contacts">
          <div className={styles.howTo}>
            <h2 className={styles.smallHead}>How to read this timetable</h2>
            <ol className={styles.howToList}>
              <li>
                Each project is a <strong>service</strong>, numbered{" "}
                {pad(1)} to {pad(PRODUCTS.length)} in the order published.
              </li>
              <li>
                The technologies in its stack are its{" "}
                <strong>calling points</strong>, listed in full beside it.
              </li>
              <li>
                <strong>Connections</strong> are the links that actually exist:
                live site, code, or video. Nothing is listed that is not
                there.
              </li>
              <li>
                There are no times, fares, routes or operators on this page.
                It is a portfolio wearing a timetable&rsquo;s clothes.
              </li>
            </ol>
            <nav className={styles.contentsNav} aria-label="Sections on this page">
              <a href="#summary">Summary of services</a>
              <a href="#services">Services in detail</a>
              <a href="#conditions">Conditions &amp; information</a>
              <a href="#index">Index of calling points</a>
              <a href="#notices">Alterations &amp; notices</a>
            </nav>
          </div>

          <div className={styles.frontRight}>
            <p className={styles.extras}>{LANDING.EXTRAS}</p>
            <h2 className={styles.smallHead}>Enquiries &amp; connections</h2>
            <ul className={styles.contactList}>
              {contactLinks.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer">
                    <span>{label}</span>
                    <span className={styles.leader} aria-hidden="true" />
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className={styles.educationLine}>
              <span className={styles.educationLabel}>Education</span>
              {EDUCATION.TITLE} — {EDUCATION.DEGREE}
            </p>
          </div>
        </section>

        {/* Keywords */}
        <section className={styles.section} aria-labelledby="qualities-heading">
          <div className={styles.sectionHead}>
            <h2 id="qualities-heading">Index of qualities</h2>
            <p>
              {LANDING.KEYWORDS.length} entries, in the order published,
              jokes included. They are the portfolio&rsquo;s own words.
            </p>
          </div>
          <ol className={styles.qualityList}>
            {LANDING.KEYWORDS.map((keyword, index) => (
              <li key={keyword}>
                <span className={styles.qualityNo}>{pad(index + 1)}</span>
                <span>{keyword}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Summary table */}
        <section id="summary" className={styles.section} aria-labelledby="summary-heading">
          <div className={styles.sectionHead}>
            <h2 id="summary-heading">Summary of services</h2>
            <p>
              One row per service. &ldquo;Calls&rdquo; is the true size of the
              project stack; connections name only the links that exist.
            </p>
          </div>
          <div
            className={styles.tableScroll}
            tabIndex={0}
            role="region"
            aria-label="Summary of services table, scrollable sideways on small screens">
            <table className={styles.summaryTable}>
              <caption>
                Summary of the {PRODUCTS.length} project services in this
                timetable
              </caption>
              <thead>
                <tr>
                  <th scope="col">No.</th>
                  <th scope="col">Service</th>
                  <th scope="col">Calls</th>
                  <th scope="col">Connections</th>
                  <th scope="col">Detail</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCTS.map((product, index) => (
                  <tr key={product.TITLE}>
                    <td className={styles.serviceNo}>{pad(index + 1)}</td>
                    <th scope="row">
                      <a href={`#service-${index + 1}`}>{product.TITLE}</a>
                    </th>
                    <td className={styles.tabular}>{product.STACK.length}</td>
                    <td>{connectionsOf(product).join(" · ")}</td>
                    <td>
                      <a
                        href={`#service-${index + 1}`}
                        aria-label={`Detail for service ${index + 1}, ${product.TITLE}`}>
                        §{index + 1} <span aria-hidden="true">↓</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Services in detail */}
        <section id="services" className={styles.section} aria-labelledby="services-heading">
          <div className={styles.sectionHead}>
            <h2 id="services-heading">Services in detail</h2>
            <p>
              Every service in full: description, calling points in stack
              order, and its connections.
            </p>
          </div>

          {PRODUCTS.map((product, index) => {
            const thumbnail = thumbnailOf(product);
            return (
              <article
                key={product.TITLE}
                id={`service-${index + 1}`}
                className={styles.service}
                aria-labelledby={`service-${index + 1}-title`}>
                <p className={styles.serviceNumber} aria-hidden="true">
                  {pad(index + 1)}
                </p>
                <div className={styles.serviceMain}>
                  <p className={styles.serviceKicker}>
                    Service {pad(index + 1)} of {pad(PRODUCTS.length)}
                    <span aria-hidden="true"> · </span>
                    {product.STACK.length} calling points
                  </p>
                  <h3 id={`service-${index + 1}-title`} className={styles.serviceTitle}>
                    {product.TITLE}
                  </h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className={styles.serviceText}>
                      {paragraph}
                    </p>
                  ))}
                  <ul className={styles.serviceLinks}>
                    {product.LINKS.LINK ? (
                      <li>
                        <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                          <span className={styles.linkMark} aria-hidden="true">L</span>
                          Live site <span aria-hidden="true">→</span>
                        </a>
                      </li>
                    ) : null}
                    {product.LINKS.CODE ? (
                      <li>
                        <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                          <span className={styles.linkMark} aria-hidden="true">C</span>
                          Code <span aria-hidden="true">→</span>
                        </a>
                      </li>
                    ) : null}
                    {product.LINKS.VIDEO ? (
                      <li>
                        <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                          <span className={styles.linkMark} aria-hidden="true">V</span>
                          Video <span aria-hidden="true">→</span>
                        </a>
                      </li>
                    ) : null}
                  </ul>
                  <figure className={styles.serviceFigure}>
                    {thumbnail ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={thumbnail}
                        alt={`Screenshot of ${product.TITLE}`}
                        loading="lazy"
                      />
                    ) : (
                      <CallsPlate calls={product.STACK.length} service={index + 1} />
                    )}
                    <figcaption>
                      Fig. {index + 1} —{" "}
                      {thumbnail
                        ? `${product.TITLE}, screenshot`
                        : `no screenshot on file; one bar per calling point on service ${pad(index + 1)}`}
                    </figcaption>
                  </figure>
                </div>
                <div className={styles.calls}>
                  <h4 className={styles.callsHead}>
                    Calls at
                    <span className={styles.callsCount}>{product.STACK.length}</span>
                  </h4>
                  <ol className={styles.callsList}>
                    {product.STACK.map((tech, stopIndex) => (
                      <li key={`${tech}-${stopIndex}`}>
                        <span className={styles.callTick} aria-hidden="true" />
                        <span className={styles.callName}>{prettyTechName(tech)}</span>
                        <span className={styles.callNo}>{pad(stopIndex + 1)}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            );
          })}
        </section>

        {/* About as conditions */}
        <section id="conditions" className={styles.section} aria-labelledby="conditions-heading">
          <div className={styles.sectionHead}>
            <h2 id="conditions-heading">Conditions &amp; information</h2>
            <p>
              The small print, printed at reading size. Clauses 1 and 3 are in
              the engineer&rsquo;s own voice; clause 2 is the third-person
              biographical note.
            </p>
          </div>
          <div className={styles.clauses}>
            {clauses.map((clause, index) => (
              <article key={clause.label} className={styles.clause}>
                <h3>
                  <span className={styles.clauseNo}>{index + 1}.</span>{" "}
                  {clause.label}
                </h3>
                {paragraphs(clause.text).map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </article>
            ))}
            <article className={styles.clause}>
              <h3>
                <span className={styles.clauseNo}>4.</span> Education
              </h3>
              <p className={styles.educationSchool}>{EDUCATION.TITLE}</p>
              <p>{EDUCATION.DEGREE}</p>
            </article>
          </div>
        </section>

        {/* Full stack index */}
        <section id="index" className={styles.section} aria-labelledby="index-heading">
          <div className={styles.sectionHead}>
            <h2 id="index-heading">Index of calling points</h2>
            <p>
              All {TECHSTACK.ICONS.length} technologies in the full stack, with
              the services that actually call at each. A dash means the
              technology is in the stack but on no service above; it is not
              given a service it does not have.
            </p>
          </div>
          <ol className={styles.indexList}>
            {TECHSTACK.ICONS.map((tech, index) => {
              const calling = servicesCallingAt(tech);
              return (
                <li key={tech}>
                  <span className={styles.indexNo}>{pad(index + 1)}</span>
                  <span className={styles.indexName}>{prettyTechName(tech)}</span>
                  <span className={styles.leader} aria-hidden="true" />
                  <span className={styles.indexServices}>
                    {calling.length > 0 ? (
                      <>
                        <span className={styles.visuallyHidden}>
                          services{" "}
                        </span>
                        {calling.map((n) => pad(n)).join(" · ")}
                      </>
                    ) : (
                      <>
                        <span aria-hidden="true">—</span>
                        <span className={styles.visuallyHidden}>
                          no service above
                        </span>
                      </>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Blog as notices */}
        <section id="notices" className={styles.section} aria-labelledby="notices-heading">
          <div className={styles.sectionHead}>
            <h2 id="notices-heading">Alterations &amp; notices</h2>
            <p>
              {BLOGPOSTS.length} notices currently posted. Both links leave
              this timetable.
            </p>
          </div>
          <div className={styles.notices}>
            {BLOGPOSTS.map((post, index) => (
              <article key={post.LINK} className={styles.notice}>
                <p className={styles.noticeLabel}>Notice {pad(index + 1)}</p>
                <h3>
                  <a href={post.LINK} target="_blank" rel="noreferrer">
                    {post.TITLE} <span aria-hidden="true">→</span>
                  </a>
                </h3>
              </article>
            ))}
          </div>
        </section>

        {/* Back cover */}
        <footer className={styles.backCover}>
          <div className={styles.backBand} aria-hidden="true" />
          <p className={styles.backName}>
            {LANDING.NAME} — {LANDING.ROLE}
          </p>
          <p className={styles.backMeta}>
            Style 31, transit timetable, printed in two inks on this page
            only. No real operator, route, fare or schedule is claimed
            anywhere in it.
          </p>
          <ul className={styles.backLinks}>
            {contactLinks.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer">
                  {label} <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={31} />
    </div>
  );
}
