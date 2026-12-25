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
import styles from "../../styles/BatchB.module.css";

type Product = (typeof PRODUCTS)[number];

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

const keywords = LANDING.KEYWORDS.filter((keyword) =>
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

function pretty(name: string) {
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

function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function thumbnail(product: Product): string | null {
  return "THUMBNAIL" in product.LINKS && product.LINKS.THUMBNAIL
    ? product.LINKS.THUMBNAIL
    : null;
}

function PosterHead({
  styleNumber,
  styleName,
  fonts,
}: {
  styleNumber: number;
  styleName: string;
  fonts: string;
}) {
  return (
    <Head>
      <title>{`${LANDING.NAME} - Poster Style ${styleNumber}: ${styleName}`}</title>
      <meta name="description" content={LANDING.META_DESCRIPTION} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href={fonts} rel="stylesheet" />
    </Head>
  );
}

function ContactNav({ className }: { className: string }) {
  return (
    <nav className={className} aria-label="Contact links">
      {contactLinks.map(([label, href]) => (
        <a key={label} href={href}>
          {label}
        </a>
      ))}
    </nav>
  );
}

function ProductLinks({
  product,
  className,
}: {
  product: Product;
  className: string;
}) {
  return (
    <p className={className}>
      {product.LINKS.LINK ? <a href={product.LINKS.LINK}>Live</a> : null}
      {product.LINKS.CODE ? <a href={product.LINKS.CODE}>Code</a> : null}
      {product.LINKS.VIDEO ? <a href={product.LINKS.VIDEO}>Video</a> : null}
    </p>
  );
}

function StackList({ items, className }: { items: string[]; className: string }) {
  return (
    <ul className={className} aria-label="Project stack">
      {items.map((item) => (
        <li key={item}>{pretty(item)}</li>
      ))}
    </ul>
  );
}

function AboutText({ className }: { className: string }) {
  return (
    <div className={className}>
      {paragraphs(ABOUT.CONTENT1).map((paragraph) => (
        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
      ))}
      {paragraphs(ABOUT.CONTENT3).map((paragraph) => (
        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
      ))}
    </div>
  );
}

function TechList({ className }: { className: string }) {
  return (
    <ul className={className} aria-label="Technology stack">
      {TECHSTACK.ICONS.map((icon) => (
        <li key={icon}>{pretty(icon)}</li>
      ))}
    </ul>
  );
}

function BlogList({ className }: { className: string }) {
  return (
    <ul className={className} aria-label="Writing">
      {BLOGPOSTS.map((post) => (
        <li key={post.LINK}>
          <a href={post.LINK}>{post.TITLE}</a>
        </li>
      ))}
    </ul>
  );
}

const introLine = `${LANDING.CONTENT} ${keywords.slice(0, 6).join(", ")}.`;
const introLineLong = `${LANDING.CONTENT} ${keywords.join(", ")}.`;

/* ------------------------------------------------------------------ */
/* 11 - Vintage editorial halftone                                     */
/* ------------------------------------------------------------------ */

export function Style11() {
  const inset = PRODUCTS.find((product) => thumbnail(product));
  return (
    <>
      <PosterHead
        styleNumber={11}
        styleName="Vintage Editorial Halftone"
        fonts="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500;1,700&family=Fraunces:opsz,wght@9..144,700;9..144,900&family=IBM+Plex+Mono:wght@400;600&display=swap"
      />
      <main className={styles.s11}>
        <p className={styles.s11Dots} aria-hidden="true">
          ADELE
        </p>
        <header className={styles.s11Masthead}>
          <p className={styles.s11Kicker}>Vol. I - The Portfolio Gazette - Est. Bloomington</p>
          <h1>{LANDING.NAME}</h1>
          <p className={styles.s11Role}>{LANDING.ROLE}</p>
          <div className={styles.s11Rule} aria-hidden="true" />
          <p className={styles.s11Couplet}>
            {introLine}
            <br />
            <em>Set in type, printed in dots, shipped to production.</em>
          </p>
          <ContactNav className={styles.s11Contact} />
        </header>

        {inset ? (
          <figure className={styles.s11Inset}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumbnail(inset) || ""} alt={`${inset.TITLE} thumbnail`} />
            <figcaption>
              Fig. 1 - {inset.TITLE}, an original plate from the workshop.
            </figcaption>
          </figure>
        ) : null}

        <section className={styles.s11Section} aria-label="Selected works">
          <h2>Selected Works</h2>
          {PRODUCTS.map((product, index) => {
            const thumb = thumbnail(product);
            return (
              <article key={product.TITLE} className={styles.s11Article}>
                <p className={styles.s11Number}>No. {index + 1}</p>
                <h3>{product.TITLE}</h3>
                {thumb ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className={styles.s11Thumb}
                    src={thumb}
                    alt={`${product.TITLE} thumbnail`}
                  />
                ) : null}
                {product.CONTENT.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
                <StackList items={product.STACK} className={styles.s11Stack} />
                <ProductLinks product={product} className={styles.s11Links} />
              </article>
            );
          })}
        </section>

        <section className={styles.s11Section} aria-label="About">
          <h2>About the Author</h2>
          <AboutText className={styles.s11About} />
          <p className={styles.s11Edu}>
            {EDUCATION.TITLE} - {EDUCATION.DEGREE}
          </p>
        </section>

        <section className={styles.s11Section} aria-label="Tools and writing">
          <h2>Tools of the Trade</h2>
          <TechList className={styles.s11Tech} />
          <h2>From the Press</h2>
          <BlogList className={styles.s11Blog} />
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={11} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 12 - Ethereal night glow                                            */
/* ------------------------------------------------------------------ */

export function Style12() {
  return (
    <>
      <PosterHead
        styleNumber={12}
        styleName="Ethereal Night Glow"
        fonts="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=IBM+Plex+Mono:wght@400;500&family=Space+Grotesk:wght@300;400;500&display=swap"
      />
      <main className={styles.s12}>
        <div className={styles.s12Orb} aria-hidden="true" />
        <div className={styles.s12Halo} aria-hidden="true" />
        <header className={styles.s12Header}>
          <p className={styles.s12Kicker}>somewhere past midnight</p>
          <h1>{LANDING.NAME}</h1>
          <p className={styles.s12Role}>{LANDING.ROLE}</p>
          <p className={styles.s12Intro}>{introLine}</p>
          <ContactNav className={styles.s12Contact} />
        </header>

        <section className={styles.s12Section} aria-label="Projects">
          <h2>things that glow</h2>
          <div className={styles.s12Grid}>
            {PRODUCTS.map((product) => {
              const thumb = thumbnail(product);
              return (
                <article key={product.TITLE} className={styles.s12Panel}>
                  {thumb ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className={styles.s12Thumb}
                      src={thumb}
                      alt={`${product.TITLE} thumbnail`}
                    />
                  ) : null}
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                  <StackList items={product.STACK} className={styles.s12Stack} />
                  <ProductLinks product={product} className={styles.s12Links} />
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.s12Section} aria-label="About">
          <h2>about, quietly</h2>
          <AboutText className={styles.s12About} />
          <p className={styles.s12Edu}>
            {EDUCATION.TITLE} - {EDUCATION.DEGREE}
          </p>
        </section>

        <section className={styles.s12Section} aria-label="Tools and writing">
          <h2>constellation of tools</h2>
          <TechList className={styles.s12Tech} />
          <h2>writing</h2>
          <BlogList className={styles.s12Blog} />
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={12} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 13 - Tech spec                                                      */
/* ------------------------------------------------------------------ */

const specEdges = [
  "SPEC SHEET",
  "REV 2026",
  "FULL STACK",
  "FINTECH / AI",
  "TYPE-SAFE",
  "PRODUCTION",
  "NO. AB-2026",
  "TOLERANCE ZERO",
];

export function Style13() {
  return (
    <>
      <PosterHead
        styleNumber={13}
        styleName="Tech Spec"
        fonts="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@500;700;900&family=IBM+Plex+Mono:wght@400;600;700&display=swap"
      />
      <main className={styles.s13}>
        <div className={styles.s13EdgeTop} aria-hidden="true">
          {specEdges.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <header className={styles.s13Header}>
          <p className={styles.s13Code}>AB-2026</p>
          <h1>
            <span>ADELE</span>
            <span>BEITVASHAHI</span>
          </h1>
          <div className={styles.s13Bar} aria-hidden="true" />
          <p className={styles.s13Role}>
            {LANDING.ROLE} / UNIT 01 / {EDUCATION.DEGREE}
          </p>
          <p className={styles.s13Intro}>{introLineLong}</p>
          <ContactNav className={styles.s13Contact} />
          <div className={styles.s13Dots} aria-hidden="true" />
          <div className={styles.s13Triangle} aria-hidden="true" />
        </header>

        <section className={styles.s13Section} aria-label="Project specifications">
          <h2>01 / Project Specifications</h2>
          {PRODUCTS.map((product, index) => {
            const thumb = thumbnail(product);
            return (
              <article key={product.TITLE} className={styles.s13Row}>
                <p className={styles.s13Index}>
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className={styles.s13RowBody}>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                  <StackList items={product.STACK} className={styles.s13Stack} />
                  <ProductLinks product={product} className={styles.s13Links} />
                </div>
                {thumb ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className={styles.s13Thumb}
                    src={thumb}
                    alt={`${product.TITLE} thumbnail`}
                  />
                ) : (
                  <div className={styles.s13NoThumb} aria-hidden="true">
                    N/A
                  </div>
                )}
              </article>
            );
          })}
        </section>

        <section className={styles.s13Section} aria-label="About">
          <h2>02 / Operator Notes</h2>
          <AboutText className={styles.s13About} />
          <p className={styles.s13Edu}>
            EDUCATION: {EDUCATION.TITLE} - {EDUCATION.DEGREE}
          </p>
        </section>

        <section className={styles.s13Section} aria-label="Tools and writing">
          <h2>03 / Approved Materials</h2>
          <TechList className={styles.s13Tech} />
          <h2>04 / Documentation</h2>
          <BlogList className={styles.s13Blog} />
        </section>
        <div className={styles.s13EdgeBottom} aria-hidden="true">
          {specEdges.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={13} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 14 - Bitmap editorial                                               */
/* ------------------------------------------------------------------ */

export function Style14() {
  return (
    <>
      <PosterHead
        styleNumber={14}
        styleName="Bitmap Editorial"
        fonts="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,900&family=IBM+Plex+Mono:wght@400;600&family=Space+Grotesk:wght@400;700&display=swap"
      />
      <main className={styles.s14}>
        <header className={styles.s14Header}>
          <p className={styles.s14Note}>1-bit edition - do not fold</p>
          <h1>{LANDING.NAME}</h1>
          <p className={styles.s14Role}>{LANDING.ROLE} (dithered)</p>
          <p className={styles.s14Intro}>{introLine}</p>
          <ContactNav className={styles.s14Contact} />
          <p className={styles.s14NoteAlt} aria-hidden="true">
            ░▒▓█ printed at 72dpi, worn with love █▓▒░
          </p>
        </header>

        <section className={styles.s14Section} aria-label="Projects">
          <h2>Projects, bit by bit</h2>
          <div className={styles.s14Grid}>
            {PRODUCTS.map((product, index) => {
              const thumb = thumbnail(product);
              return (
                <article key={product.TITLE} className={styles.s14Card}>
                  <p className={styles.s14CardNote}>
                    file_{String(index + 1).padStart(2, "0")}.bmp
                  </p>
                  {thumb ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className={styles.s14Thumb}
                      src={thumb}
                      alt={`${product.TITLE} thumbnail`}
                    />
                  ) : (
                    <div className={styles.s14Dither} aria-hidden="true" />
                  )}
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                  <StackList items={product.STACK} className={styles.s14Stack} />
                  <ProductLinks product={product} className={styles.s14Links} />
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.s14Section} aria-label="About">
          <h2>About (recovered from disk)</h2>
          <AboutText className={styles.s14About} />
          <p className={styles.s14Edu}>
            {EDUCATION.TITLE} - {EDUCATION.DEGREE}
          </p>
        </section>

        <section className={styles.s14Section} aria-label="Tools and writing">
          <h2>Installed fonts and tools</h2>
          <TechList className={styles.s14Tech} />
          <h2>Readme files</h2>
          <BlogList className={styles.s14Blog} />
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={14} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 15 - Duotone anime                                                  */
/* ------------------------------------------------------------------ */

export function Style15() {
  return (
    <>
      <PosterHead
        styleNumber={15}
        styleName="Duotone Anime"
        fonts="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@500;700;900&family=IBM+Plex+Mono:wght@400;700&display=swap"
      />
      <main className={styles.s15}>
        <div className={styles.s15Speed} aria-hidden="true" />
        <header className={styles.s15Header}>
          <p className={styles.s15Glyph} aria-hidden="true">
            A
          </p>
          <p className={styles.s15Kicker}>Episode 01 - The Engineer Arrives</p>
          <h1>
            <span>ADELE</span>
            <span>BEITVASHAHI</span>
          </h1>
          <p className={styles.s15Role}>{LANDING.ROLE}</p>
          <p className={styles.s15Intro}>{introLine}</p>
          <ContactNav className={styles.s15Contact} />
        </header>

        <section className={styles.s15Section} aria-label="Projects">
          <h2>Battle Record</h2>
          {PRODUCTS.map((product, index) => {
            const thumb = thumbnail(product);
            return (
              <article key={product.TITLE} className={styles.s15Card}>
                <p className={styles.s15CardIndex}>
                  EP.{String(index + 1).padStart(2, "0")}
                </p>
                {thumb ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className={styles.s15Thumb}
                    src={thumb}
                    alt={`${product.TITLE} thumbnail`}
                  />
                ) : null}
                <div className={styles.s15CardBody}>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                  <StackList items={product.STACK} className={styles.s15Stack} />
                  <ProductLinks product={product} className={styles.s15Links} />
                </div>
              </article>
            );
          })}
        </section>

        <section className={styles.s15Section} aria-label="About">
          <h2>Character Profile</h2>
          <AboutText className={styles.s15About} />
          <p className={styles.s15Edu}>
            {EDUCATION.TITLE} - {EDUCATION.DEGREE}
          </p>
        </section>

        <section className={styles.s15Section} aria-label="Tools and writing">
          <h2>Arsenal</h2>
          <TechList className={styles.s15Tech} />
          <h2>Side Stories</h2>
          <BlogList className={styles.s15Blog} />
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={15} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 16 - Torn paper portrait                                            */
/* ------------------------------------------------------------------ */

export function Style16() {
  const portrait = PRODUCTS.find((product) => thumbnail(product));
  return (
    <>
      <PosterHead
        styleNumber={16}
        styleName="Torn Paper Portrait"
        fonts="https://fonts.googleapis.com/css2?family=Archivo:wght@500;800;900&family=Cormorant+Garamond:ital,wght@0,600;1,600&family=IBM+Plex+Mono:wght@400;600&display=swap"
      />
      <main className={styles.s16}>
        <header className={styles.s16Header}>
          <div className={styles.s16StripTop} aria-hidden="true" />
          <p className={styles.s16Kicker}>torn from the wall, kept anyway</p>
          <h1>{LANDING.NAME}</h1>
          <p className={styles.s16Role}>{LANDING.ROLE}</p>
          <p className={styles.s16Intro}>{introLine}</p>
          <ContactNav className={styles.s16Contact} />
          {portrait ? (
            <figure className={styles.s16Portrait}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={thumbnail(portrait) || ""}
                alt={`${portrait.TITLE} thumbnail`}
              />
              <figcaption>{portrait.TITLE}, pasted back together</figcaption>
            </figure>
          ) : null}
        </header>

        <section className={styles.s16Section} aria-label="Projects">
          <h2>Scraps That Shipped</h2>
          {PRODUCTS.map((product) => {
            const thumb = thumbnail(product);
            return (
              <article key={product.TITLE} className={styles.s16Scrap}>
                <h3>{product.TITLE}</h3>
                {thumb ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className={styles.s16Thumb}
                    src={thumb}
                    alt={`${product.TITLE} thumbnail`}
                  />
                ) : null}
                {product.CONTENT.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
                <StackList items={product.STACK} className={styles.s16Stack} />
                <ProductLinks product={product} className={styles.s16Links} />
              </article>
            );
          })}
        </section>

        <section className={styles.s16Section} aria-label="About">
          <h2>The Rest of the Page</h2>
          <div className={styles.s16AboutWrap}>
            <AboutText className={styles.s16About} />
            <p className={styles.s16Edu}>
              {EDUCATION.TITLE} - {EDUCATION.DEGREE}
            </p>
          </div>
        </section>

        <section className={styles.s16Section} aria-label="Tools and writing">
          <h2>Tools, Taped On</h2>
          <TechList className={styles.s16Tech} />
          <h2>Loose Leaves</h2>
          <BlogList className={styles.s16Blog} />
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={16} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 17 - Editorial brutalism                                            */
/* ------------------------------------------------------------------ */

export function Style17() {
  return (
    <>
      <PosterHead
        styleNumber={17}
        styleName="Editorial Brutalism"
        fonts="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@500;700;900&family=IBM+Plex+Mono:wght@400;700&display=swap"
      />
      <main className={styles.s17}>
        <header className={styles.s17Header}>
          <div className={styles.s17TileDark}>
            <p className={styles.s17Kicker}>Portfolio / No decoration</p>
            <h1>
              <span>ADELE</span>
              <span>BEITVA</span>
              <span>SHAHI</span>
            </h1>
          </div>
          <div className={styles.s17TileAccent}>
            <p className={styles.s17Role}>{LANDING.ROLE}</p>
            <p className={styles.s17Intro}>{introLineLong}</p>
            <ContactNav className={styles.s17Contact} />
          </div>
        </header>

        <section className={styles.s17Section} aria-label="Projects">
          <h2>Work</h2>
          <div className={styles.s17Grid}>
            {PRODUCTS.map((product, index) => {
              const thumb = thumbnail(product);
              return (
                <article key={product.TITLE} className={styles.s17Tile}>
                  <p className={styles.s17TileIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  {thumb ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className={styles.s17Thumb}
                      src={thumb}
                      alt={`${product.TITLE} thumbnail`}
                    />
                  ) : null}
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                  <StackList items={product.STACK} className={styles.s17Stack} />
                  <ProductLinks product={product} className={styles.s17Links} />
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.s17Section} aria-label="About">
          <h2>About</h2>
          <div className={styles.s17AboutGrid}>
            <AboutText className={styles.s17About} />
            <p className={styles.s17Edu}>
              {EDUCATION.TITLE}
              <br />
              {EDUCATION.DEGREE}
            </p>
          </div>
        </section>

        <section className={styles.s17Section} aria-label="Tools and writing">
          <h2>Stack</h2>
          <TechList className={styles.s17Tech} />
          <h2>Writing</h2>
          <BlogList className={styles.s17Blog} />
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={17} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 18 - Line and spectrum                                              */
/* ------------------------------------------------------------------ */

const spectrumSteps = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

function SpectrumBar({ className }: { className: string }) {
  return (
    <div className={className} aria-hidden="true">
      {spectrumSteps.map((step) => (
        <span key={step} />
      ))}
    </div>
  );
}

export function Style18() {
  return (
    <>
      <PosterHead
        styleNumber={18}
        styleName="Line and Spectrum"
        fonts="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;700&family=Space+Grotesk:wght@300;400;600&display=swap"
      />
      <main className={styles.s18}>
        <header className={styles.s18Header}>
          <svg
            className={styles.s18Wire}
            viewBox="0 0 400 300"
            role="img"
            aria-label="Wireframe construction drawing"
          >
            <circle cx="200" cy="150" r="120" fill="none" stroke="currentColor" />
            <circle cx="200" cy="150" r="70" fill="none" stroke="currentColor" />
            <rect x="80" y="30" width="240" height="240" fill="none" stroke="currentColor" />
            <line x1="0" y1="150" x2="400" y2="150" stroke="currentColor" />
            <line x1="200" y1="0" x2="200" y2="300" stroke="currentColor" />
            <line x1="80" y1="30" x2="320" y2="270" stroke="currentColor" />
            <line x1="320" y1="30" x2="80" y2="270" stroke="currentColor" />
            <circle cx="200" cy="150" r="4" fill="currentColor" />
          </svg>
          <p className={styles.s18Kicker}>Fig. 18 - Constructed object, scale 1:1</p>
          <h1>{LANDING.NAME}</h1>
          <SpectrumBar className={styles.s18Spectrum} />
          <p className={styles.s18Role}>{LANDING.ROLE}</p>
          <p className={styles.s18Intro}>{introLine}</p>
          <ContactNav className={styles.s18Contact} />
        </header>

        <section className={styles.s18Section} aria-label="Projects">
          <h2>Components</h2>
          {PRODUCTS.map((product, index) => {
            const thumb = thumbnail(product);
            return (
              <article key={product.TITLE} className={styles.s18Row}>
                <p className={styles.s18Index}>
                  C{String(index + 1).padStart(2, "0")}
                </p>
                <div className={styles.s18RowBody}>
                  <h3>{product.TITLE}</h3>
                  <SpectrumBar className={styles.s18SpectrumSmall} />
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                  <StackList items={product.STACK} className={styles.s18Stack} />
                  <ProductLinks product={product} className={styles.s18Links} />
                </div>
                {thumb ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className={styles.s18Thumb}
                    src={thumb}
                    alt={`${product.TITLE} thumbnail`}
                  />
                ) : (
                  <svg
                    className={styles.s18WireSmall}
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                  >
                    <rect x="5" y="5" width="90" height="90" fill="none" stroke="currentColor" />
                    <line x1="5" y1="5" x2="95" y2="95" stroke="currentColor" />
                    <line x1="95" y1="5" x2="5" y2="95" stroke="currentColor" />
                    <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" />
                  </svg>
                )}
              </article>
            );
          })}
        </section>

        <section className={styles.s18Section} aria-label="About">
          <h2>Specification of the Maker</h2>
          <AboutText className={styles.s18About} />
          <p className={styles.s18Edu}>
            {EDUCATION.TITLE} - {EDUCATION.DEGREE}
          </p>
        </section>

        <section className={styles.s18Section} aria-label="Tools and writing">
          <h2>Materials Index</h2>
          <TechList className={styles.s18Tech} />
          <h2>Annotations</h2>
          <BlogList className={styles.s18Blog} />
          <SpectrumBar className={styles.s18Spectrum} />
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={18} />
    </>
  );
}
