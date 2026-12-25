import Head from "next/head";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../data/portfolio.data";
import { StylePager, FavoritesFooter } from "./StylePager";
import styles from "../../styles/BatchC.module.css";

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

const keywords = LANDING.KEYWORDS.slice(0, 10);

function pretty(name: string) {
  const map: Record<string, string> = {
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
  return map[name] || name.replace(/^\w/, (c) => c.toUpperCase());
}

function PosterHead({
  n,
  name,
  fonts,
}: {
  n: number;
  name: string;
  fonts: string;
}) {
  return (
    <Head>
      <title>{`${LANDING.NAME} — Poster Style ${n}: ${name}`}</title>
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

function Contacts() {
  return (
    <nav className={styles.contactNav} aria-label="Contact links">
      {contactLinks.map(([label, href]) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer">
          {label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </nav>
  );
}

type Product = (typeof PRODUCTS)[number];

function ProductLinks({ product }: { product: Product }) {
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

function Thumb({ product }: { product: Product }) {
  if ("THUMBNAIL" in product.LINKS && product.LINKS.THUMBNAIL) {
    return (
      <img
        className={styles.thumbImg}
        src={product.LINKS.THUMBNAIL}
        alt={`${product.TITLE} preview`}
        loading="lazy"
      />
    );
  }
  return (
    <div className={styles.thumbFallback} aria-hidden="true">
      <span>{product.TITLE}</span>
    </div>
  );
}

function StackTags({ product }: { product: Product }) {
  return (
    <ul
      className={styles.stackTags}
      aria-label={`${product.TITLE} technology stack`}>
      {product.STACK.map((tech) => (
        <li key={tech}>{pretty(tech)}</li>
      ))}
    </ul>
  );
}

function AboutParas() {
  const paras = [
    ...ABOUT.CONTENT1.split("\n\n"),
    ...ABOUT.CONTENT3.split("\n\n"),
  ];
  return (
    <div className={styles.aboutParas}>
      {paras.map((p) => (
        <p key={p.slice(0, 48)}>{p}</p>
      ))}
    </div>
  );
}

function EducationBlock() {
  return (
    <div className={styles.eduBlock}>
      <span>Education</span>
      <strong>{EDUCATION.TITLE}</strong>
      <p>{EDUCATION.DEGREE}</p>
    </div>
  );
}

function TechList() {
  return (
    <ul className={styles.techList} aria-label="Technology stack">
      {TECHSTACK.ICONS.map((tech) => (
        <li key={tech}>{pretty(tech)}</li>
      ))}
    </ul>
  );
}

function BlogLinks() {
  return (
    <div className={styles.blogLinks}>
      <span>Writing / notes</span>
      {BLOGPOSTS.map((post) => (
        <a key={post.LINK} href={post.LINK} target="_blank" rel="noreferrer">
          {post.TITLE} ↗
        </a>
      ))}
    </div>
  );
}

function Intro({ className }: { className: string }) {
  return (
    <p className={className}>
      {LANDING.CONTENT} {keywords.slice(0, 6).join(", ")}, and{" "}
      {keywords[6]}.
    </p>
  );
}

/* 19 — Visible grid */
export function Style19() {
  return (
    <>
      <PosterHead
        n={19}
        name="Visible Grid"
        fonts="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
      />
      <main className={`${styles.root} ${styles.s19}`}>
        <header className={styles.s19Hero}>
          <div className={styles.s19Meta}>
            <span>Grid / 12 col</span>
            <span>Module 96px</span>
            <span>Style 19</span>
            <span>{LANDING.ROLE}</span>
          </div>
          <p className={styles.s19Role}>{LANDING.ROLE} — portfolio</p>
          <h1 className={styles.s19Name} aria-label={LANDING.NAME}>
            <span>Adele</span>
            <span>Beitvashahi</span>
          </h1>
          <div className={styles.s19HeroFoot}>
            <Intro className={styles.s19Intro} />
            <Contacts />
          </div>
          <p className={styles.s19Keywords}>{keywords.join(" · ")}</p>
        </header>

        <section className={styles.s19Section} aria-labelledby="s19-work">
          <div className={styles.s19SecHead}>
            <span>A</span>
            <h2 id="s19-work">Work, placed on the grid</h2>
            <span>{PRODUCTS.length} items</span>
          </div>
          <div className={styles.s19Projects}>
            {PRODUCTS.map((product, i) => (
              <article className={styles.s19Project} key={product.TITLE}>
                <span className={styles.s19ProjNum}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Thumb product={product} />
                <div className={styles.s19ProjBody}>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                  <StackTags product={product} />
                  <ProductLinks product={product} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.s19Section} aria-labelledby="s19-about">
          <div className={styles.s19SecHead}>
            <span>B</span>
            <h2 id="s19-about">About</h2>
            <span>Notes</span>
          </div>
          <div className={styles.s19AboutGrid}>
            <AboutParas />
            <EducationBlock />
          </div>
        </section>

        <section className={styles.s19Section} aria-labelledby="s19-stack">
          <div className={styles.s19SecHead}>
            <span>C</span>
            <h2 id="s19-stack">Stack</h2>
            <span>{TECHSTACK.ICONS.length} cells</span>
          </div>
          <TechList />
        </section>

        <footer className={styles.s19Footer}>
          <BlogLinks />
          <Contacts />
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={19} />
    </>
  );
}

/* 20 — Photo doodle / second world */
export function Style20() {
  return (
    <>
      <PosterHead
        n={20}
        name="Photo Doodle"
        fonts="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Fraunces:opsz,wght@9..144,600;9..144,900&family=Space+Grotesk:wght@400;500;700&display=swap"
      />
      <main className={`${styles.root} ${styles.s20}`}>
        <header className={styles.s20Hero}>
          <svg
            className={styles.s20Doodle}
            viewBox="0 0 320 220"
            role="img"
            aria-label="A small drawn figure climbing onto the project panels">
            <circle cx="70" cy="52" r="16" />
            <path d="M70 68 L64 112 L38 150 M64 112 L96 138 L128 132 M66 84 L104 66 L138 78" />
            <path d="M138 78 l22 -6 l-8 20" />
            <path d="M20 196 C90 176 190 204 300 184" />
            <path d="M210 40 q14 -18 30 -4 q18 -12 26 8" />
            <circle cx="262" cy="96" r="4" />
            <path d="M150 170 l26 -34 M176 136 l-4 16 M176 136 l-16 2" />
          </svg>
          <p className={styles.s20Role}>
            {LANDING.ROLE} <span aria-hidden="true">✎</span> second world
            edition
          </p>
          <h1 className={styles.s20Name} aria-label={LANDING.NAME}>
            <span>Adele</span>
            <span>Beitvashahi</span>
          </h1>
          <Intro className={styles.s20Intro} />
          <p className={styles.s20Note}>
            psst — everything below is real, shipped, and clickable. I drew
            the little guy myself.
          </p>
          <Contacts />
          <p className={styles.s20Keywords}>{keywords.join(" ✱ ")}</p>
        </header>

        <section className={styles.s20Section} aria-labelledby="s20-work">
          <h2 id="s20-work">
            Things I made <span className={styles.s20Arrow}>↴ start here</span>
          </h2>
          <div className={styles.s20Projects}>
            {PRODUCTS.map((product, i) => (
              <article className={styles.s20Project} key={product.TITLE}>
                <span className={styles.s20Tape} aria-hidden="true" />
                <span className={styles.s20ProjNum}>
                  no. {i + 1}
                  {i === 0 ? " — jam with friends!" : ""}
                  {i === 3 ? " — no hallucinations, promise" : ""}
                </span>
                <Thumb product={product} />
                <div className={styles.s20ProjBody}>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                  <StackTags product={product} />
                  <ProductLinks product={product} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.s20Section} aria-labelledby="s20-about">
          <h2 id="s20-about">About, in the margins</h2>
          <div className={styles.s20About}>
            <AboutParas />
            <div>
              <EducationBlock />
              <p className={styles.s20Note}>
                ← the degree is real too, even if the doodles are not.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.s20Section} aria-labelledby="s20-stack">
          <h2 id="s20-stack">Sticker sheet / stack</h2>
          <TechList />
        </section>

        <footer className={styles.s20Footer}>
          <BlogLinks />
          <p className={styles.s20Note}>thanks for visiting my paper world!</p>
          <Contacts />
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={20} />
    </>
  );
}

/* 21 — Grainy gradient */
export function Style21() {
  return (
    <>
      <PosterHead
        n={21}
        name="Grainy Gradient"
        fonts="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;1,9..144,300;1,9..144,500&display=swap"
      />
      <main className={`${styles.root} ${styles.s21}`}>
        <header className={styles.s21Hero}>
          <div className={styles.s21Horizon} aria-hidden="true" />
          <p className={styles.s21Role}>{LANDING.ROLE}</p>
          <h1 className={styles.s21Name} aria-label={LANDING.NAME}>
            <span>Adele</span>
            <span>
              <em>Beitvashahi</em>
            </span>
          </h1>
          <Intro className={styles.s21Intro} />
          <Contacts />
          <dl className={styles.s21Facts}>
            <div>
              <dt>Practice</dt>
              <dd>{keywords.slice(0, 4).join(", ")}</dd>
            </div>
            <div>
              <dt>Work</dt>
              <dd>{PRODUCTS.length} products, below</dd>
            </div>
            <div>
              <dt>School</dt>
              <dd>{EDUCATION.TITLE}</dd>
            </div>
          </dl>
        </header>

        <section className={styles.s21Section} aria-labelledby="s21-work">
          <h2 id="s21-work">Selected work</h2>
          <div className={styles.s21Projects}>
            {PRODUCTS.map((product, i) => (
              <article className={styles.s21Project} key={product.TITLE}>
                <span className={styles.s21ProjNum}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Thumb product={product} />
                <div>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                  <StackTags product={product} />
                  <ProductLinks product={product} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.s21Section} aria-labelledby="s21-about">
          <h2 id="s21-about">About</h2>
          <div className={styles.s21About}>
            <AboutParas />
            <EducationBlock />
          </div>
        </section>

        <section className={styles.s21Section} aria-labelledby="s21-stack">
          <h2 id="s21-stack">Tools, quietly</h2>
          <TechList />
        </section>

        <footer className={styles.s21Footer}>
          <BlogLinks />
          <Contacts />
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={21} />
    </>
  );
}

/* 22 — Experimental poster */
export function Style22() {
  const heroProduct = PRODUCTS[0];
  return (
    <>
      <PosterHead
        n={22}
        name="Experimental Poster"
        fonts="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;700&display=swap"
      />
      <main className={`${styles.root} ${styles.s22}`}>
        <header className={styles.s22Hero}>
          <p className={styles.s22Feeling}>
            software, held up to the light until it confesses.
          </p>
          <div className={styles.s22Cut} aria-hidden="true">
            {"THUMBNAIL" in heroProduct.LINKS && heroProduct.LINKS.THUMBNAIL ? (
              <img src={heroProduct.LINKS.THUMBNAIL} alt="" />
            ) : null}
            <span />
            <i />
          </div>
          <p className={styles.s22Role}>
            {LANDING.ROLE} / poster 22 / no decoration without evidence
          </p>
          <h1 className={styles.s22Name} aria-label={LANDING.NAME}>
            <span>ADELE</span>
            <span>BEITVASHAHI</span>
          </h1>
          <Intro className={styles.s22Intro} />
          <Contacts />
          <p className={styles.s22Credits}>
            {keywords.map((k) => (
              <span key={k}>{k}</span>
            ))}
          </p>
        </header>

        <section className={styles.s22Section} aria-labelledby="s22-work">
          <h2 id="s22-work">Evidence / work</h2>
          <div className={styles.s22Projects}>
            {PRODUCTS.map((product, i) => (
              <article className={styles.s22Project} key={product.TITLE}>
                <span className={styles.s22ProjNum}>
                  {String(i + 1).padStart(2, "0")} —
                </span>
                <Thumb product={product} />
                <div className={styles.s22ProjBody}>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                  <StackTags product={product} />
                  <ProductLinks product={product} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.s22Section} aria-labelledby="s22-about">
          <h2 id="s22-about">Statement</h2>
          <div className={styles.s22About}>
            <AboutParas />
            <EducationBlock />
          </div>
        </section>

        <section className={styles.s22Section} aria-labelledby="s22-stack">
          <h2 id="s22-stack">Materials</h2>
          <TechList />
        </section>

        <footer className={styles.s22Footer}>
          <BlogLinks />
          <p className={styles.s22Credits}>
            <span>set in Space Grotesk</span>
            <span>printed on screen</span>
            <span>trim: none</span>
          </p>
          <Contacts />
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={22} />
    </>
  );
}

/* 23 — Spectrum gradient */
export function Style23() {
  return (
    <>
      <PosterHead
        n={23}
        name="Spectrum Gradient"
        fonts="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
      />
      <main className={`${styles.root} ${styles.s23}`}>
        <header className={styles.s23Hero}>
          <div className={styles.s23Spectrum} aria-hidden="true" />
          <p className={styles.s23Role}>
            {LANDING.ROLE} — style 23 / spectrum, contained
          </p>
          <h1 className={styles.s23Name} aria-label={LANDING.NAME}>
            <span>Adele</span>
            <span>Beitvashahi</span>
          </h1>
          <div className={styles.s23Dense}>
            <Intro className={styles.s23Intro} />
            <p>
              {keywords.join(" · ")}. {PRODUCTS.length} products below.{" "}
              {EDUCATION.DEGREE}, {EDUCATION.TITLE}. Stack of{" "}
              {TECHSTACK.ICONS.length} tools, listed in full. Writing linked
              at the foot of the page.
            </p>
            <Contacts />
          </div>
        </header>

        <section className={styles.s23Section} aria-labelledby="s23-work">
          <h2 id="s23-work">Work</h2>
          <div className={styles.s23Projects}>
            {PRODUCTS.map((product, i) => (
              <article className={styles.s23Project} key={product.TITLE}>
                <span className={styles.s23ProjNum}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Thumb product={product} />
                <div>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                  <StackTags product={product} />
                  <ProductLinks product={product} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.s23Section} aria-labelledby="s23-about">
          <h2 id="s23-about">About</h2>
          <div className={styles.s23About}>
            <AboutParas />
            <EducationBlock />
          </div>
        </section>

        <section className={styles.s23Section} aria-labelledby="s23-stack">
          <h2 id="s23-stack">Stack</h2>
          <TechList />
        </section>

        <footer className={styles.s23Footer}>
          <BlogLinks />
          <Contacts />
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={23} />
    </>
  );
}

/* 24 — Brutalist typography */
export function Style24() {
  return (
    <>
      <PosterHead
        n={24}
        name="Brutalist Typography"
        fonts="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;600;800&family=IBM+Plex+Mono:wght@400;600;700&display=swap"
      />
      <main className={`${styles.root} ${styles.s24}`}>
        <header className={styles.s24Hero}>
          <div className={styles.s24MonoCell}>
            <span>SERIES 24 / 34</span>
            <span aria-hidden="true">+ + +</span>
            <span>{LANDING.ROLE.toUpperCase()}</span>
            <span aria-hidden="true">▚ ▞</span>
          </div>
          <h1 className={styles.s24Name} aria-label={LANDING.NAME}>
            <span>ADELE</span>
            <span>BEITVA-</span>
            <span>SHAHI</span>
          </h1>
          <p className={styles.s24Role}>{LANDING.ROLE}. No small print.</p>
          <Intro className={styles.s24Intro} />
          <Contacts />
          <p className={styles.s24Keywords}>{keywords.join(" / ")}</p>
        </header>

        <section className={styles.s24Section} aria-labelledby="s24-work">
          <h2 id="s24-work">WORK</h2>
          <div className={styles.s24Projects}>
            {PRODUCTS.map((product, i) => (
              <article className={styles.s24Project} key={product.TITLE}>
                <span className={styles.s24ProjNum}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Thumb product={product} />
                <div>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                  <StackTags product={product} />
                  <ProductLinks product={product} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.s24Section} aria-labelledby="s24-about">
          <h2 id="s24-about">ABOUT</h2>
          <div className={styles.s24About}>
            <AboutParas />
            <EducationBlock />
          </div>
        </section>

        <section className={styles.s24Section} aria-labelledby="s24-stack">
          <h2 id="s24-stack">STACK</h2>
          <TechList />
        </section>

        <footer className={styles.s24Footer}>
          <BlogLinks />
          <Contacts />
          <p className={styles.s24FootName} aria-hidden="true">
            ADELE BEITVASHAHI
          </p>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={24} />
    </>
  );
}

/* 25 — Fragmented photography */
export function Style25() {
  return (
    <>
      <PosterHead
        n={25}
        name="Fragmented Photography"
        fonts="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&display=swap"
      />
      <main className={`${styles.root} ${styles.s25}`}>
        <header className={styles.s25Hero}>
          <div className={styles.s25Fragments} aria-hidden="true">
            <span />
            <i />
            <b />
            <em />
          </div>
          <div className={styles.s25Label}>
            <p className={styles.s25Role}>
              {LANDING.ROLE} — gallery 25, daylight
            </p>
            <h1 className={styles.s25Name} aria-label={LANDING.NAME}>
              <span>Adele</span>
              <span>Beitvashahi</span>
            </h1>
            <Intro className={styles.s25Intro} />
            <p className={styles.s25Caption}>
              {keywords.slice(0, 8).join(", ")}. Medium: TypeScript, React,
              Node. Dimensions variable.
            </p>
            <Contacts />
          </div>
        </header>

        <section className={styles.s25Section} aria-labelledby="s25-work">
          <h2 id="s25-work">Works, in fragments</h2>
          <div className={styles.s25Projects}>
            {PRODUCTS.map((product, i) => (
              <article className={styles.s25Project} key={product.TITLE}>
                <div className={styles.s25ProjMedia}>
                  <Thumb product={product} />
                  <span aria-hidden="true" />
                  <i aria-hidden="true" />
                </div>
                <div className={styles.s25ProjLabel}>
                  <span>
                    {String(i + 1).padStart(2, "0")} / {PRODUCTS.length}
                  </span>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                  <StackTags product={product} />
                  <ProductLinks product={product} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.s25Section} aria-labelledby="s25-about">
          <h2 id="s25-about">Artist statement</h2>
          <div className={styles.s25About}>
            <AboutParas />
            <EducationBlock />
          </div>
        </section>

        <section className={styles.s25Section} aria-labelledby="s25-stack">
          <h2 id="s25-stack">Materials list</h2>
          <TechList />
        </section>

        <footer className={styles.s25Footer}>
          <BlogLinks />
          <Contacts />
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={25} />
    </>
  );
}

/* 26 — Industrial sci-fi */
export function Style26() {
  return (
    <>
      <PosterHead
        n={26}
        name="Industrial Sci-Fi"
        fonts="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap"
      />
      <main className={`${styles.root} ${styles.s26}`}>
        <header className={styles.s26Hero}>
          <div className={styles.s26TopBar}>
            <span>UNIT AB-26</span>
            <span aria-hidden="true">///</span>
            <span>{LANDING.ROLE.toUpperCase()}</span>
            <span>STATUS: OPERATIONAL</span>
          </div>
          <p className={styles.s26Code} aria-hidden="true">
            AB·26
          </p>
          <h1 className={styles.s26Name} aria-label={LANDING.NAME}>
            <span>Adele</span>
            <span>Beitvashahi</span>
          </h1>
          <p className={styles.s26Role}>{LANDING.ROLE} / human interface</p>
          <Intro className={styles.s26Intro} />
          <div className={styles.s26Orange}>
            <span>OPERATOR CONTACT</span>
            <Contacts />
          </div>
          <svg
            className={styles.s26Diagram}
            viewBox="0 0 360 140"
            role="img"
            aria-label="Thin line diagram of a machine with input, process and output stages">
            <rect x="10" y="40" width="80" height="60" />
            <rect x="140" y="20" width="80" height="100" />
            <circle cx="300" cy="70" r="38" />
            <path d="M90 70 H140 M220 70 H262 M180 20 V6 M40 40 V18 H180" />
            <path d="M160 95 h40 M160 80 h40 M160 65 h24" />
            <text x="18" y="126">INPUT</text>
            <text x="148" y="136">PROCESS</text>
            <text x="276" y="126">OUTPUT</text>
          </svg>
          <p className={styles.s26Keywords}>
            {keywords.map((k) => `[${k}]`).join(" ")}
          </p>
        </header>

        <section className={styles.s26Section} aria-labelledby="s26-work">
          <h2 id="s26-work">
            <span>01</span> Modules / work
          </h2>
          <div className={styles.s26Projects}>
            {PRODUCTS.map((product, i) => (
              <article className={styles.s26Project} key={product.TITLE}>
                <span className={styles.s26ProjNum}>
                  MOD-{String(i + 1).padStart(2, "0")}
                </span>
                <Thumb product={product} />
                <div>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                  <StackTags product={product} />
                  <ProductLinks product={product} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.s26Section} aria-labelledby="s26-about">
          <h2 id="s26-about">
            <span>02</span> Operator profile
          </h2>
          <div className={styles.s26About}>
            <AboutParas />
            <EducationBlock />
          </div>
        </section>

        <section className={styles.s26Section} aria-labelledby="s26-stack">
          <h2 id="s26-stack">
            <span>03</span> Installed components
          </h2>
          <TechList />
        </section>

        <footer className={styles.s26Footer}>
          <BlogLinks />
          <Contacts />
          <p aria-hidden="true">END OF TRANSMISSION /// AB-26</p>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={26} />
    </>
  );
}
