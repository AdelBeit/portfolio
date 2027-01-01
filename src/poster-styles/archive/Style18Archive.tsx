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
import styles from "../../../styles/archive/Style18Archive.module.css";

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

/* Five flat spectrum inks, printed steps only. Index 0-4:
   magenta, violet, blue, teal, green. */
const STEP_COUNT = 5;
const stepClass = (i: number) => styles[`step${i % STEP_COUNT}`];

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
  return names[name] || name.replace(/^\w/, (c) => c.toUpperCase());
}

const pad = (n: number) => String(n).padStart(2, "0");

/* Stepped spectrum band: exactly `count` flat segments, heights rising
   in hard steps. Used to encode a project's true stack count. */
function StepBand({ count, label }: { count: number; label: string }) {
  return (
    <div className={styles.stepBand} role="img" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`${styles.stepSeg} ${stepClass(i)}`}
          style={{ height: `${10 + ((i * 7) % 22)}px` }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

/* Hero construction: drawn night sky. Halo rings and orbit ellipses in
   one hairline weight; towers built from vertical stepped spectrum
   bands; wireframe outlines; horizon rules. Flat inks only. */
const TOWERS: { x: number; w: number; segs: number }[] = [
  { x: 40, w: 64, segs: 5 },
  { x: 128, w: 44, segs: 8 },
  { x: 196, w: 80, segs: 4 },
  { x: 300, w: 52, segs: 10 },
  { x: 376, w: 68, segs: 6 },
  { x: 468, w: 40, segs: 12 },
  { x: 532, w: 84, segs: 5 },
  { x: 640, w: 48, segs: 9 },
  { x: 712, w: 72, segs: 6 },
  { x: 808, w: 44, segs: 11 },
  { x: 876, w: 66, segs: 7 },
  { x: 966, w: 50, segs: 9 },
  { x: 1040, w: 78, segs: 5 },
  { x: 1142, w: 46, segs: 8 },
];
const HORIZON = 452;
const SEG_H = 26;

function HeroScene() {
  return (
    <svg
      className={styles.scene}
      viewBox="0 0 1240 520"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false">
      {/* star points on the ruled grid */}
      {Array.from({ length: 15 }, (_, col) =>
        Array.from({ length: 5 }, (_, row) =>
          (col * 7 + row * 11) % 3 === 0 ? (
            <circle
              key={`${col}-${row}`}
              cx={36 + col * 84}
              cy={30 + row * 62}
              r="1.6"
              className={styles.star}
            />
          ) : null
        )
      )}
      {/* halo: concentric hairline rings around a stepped flat disc */}
      {[168, 138, 108, 80].map((r) => (
        <circle key={r} cx="930" cy="150" r={r} className={styles.hair} />
      ))}
      <circle cx="930" cy="150" r="54" className={styles.fillStep3} />
      <circle cx="930" cy="150" r="40" className={styles.fillStep2} />
      <circle cx="930" cy="150" r="27" className={styles.fillStep1} />
      <circle cx="930" cy="150" r="15" className={styles.fillStep0} />
      {/* orbit ellipses with node points */}
      <ellipse cx="330" cy="170" rx="300" ry="92" className={styles.hair} transform="rotate(-14 330 170)" />
      <ellipse cx="330" cy="170" rx="220" ry="64" className={styles.hair} transform="rotate(-14 330 170)" />
      <ellipse cx="330" cy="170" rx="140" ry="38" className={styles.hair} transform="rotate(-14 330 170)" />
      <circle cx="330" cy="170" r="26" className={styles.hair} />
      <circle cx="330" cy="170" r="7" className={styles.fillStep4} />
      <circle cx="612" cy="98" r="5" className={styles.fillStep0} />
      <circle cx="96" cy="268" r="5" className={styles.fillStep3} />
      <circle cx="520" cy="196" r="4" className={styles.fillStep2} />
      {/* construction diagonals */}
      <line x1="0" y1={HORIZON} x2="620" y2="60" className={styles.hairFaint} />
      <line x1="1240" y1={HORIZON} x2="930" y2="150" className={styles.hairFaint} />
      <line x1="330" y1="170" x2="930" y2="150" className={styles.hairFaint} />
      {/* towers: stepped spectrum bands as structural members,
          capped by a wireframe outline and antenna hairline */}
      {TOWERS.map((t, ti) => (
        <g key={t.x}>
          {Array.from({ length: t.segs }, (_, s) => (
            <rect
              key={s}
              x={t.x}
              y={HORIZON - (s + 1) * SEG_H}
              width={t.w}
              height={SEG_H - 3}
              className={styles[`fillStep${(ti + s) % STEP_COUNT}`]}
            />
          ))}
          <rect
            x={t.x - 7}
            y={HORIZON - t.segs * SEG_H - 12}
            width={t.w + 14}
            height={t.segs * SEG_H + 12}
            className={styles.hair}
          />
          <line
            x1={t.x + t.w / 2}
            y1={HORIZON - t.segs * SEG_H - 12}
            x2={t.x + t.w / 2}
            y2={HORIZON - t.segs * SEG_H - 40}
            className={styles.hair}
          />
          <circle
            cx={t.x + t.w / 2}
            cy={HORIZON - t.segs * SEG_H - 44}
            r="3.5"
            className={styles[`fillStep${ti % STEP_COUNT}`]}
          />
        </g>
      ))}
      {/* horizon rules, graded by spacing only */}
      {[HORIZON, HORIZON + 14, HORIZON + 30, HORIZON + 50].map((y) => (
        <line key={y} x1="0" y1={y} x2="1240" y2={y} className={styles.hair} />
      ))}
    </svg>
  );
}

/* Individually drawn wireframe diagram per project, hairlines plus
   small flat spectrum fills. Index matches PRODUCTS order. */
function ProjectDiagram({ index }: { index: number }) {
  const common = {
    className: styles.diagramSvg,
    viewBox: "0 0 400 240",
    "aria-hidden": true,
    focusable: false,
  } as const;
  switch (index) {
    case 0: /* Jamroom: orbit rings, session nodes */
      return (
        <svg {...common}>
          {[96, 68, 42].map((r) => (
            <circle key={r} cx="200" cy="120" r={r} className={styles.hair} />
          ))}
          <circle cx="200" cy="120" r="12" className={styles.fillStep0} />
          {[[296, 120], [104, 120], [248, 42], [152, 198], [268, 176], [132, 64]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="6" className={styles[`fillStep${i % STEP_COUNT}`]} />
          ))}
          <line x1="20" y1="216" x2="380" y2="216" className={styles.hair} />
        </svg>
      );
    case 1: /* Shift Calendarizer: calendar grid, extracted cells */
      return (
        <svg {...common}>
          <rect x="70" y="30" width="260" height="180" className={styles.hair} />
          {[1, 2, 3, 4, 5, 6].map((c) => (
            <line key={`v${c}`} x1={70 + c * 37.14} y1="30" x2={70 + c * 37.14} y2="210" className={styles.hairFaint} />
          ))}
          {[1, 2, 3, 4].map((r) => (
            <line key={`h${r}`} x1="70" y1={30 + r * 36} x2="330" y2={30 + r * 36} className={styles.hairFaint} />
          ))}
          {[[107, 66], [181, 102], [256, 138], [144, 174], [293, 66]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="37" height="36" className={styles[`fillStep${i % STEP_COUNT}`]} />
          ))}
        </svg>
      );
    case 2: /* Shelter Donation Manager: roof line over form rows */
      return (
        <svg {...common}>
          <path d="M60 92 L200 30 L340 92" className={styles.hair} fill="none" />
          <line x1="92" y1="92" x2="92" y2="210" className={styles.hair} />
          <line x1="308" y1="92" x2="308" y2="210" className={styles.hair} />
          <line x1="60" y1="210" x2="340" y2="210" className={styles.hair} />
          {[118, 146, 174].map((y, i) => (
            <g key={y}>
              <rect x="122" y={y} width="156" height="16" className={styles.hair} />
              <rect x="122" y={y} width={52 + i * 40} height="16" className={styles[`fillStep${(i + 2) % STEP_COUNT}`]} />
            </g>
          ))}
          <circle cx="200" cy="74" r="9" className={styles.fillStep4} />
        </svg>
      );
    case 3: /* Scrabble Buddy: letter tiles on a ruled board */
      return (
        <svg {...common}>
          {[0, 1, 2, 3, 4, 5, 6].map((c) =>
            [0, 1, 2, 3].map((r) => (
              <rect
                key={`${c}-${r}`}
                x={52 + c * 43}
                y={36 + r * 43}
                width="40"
                height="40"
                className={(c + r * 3) % 5 === 0 ? styles[`fillStep${(c + r) % STEP_COUNT}`] : styles.hairFaint}
              />
            ))
          )}
          <line x1="52" y1="222" x2="348" y2="222" className={styles.hair} />
        </svg>
      );
    case 4: /* Audiobook Generator: stepped waveform over book lines */
      return (
        <svg {...common}>
          <rect x="70" y="36" width="260" height="168" className={styles.hair} />
          <line x1="200" y1="36" x2="200" y2="204" className={styles.hairFaint} />
          {Array.from({ length: 16 }, (_, i) => {
            const h = 14 + ((i * 29) % 58);
            return (
              <rect
                key={i}
                x={86 + i * 15}
                y={104 - h / 2}
                width="8"
                height={h}
                className={styles[`fillStep${i % STEP_COUNT}`]}
              />
            );
          })}
          {[150, 168, 186].map((y) => (
            <g key={y}>
              <line x1="88" y1={y} x2="182" y2={y} className={styles.hairFaint} />
              <line x1="218" y1={y} x2="312" y2={y} className={styles.hairFaint} />
            </g>
          ))}
        </svg>
      );
    case 5: /* Smart Autofill: form fields, cursor, paired ticks */
      return (
        <svg {...common}>
          <rect x="84" y="26" width="232" height="188" className={styles.hair} />
          {[52, 92, 132, 172].map((y, i) => (
            <g key={y}>
              <rect x="108" y={y} width="184" height="24" className={styles.hair} />
              <rect x="108" y={y} width={40 + i * 36} height="24" className={styles[`fillStep${(i + 1) % STEP_COUNT}`]} />
              <path d={`M52 ${y + 12} l8 8 l14 -16`} className={styles.hair} fill="none" />
            </g>
          ))}
          <path d="M300 168 l0 34 l10 -8 l6 14 l8 -4 l-6 -13 l14 0 z" className={styles.fillStep0} />
        </svg>
      );
    case 6: /* Icon Ether: scattered icon shapes in a frame */
      return (
        <svg {...common}>
          <rect x="40" y="24" width="320" height="192" className={styles.hair} />
          <circle cx="110" cy="80" r="20" className={styles.hair} />
          <rect x="176" y="52" width="40" height="40" className={styles.fillStep2} />
          <path d="M292 48 l26 44 l-52 0 z" className={styles.hair} fill="none" />
          <circle cx="140" cy="162" r="12" className={styles.fillStep4} />
          <path d="M214 140 l10 22 l24 3 l-17 16 l4 24 l-21 -12 l-21 12 l4 -24 l-17 -16 l24 -3 z" className={styles.hair} fill="none" />
          <rect x="292" y="150" width="44" height="14" className={styles.fillStep0} />
          <rect x="292" y="172" width="30" height="14" className={styles.fillStep1} />
          <line x1="40" y1="120" x2="360" y2="120" className={styles.hairFaint} />
        </svg>
      );
    default: /* Bord: film frames on a horizon */
      return (
        <svg {...common}>
          {[0, 1, 2].map((f) => (
            <g key={f}>
              <rect x={52 + f * 108} y="52" width="92" height="120" className={styles.hair} />
              <rect x={64 + f * 108} y="66" width="68" height="66" className={styles[`fillStep${(f + 1) % STEP_COUNT}`]} />
              {[146, 158].map((y) => (
                <line key={y} x1={64 + f * 108} y1={y} x2={132 + f * 108} y2={y} className={styles.hairFaint} />
              ))}
              {[64, 92, 120].map((y) => (
                <rect key={y} x={56 + f * 108} y={y} width="5" height="10" className={styles.fillStep4} />
              ))}
            </g>
          ))}
          <line x1="32" y1="200" x2="368" y2="200" className={styles.hair} />
          <line x1="32" y1="212" x2="368" y2="212" className={styles.hairFaint} />
        </svg>
      );
  }
}

function SectionHead({
  id,
  no,
  jp,
  title,
  fact,
}: {
  id: string;
  no: string;
  jp: string;
  title: string;
  fact: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <span className={styles.sectionMember} aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} className={stepClass(i)} />
        ))}
      </span>
      <span className={styles.sectionNo}>{no}</span>
      <h2 id={id} className={styles.sectionTitle}>
        {title}{" "}
        <span className={styles.jp} lang="ja">
          {jp}
        </span>
      </h2>
      <span className={styles.sectionFact}>{fact}</span>
    </div>
  );
}

export function Style18Archive() {
  const aboutBlocks = [ABOUT.CONTENT1, ABOUT.CONTENT2, ABOUT.CONTENT3];
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 18: Line and spectrum`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Zen+Kaku+Gothic+New:wght@500;700;900&display=swap"
          rel="stylesheet"
        />
      </Head>
      <div className={styles.page}>
        <main className={styles.sheet}>
          {/* Register bar */}
          <div className={styles.register}>
            <span>Style 18</span>
            <span>
              Line and spectrum{" "}
              <span lang="ja">線と光</span>
            </span>
            <span>{PRODUCTS.length} works</span>
            <span>{LANDING.KEYWORDS.length} qualities</span>
            <span>{TECHSTACK.ICONS.length} tools</span>
          </div>

          {/* Hero construction */}
          <header className={styles.hero}>
            <div className={styles.sceneWrap}>
              <HeroScene />
              <p className={styles.sceneCaption}>
                Fig. 18.0 — Drawn night sky. Hairline construction,
                spectrum in printed steps. No photograph.
              </p>
            </div>
            <div className={styles.heroPanel}>
              <p className={styles.roleLine}>
                {LANDING.ROLE}{" "}
                <span className={styles.jp} lang="ja">
                  連絡
                </span>{" "}
                Contact below
              </p>
              <h1 className={styles.name}>
                <span>Adele</span>
                <span>Beitvashahi</span>
              </h1>
              <div className={styles.heroGrid}>
                <div className={styles.factBlock}>
                  <p className={styles.intro}>
                    {LANDING.CONTENT} accessible, fast, secure, and
                    thoughtfully written.
                  </p>
                  <p>{LANDING.EXTRAS}</p>
                </div>
                <div className={styles.factBlock}>
                  <h2 className={styles.factHead}>
                    Facts{" "}
                    <span className={styles.jp} lang="ja">
                      記録
                    </span>
                  </h2>
                  <dl className={styles.factList}>
                    <div>
                      <dt>Name</dt>
                      <dd>{LANDING.NAME}</dd>
                    </div>
                    <div>
                      <dt>Role</dt>
                      <dd>{LANDING.ROLE}</dd>
                    </div>
                    <div>
                      <dt>Education</dt>
                      <dd>
                        {EDUCATION.TITLE} — {EDUCATION.DEGREE}
                      </dd>
                    </div>
                    <div>
                      <dt>Works</dt>
                      <dd>
                        {PRODUCTS.length} products, {BLOGPOSTS.length} articles,{" "}
                        {TECHSTACK.ICONS.length} tools
                      </dd>
                    </div>
                  </dl>
                  <nav className={styles.contactIndex} aria-label="Contact links">
                    {contactLinks.map(([label, href], i) => (
                      <a
                        key={label}
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer">
                        <i className={stepClass(i)} aria-hidden="true" />
                        {label} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </nav>
                </div>
              </div>
              {/* Keyword spectrum index */}
              <div className={styles.keywordIndex}>
                <p className={styles.indexHead}>
                  Qualities index — {LANDING.KEYWORDS.length} entries, one
                  spectrum step each
                </p>
                <ol>
                  {LANDING.KEYWORDS.map((keyword, i) => (
                    <li key={keyword}>
                      <i className={stepClass(i)} aria-hidden="true" />
                      <span className={styles.indexNo}>{pad(i + 1)}</span>
                      {keyword}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </header>

          {/* Works as constructed diagrams */}
          <section className={styles.section} aria-labelledby="s18-work">
            <SectionHead
                id="s18-work"
                no="01"
                jp="作品"
                title="Works"
                fact={`${PRODUCTS.length} diagrams — band segments = stack count`}
            />
            <div className={styles.projects}>
              {PRODUCTS.map((product, index) => {
                const thumb =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
                return (
                  <article
                    key={product.TITLE}
                    className={`${styles.project} ${
                      index % 3 === 0 ? styles.projectWide : ""
                    }`}>
                    <figure className={styles.diagram}>
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={`${product.TITLE} preview`}
                          loading="lazy"
                        />
                      ) : (
                        <ProjectDiagram index={index} />
                      )}
                      <figcaption>
                        Diagram 18.{index + 1} —{" "}
                        {thumb ? "product preview" : "drawn construction"}
                      </figcaption>
                    </figure>
                    <div className={styles.projectBody}>
                      <p className={styles.projectNo}>
                        No. {pad(index + 1)} / {pad(PRODUCTS.length)}
                      </p>
                      <h3>{product.TITLE}</h3>
                      {product.CONTENT.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      <div className={styles.bandRow}>
                        <StepBand
                          count={product.STACK.length}
                          label={`Spectrum band with ${product.STACK.length} segments, one per stack entry`}
                        />
                        <span className={styles.bandCount}>
                          {product.STACK.length} stack entries
                        </span>
                      </div>
                      <ul
                        className={styles.stackList}
                        aria-label={`${product.TITLE} technology stack`}>
                        {product.STACK.map((tech, i) => (
                          <li key={tech}>
                            <i className={stepClass(i)} aria-hidden="true" />
                            {prettyTechName(tech)}
                          </li>
                        ))}
                      </ul>
                      <div className={styles.projectLinks}>
                        {product.LINKS.LINK ? (
                          <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                            Live <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                        {product.LINKS.CODE ? (
                          <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                            Code <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                        {product.LINKS.VIDEO ? (
                          <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                            Video <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* About factual blocks */}
          <section className={styles.section} aria-labelledby="s18-about">
            <SectionHead
                id="s18-about"
                no="02"
                jp="自己紹介"
                title="About"
                fact="Three factual blocks, printed in full"
            />
            <div className={styles.aboutGrid}>
              {aboutBlocks.map((block, i) => (
                <article key={i} className={styles.aboutBlock}>
                  <p className={styles.aboutNo}>
                    <i className={stepClass(i)} aria-hidden="true" />
                    Block {pad(i + 1)}
                  </p>
                  {block.split("\n\n").map((paragraph) => (
                    <p key={paragraph}>{paragraph.trim()}</p>
                  ))}
                </article>
              ))}
              <article className={styles.aboutBlock}>
                <p className={styles.aboutNo}>
                  <i className={stepClass(3)} aria-hidden="true" />
                  Education{" "}
                  <span className={styles.jp} lang="ja">
                    教育
                  </span>
                </p>
                <p className={styles.educationTitle}>{EDUCATION.TITLE}</p>
                <p>{EDUCATION.DEGREE}</p>
                <StepBand
                  count={STEP_COUNT}
                  label="Spectrum band with five segments, magenta to green"
                />
              </article>
            </div>
          </section>

          {/* Stack spectrum index */}
          <section className={styles.section} aria-labelledby="s18-stack">
            <SectionHead
                id="s18-stack"
                no="03"
                jp="技術"
                title="Stack"
                fact={`${TECHSTACK.ICONS.length} tools, keyed to five spectrum steps`}
            />
            <ol className={styles.stackIndex}>
              {TECHSTACK.ICONS.map((tech, i) => (
                <li key={tech}>
                  <i className={stepClass(i)} aria-hidden="true" />
                  <span className={styles.indexNo}>{pad(i + 1)}</span>
                  {prettyTechName(tech)}
                </li>
              ))}
            </ol>
          </section>

          {/* Blog horizon signals */}
          <section className={styles.section} aria-labelledby="s18-blog">
            <SectionHead
                id="s18-blog"
                no="04"
                jp="記事"
                title="Signals"
                fact={`${BLOGPOSTS.length} articles on the horizon`}
            />
            <div className={styles.signals}>
              {BLOGPOSTS.map((post, i) => (
                <a
                  key={post.LINK}
                  className={styles.signal}
                  href={post.LINK}
                  target="_blank"
                  rel="noreferrer">
                  <span className={styles.signalTicks} aria-hidden="true">
                    {Array.from({ length: 9 }, (_, t) => (
                      <i
                        key={t}
                        className={stepClass(t + i)}
                        style={{ height: `${8 + ((t * 13 + i * 7) % 30)}px` }}
                      />
                    ))}
                  </span>
                  <span className={styles.signalNo}>Signal {pad(i + 1)}</span>
                  <span className={styles.signalTitle}>{post.TITLE}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </section>

          {/* Colophon */}
          <footer className={styles.colophon}>
            <div>
              <p className={styles.colophonName}>{LANDING.NAME}</p>
              <p>
                {LANDING.ROLE} — Style 18, Line and spectrum{" "}
                <span lang="ja">線と光</span>. Hairlines one weight,
                spectrum in printed steps, no photograph.
              </p>
            </div>
            <nav className={styles.contactIndex} aria-label="Contact links">
              {contactLinks.map(([label, href], i) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer">
                  <i className={stepClass(i)} aria-hidden="true" />
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </footer>
        </main>
        <FavoritesFooter />
      </div>
      <StylePager currentStyle={18} archive />
    </>
  );
}
