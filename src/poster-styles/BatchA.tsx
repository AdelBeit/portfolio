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
import styles from "../../styles/BatchA.module.css";

type Product = (typeof PRODUCTS)[number];

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

const keywords = LANDING.KEYWORDS.slice(0, 8).join(", ");

function pretty(name: string) {
  const map: Record<string, string> = {
    nextdotjs: "Next.js", nodedotjs: "Node.js", socketdotio: "Socket.IO",
    html5: "HTML5", css3: "CSS3", auth0: "Auth0", amazonaws: "AWS",
    d3dotjs: "D3.js", digitalocean: "DigitalOcean", mongodb: "MongoDB",
    postgresql: "PostgreSQL", microsoftazure: "Azure",
    googlecloud: "Google Cloud", visualstudiocode: "VS Code",
    androidstudio: "Android Studio", mui: "MUI", tonejs: "Tone.js",
  };
  return map[name] || name.replace(/^\w/, (c) => c.toUpperCase());
}

function PosterHead({ n, name, fonts }: { n: number; name: string; fonts: string }) {
  return (
    <Head>
      <title>{`${LANDING.NAME} — Poster Style ${n}: ${name}`}</title>
      <meta name="description" content={LANDING.META_DESCRIPTION} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href={fonts} rel="stylesheet" />
    </Head>
  );
}

function Contacts({ className }: { className: string }) {
  return (
    <ul className={className}>
      {contactLinks.map(([label, href]) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={`${label} (opens in a new tab)`}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Thumb({ product, noImgClass, label }: { product: Product; noImgClass: string; label: string }) {
  if ("THUMBNAIL" in product.LINKS && product.LINKS.THUMBNAIL) {
    return <img src={product.LINKS.THUMBNAIL} alt={`${product.TITLE} thumbnail`} loading="lazy" />;
  }
  return <div className={noImgClass} aria-hidden="true">{label}</div>;
}

function ProductBody({ product, stackClass, linksClass }: { product: Product; stackClass: string; linksClass: string }) {
  return (
    <>
      {product.CONTENT.map((p) => <p key={p}>{p}</p>)}
      <p className={stackClass}>{product.STACK.map(pretty).join(" · ")}</p>
      <div className={linksClass}>
        {product.LINKS.LINK ? <a href={product.LINKS.LINK} target="_blank" rel="noreferrer" aria-label={`${product.TITLE} live site`}>Live ↗</a> : null}
        {product.LINKS.CODE ? <a href={product.LINKS.CODE} target="_blank" rel="noreferrer" aria-label={`${product.TITLE} source code`}>Code ↗</a> : null}
        {product.LINKS.VIDEO ? <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer" aria-label={`${product.TITLE} demo video`}>Video ↗</a> : null}
      </div>
    </>
  );
}

function AboutParas() {
  return (
    <>
      {ABOUT.CONTENT1.split("\n\n").map((p) => <p key={p}>{p}</p>)}
      {ABOUT.CONTENT3.split("\n\n").map((p) => <p key={p}>{p}</p>)}
    </>
  );
}

function TechList({ className }: { className: string }) {
  return (
    <ul className={className}>
      {TECHSTACK.ICONS.map((icon) => <li key={icon}>{pretty(icon)}</li>)}
    </ul>
  );
}

function BlogList({ className }: { className: string }) {
  return (
    <ul className={className}>
      {BLOGPOSTS.map((post) => (
        <li key={post.LINK}>
          <a href={post.LINK} target="_blank" rel="noreferrer">{post.TITLE}</a>
        </li>
      ))}
    </ul>
  );
}

const latinNames = [
  "Jamroomia concurrens", "Calendarizeria optica", "Donatia crudensis",
  "Scrabblia lexica", "Narratoria vocalis", "Autofillia formosa",
  "Etheria iconica", "Bordia spectanda",
];

export function Style3() {
  return (
    <>
      <PosterHead n={3} name="Botanical Plate" fonts="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,600;1,400&family=Fraunces:opsz,wght@9..144,700;9..144,900&family=IBM+Plex+Mono:wght@400;600&display=swap" />
      <main className={styles.s3}>
        <div className={styles.s3Inner}>
          <div className={styles.s3Plate}><span>Herbarium · Plate III</span><span>Collected in production</span><span>Sheet 03 / 34</span></div>
          <header className={styles.s3Hero}>
            <svg className={styles.s3Leaf} viewBox="0 0 200 120" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M100 115 C100 70 100 40 100 8" /><path d="M100 90 C70 85 45 65 38 38 C68 42 92 60 100 90Z" />
              <path d="M100 70 C130 65 155 45 162 18 C132 22 108 40 100 70Z" /><path d="M100 48 C82 44 68 32 64 16 C82 20 96 32 100 48Z" />
            </svg>
            <p className={styles.s3Eyebrow}>A classified specimen of the working engineer</p>
            <h1 className={styles.s3Name}>{LANDING.NAME}</h1>
            <p className={styles.s3Role}>{LANDING.ROLE}</p>
            <p className={styles.s3Intro}>{LANDING.CONTENT} <span className={styles.s3Keys}>{keywords}.</span></p>
            <Contacts className={styles.s3Contacts} />
          </header>
          <section aria-label="Projects">
            <h2 className={styles.s3SectionTitle}>Specimens</h2>
            <p className={styles.s3SectionNote}>Eight cultivated works, pressed and labelled.</p>
            <div className={styles.s3Grid}>
              {PRODUCTS.map((product, i) => (
                <article key={product.TITLE} className={styles.s3Specimen}>
                  <p className={styles.s3Latin}>No. {i + 1} — {latinNames[i]}</p>
                  <h3>{product.TITLE}</h3>
                  <Thumb product={product} noImgClass={styles.s3NoImg} label="No plate illustration; specimen described below." />
                  <ProductBody product={product} stackClass={styles.s3Stack} linksClass={styles.s3Links} />
                </article>
              ))}
            </div>
          </section>
          <section aria-label="About">
            <h2 className={styles.s3SectionTitle}>Field Notes</h2>
            <div className={styles.s3Columns}><AboutParas /></div>
            <p className={styles.s3Edu}>{EDUCATION.TITLE} — {EDUCATION.DEGREE}</p>
          </section>
          <section aria-label="Tech stack">
            <h2 className={styles.s3SectionTitle}>Flora of Tools</h2>
            <TechList className={styles.s3Tech} />
          </section>
          <section aria-label="Writing">
            <h2 className={styles.s3SectionTitle}>Marginalia</h2>
            <BlogList className={styles.s3Blog} />
          </section>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={3} />
    </>
  );
}

export function Style4() {
  return (
    <>
      <PosterHead n={4} name="Space Photography" fonts="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=Space+Grotesk:wght@400;500;700&display=swap" />
      <main className={styles.s4}>
        <div className={styles.s4Inner}>
          <div className={styles.s4Bar}><span>Archive AB-04</span><span>Deep field survey</span><span>Exposure: production</span></div>
          <header className={styles.s4Hero}>
            <p className={styles.s4Coord}>RA 05h 35m · DEC −05° 23′ · FRAME 004</p>
            <h1 className={styles.s4Name}>{LANDING.NAME}</h1>
            <p className={styles.s4Role}>{LANDING.ROLE}</p>
            <p className={styles.s4Intro}>{LANDING.CONTENT} <span className={styles.s4Keys}>{keywords}.</span></p>
            <Contacts className={styles.s4Contacts} />
          </header>
          <section aria-label="Projects">
            <h2 className={styles.s4SectionTitle}>Mission frames / 08 objects</h2>
            <div className={styles.s4Grid}>
              {PRODUCTS.map((product, i) => (
                <article key={product.TITLE} className={styles.s4Frame}>
                  <div className={styles.s4FrameMeta}><span>OBJ-{String(i + 1).padStart(3, "0")}</span><span>{(39 + i * 3.17).toFixed(2)}° / −{(86 - i * 1.43).toFixed(2)}°</span></div>
                  <h3>{product.TITLE}</h3>
                  <Thumb product={product} noImgClass={styles.s4NoImg} label="NO IMAGE RETURNED · TELEMETRY ONLY" />
                  <ProductBody product={product} stackClass={styles.s4Stack} linksClass={styles.s4Links} />
                </article>
              ))}
            </div>
          </section>
          <section aria-label="About">
            <h2 className={styles.s4SectionTitle}>Observer log</h2>
            <div className={styles.s4About}><AboutParas /></div>
            <p className={styles.s4Edu}>{EDUCATION.TITLE} · {EDUCATION.DEGREE}</p>
          </section>
          <section aria-label="Tech stack">
            <h2 className={styles.s4SectionTitle}>Instrument array</h2>
            <TechList className={styles.s4Tech} />
          </section>
          <section aria-label="Writing">
            <h2 className={styles.s4SectionTitle}>Transmissions</h2>
            <BlogList className={styles.s4Blog} />
          </section>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={4} />
    </>
  );
}

export function Style5() {
  return (
    <>
      <PosterHead n={5} name="Japanese Swiss" fonts="https://fonts.googleapis.com/css2?family=Archivo:wght@400;700;800;900&family=IBM+Plex+Mono:wght@400;600&display=swap" />
      <main className={styles.s5}>
        <div className={styles.s5Inner}>
          <div className={styles.s5Sun} aria-hidden="true" />
          <header className={styles.s5Hero}>
            <div>
              <p className={styles.s5Eyebrow}>Portfolio · 05 · Grid / Sun / Ink</p>
              <h1 className={styles.s5Name}>{LANDING.NAME}</h1>
              <p className={styles.s5Role}>{LANDING.ROLE}</p>
              <p className={styles.s5Intro}>{LANDING.CONTENT} <span className={styles.s5Keys}>{keywords}.</span></p>
            </div>
            <p className={styles.s5Vertical} aria-hidden="true">Software — calmly composed</p>
          </header>
          <Contacts className={styles.s5Contacts} />
          <section className={styles.s5Section} aria-label="Projects">
            <h2 className={styles.s5SectionTitle}>Works</h2>
            <div className={styles.s5Grid}>
              {PRODUCTS.map((product, i) => (
                <article key={product.TITLE} className={styles.s5Item}>
                  <span className={styles.s5Num}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{product.TITLE}</h3>
                  <Thumb product={product} noImgClass={styles.s5NoImg} label="IMAGE WITHHELD" />
                  <ProductBody product={product} stackClass={styles.s5Stack} linksClass={styles.s5Links} />
                </article>
              ))}
            </div>
          </section>
          <section className={styles.s5Section} aria-label="About">
            <h2 className={styles.s5SectionTitle}>About</h2>
            <div className={styles.s5About}>
              <AboutParas />
              <p className={styles.s5Edu}>{EDUCATION.TITLE} — {EDUCATION.DEGREE}</p>
            </div>
          </section>
          <section className={styles.s5Section} aria-label="Tech stack">
            <h2 className={styles.s5SectionTitle}>Tools</h2>
            <TechList className={styles.s5Tech} />
          </section>
          <section className={styles.s5Section} aria-label="Writing">
            <h2 className={styles.s5SectionTitle}>Writing</h2>
            <BlogList className={styles.s5Blog} />
          </section>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={5} />
    </>
  );
}

const specColumn = "SPEC / TYPE 18.1 / NEXT 12.1 / TS STRICT / GRID 12COL / BLEED 3MM / INK 1C / STOCK MATTE / FOLD NONE / TRIM SQUARE / ";

export function Style6() {
  return (
    <>
      <PosterHead n={6} name="Motion-Blur Micrographics" fonts="https://fonts.googleapis.com/css2?family=Archivo:wght@400;700;800;900&family=IBM+Plex+Mono:wght@400;600&display=swap" />
      <main className={styles.s6}>
        <div className={styles.s6Inner}>
          <div className={styles.s6SpecBar}><span>Micrographics dept.</span><span>Shutter 1/8 · pan left</span><span>Sheet 06</span></div>
          <header className={styles.s6Hero}>
            <div className={styles.s6Giant} aria-hidden="true">7</div>
            <p className={styles.s6Role}>{LANDING.ROLE} — in motion</p>
            <h1 className={styles.s6Name}>{LANDING.NAME}</h1>
            <p className={styles.s6Intro}>{LANDING.CONTENT} <span className={styles.s6Keys}>{keywords}.</span></p>
          </header>
          <Contacts className={styles.s6Contacts} />
          <div className={styles.s6Layout}>
            <aside className={styles.s6Margin} aria-hidden="true">{specColumn.repeat(6)}</aside>
            <section aria-label="Projects">
              <h2 className={styles.s6SectionTitle}>Frames, smeared</h2>
              <div className={styles.s6Grid}>
                {PRODUCTS.map((product, i) => (
                  <article key={product.TITLE} className={styles.s6Item}>
                    <span className={styles.s6Num}>FRAME {String(i + 1).padStart(2, "0")} / 08 · 1/8s</span>
                    <h3>{product.TITLE}</h3>
                    <div className={styles.s6ImgWrap}>
                      <Thumb product={product} noImgClass={styles.s6NoImg} label="MOTION ONLY · NO STILL" />
                    </div>
                    <ProductBody product={product} stackClass={styles.s6Stack} linksClass={styles.s6Links} />
                  </article>
                ))}
              </div>
            </section>
            <aside className={styles.s6Margin} aria-hidden="true">{specColumn.repeat(6)}</aside>
          </div>
          <section className={styles.s6Lower} aria-label="About">
            <h2 className={styles.s6SectionTitle}>Still, underneath</h2>
            <div className={styles.s6About}><AboutParas /></div>
            <p className={styles.s6Edu}>{EDUCATION.TITLE} — {EDUCATION.DEGREE}</p>
          </section>
          <section className={styles.s6Lower} aria-label="Tech stack">
            <h2 className={styles.s6SectionTitle}>Spec sheet</h2>
            <TechList className={styles.s6Tech} />
          </section>
          <section className={styles.s6Lower} aria-label="Writing">
            <h2 className={styles.s6SectionTitle}>Footnotes</h2>
            <BlogList className={styles.s6Blog} />
          </section>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={6} />
    </>
  );
}

export function Style7() {
  return (
    <>
      <PosterHead n={7} name="X-Ray Hard Tech" fonts="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=Space+Grotesk:wght@400;500;700&display=swap" />
      <main className={styles.s7}>
        <div className={styles.s7Inner}>
          <div className={styles.s7Bar}><span>DWG AB-007 · Rev C</span><span>Do not scale drawing</span><span>Sheet 07</span></div>
          <header className={styles.s7Hero}>
            <p className={styles.s7Role}>{LANDING.ROLE} · Unit 01</p>
            <h1 className={styles.s7Name}>{LANDING.NAME}</h1>
            <p className={styles.s7Intro}>{LANDING.CONTENT} <span className={styles.s7Keys}>{keywords}.</span></p>
            <Contacts className={styles.s7Contacts} />
          </header>
          <section aria-label="Projects">
            <h2 className={styles.s7SectionTitle}>— Assemblies 01–08</h2>
            <div className={styles.s7Grid}>
              {PRODUCTS.map((product, i) => (
                <article key={product.TITLE} className={styles.s7Unit}>
                  <p className={styles.s7Leader}>●── ASM-{String(i + 1).padStart(2, "0")} · TOL ±0.1 · MAT: TYPESCRIPT</p>
                  <h3>{product.TITLE}</h3>
                  <Thumb product={product} noImgClass={styles.s7NoImg} label="INTERNAL VIEW · WIREFRAME ONLY" />
                  <ProductBody product={product} stackClass={styles.s7Stack} linksClass={styles.s7Links} />
                </article>
              ))}
            </div>
          </section>
          <section aria-label="About">
            <h2 className={styles.s7SectionTitle}>— Operator manual</h2>
            <div className={styles.s7About}><AboutParas /></div>
            <p className={styles.s7Edu}>{EDUCATION.TITLE} · {EDUCATION.DEGREE}</p>
          </section>
          <section aria-label="Tech stack">
            <h2 className={styles.s7SectionTitle}>— Bill of materials</h2>
            <TechList className={styles.s7Tech} />
          </section>
          <section aria-label="Writing">
            <h2 className={styles.s7SectionTitle}>— Service bulletins</h2>
            <BlogList className={styles.s7Blog} />
          </section>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={7} />
    </>
  );
}

const coverLines = ["Inside: 8 shipped things!", "Plus: the stack, itemised", "Exclusive: field notes", "Win: a faster form", "Special: real-time jams", "Revealed: OCR magic", "Bonus: word games", "Final: watchlists!"];

export function Style8() {
  return (
    <>
      <PosterHead n={8} name="Magazine Cover" fonts="https://fonts.googleapis.com/css2?family=Archivo:wght@400;700;800;900&family=Fraunces:ital,opsz,wght@1,9..144,700&family=IBM+Plex+Mono:wght@400;600&display=swap" />
      <main className={styles.s8}>
        <div className={styles.s8Inner}>
          <div className={styles.s8TopBar}><span>Issue 08 · Collector cover</span><span>✦ ✦ ✦</span><span>Price: one email</span></div>
          <header>
            <h1 className={styles.s8Masthead} aria-label={LANDING.NAME}><span>Adele</span><span>Beitvashahi</span></h1>
            <div className={styles.s8CoverLine}>
              <span className={styles.s8Tab}>{LANDING.ROLE}</span>
              <span className={styles.s8Slogan}>“Software, but make it sing.”</span>
            </div>
            <p className={styles.s8Intro}>{LANDING.CONTENT} <span className={styles.s8Keys}>{keywords}.</span></p>
            <Contacts className={styles.s8Contacts} />
          </header>
          <section aria-label="Projects">
            <h2 className={styles.s8SectionTitle}>This issue ✦</h2>
            <div className={styles.s8Grid}>
              {PRODUCTS.map((product, i) => (
                <article key={product.TITLE} className={styles.s8Feature}>
                  <span className={styles.s8Sparkle} aria-hidden="true">✦</span>
                  <p className={styles.s8Kicker}>{coverLines[i]}</p>
                  <h3>{product.TITLE}</h3>
                  <Thumb product={product} noImgClass={styles.s8NoImg} label={`${product.TITLE} — see inside`} />
                  <ProductBody product={product} stackClass={styles.s8Stack} linksClass={styles.s8Links} />
                </article>
              ))}
            </div>
          </section>
          <section aria-label="About">
            <h2 className={styles.s8SectionTitle}>The interview</h2>
            <div className={styles.s8About}><AboutParas /></div>
            <p className={styles.s8Edu}>{EDUCATION.TITLE} — {EDUCATION.DEGREE}</p>
          </section>
          <section aria-label="Tech stack">
            <h2 className={styles.s8SectionTitle}>Style file</h2>
            <TechList className={styles.s8Tech} />
          </section>
          <section aria-label="Writing">
            <h2 className={styles.s8SectionTitle}>Letters page</h2>
            <BlogList className={styles.s8Blog} />
          </section>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={8} />
    </>
  );
}

export function Style9() {
  return (
    <>
      <PosterHead n={9} name="Soft Focus" fonts="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700&family=Fraunces:ital,opsz,wght@0,9..144,700;1,9..144,400&display=swap" />
      <main className={styles.s9}>
        <div className={styles.s9Inner}>
          <header className={styles.s9Hero}>
            <p className={styles.s9Eyebrow}>Poster nine · soft focus</p>
            <h1 className={styles.s9Name}>{LANDING.NAME}</h1>
            <p className={styles.s9Role}>{LANDING.ROLE}</p>
            <p className={styles.s9Intro}>{LANDING.CONTENT} <span className={styles.s9Keys}>{keywords}.</span></p>
            <Contacts className={styles.s9Contacts} />
          </header>
          <section aria-label="Projects">
            <h2 className={styles.s9SectionTitle}>selected work, gently</h2>
            <div className={styles.s9Grid}>
              {PRODUCTS.map((product) => (
                <article key={product.TITLE} className={styles.s9Panel}>
                  <h3>{product.TITLE}</h3>
                  <Thumb product={product} noImgClass={styles.s9NoImg} label="a soft shape, described below" />
                  <ProductBody product={product} stackClass={styles.s9Stack} linksClass={styles.s9Links} />
                </article>
              ))}
            </div>
          </section>
          <section aria-label="About">
            <h2 className={styles.s9SectionTitle}>about</h2>
            <div className={styles.s9About}><AboutParas /></div>
            <p className={styles.s9Edu}>{EDUCATION.TITLE} — {EDUCATION.DEGREE}</p>
          </section>
          <section aria-label="Tech stack">
            <h2 className={styles.s9SectionTitle}>tools</h2>
            <TechList className={styles.s9Tech} />
          </section>
          <section aria-label="Writing">
            <h2 className={styles.s9SectionTitle}>writing</h2>
            <BlogList className={styles.s9Blog} />
          </section>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={9} />
    </>
  );
}

export function Style10() {
  return (
    <>
      <PosterHead n={10} name="Neo-Swiss" fonts="https://fonts.googleapis.com/css2?family=Archivo:wght@400;700;800;900&family=IBM+Plex+Mono:wght@400;600&display=swap" />
      <main className={styles.s10}>
        <div className={styles.s10Inner}>
          <div className={styles.s10Bar}>
            <span>Portfolio</span><span className={styles.s10Hot}>Style 10 / Neo-Swiss</span>
            <span>Grid: measured</span><span>Colour: one hot</span>
          </div>
          <header className={styles.s10Hero}>
            <div>
              <p className={styles.s10Role}>{LANDING.ROLE}</p>
              <h1 className={styles.s10Name} aria-label={LANDING.NAME}><span>Adele</span><span>Beitvashahi</span></h1>
              <p className={styles.s10Intro}>{LANDING.CONTENT} <span className={styles.s10Keys}>{keywords}.</span></p>
            </div>
            <nav aria-label="Contact">
              <Contacts className={styles.s10Contacts} />
            </nav>
          </header>
          <section className={styles.s10Section} aria-label="Projects">
            <div className={styles.s10SectionHead}><span className={styles.s10SectionNum}>01</span><h2 className={styles.s10SectionTitle}>Projects</h2></div>
            <div className={styles.s10Grid}>
              {PRODUCTS.map((product, i) => (
                <article key={product.TITLE} className={styles.s10Item}>
                  <span className={styles.s10ItemNum}>{String(i + 1).padStart(2, "0")} / 08</span>
                  <h3>{product.TITLE}</h3>
                  <Thumb product={product} noImgClass={styles.s10NoImg} label="NO IMAGE · TEXT RECORD" />
                  <ProductBody product={product} stackClass={styles.s10Stack} linksClass={styles.s10Links} />
                </article>
              ))}
            </div>
          </section>
          <section className={styles.s10Section} aria-label="About">
            <div className={styles.s10SectionHead}><span className={styles.s10SectionNum}>02</span><h2 className={styles.s10SectionTitle}>About</h2></div>
            <div className={styles.s10About}><AboutParas /></div>
            <p className={styles.s10Edu}>{EDUCATION.TITLE} <span>—</span> {EDUCATION.DEGREE}</p>
          </section>
          <section className={styles.s10Section} aria-label="Tech stack">
            <div className={styles.s10SectionHead}><span className={styles.s10SectionNum}>03</span><h2 className={styles.s10SectionTitle}>Tech stack</h2></div>
            <TechList className={styles.s10Tech} />
          </section>
          <section className={styles.s10Section} aria-label="Writing">
            <div className={styles.s10SectionHead}><span className={styles.s10SectionNum}>04</span><h2 className={styles.s10SectionTitle}>Writing</h2></div>
            <BlogList className={styles.s10Blog} />
          </section>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={10} />
    </>
  );
}
