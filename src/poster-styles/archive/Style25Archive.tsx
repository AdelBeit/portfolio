import Head from "next/head";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../../data/portfolio.data";
import { FavoritesFooter, StylePager } from "../StylePager";
import styles from "../../../styles/archive/Style25Archive.module.css";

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

function pad(n: number) {
  return String(n).padStart(2, "0");
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

/*
  One daylight scene, drawn once, then re-shown through upright
  rectangular clips. Core slices stay near-aligned so the lighthouse
  reads whole; slices thin, separate, shift, and enlarge toward the
  outline until only slivers and glass panes remain in the sky.
*/
type Slice = { x: number; w: number; dx: number; dy: number; s: number; pane?: boolean };

const SLICES: Slice[] = (() => {
  const out: Slice[] = [];
  const coreDy = [6, -4, 3, -7, 5, 0, -5, 7, -3, 4, -6];
  for (let i = -5; i <= 5; i += 1) {
    out.push({
      x: 760 + i * 38 - 17,
      w: 34,
      dx: i % 2 === 0 ? 2 : -3,
      dy: coreDy[i + 5],
      s: i % 3 === 0 ? 1.035 : 1,
    });
  }
  // Mid slices: narrower, wider gaps, larger shifts, enlarged crop.
  out.push(
    { x: 512, w: 24, dx: -8, dy: 16, s: 1.07 },
    { x: 984, w: 24, dx: 8, dy: -15, s: 1.07 },
    { x: 474, w: 19, dx: -14, dy: -22, s: 1.11, pane: true },
    { x: 1028, w: 19, dx: 14, dy: 21, s: 1.11, pane: true },
  );
  // Slivers thinning sideways into untouched sky.
  out.push(
    { x: 438, w: 12, dx: -22, dy: 34, s: 1.16, pane: true },
    { x: 1072, w: 12, dx: 22, dy: -33, s: 1.16, pane: true },
    { x: 410, w: 7, dx: -30, dy: -44, s: 1.22, pane: true },
    { x: 1104, w: 7, dx: 30, dy: 43, s: 1.22, pane: true },
    { x: 388, w: 4, dx: -38, dy: 58, s: 1.3, pane: true },
    { x: 1128, w: 4, dx: 38, dy: -57, s: 1.3, pane: true },
  );
  return out;
})();

/* Detached cloud pieces and glass panes beyond the outline. */
const PANES = [
  { x: 300, y: 210, w: 52, h: 120, dy: -30 },
  { x: 1168, y: 300, w: 40, h: 150, dy: 26 },
  { x: 244, y: 420, w: 30, h: 86, dy: 40 },
  { x: 1236, y: 520, w: 24, h: 96, dy: -38 },
];

function FragmentedLighthouse() {
  return (
    <svg
      className={styles.heroArt}
      viewBox="0 0 1320 920"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true">
      <defs>
        <clipPath id="s25-tower">
          <path d="M716 330 L804 330 L828 742 L692 742 Z" />
        </clipPath>
        {SLICES.map((slice, i) => (
          <clipPath key={`c${i}`} id={`s25-slice-${i}`}>
            <rect x={slice.x} y={70} width={slice.w} height={780} />
          </clipPath>
        ))}
        {PANES.map((pane, i) => (
          <clipPath key={`p${i}`} id={`s25-pane-${i}`}>
            <rect x={pane.x} y={pane.y} width={pane.w} height={pane.h} />
          </clipPath>
        ))}

        {/* The single drawn scene every slice samples from. */}
        <g id="s25-scene">
          {/* clouds */}
          <g fill="#f4f1e8">
            <ellipse cx="470" cy="240" rx="150" ry="42" />
            <ellipse cx="560" cy="214" rx="96" ry="38" />
            <ellipse cx="1050" cy="180" rx="170" ry="46" />
            <ellipse cx="1150" cy="152" rx="100" ry="36" />
            <ellipse cx="980" cy="430" rx="110" ry="30" opacity="0.85" />
            <ellipse cx="520" cy="500" rx="92" ry="26" opacity="0.8" />
          </g>
          {/* birds */}
          <g stroke="#17323a" strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M588 150 q14 -12 28 0 q14 -12 28 0" />
            <path d="M920 110 q11 -10 22 0 q11 -10 22 0" />
            <path d="M660 96 q9 -8 18 0 q9 -8 18 0" />
          </g>
          {/* sea */}
          <rect x="240" y="756" width="1040" height="164" fill="#5d8b96" />
          <g stroke="#cfe3e6" strokeWidth="5" strokeLinecap="round" opacity="0.75">
            <path d="M330 800 h120 M540 832 h150 M880 806 h130 M1020 848 h110 M420 872 h140" />
          </g>
          {/* rock */}
          <path
            d="M596 812 L660 742 L724 716 L806 720 L872 756 L928 812 L884 846 L646 846 Z"
            fill="#7d8577"
          />
          <path d="M660 742 L724 716 L760 770 L700 812 L646 846 L596 812 Z" fill="#68725f" />
          <path d="M806 720 L872 756 L928 812 L884 846 L812 800 Z" fill="#8f9784" />
          {/* tower with muted terracotta bands */}
          <path d="M716 330 L804 330 L828 742 L692 742 Z" fill="#f2ede2" />
          <g clipPath="url(#s25-tower)">
            <rect x="680" y="396" width="170" height="62" fill="#b45a48" />
            <rect x="680" y="522" width="170" height="66" fill="#b45a48" />
            <rect x="680" y="652" width="170" height="64" fill="#b45a48" />
            <rect x="716" y="330" width="26" height="412" fill="#e3dac8" />
            <rect x="788" y="330" width="22" height="412" fill="#d8cdb4" />
          </g>
          {/* windows and door */}
          <g fill="#17323a">
            <rect x="748" y="356" width="24" height="34" rx="11" />
            <rect x="748" y="482" width="24" height="34" rx="11" />
            <rect x="748" y="610" width="24" height="34" rx="11" />
            <path d="M742 742 v-52 a18 18 0 0 1 36 0 v52 Z" />
          </g>
          {/* gallery, lamp room, roof */}
          <rect x="700" y="306" width="120" height="16" fill="#3c4a4e" />
          <g stroke="#3c4a4e" strokeWidth="5">
            <path d="M708 306 v-26 M736 306 v-26 M764 306 v-26 M792 306 v-26 M812 306 v-26" />
          </g>
          <rect x="726" y="232" width="68" height="52" fill="#bcd9de" stroke="#3c4a4e" strokeWidth="6" />
          <path d="M726 284 L760 232 L794 284" stroke="#eef6f4" strokeWidth="7" fill="none" />
          <circle cx="760" cy="258" r="13" fill="#e8c877" />
          <path d="M714 232 L760 176 L806 232 Z" fill="#46565c" />
          <rect x="754" y="148" width="12" height="30" fill="#3c4a4e" />
          <circle cx="760" cy="142" r="9" fill="#b45a48" />
          {/* small keeper cottage at the base */}
          <g>
            <rect x="836" y="676" width="104" height="66" fill="#efe8da" />
            <path d="M826 678 L888 634 L950 678 Z" fill="#8a4f42" />
            <rect x="858" y="696" width="22" height="28" fill="#17323a" />
            <rect x="900" y="696" width="22" height="28" fill="#17323a" />
          </g>
        </g>
      </defs>

      {SLICES.map((slice, i) => (
        <g key={`s${i}`}>
          <g clipPath={`url(#s25-slice-${i})`}>
            <use
              href="#s25-scene"
              transform={`translate(${slice.dx} ${slice.dy}) translate(760 520) scale(${slice.s}) translate(-760 -520)`}
            />
            {slice.pane ? (
              <rect x={slice.x} y={70} width={slice.w} height={780} fill="#ffffff" opacity="0.16" />
            ) : null}
          </g>
          <rect
            x={slice.x}
            y={70}
            width={slice.w}
            height={780}
            fill="none"
            stroke="#17323a"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
        </g>
      ))}

      {PANES.map((pane, i) => (
        <g key={`pane${i}`}>
          <g clipPath={`url(#s25-pane-${i})`}>
            <rect x={pane.x} y={pane.y} width={pane.w} height={pane.h} fill="#dceef0" opacity="0.55" />
            <use href="#s25-scene" transform={`translate(0 ${pane.dy})`} opacity="0.9" />
            <path
              d={`M${pane.x} ${pane.y + pane.h} L${pane.x + pane.w} ${pane.y}`}
              stroke="#ffffff"
              strokeWidth="6"
              opacity="0.55"
            />
          </g>
          <rect
            x={pane.x}
            y={pane.y}
            width={pane.w}
            height={pane.h}
            fill="none"
            stroke="#17323a"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
        </g>
      ))}
    </svg>
  );
}

/* Small fragment study for plates without a thumbnail. */
function PlateStudy({ index }: { index: number }) {
  const bands = ["#b45a48", "#5d8b96", "#8a7a52", "#68725f"];
  const band = bands[index % bands.length];
  const slices = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg viewBox="0 0 520 360" className={styles.studySvg} aria-hidden="true">
      <rect width="520" height="360" fill="#a8cfda" />
      {slices.map((i) => {
        const w = i === 0 || i === 6 ? 16 : 44;
        const x = 108 + i * 48 + (i > 3 ? 14 : 0);
        const dy = [18, -8, 6, 0, -10, 8, -20][i];
        return (
          <g key={i}>
            <clipPath id={`s25-study-${index}-${i}`}>
              <rect x={x} y={30} width={w} height={300} />
            </clipPath>
            <g clipPath={`url(#s25-study-${index}-${i})`}>
              <g transform={`translate(0 ${dy})`}>
                <ellipse cx="260" cy="86" rx="150" ry="30" fill="#f4f1e8" />
                <path d="M232 120 L288 120 L300 306 L220 306 Z" fill="#f2ede2" />
                <rect x="214" y="166" width="92" height="34" fill={band} />
                <rect x="214" y="238" width="92" height="36" fill={band} />
                <path d="M226 120 L260 78 L294 120 Z" fill="#46565c" />
                <rect x="120" y="306" width="280" height="54" fill="#5d8b96" />
              </g>
            </g>
            <rect x={x} y={30} width={w} height={300} fill="none" stroke="#17323a" strokeOpacity="0.28" />
          </g>
        );
      })}
    </svg>
  );
}

function PlateFigure({
  product,
  index,
}: {
  product: (typeof PRODUCTS)[number];
  index: number;
}) {
  const thumb =
    "THUMBNAIL" in product.LINKS && product.LINKS.THUMBNAIL
      ? product.LINKS.THUMBNAIL
      : null;
  if (!thumb) {
    return (
      <figure className={styles.plateFigure}>
        <PlateStudy index={index} />
        <figcaption>
          Fragment study for Plate {ROMAN[index]}. No photograph supplied.
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className={styles.plateFigure}>
      <div className={styles.fragmentedThumb}>
        <img src={thumb} alt={`${product.TITLE} preview`} loading="lazy" />
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            aria-hidden="true"
            className={styles.thumbStrip}
            style={{
              backgroundImage: `url(${thumb})`,
              backgroundPosition: `${72 + i * 12}% center`,
              transform: `translateY(${[-14, 10, -22][i]}px)`,
              width: `${[26, 18, 10][i]}px`,
            }}
          />
        ))}
      </div>
      <figcaption>
        {product.TITLE}, shown as a fragmented plate.
      </figcaption>
    </figure>
  );
}

export function Style25Archive() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 25: Fragmented photography`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&family=Playfair+Display:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <header className={styles.hero}>
          <FragmentedLighthouse />
          <p className={styles.heroCaption}>
            Plate 25. Lighthouse in daylight, cut into upright rectangles.
          </p>

          <div className={styles.label}>
            <p className={styles.labelCaps}>
              {LANDING.ROLE} · Fragmented photography
            </p>
            <h1 className={styles.name} aria-label={LANDING.NAME}>
              <span>Adele</span>
              <span>Beitvashahi</span>
            </h1>
            <p className={styles.intro}>
              {LANDING.CONTENT} {LANDING.KEYWORDS.join(", ")}.
            </p>
            <nav className={styles.contacts} aria-label="Contact links">
              {contactLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer">
                  <span>{label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </div>
        </header>

        <section className={styles.wall} aria-labelledby="s25-plates">
          <div className={styles.wallHead}>
            <p className={styles.caps}>Gallery one · {PRODUCTS.length} plates</p>
            <h2 id="s25-plates">The work, hung in fragments</h2>
            <p>
              Each plate is one subject cut into upright pieces. Read across
              the gaps and the whole still stands.
            </p>
          </div>

          <div className={styles.plates}>
            {PRODUCTS.map((product, index) => (
              <article
                className={`${styles.plate} ${index % 2 ? styles.plateOffset : ""}`}
                key={product.TITLE}>
                <PlateFigure product={product} index={index} />
                <div className={styles.plateLabel}>
                  <p className={styles.caps}>
                    Plate {ROMAN[index]} · Accession 25.{pad(index + 1)}
                  </p>
                  <h3>{product.TITLE}</h3>
                  {product.CONTENT.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <p className={styles.materials}>
                    <span>Materials</span>
                    {product.STACK.map(prettyTechName).join(" · ")}
                  </p>
                  <div className={styles.plateLinks}>
                    {product.LINKS.LINK ? (
                      <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                        View live ↗
                      </a>
                    ) : null}
                    {product.LINKS.CODE ? (
                      <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                        Source code ↗
                      </a>
                    ) : null}
                    {product.LINKS.VIDEO ? (
                      <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                        Watch video ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.wallText} aria-labelledby="s25-about">
          <p className={styles.caps}>Gallery two · Wall text</p>
          <h2 id="s25-about">About the maker</h2>
          <div className={styles.wallColumns}>
            {[ABOUT.CONTENT1, ABOUT.CONTENT2, ABOUT.CONTENT3].map((passage, i) => (
              <div className={styles.wallColumn} key={i}>
                <p className={styles.caps}>Text {ROMAN[i]}</p>
                {passage
                  .split(/\n\s*\n/)
                  .map((paragraph) => paragraph.trim())
                  .filter(Boolean)
                  .map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
              </div>
            ))}
          </div>
          <p className={styles.catalogueNote}>{LANDING.EXTRAS}</p>
          <aside className={styles.education} aria-label="Education">
            <p className={styles.caps}>Education</p>
            <strong>{EDUCATION.TITLE}</strong>
            <p>{EDUCATION.DEGREE}</p>
          </aside>
        </section>

        <section className={styles.accession} aria-labelledby="s25-stack">
          <div className={styles.wallHead}>
            <p className={styles.caps}>
              Accession index · {TECHSTACK.ICONS.length} items held
            </p>
            <h2 id="s25-stack">Materials in the collection</h2>
          </div>
          <ol className={styles.indexList}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech}>
                <span>25.{pad(index + 1)}</span>
                <strong>{prettyTechName(tech)}</strong>
                <span aria-hidden="true" className={styles.indexSliver} />
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.notes} aria-labelledby="s25-notes">
          <p className={styles.caps}>Exhibition notes</p>
          <h2 id="s25-notes">Notes from the gallery</h2>
          <div className={styles.noteList}>
            {BLOGPOSTS.map((post, index) => (
              <a key={post.LINK} href={post.LINK} target="_blank" rel="noreferrer">
                <span className={styles.caps}>Note {ROMAN[index]}</span>
                <strong>{post.TITLE}</strong>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <footer className={styles.colophon}>
            <p className={styles.caps}>Colophon</p>
            <p>
              <strong>{LANDING.NAME}</strong> · {LANDING.ROLE}. One subject,
              cut into rectangles, still standing in daylight.
            </p>
            <nav aria-label="Contact links">
              {contactLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer">
                  {label} ↗
                </a>
              ))}
            </nav>
          </footer>
        </section>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={25} archive />
    </>
  );
}
