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
import styles from "../../styles/BatchD.module.css";

const FONT = {
  deco: "https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800&family=IBM+Plex+Mono:wght@400;600&family=Limelight&display=swap",
  archivoSpace:
    "https://fonts.googleapis.com/css2?family=Archivo:wght@400;700;900&family=Space+Grotesk:wght@400;500;700&display=swap",
  monoArchivo:
    "https://fonts.googleapis.com/css2?family=Archivo:wght@500;800;900&family=IBM+Plex+Mono:wght@400;500;700&display=swap",
  frauncesArchivo:
    "https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,700;0,9..144,900;1,9..144,400&display=swap",
  frauncesMono:
    "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=IBM+Plex+Mono:wght@400;500&display=swap",
};

const CONTACTS = [
  { label: "GitHub", href: ABOUT.LINKS.GITHUB },
  { label: "LinkedIn", href: ABOUT.LINKS.LINKEDIN },
  { label: "Resume", href: ABOUT.LINKS.RESUME },
  { label: "Email", href: ABOUT.LINKS.EMAIL },
  { label: "dev.to", href: ABOUT.LINKS.DEVDOTTO },
];

const INTRO = `${LANDING.CONTENT} ${LANDING.KEYWORDS.slice(0, 6).join(", ")}.`;
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const TIMES = [
  "09:00",
  "09:42",
  "10:15",
  "11:03",
  "11:47",
  "12:30",
  "13:18",
  "14:05",
];

type Product = (typeof PRODUCTS)[number];

function PosterHead({ label, fonts }: { label: string; fonts: string }) {
  return (
    <Head>
      <title>{`${LANDING.NAME} - ${label}`}</title>
      <meta name="description" content={LANDING.META_DESCRIPTION} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link href={fonts} rel="stylesheet" />
    </Head>
  );
}

function ContactLinks({
  listClass,
  linkClass,
  label,
}: {
  listClass: string;
  linkClass: string;
  label: string;
}) {
  return (
    <nav aria-label={label}>
      <ul className={listClass}>
        {CONTACTS.map((c) => (
          <li key={c.label}>
            <a className={linkClass} href={c.href}>
              {c.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ProductLinks({
  product,
  wrapClass,
  linkClass,
}: {
  product: Product;
  wrapClass: string;
  linkClass: string;
}) {
  return (
    <p className={wrapClass}>
      {product.LINKS.LINK ? (
        <a className={linkClass} href={product.LINKS.LINK}>
          Live
        </a>
      ) : null}
      {product.LINKS.CODE ? (
        <a className={linkClass} href={product.LINKS.CODE}>
          Code
        </a>
      ) : null}
      {product.LINKS.VIDEO ? (
        <a className={linkClass} href={product.LINKS.VIDEO}>
          Video
        </a>
      ) : null}
    </p>
  );
}

function Thumbnail({
  product,
  className,
}: {
  product: Product;
  className: string;
}) {
  if (!("THUMBNAIL" in product.LINKS && product.LINKS.THUMBNAIL)) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={product.LINKS.THUMBNAIL}
      alt={`${product.TITLE} preview`}
      loading="lazy"
    />
  );
}

function Paragraphs({ text, className }: { text: string; className: string }) {
  return (
    <>
      {text.split("\n\n").map((p) => (
        <p key={p.slice(0, 32)} className={className}>
          {p}
        </p>
      ))}
    </>
  );
}

function TechList({
  listClass,
  itemClass,
}: {
  listClass: string;
  itemClass: string;
}) {
  return (
    <ul className={listClass} aria-label="Technology stack">
      {TECHSTACK.ICONS.map((t) => (
        <li key={t} className={itemClass}>
          {t}
        </li>
      ))}
    </ul>
  );
}

function BlogList({
  listClass,
  linkClass,
}: {
  listClass: string;
  linkClass: string;
}) {
  return (
    <ul className={listClass}>
      {BLOGPOSTS.map((b) => (
        <li key={b.LINK}>
          <a className={linkClass} href={b.LINK}>
            {b.TITLE}
          </a>
        </li>
      ))}
    </ul>
  );
}

function StackLine({
  product,
  className,
}: {
  product: Product;
  className: string;
}) {
  return <p className={className}>{product.STACK.join(" / ")}</p>;
}

/* ---------------- 27 Art Deco theatre poster ---------------- */

export function Style27() {
  return (
    <>
      <PosterHead label="Art Deco Theatre Poster" fonts={FONT.deco} />
      <main className={styles.s27}>
        <div className={styles.s27Frame}>
          <header className={styles.s27Header}>
            <p className={styles.s27Eyebrow}>The Grand Theatre Presents</p>
            <svg
              className={styles.s27Sunburst}
              viewBox="0 0 200 70"
              aria-hidden="true"
              focusable="false">
              {Array.from({ length: 13 }).map((_, i) => (
                <line
                  key={i}
                  x1="100"
                  y1="68"
                  x2="100"
                  y2="6"
                  transform={`rotate(${-72 + i * 12} 100 68)`}
                />
              ))}
              <path d="M55 68 A45 45 0 0 1 145 68 Z" />
            </svg>
            <h1 className={styles.s27Name}>{LANDING.NAME}</h1>
            <p className={styles.s27Role}>{LANDING.ROLE}</p>
            <p className={styles.s27Intro}>{INTRO}</p>
            <ContactLinks
              label="Contact links"
              listClass={styles.s27Contacts}
              linkClass={styles.s27ContactLink}
            />
          </header>

          <section aria-label="Projects as acts" className={styles.s27Bill}>
            <h2 className={styles.s27SectionTitle}>Programme of Works</h2>
            {PRODUCTS.map((product, i) => (
              <article key={product.TITLE} className={styles.s27Act}>
                <p className={styles.s27ActNo}>Act {ROMAN[i]}</p>
                <h3 className={styles.s27ActTitle}>{product.TITLE}</h3>
                <Thumbnail product={product} className={styles.s27Thumb} />
                {product.CONTENT.map((p) => (
                  <p key={p.slice(0, 32)} className={styles.s27Text}>
                    {p}
                  </p>
                ))}
                <StackLine product={product} className={styles.s27Stack} />
                <ProductLinks
                  product={product}
                  wrapClass={styles.s27Links}
                  linkClass={styles.s27Link}
                />
              </article>
            ))}
          </section>

          <section aria-label="About" className={styles.s27Notes}>
            <h2 className={styles.s27SectionTitle}>Intermission Notes</h2>
            <Paragraphs text={ABOUT.CONTENT1} className={styles.s27Text} />
            <Paragraphs text={ABOUT.CONTENT3} className={styles.s27Text} />
          </section>

          <section aria-label="Education and stack" className={styles.s27Cols}>
            <div>
              <h2 className={styles.s27SmallTitle}>Training</h2>
              <p className={styles.s27Text}>
                {EDUCATION.TITLE}
                <br />
                {EDUCATION.DEGREE}
              </p>
            </div>
            <div>
              <h2 className={styles.s27SmallTitle}>The Company</h2>
              <TechList
                listClass={styles.s27Tech}
                itemClass={styles.s27TechItem}
              />
            </div>
            <div>
              <h2 className={styles.s27SmallTitle}>Reviews and Notices</h2>
              <BlogList
                listClass={styles.s27Blog}
                linkClass={styles.s27BlogLink}
              />
            </div>
          </section>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={27} />
    </>
  );
}

/* ---------------- 28 Bauhaus and De Stijl ---------------- */

export function Style28() {
  const blockClasses = [
    styles.s28Red,
    styles.s28Blue,
    styles.s28Yellow,
    styles.s28White,
  ];
  return (
    <>
      <PosterHead label="Bauhaus and De Stijl" fonts={FONT.archivoSpace} />
      <main className={styles.s28}>
        <header className={styles.s28Header}>
          <div className={styles.s28Shapes} aria-hidden="true">
            <span className={styles.s28Circle} />
            <span className={styles.s28Square} />
            <svg className={styles.s28Triangle} viewBox="0 0 100 90">
              <polygon points="50,4 96,86 4,86" />
            </svg>
            <span className={styles.s28Bar} />
          </div>
          <p className={styles.s28Kicker}>Form / Function / Code</p>
          <h1 className={styles.s28Name}>{LANDING.NAME}</h1>
          <div className={styles.s28RoleRow}>
            <p className={styles.s28Role}>{LANDING.ROLE}</p>
            <p className={styles.s28Intro}>{INTRO}</p>
          </div>
          <ContactLinks
            label="Contact links"
            listClass={styles.s28Contacts}
            linkClass={styles.s28ContactLink}
          />
        </header>

        <section aria-label="Projects" className={styles.s28Works}>
          <h2 className={styles.s28SectionTitle}>
            Works <span aria-hidden="true">■ ● ▲</span>
          </h2>
          <div className={styles.s28Grid}>
            {PRODUCTS.map((product, i) => (
              <article
                key={product.TITLE}
                className={`${styles.s28Block} ${blockClasses[i % 4]}`}>
                <p className={styles.s28Index}>
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className={styles.s28BlockTitle}>{product.TITLE}</h3>
                <Thumbnail product={product} className={styles.s28Thumb} />
                {product.CONTENT.map((p) => (
                  <p key={p.slice(0, 32)} className={styles.s28Text}>
                    {p}
                  </p>
                ))}
                <StackLine product={product} className={styles.s28Stack} />
                <ProductLinks
                  product={product}
                  wrapClass={styles.s28Links}
                  linkClass={styles.s28Link}
                />
              </article>
            ))}
          </div>
        </section>

        <section aria-label="About" className={styles.s28About}>
          <h2 className={styles.s28AboutTitle}>About the Maker</h2>
          <div className={styles.s28AboutCols}>
            <div>
              <Paragraphs text={ABOUT.CONTENT1} className={styles.s28Text} />
            </div>
            <div>
              <Paragraphs text={ABOUT.CONTENT3} className={styles.s28Text} />
            </div>
          </div>
        </section>

        <section aria-label="Education, stack and writing" className={styles.s28Foot}>
          <div className={styles.s28FootCell}>
            <h2 className={styles.s28SmallTitle}>Education</h2>
            <p className={styles.s28Text}>
              {EDUCATION.TITLE}
              <br />
              {EDUCATION.DEGREE}
            </p>
          </div>
          <div className={styles.s28FootCell}>
            <h2 className={styles.s28SmallTitle}>Materials</h2>
            <TechList listClass={styles.s28Tech} itemClass={styles.s28TechItem} />
          </div>
          <div className={styles.s28FootCell}>
            <h2 className={styles.s28SmallTitle}>Writing</h2>
            <BlogList listClass={styles.s28Blog} linkClass={styles.s28BlogLink} />
          </div>
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={28} />
    </>
  );
}

/* ---------------- 29 Memphis and Y2K sticker sheet ---------------- */

export function Style29() {
  const tilts = [styles.s29TiltL, styles.s29TiltR, styles.s29TiltS];
  return (
    <>
      <PosterHead label="Memphis Y2K Sticker Sheet" fonts={FONT.archivoSpace} />
      <main className={styles.s29}>
        <div className={styles.s29Confetti} aria-hidden="true">
          <span className={styles.s29Dot1} />
          <span className={styles.s29Dot2} />
          <span className={styles.s29Ring} />
          <span className={styles.s29Plus}>+</span>
          <svg className={styles.s29Squiggle} viewBox="0 0 160 24">
            <path d="M2 12 Q 14 2, 26 12 T 50 12 T 74 12 T 98 12 T 122 12 T 146 12" />
          </svg>
          <svg className={styles.s29Zigzag} viewBox="0 0 140 24">
            <polyline points="2,20 18,4 34,20 50,4 66,20 82,4 98,20 114,4 130,20" />
          </svg>
        </div>
        <header className={styles.s29Header}>
          <p className={styles.s29Badge}>★ Collect all 8 projects ★</p>
          <h1 className={styles.s29Name}>{LANDING.NAME}</h1>
          <p className={styles.s29Role}>{LANDING.ROLE} ✦ est. internet</p>
          <p className={styles.s29Intro}>{INTRO}</p>
          <ContactLinks
            label="Contact links"
            listClass={styles.s29Contacts}
            linkClass={styles.s29ContactLink}
          />
        </header>

        <section aria-label="Projects" className={styles.s29Sheet}>
          <h2 className={styles.s29SectionTitle}>Sticker Sheet No. 29</h2>
          <div className={styles.s29Grid}>
            {PRODUCTS.map((product, i) => (
              <article
                key={product.TITLE}
                className={`${styles.s29Sticker} ${tilts[i % 3]}`}>
                <p className={styles.s29StickerNo}>
                  #{String(i + 1).padStart(2, "0")} peel here
                </p>
                <h3 className={styles.s29StickerTitle}>{product.TITLE}</h3>
                <Thumbnail product={product} className={styles.s29Thumb} />
                {product.CONTENT.map((p) => (
                  <p key={p.slice(0, 32)} className={styles.s29Text}>
                    {p}
                  </p>
                ))}
                <StackLine product={product} className={styles.s29Stack} />
                <ProductLinks
                  product={product}
                  wrapClass={styles.s29Links}
                  linkClass={styles.s29Link}
                />
              </article>
            ))}
          </div>
        </section>

        <section aria-label="About" className={styles.s29About}>
          <h2 className={styles.s29SectionTitle}>About this sticker pack</h2>
          <div className={styles.s29AboutCard}>
            <Paragraphs text={ABOUT.CONTENT1} className={styles.s29Text} />
            <Paragraphs text={ABOUT.CONTENT3} className={styles.s29Text} />
          </div>
        </section>

        <section aria-label="Education, stack and writing" className={styles.s29Foot}>
          <div className={styles.s29FootCard}>
            <h2 className={styles.s29SmallTitle}>School sticker</h2>
            <p className={styles.s29Text}>
              {EDUCATION.TITLE}
              <br />
              {EDUCATION.DEGREE}
            </p>
          </div>
          <div className={styles.s29FootCard}>
            <h2 className={styles.s29SmallTitle}>Power-ups</h2>
            <TechList listClass={styles.s29Tech} itemClass={styles.s29TechItem} />
          </div>
          <div className={styles.s29FootCard}>
            <h2 className={styles.s29SmallTitle}>Bonus stickers</h2>
            <BlogList listClass={styles.s29Blog} linkClass={styles.s29BlogLink} />
          </div>
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={29} />
    </>
  );
}

/* ---------------- 30 Risograph zine ---------------- */

export function Style30() {
  return (
    <>
      <PosterHead label="Risograph Zine" fonts={FONT.monoArchivo} />
      <main className={styles.s30}>
        <header className={styles.s30Header}>
          <p className={styles.s30MastRule}>
            Issue 30 · two inks · printed in a hurry · do not fold
          </p>
          <h1 className={styles.s30Name}>{LANDING.NAME}</h1>
          <p className={styles.s30Role}>{LANDING.ROLE} (and other jobs)</p>
          <p className={styles.s30Intro}>{INTRO}</p>
          <ContactLinks
            label="Contact links"
            listClass={styles.s30Contacts}
            linkClass={styles.s30ContactLink}
          />
        </header>

        <section aria-label="Projects" className={styles.s30Works}>
          <h2 className={styles.s30SectionTitle}>Cut, paste, ship</h2>
          {PRODUCTS.map((product, i) => (
            <article
              key={product.TITLE}
              className={`${styles.s30Cutout} ${
                i % 2 === 0 ? styles.s30CutL : styles.s30CutR
              }`}>
              <span className={styles.s30Tape} aria-hidden="true" />
              <p className={styles.s30CutNo}>
                clipping {String(i + 1).padStart(2, "0")} / 08
              </p>
              <h3 className={styles.s30CutTitle}>{product.TITLE}</h3>
              <Thumbnail product={product} className={styles.s30Thumb} />
              {product.CONTENT.map((p) => (
                <p key={p.slice(0, 32)} className={styles.s30Text}>
                  {p}
                </p>
              ))}
              <StackLine product={product} className={styles.s30Stack} />
              <ProductLinks
                product={product}
                wrapClass={styles.s30Links}
                linkClass={styles.s30Link}
              />
            </article>
          ))}
        </section>

        <section aria-label="About" className={styles.s30About}>
          <h2 className={styles.s30SectionTitle}>Editorial (unproofed)</h2>
          <div className={styles.s30AboutCols}>
            <div>
              <Paragraphs text={ABOUT.CONTENT1} className={styles.s30Text} />
            </div>
            <div>
              <Paragraphs text={ABOUT.CONTENT3} className={styles.s30Text} />
            </div>
          </div>
        </section>

        <section aria-label="Education, stack and writing" className={styles.s30Foot}>
          <div>
            <h2 className={styles.s30SmallTitle}>Colophon: education</h2>
            <p className={styles.s30Text}>
              {EDUCATION.TITLE}
              <br />
              {EDUCATION.DEGREE}
            </p>
          </div>
          <div>
            <h2 className={styles.s30SmallTitle}>Inks and tools</h2>
            <TechList listClass={styles.s30Tech} itemClass={styles.s30TechItem} />
          </div>
          <div>
            <h2 className={styles.s30SmallTitle}>Further reading</h2>
            <BlogList listClass={styles.s30Blog} linkClass={styles.s30BlogLink} />
          </div>
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={30} />
    </>
  );
}

/* ---------------- 31 Transit timetable ---------------- */

export function Style31() {
  return (
    <>
      <PosterHead label="Transit Timetable" fonts={FONT.monoArchivo} />
      <main className={styles.s31}>
        <header className={styles.s31Header}>
          <div className={styles.s31SignTop}>
            <span className={styles.s31Roundel} aria-hidden="true">
              AB
            </span>
            <p className={styles.s31StationCode}>Station ABT · Line 31</p>
          </div>
          <h1 className={styles.s31Name}>{LANDING.NAME}</h1>
          <p className={styles.s31Role}>{LANDING.ROLE} · all stops</p>
          <p className={styles.s31Intro}>{INTRO}</p>
          <ContactLinks
            label="Contact links"
            listClass={styles.s31Contacts}
            linkClass={styles.s31ContactLink}
          />
        </header>

        <section aria-label="Project departures" className={styles.s31BoardWrap}>
          <h2 className={styles.s31SectionTitle}>Departures: projects</h2>
          <div className={styles.s31Board}>
            <div className={styles.s31BoardHead} aria-hidden="true">
              <span>Time</span>
              <span>Destination</span>
              <span>Platform (stack)</span>
              <span>Status</span>
            </div>
            {PRODUCTS.map((product, i) => (
              <article key={product.TITLE} className={styles.s31Row}>
                <p className={styles.s31Time}>{TIMES[i]}</p>
                <div className={styles.s31Dest}>
                  <h3 className={styles.s31DestTitle}>
                    <span className={styles.s31Dot} aria-hidden="true" />
                    {product.TITLE}
                  </h3>
                  <Thumbnail product={product} className={styles.s31Thumb} />
                  {product.CONTENT.map((p) => (
                    <p key={p.slice(0, 32)} className={styles.s31Text}>
                      {p}
                    </p>
                  ))}
                </div>
                <p className={styles.s31Platform}>{product.STACK.join(", ")}</p>
                <div className={styles.s31Status}>
                  <p className={styles.s31OnTime}>On time</p>
                  <ProductLinks
                    product={product}
                    wrapClass={styles.s31Links}
                    linkClass={styles.s31Link}
                  />
                </div>
              </article>
            ))}
          </div>
          <p className={styles.s31RouteNote}>
            Route: ABT → JAM → CAL → SHL → SCR → AUD → SMF → ICO → BRD. Mind
            the gap between idea and production.
          </p>
        </section>

        <section aria-label="About" className={styles.s31Info}>
          <h2 className={styles.s31SectionTitle}>Passenger information</h2>
          <Paragraphs text={ABOUT.CONTENT1} className={styles.s31Text} />
          <Paragraphs text={ABOUT.CONTENT3} className={styles.s31Text} />
        </section>

        <section aria-label="Education, stack and writing" className={styles.s31Foot}>
          <div className={styles.s31Panel}>
            <h2 className={styles.s31SmallTitle}>Operator licence</h2>
            <p className={styles.s31Text}>
              {EDUCATION.TITLE}
              <br />
              {EDUCATION.DEGREE}
            </p>
          </div>
          <div className={styles.s31Panel}>
            <h2 className={styles.s31SmallTitle}>Network map (stack)</h2>
            <TechList listClass={styles.s31Tech} itemClass={styles.s31TechItem} />
          </div>
          <div className={styles.s31Panel}>
            <h2 className={styles.s31SmallTitle}>Service notices</h2>
            <BlogList listClass={styles.s31Blog} linkClass={styles.s31BlogLink} />
          </div>
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={31} />
    </>
  );
}

/* ---------------- 32 Newspaper classifieds ---------------- */

export function Style32() {
  const adLabels = [
    "Services offered",
    "For hire",
    "Help wanted: users",
    "Announcements",
    "Personal",
    "Business opportunity",
    "For sale: delight",
    "Lost and found",
  ];
  return (
    <>
      <PosterHead label="Newspaper Classifieds" fonts={FONT.frauncesArchivo} />
      <main className={styles.s32}>
        <header className={styles.s32Header}>
          <p className={styles.s32TopRule}>
            Vol. XXXII · No. 32 · Price: one good problem
          </p>
          <h1 className={styles.s32Name}>{LANDING.NAME}</h1>
          <p className={styles.s32Dateline}>
            {LANDING.ROLE} · Bloomington and everywhere the network reaches
          </p>
          <p className={styles.s32Lede}>{INTRO}</p>
          <ContactLinks
            label="Contact links"
            listClass={styles.s32Contacts}
            linkClass={styles.s32ContactLink}
          />
        </header>

        <section aria-label="About" className={styles.s32Story}>
          <h2 className={styles.s32SectionTitle}>Local engineer builds things</h2>
          <div className={styles.s32Columns}>
            <Paragraphs text={ABOUT.CONTENT1} className={styles.s32Text} />
            <Paragraphs text={ABOUT.CONTENT3} className={styles.s32Text} />
            <p className={styles.s32Text}>
              Education: {EDUCATION.TITLE}, {EDUCATION.DEGREE}. References and
              a full resume are available through the contact listings above.
            </p>
          </div>
        </section>

        <section aria-label="Projects as classified ads" className={styles.s32Classifieds}>
          <h2 className={styles.s32ClassifiedsTitle}>Classified Advertisements</h2>
          <div className={styles.s32AdGrid}>
            {PRODUCTS.map((product, i) => (
              <article key={product.TITLE} className={styles.s32Ad}>
                <p className={styles.s32AdLabel}>
                  {adLabels[i]} · Ad {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className={styles.s32AdTitle}>{product.TITLE}</h3>
                <Thumbnail product={product} className={styles.s32Thumb} />
                {product.CONTENT.map((p) => (
                  <p key={p.slice(0, 32)} className={styles.s32Text}>
                    {p}
                  </p>
                ))}
                <StackLine product={product} className={styles.s32Stack} />
                <ProductLinks
                  product={product}
                  wrapClass={styles.s32Links}
                  linkClass={styles.s32Link}
                />
              </article>
            ))}
          </div>
        </section>

        <section aria-label="Stack and writing" className={styles.s32Foot}>
          <div>
            <h2 className={styles.s32SmallTitle}>Index of trades</h2>
            <TechList listClass={styles.s32Tech} itemClass={styles.s32TechItem} />
          </div>
          <div>
            <h2 className={styles.s32SmallTitle}>Letters and notices</h2>
            <BlogList listClass={styles.s32Blog} linkClass={styles.s32BlogLink} />
            <p className={styles.s32Text}>
              {EDUCATION.TITLE} · {EDUCATION.DEGREE}
            </p>
          </div>
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={32} />
    </>
  );
}

/* ---------------- 33 Museum archive placard ---------------- */

export function Style33() {
  return (
    <>
      <PosterHead label="Museum Archive" fonts={FONT.frauncesMono} />
      <main className={styles.s33}>
        <header className={styles.s33Header}>
          <p className={styles.s33Accession}>Archive of Practice · Gallery 33</p>
          <h1 className={styles.s33Name}>{LANDING.NAME}</h1>
          <p className={styles.s33Role}>{LANDING.ROLE}</p>
          <p className={styles.s33Intro}>{INTRO}</p>
          <ContactLinks
            label="Contact links"
            listClass={styles.s33Contacts}
            linkClass={styles.s33ContactLink}
          />
        </header>

        <section aria-label="Catalogued projects" className={styles.s33Catalogue}>
          <h2 className={styles.s33SectionTitle}>Catalogue of Objects</h2>
          {PRODUCTS.map((product, i) => (
            <article key={product.TITLE} className={styles.s33Object}>
              <div className={styles.s33ObjectMeta}>
                <p className={styles.s33ObjectNo}>
                  AB.33.{String(i + 1).padStart(3, "0")}
                </p>
                <h3 className={styles.s33ObjectTitle}>{product.TITLE}</h3>
                <p className={styles.s33Medium}>
                  Medium: {product.STACK.join(", ")}
                </p>
                <ProductLinks
                  product={product}
                  wrapClass={styles.s33Links}
                  linkClass={styles.s33Link}
                />
              </div>
              <div className={styles.s33ObjectBody}>
                <Thumbnail product={product} className={styles.s33Thumb} />
                {product.CONTENT.map((p) => (
                  <p key={p.slice(0, 32)} className={styles.s33Text}>
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section aria-label="About" className={styles.s33Wall}>
          <h2 className={styles.s33SectionTitle}>Wall Text</h2>
          <Paragraphs text={ABOUT.CONTENT1} className={styles.s33Text} />
          <Paragraphs text={ABOUT.CONTENT3} className={styles.s33Text} />
        </section>

        <section aria-label="Education, stack and writing" className={styles.s33Foot}>
          <div>
            <h2 className={styles.s33SmallTitle}>Provenance</h2>
            <p className={styles.s33Text}>
              {EDUCATION.TITLE}
              <br />
              {EDUCATION.DEGREE}
            </p>
          </div>
          <div>
            <h2 className={styles.s33SmallTitle}>Materials Index</h2>
            <TechList listClass={styles.s33Tech} itemClass={styles.s33TechItem} />
          </div>
          <div>
            <h2 className={styles.s33SmallTitle}>Bibliography</h2>
            <BlogList listClass={styles.s33Blog} linkClass={styles.s33BlogLink} />
          </div>
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={33} />
    </>
  );
}

/* ---------------- 34 Persian tile and miniature ---------------- */

export function Style34() {
  return (
    <>
      <PosterHead label="Persian Tile and Miniature" fonts={FONT.frauncesArchivo} />
      <main className={styles.s34}>
        <div className={styles.s34TileStrip} aria-hidden="true" />
        <header className={styles.s34Header}>
          <div className={styles.s34Arch}>
            <p className={styles.s34Eyebrow}>Folio 34 · a small manuscript</p>
            <svg
              className={styles.s34Star}
              viewBox="0 0 100 100"
              aria-hidden="true"
              focusable="false">
              <polygon points="50,4 60,40 96,50 60,60 50,96 40,60 4,50 40,40" />
              <circle cx="50" cy="50" r="10" />
            </svg>
            <h1 className={styles.s34Name}>{LANDING.NAME}</h1>
            <p className={styles.s34Role}>{LANDING.ROLE}</p>
            <p className={styles.s34Intro}>{INTRO}</p>
            <ContactLinks
              label="Contact links"
              listClass={styles.s34Contacts}
              linkClass={styles.s34ContactLink}
            />
          </div>
        </header>

        <section aria-label="Projects in tiled niches" className={styles.s34NichesWrap}>
          <h2 className={styles.s34SectionTitle}>Eight Niches</h2>
          <div className={styles.s34Grid}>
            {PRODUCTS.map((product, i) => (
              <article key={product.TITLE} className={styles.s34Niche}>
                <p className={styles.s34NicheNo}>
                  Niche {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className={styles.s34NicheTitle}>{product.TITLE}</h3>
                <Thumbnail product={product} className={styles.s34Thumb} />
                {product.CONTENT.map((p) => (
                  <p key={p.slice(0, 32)} className={styles.s34Text}>
                    {p}
                  </p>
                ))}
                <StackLine product={product} className={styles.s34Stack} />
                <ProductLinks
                  product={product}
                  wrapClass={styles.s34Links}
                  linkClass={styles.s34Link}
                />
              </article>
            ))}
          </div>
        </section>

        <section aria-label="About" className={styles.s34Manuscript}>
          <h2 className={styles.s34SectionTitle}>From the Manuscript</h2>
          <div className={styles.s34ManuscriptInner}>
            <Paragraphs text={ABOUT.CONTENT1} className={styles.s34Text} />
            <Paragraphs text={ABOUT.CONTENT3} className={styles.s34Text} />
          </div>
        </section>

        <section aria-label="Education, stack and writing" className={styles.s34Foot}>
          <div className={styles.s34FootPanel}>
            <h2 className={styles.s34SmallTitle}>The Madrasa</h2>
            <p className={styles.s34Text}>
              {EDUCATION.TITLE}
              <br />
              {EDUCATION.DEGREE}
            </p>
          </div>
          <div className={styles.s34FootPanel}>
            <h2 className={styles.s34SmallTitle}>Glazes and Tools</h2>
            <TechList listClass={styles.s34Tech} itemClass={styles.s34TechItem} />
          </div>
          <div className={styles.s34FootPanel}>
            <h2 className={styles.s34SmallTitle}>Marginalia</h2>
            <BlogList listClass={styles.s34Blog} linkClass={styles.s34BlogLink} />
          </div>
        </section>
        <div className={styles.s34TileStrip} aria-hidden="true" />
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={34} />
    </>
  );
}
