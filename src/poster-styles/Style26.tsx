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
import styles from "../../styles/Style26.module.css";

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

/* Thin-line machine drawing for the hero hatch panel. Flat grey line work,
   one orange square marker. Decorative: every fact it sits beside is in text. */
function MachineDrawing() {
  return (
    <svg
      className={styles.machineSvg}
      viewBox="0 0 520 340"
      role="img"
      aria-label="Thin-line drawing of a panelled machine housing with a circular port, vents and stepped conduits">
      {/* housing */}
      <path d="M70 300 V70 L110 30 H410 L450 70 V300" />
      <path d="M70 300 H450" />
      <path d="M110 30 V300 M410 30 V300" />
      {/* top rail + fasteners */}
      <path d="M110 70 H410" />
      <rect x="128" y="44" width="10" height="10" />
      <rect x="382" y="44" width="10" height="10" />
      <rect x="128" y="276" width="10" height="10" />
      <rect x="382" y="276" width="10" height="10" />
      {/* circular port */}
      <circle cx="205" cy="165" r="72" />
      <circle cx="205" cy="165" r="52" />
      <circle cx="205" cy="165" r="14" />
      <path d="M205 93 V121 M205 209 V237 M133 165 H161 M249 165 H277" />
      <path d="M154 114 L174 134 M256 114 L236 134 M154 216 L174 196 M256 216 L236 196" />
      {/* vent stack */}
      <path d="M310 105 H385 M310 125 H385 M310 145 H385 M310 165 H360" />
      {/* stepped conduits */}
      <path d="M310 205 H360 V240 H410" />
      <path d="M310 228 H335 V262 H385" />
      <rect x="352" y="232" width="16" height="16" className={styles.svgOrange} />
      {/* base feet */}
      <path d="M95 300 V322 H150 V300 M370 300 V322 H425 V300" />
      <path d="M40 322 H480" />
    </svg>
  );
}

/* One interface diagram per module, drawn for that project. */
function ModuleDiagram({ index, title }: { index: number; title: string }) {
  const common = {
    className: styles.diagramSvg,
    viewBox: "0 0 440 280",
    role: "img" as const,
    "aria-label": `Interface diagram for ${title}`,
  };
  switch (index) {
    case 0: // Jamroom: instrument nodes around a session hub
      return (
        <svg {...common}>
          <circle cx="220" cy="140" r="34" />
          <circle cx="220" cy="140" r="10" className={styles.svgOrangeFill} />
          {[
            [70, 60],
            [370, 60],
            [70, 220],
            [370, 220],
            [220, 42],
            [220, 238],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <path d={`M220 140 L${x} ${y}`} />
              <rect x={x - 22} y={y - 16} width="44" height="32" />
              <path d={`M${x - 12} ${y} h6 l4 -8 l5 14 l4 -6 h7`} />
            </g>
          ))}
        </svg>
      );
    case 1: // Shift Calendarizer: screenshot to calendar file
      return (
        <svg {...common}>
          <rect x="45" y="45" width="130" height="190" />
          <path d="M45 80 H175 M62 105 H158 M62 130 H140 M62 155 H158 M62 180 H122" />
          <path d="M190 140 H245 M232 126 L248 140 L232 154" />
          <rect x="265" y="55" width="140" height="170" />
          <path d="M265 92 H405 M300 55 V92 M370 55 V92" />
          <path d="M265 130 H405 M265 168 H405 M312 92 V225 M358 92 V225" />
          <rect x="320" y="140" width="30" height="20" className={styles.svgOrangeFill} />
        </svg>
      );
    case 2: // Shelter Donation Manager: form to database
      return (
        <svg {...common}>
          <rect x="45" y="40" width="170" height="200" />
          <path d="M65 75 H195 M65 75 V100 H195 V75" />
          <path d="M65 125 H195 M65 125 V150 H195 V125" />
          <path d="M65 175 H150 M65 175 V200 H150 V175" />
          <rect x="160" y="175" width="35" height="25" className={styles.svgOrangeFill} />
          <path d="M230 140 H285 M272 126 L288 140 L272 154" />
          <ellipse cx="350" cy="80" rx="55" ry="20" />
          <path d="M295 80 V200 a55 20 0 0 0 110 0 V80" />
          <path d="M295 120 a55 20 0 0 0 110 0 M295 160 a55 20 0 0 0 110 0" />
        </svg>
      );
    case 3: // Scrabble Buddy: letter tiles querying a word store
      return (
        <svg {...common}>
          {["S", "C", "R", "A", "B"].map((letter, i) => (
            <g key={letter + i}>
              <rect x={45 + i * 52} y="55" width="44" height="44" />
              <text x={67 + i * 52} y="85" textAnchor="middle" className={styles.svgText}>
                {letter}
              </text>
            </g>
          ))}
          <path d="M110 130 V170 H330 V130 M220 170 V205" />
          <rect x="130" y="205" width="180" height="42" />
          <path d="M150 226 H290" />
          <rect x="205" y="160" width="30" height="20" className={styles.svgOrangeFill} />
        </svg>
      );
    case 4: // Audiobook Generator: book to waveform
      return (
        <svg {...common}>
          <path d="M60 60 C95 45 130 45 160 62 V220 C130 203 95 203 60 218 Z" />
          <path d="M160 62 C190 45 225 45 255 60 V218 C225 203 190 203 160 220" />
          <path d="M160 62 V220" />
          <path d="M80 95 C105 85 130 85 148 94 M80 125 C105 115 130 115 148 124" />
          <path d="M285 140 h14 l8 -38 l12 76 l10 -52 l8 14 h58" />
          <rect x="285" y="205" width="110" height="26" />
          <rect x="285" y="205" width="42" height="26" className={styles.svgOrangeFill} />
        </svg>
      );
    case 5: // Smart Autofill: form fields with a fill path
      return (
        <svg {...common}>
          <rect x="70" y="35" width="300" height="215" />
          <path d="M70 70 H370" />
          <rect x="95" y="92" width="180" height="30" />
          <rect x="95" y="140" width="250" height="30" />
          <rect x="95" y="188" width="140" height="30" />
          <path d="M105 107 h90 M105 155 h150 M105 203 h70" />
          <path d="M300 105 L345 150 L318 152 L330 182 L316 188 L304 158 L288 172 Z" className={styles.svgOrangeFill} />
        </svg>
      );
    case 6: // Icon Ether: particles bouncing in a frame
      return (
        <svg {...common}>
          <rect x="45" y="35" width="350" height="215" />
          <path d="M80 210 L170 90 L255 180 L350 70" className={styles.svgDashed} />
          <circle cx="80" cy="210" r="16" />
          <rect x="152" y="72" width="36" height="36" />
          <path d="M255 158 l20 36 h-40 Z" />
          <circle cx="350" cy="70" r="13" className={styles.svgOrangeFill} />
          <circle cx="130" cy="150" r="7" />
          <circle cx="310" cy="205" r="7" />
          <rect x="215" y="55" width="14" height="14" />
        </svg>
      );
    default: // Bord: watch-list of film frames
      return (
        <svg {...common}>
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <rect x="60" y={45 + row * 72} width="105" height="56" />
              <path d={`M60 ${59 + row * 72} H165 M60 ${87 + row * 72} H165`} />
              <path d={`M185 ${62 + row * 72} H360 M185 ${84 + row * 72} H300`} />
              <rect x="372" y={58 + row * 72} width="26" height="26" className={row === 0 ? styles.svgOrangeFill : undefined} />
              {row === 0 ? <path d="M378 71 l6 6 l10 -12" /> : null}
            </g>
          ))}
        </svg>
      );
  }
}

function ContactPorts({ label }: { label: string }) {
  return (
    <nav className={styles.ports} aria-label={label}>
      {contactLinks.map(([name, href], i) => (
        <a
          key={name}
          className={styles.port}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer">
          <span className={styles.portNo}>{pad(i + 1)}</span>
          <span>{name}</span>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </nav>
  );
}

export function Style26() {
  const aboutPassages = [ABOUT.CONTENT1, ABOUT.CONTENT2, ABOUT.CONTENT3];
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 26: Industrial sci-fi`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        {/* Machine bar */}
        <div className={styles.machineBar}>
          <span className={styles.barCellStrong}>Style 26</span>
          <span className={styles.barCell}>Industrial sci-fi</span>
          <span className={styles.barCell}>Portfolio operating screen</span>
          <span className={styles.barCell}>{PRODUCTS.length} modules</span>
          <span className={styles.barCell}>{TECHSTACK.ICONS.length} inventory entries</span>
          <span className={styles.barCell}>{LANDING.KEYWORDS.length} parameters</span>
        </div>

        {/* Hero assembly */}
        <header className={styles.hero}>
          <div className={styles.codePanel}>
            <p className={styles.codeLabel}>
              <span className={styles.squareMark} aria-hidden="true" />
              Unit code / operator initials + module count
            </p>
            <p className={styles.giantCode} aria-hidden="true">
              AB<span className={styles.codeSlash}>/</span>08
            </p>
            <p className={styles.codeFoot}>
              <span>Screen 26</span>
              <span>{PRODUCTS.length} project modules fitted</span>
              <span>{contactLinks.length} contact ports</span>
            </p>
          </div>

          <div className={styles.heroStep}>
            <div className={styles.orangeBlock}>
              <p className={styles.orangeRole}>{LANDING.ROLE}</p>
              <h1 className={styles.name}>
                <span>Adele</span>
                <span>Beitvashahi</span>
              </h1>
              <p className={styles.intro}>
                {LANDING.CONTENT} accessible, lightweight, scalable, fast,
                secure, and thoughtfully written.
              </p>
            </div>

            <div className={styles.hatchBand} aria-hidden="true" />

            <figure className={styles.drawingPanel}>
              <MachineDrawing />
              <figcaption className={styles.drawingCaption}>
                Fig. 26-A — Machine housing, thin-line drawing. Printed
                operating screen; no live telemetry.
              </figcaption>
            </figure>
          </div>

          <div className={styles.heroPanels}>
            <section className={styles.summaryPanel} aria-labelledby="s26-summary">
              <h2 id="s26-summary" className={styles.panelLabel}>
                Operator summary
              </h2>
              <p>{LANDING.EXTRAS}</p>
            </section>

            <section className={styles.recordPanel} aria-labelledby="s26-record">
              <h2 id="s26-record" className={styles.panelLabel}>
                Education record
              </h2>
              <p className={styles.recordSchool}>{EDUCATION.TITLE}</p>
              <p className={styles.recordDegree}>{EDUCATION.DEGREE}</p>
              <p className={styles.recordMeta}>
                Role on file: {LANDING.ROLE}. Modules on file:{" "}
                {PRODUCTS.length}. Transmissions on file: {BLOGPOSTS.length}.
              </p>
            </section>

            <section className={styles.contactPanel} aria-labelledby="s26-contact">
              <h2 id="s26-contact" className={styles.panelLabel}>
                Contact ports — {contactLinks.length} channels
              </h2>
              <ContactPorts label="Contact links" />
            </section>
          </div>
        </header>

        {/* Keyword register */}
        <section className={styles.register} aria-labelledby="s26-parameters">
          <div className={styles.sectionRail}>
            <span className={styles.railNo}>P</span>
            <h2 id="s26-parameters">Operating parameters</h2>
            <span className={styles.railMeta}>
              {LANDING.KEYWORDS.length} qualities on file
            </span>
          </div>
          <ol className={styles.parameterGrid}>
            {LANDING.KEYWORDS.map((keyword, i) => (
              <li key={keyword}>
                <span>{pad(i + 1)}</span>
                {keyword}
              </li>
            ))}
          </ol>
        </section>

        {/* Project modules */}
        <section className={styles.modules} aria-labelledby="s26-modules">
          <div className={styles.sectionRail}>
            <span className={styles.railNo}>M</span>
            <h2 id="s26-modules">Machine modules</h2>
            <span className={styles.railMeta}>
              {PRODUCTS.length} modules / interface diagrams drawn per module
            </span>
          </div>

          {PRODUCTS.map((product, index) => {
            const links = [
              product.LINKS.LINK ? (["Live output", product.LINKS.LINK] as const) : null,
              product.LINKS.CODE ? (["Source code", product.LINKS.CODE] as const) : null,
              product.LINKS.VIDEO ? (["Video output", product.LINKS.VIDEO] as const) : null,
            ].filter(Boolean) as readonly (readonly [string, string])[];
            const thumbnail =
              "THUMBNAIL" in product.LINKS && product.LINKS.THUMBNAIL
                ? product.LINKS.THUMBNAIL
                : null;
            return (
              <article
                key={product.TITLE}
                className={`${styles.module} ${index % 2 ? styles.moduleAlt : ""}`}>
                <div className={styles.moduleRail}>
                  <span className={styles.moduleNo}>Module {pad(index + 1)}</span>
                  <span>{product.STACK.length} stack entries</span>
                  <span>{links.length} output ports</span>
                  <span>{product.CONTENT.length} log paragraphs</span>
                </div>
                <div className={styles.moduleBody}>
                  <figure className={styles.moduleScreen}>
                    {thumbnail ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumbnail}
                          alt={`${product.TITLE} preview thumbnail`}
                          loading="lazy"
                        />
                        <div className={styles.diagramStrip}>
                          <ModuleDiagram index={index} title={product.TITLE} />
                        </div>
                        <figcaption>
                          Screen inset: supplied thumbnail. Strip below:
                          interface diagram drawn for this module.
                        </figcaption>
                      </>
                    ) : (
                      <>
                        <ModuleDiagram index={index} title={product.TITLE} />
                        <figcaption>
                          Interface diagram drawn for this module. No
                          thumbnail on file.
                        </figcaption>
                      </>
                    )}
                  </figure>
                  <div className={styles.moduleCopy}>
                    <h3>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <h4 className={styles.copyLabel}>
                      Fitted stack — {product.STACK.length} entries
                    </h4>
                    <ul
                      className={styles.stackCells}
                      aria-label={`${product.TITLE} technology stack`}>
                      {product.STACK.map((tech) => (
                        <li key={tech}>{prettyTechName(tech)}</li>
                      ))}
                    </ul>
                    <h4 className={styles.copyLabel}>Output ports</h4>
                    <div className={styles.outputPorts}>
                      {links.map(([label, href]) => (
                        <a key={label} href={href} target="_blank" rel="noreferrer">
                          {label} <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Operator log */}
        <section className={styles.log} aria-labelledby="s26-log">
          <div className={styles.sectionRail}>
            <span className={styles.railNo}>L</span>
            <h2 id="s26-log">Operator log</h2>
            <span className={styles.railMeta}>
              {aboutPassages.length} entries, printed in full
            </span>
          </div>
          <div className={styles.logGrid}>
            {aboutPassages.map((passage, i) => (
              <article key={i} className={styles.logEntry}>
                <h3 className={styles.logHead}>
                  <span>Log {pad(i + 1)}</span>
                  <span>
                    {i === 1 ? "Third-person entry" : "First-person entry"}
                  </span>
                </h3>
                {passage.split("\n\n").map((paragraph, j) => (
                  <p key={j}>
                    <span className={styles.paraNo} aria-hidden="true">
                      {pad(i + 1)}.{j + 1}
                    </span>
                    {paragraph.trim()}
                  </p>
                ))}
              </article>
            ))}
            <aside className={styles.logRecord} aria-labelledby="s26-log-record">
              <h3 id="s26-log-record" className={styles.panelLabel}>
                Education record
              </h3>
              <p className={styles.recordSchool}>{EDUCATION.TITLE}</p>
              <p className={styles.recordDegree}>{EDUCATION.DEGREE}</p>
              <p className={styles.recordMeta}>
                Operator: {LANDING.NAME}. Role: {LANDING.ROLE}.
              </p>
            </aside>
          </div>
        </section>

        {/* System inventory */}
        <section className={styles.inventory} aria-labelledby="s26-inventory">
          <div className={styles.sectionRail}>
            <span className={styles.railNo}>S</span>
            <h2 id="s26-inventory">System inventory</h2>
            <span className={styles.railMeta}>
              {TECHSTACK.ICONS.length} entries in store
            </span>
          </div>
          <ol className={styles.inventoryGrid}>
            {TECHSTACK.ICONS.map((tech, i) => (
              <li key={tech}>
                <span>{pad(i + 1)}</span>
                {prettyTechName(tech)}
              </li>
            ))}
          </ol>
        </section>

        {/* Transmission log */}
        <section className={styles.transmissions} aria-labelledby="s26-transmissions">
          <div className={styles.sectionRail}>
            <span className={styles.railNo}>T</span>
            <h2 id="s26-transmissions">Transmission log</h2>
            <span className={styles.railMeta}>
              {BLOGPOSTS.length} transmissions on file
            </span>
          </div>
          <ol className={styles.transmissionList}>
            {BLOGPOSTS.map((post, i) => (
              <li key={post.LINK}>
                <span className={styles.txNo}>TX-{pad(i + 1)}</span>
                <a href={post.LINK} target="_blank" rel="noreferrer">
                  {post.TITLE} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* End of screen */}
        <footer className={styles.colophon}>
          <div className={styles.colophonCode} aria-hidden="true">
            AB/08
          </div>
          <div className={styles.colophonMain}>
            <p className={styles.panelLabel}>End of screen 26</p>
            <p className={styles.colophonName}>
              {LANDING.NAME} — {LANDING.ROLE}
            </p>
            <p className={styles.colophonMeta}>
              {PRODUCTS.length} modules, {TECHSTACK.ICONS.length} inventory
              entries, {LANDING.KEYWORDS.length} operating parameters,{" "}
              {BLOGPOSTS.length} transmissions. Printed operating screen; all
              interface marks state portfolio facts or design labels.
            </p>
          </div>
          <ContactPorts label="Contact links, end of screen" />
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={26} />
    </>
  );
}

export default Style26;
