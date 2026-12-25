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
import styles from "../../styles/Style32.module.css";

/* Style 32, Newspaper classifieds, Path A.
   The whole sheet is the classified section and nothing else: no front
   page, no masthead, no lead story. A slug, an index of classifications,
   then agate columns under numbered category bands, ending in a reply
   coupon. There is no catalogue reference for this look in
   charles-create-graphics, so none is claimed. No newspaper name, date,
   price or telephone number appears anywhere; classification numbers are
   design labels, every other number is a true count from the data, and
   every advertisement carries portfolio content only. */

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

const categories = [
  ["100", "Situations wanted", "#style32-100"],
  ["200", "Services offered", "#style32-200"],
  ["300", "Work on offer", "#style32-300"],
  ["400", "Personal notices", "#style32-400"],
  ["500", "Tools and equipment", "#style32-500"],
  ["600", "Public notices", "#style32-600"],
] as const;

const aboutNotices = [
  { head: "From the advertiser", body: ABOUT.CONTENT1 },
  { head: "The record, in third person", body: ABOUT.CONTENT2 },
  { head: "Notebook", body: ABOUT.CONTENT3 },
];

/* Four advertisement treatments, cycled as a classified page cycles its
   boxed, line, shaded and double-ruled ads. */
const adTreatments = [
  styles.adBoxed,
  styles.adLine,
  styles.adShaded,
  styles.adDouble,
];

function CategoryBand({
  number,
  title,
  count,
  id,
}: {
  number: string;
  title: string;
  count: string;
  id: string;
}) {
  return (
    <div className={styles.band}>
      <span className={styles.bandNumber} aria-hidden="true">
        {number}
      </span>
      <h2 id={id} className={styles.bandTitle}>
        {title}
      </h2>
      <span className={styles.bandCount}>{count}</span>
    </div>
  );
}

export function StyleThirtyTwo() {
  const introKeywords = LANDING.KEYWORDS.slice(0, 6);
  const intro = `${LANDING.CONTENT} ${introKeywords
    .slice(0, -1)
    .join(", ")}, and ${introKeywords[introKeywords.length - 1]}.`;

  const toolUse = TECHSTACK.ICONS.map((tool) => ({
    tool,
    uses: PRODUCTS.filter((product) =>
      product.STACK.some(
        (item) => item.toLowerCase() === tool.toLowerCase()
      )
    ).length,
  }));

  return (
    <div className={styles.page}>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 32: Newspaper Classifieds`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=PT+Serif:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.sheet}>
        {/* ---------- Section slug and classification index ---------- */}
        <header className={styles.slug}>
          <div className={styles.slugMain}>
            <p className={styles.slugKicker}>
              Style 32 · Newspaper classifieds · Portfolio advertisements
              only
            </p>
            <p className={styles.slugWord} aria-hidden="true">
              Classified
            </p>
            <p className={styles.slugLine}>
              {PRODUCTS.length} display advertisements ·{" "}
              {LANDING.KEYWORDS.length} qualities offered ·{" "}
              {TECHSTACK.ICONS.length} tools listed · {BLOGPOSTS.length}{" "}
              public notices. No newspaper, date, price or telephone number
              is claimed on this sheet; classification numbers are design
              labels, and every advertisement below is portfolio content.
            </p>
          </div>
          <nav
            className={styles.index}
            aria-label="Index of classifications"
          >
            <p className={styles.indexHead}>Index of classifications</p>
            <ol className={styles.indexList}>
              {categories.map(([number, title, href]) => (
                <li key={number}>
                  <a href={href}>
                    <span className={styles.indexNumber}>{number}</span>
                    <span>{title}</span>
                    <span className={styles.leader} aria-hidden="true" />
                    <span aria-hidden="true">↓</span>
                  </a>
                </li>
              ))}
            </ol>
            <p className={styles.indexNote}>
              Replies to every advertisement by the channels in the coupon
              at the foot of the sheet.
            </p>
          </nav>
        </header>

        {/* ---------- 100 Situations wanted ---------- */}
        <section aria-labelledby="style32-100" className={styles.section}>
          <CategoryBand
            number="100"
            title="Situations wanted"
            count="1 advertiser"
            id="style32-100"
          />
          <article className={styles.displayAd}>
            <div className={styles.ruler} aria-hidden="true" />
            <div className={styles.displayBody}>
              <p className={styles.adSlug}>
                Classification 100 · Display advertisement
              </p>
              <h1 className={styles.name}>{LANDING.NAME}</h1>
              <p className={styles.role}>{LANDING.ROLE}</p>
              <div className={styles.displayColumns}>
                <p className={styles.intro}>{intro}</p>
                <p>{LANDING.EXTRAS}</p>
              </div>
              <ul className={styles.replyRow}>
                {contactLinks.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer">
                      Reply: {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </section>

        {/* ---------- 200 Services offered ---------- */}
        <section aria-labelledby="style32-200" className={styles.section}>
          <CategoryBand
            number="200"
            title="Services offered"
            count={`${LANDING.KEYWORDS.length} qualities`}
            id="style32-200"
          />
          <p className={styles.standfirst}>
            Software described by its advertiser as follows, every quality
            printed in full and in the order given, jokes included.
          </p>
          <p className={styles.runIn}>
            <strong className={styles.runInLead}>
              {LANDING.CONTENT}{" "}
            </strong>
            {LANDING.KEYWORDS.map((keyword, i) => (
              <span key={keyword}>
                <strong>{keyword}</strong>
                {i < LANDING.KEYWORDS.length - 1 ? " ◆ " : "."}
              </span>
            ))}
          </p>
        </section>

        {/* ---------- 300 Work on offer ---------- */}
        <section aria-labelledby="style32-300" className={styles.section}>
          <CategoryBand
            number="300"
            title="Work on offer"
            count={`${PRODUCTS.length} advertisements`}
            id="style32-300"
          />
          <p className={styles.standfirst}>
            Eight pieces of work, each advertised in full: what it does,
            what it is fitted with, and where to reply. Nothing is for
            sale and no price is stated, because none was given.
          </p>
          <div className={styles.columns}>
            {PRODUCTS.map((product, i) => {
              const thumbnail =
                "THUMBNAIL" in product.LINKS
                  ? product.LINKS.THUMBNAIL
                  : undefined;
              const initials = product.TITLE.split(/\s+/)
                .map((word) => word[0])
                .slice(0, 3)
                .join("");
              return (
                <article
                  key={product.TITLE}
                  className={`${styles.ad} ${adTreatments[i % 4]}`}
                  aria-labelledby={`style32-ad-${i}`}
                >
                  <p className={styles.adSlug}>
                    No. 3{String(i + 1).padStart(2, "0")} ·{" "}
                    {product.STACK.length} fittings
                  </p>
                  <h3 id={`style32-ad-${i}`} className={styles.adTitle}>
                    {product.TITLE}
                  </h3>
                  {thumbnail ? (
                    <figure className={styles.adFigure}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={thumbnail}
                        alt={`Screenshot of ${product.TITLE}`}
                        loading="lazy"
                      />
                      <figcaption>
                        The {product.TITLE} advertisement, illustrated.
                      </figcaption>
                    </figure>
                  ) : (
                    <div className={styles.specimen} aria-hidden="true">
                      <span className={styles.specimenInitials}>
                        {initials}
                      </span>
                      <span className={styles.specimenTicks}>
                        {product.STACK.map((item) => (
                          <span key={item} />
                        ))}
                      </span>
                    </div>
                  )}
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph} className={styles.adCopy}>
                      {paragraph}
                    </p>
                  ))}
                  <p className={styles.fittings}>
                    <strong>Fitted with:</strong>{" "}
                    {product.STACK.map(prettyTechName).join(", ")}.
                  </p>
                  <ul className={styles.adReplies}>
                    <li>
                      <a
                        href={product.LINKS.LINK}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Reply, live site</span>
                        <span className={styles.leader} aria-hidden="true" />
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={product.LINKS.CODE}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Reply, source code</span>
                        <span className={styles.leader} aria-hidden="true" />
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                    {product.LINKS.VIDEO ? (
                      <li>
                        <a
                          href={product.LINKS.VIDEO}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span>Reply, demonstration</span>
                          <span
                            className={styles.leader}
                            aria-hidden="true"
                          />
                          <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    ) : null}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* ---------- 400 Personal notices ---------- */}
        <section aria-labelledby="style32-400" className={styles.section}>
          <CategoryBand
            number="400"
            title="Personal notices"
            count={`${aboutNotices.length + 1} notices`}
            id="style32-400"
          />
          <div className={styles.noticeColumns}>
            {aboutNotices.map((notice, i) => (
              <article key={notice.head} className={styles.notice}>
                <p className={styles.adSlug}>
                  Notice 4{String(i + 1).padStart(2, "0")}
                </p>
                <h3 className={styles.noticeHead}>{notice.head}</h3>
                {paragraphs(notice.body).map((paragraph) => (
                  <p key={paragraph} className={styles.adCopy}>
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
            <article className={`${styles.notice} ${styles.noticeBoxed}`}>
              <p className={styles.adSlug}>Notice 404 · Education</p>
              <h3 className={styles.noticeHead}>{EDUCATION.TITLE}</h3>
              <p className={styles.degree}>{EDUCATION.DEGREE}</p>
              <p className={styles.adCopy}>
                Entered in the personal column for the record, as given.
              </p>
            </article>
          </div>
        </section>

        {/* ---------- 500 Tools and equipment ---------- */}
        <section aria-labelledby="style32-500" className={styles.section}>
          <CategoryBand
            number="500"
            title="Tools and equipment"
            count={`${TECHSTACK.ICONS.length} entries`}
            id="style32-500"
          />
          <p className={styles.standfirst}>
            The full bench, listed in the order given. The figure after
            each tool counts the advertisements above that are fitted with
            it; a dash means it is on the bench but in none of the eight.
          </p>
          <ol className={styles.toolIndex}>
            {toolUse.map(({ tool, uses }, i) => (
              <li key={tool}>
                <span className={styles.toolNumber}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.toolName}>
                  {prettyTechName(tool)}
                </span>
                <span className={styles.leader} aria-hidden="true" />
                <span className={styles.toolUses}>
                  {uses > 0 ? `×${uses}` : "—"}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- 600 Public notices ---------- */}
        <section aria-labelledby="style32-600" className={styles.section}>
          <CategoryBand
            number="600"
            title="Public notices"
            count={`${BLOGPOSTS.length} notices`}
            id="style32-600"
          />
          <div className={styles.publicGrid}>
            {BLOGPOSTS.map((post, i) => (
              <article key={post.LINK} className={styles.publicNotice}>
                <p className={styles.adSlug}>
                  Notice 6{String(i + 1).padStart(2, "0")} · Published
                  writing
                </p>
                <h3 className={styles.publicHead}>{post.TITLE}</h3>
                <a
                  className={styles.publicLink}
                  href={post.LINK}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Read the notice in full</span>
                  <span className={styles.leader} aria-hidden="true" />
                  <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Reply coupon ---------- */}
        <footer className={styles.coupon}>
          <p className={styles.couponCut} aria-hidden="true">
            ✂ - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
            - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
          </p>
          <div className={styles.couponBody}>
            <div>
              <p className={styles.couponHead}>Reply coupon</p>
              <p className={styles.couponText}>
                {LANDING.NAME}, {LANDING.ROLE}. Replies to any
                advertisement on this sheet by the channels opposite.
                Style 32, newspaper classifieds: one classified section,
                set in agate columns, with no newspaper, date, price or
                telephone number claimed anywhere on it.
              </p>
            </div>
            <ul className={styles.couponLinks}>
              {contactLinks.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer">
                    <span>{label}</span>
                    <span className={styles.leader} aria-hidden="true" />
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={32} />
    </div>
  );
}
