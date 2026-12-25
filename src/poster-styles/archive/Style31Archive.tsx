import Head from "next/head";
import type { CSSProperties } from "react";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../../data/portfolio.data";
import { FavoritesFooter, StylePager } from "../StylePager";
import styles from "../../../styles/archive/Style31Archive.module.css";

/* Style 31 — Transit timetable.
   The portfolio as a self-contained portfolio network: terminus sign,
   departure board, schematic network diagram, eight coloured lines with
   route-diagram stops, passenger-information notices, a station index,
   and service notices. No real operator, no departure times: line codes,
   platform numbers, and station codes are design labels, and every count
   printed is computed from the portfolio data. */

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

/* One colour and one station code per line. Codes are design labels
   derived from the project titles, not real station codes. */
const LINES = [
  { code: "L1", station: "JAM", colour: "#c1272d" },
  { code: "L2", station: "CAL", colour: "#0057a8" },
  { code: "L3", station: "SHL", colour: "#00704a" },
  { code: "L4", station: "SCR", colour: "#b45309" },
  { code: "L5", station: "AUD", colour: "#6b2fa0" },
  { code: "L6", station: "AUT", colour: "#006d77" },
  { code: "L7", station: "ICO", colour: "#b0006d" },
  { code: "L8", station: "BRD", colour: "#7a4a21" },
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

/* Lines serving a stack entry, computed from the project stacks so the
   station index never claims a line that does not stop there. */
function linesServing(tech: string) {
  const wanted = tech.toLowerCase();
  return PRODUCTS.map((product, index) => ({ product, index }))
    .filter(({ product }) =>
      product.STACK.some((item) => item.toLowerCase() === wanted)
    )
    .map(({ index }) => LINES[index]);
}

/* Schematic network diagram: eight lines out of the terminus interchange,
   with one stop dot per stack item on each line. Decorative as a drawing;
   the departure board and line guides carry the same information as text. */
const NETWORK_ENDS = [
  { x: 118, y: 96, anchor: "middle" as const, labelDy: -22 },
  { x: 338, y: 62, anchor: "middle" as const, labelDy: -22 },
  { x: 622, y: 62, anchor: "middle" as const, labelDy: -22 },
  { x: 842, y: 96, anchor: "middle" as const, labelDy: -22 },
  { x: 842, y: 424, anchor: "middle" as const, labelDy: 36 },
  { x: 622, y: 458, anchor: "middle" as const, labelDy: 36 },
  { x: 338, y: 458, anchor: "middle" as const, labelDy: 36 },
  { x: 118, y: 424, anchor: "middle" as const, labelDy: 36 },
];

function NetworkDiagram() {
  const cx = 480;
  const cy = 260;
  return (
    <svg
      className={styles.networkSvg}
      viewBox="0 0 960 520"
      role="img"
      aria-label={`Schematic diagram of the portfolio network: ${PRODUCTS.length} lines radiating from the ${LANDING.NAME} terminus, one stop dot for each technology on each line.`}>
      {PRODUCTS.map((product, index) => {
        const end = NETWORK_ENDS[index];
        const line = LINES[index];
        const stops = product.STACK.length;
        return (
          <g key={product.TITLE}>
            <line
              x1={cx}
              y1={cy}
              x2={end.x}
              y2={end.y}
              stroke={line.colour}
              strokeWidth="7"
              strokeLinecap="round"
            />
            {product.STACK.map((tech, stopIndex) => {
              const t = stops === 1 ? 0.62 : 0.2 + (0.68 * stopIndex) / (stops - 1);
              return (
                <circle
                  key={`${tech}-${stopIndex}`}
                  cx={cx + (end.x - cx) * t}
                  cy={cy + (end.y - cy) * t}
                  r="6"
                  fill="#ffffff"
                  stroke={line.colour}
                  strokeWidth="3.5"
                />
              );
            })}
            <circle
              cx={end.x}
              cy={end.y}
              r="11"
              fill="#ffffff"
              stroke={line.colour}
              strokeWidth="5"
            />
            <text
              x={end.x}
              y={end.y + end.labelDy}
              textAnchor={end.anchor}
              className={styles.networkLabel}>
              {line.code} · {product.TITLE}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="30" fill="#ffffff" stroke="#0b1f35" strokeWidth="8" />
      <circle cx={cx} cy={cy} r="9" fill="#0b1f35" />
      <text x={cx} y={cy + 58} textAnchor="middle" className={styles.networkTerminus}>
        {LANDING.NAME} — terminus
      </text>
    </svg>
  );
}

/* One drawn platform-sign motif per project without a thumbnail,
   each in its line colour. */
function LineMotif({ index, colour }: { index: number; colour: string }) {
  const common = {
    fill: "none",
    stroke: colour,
    strokeWidth: 7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg
      className={styles.motifSvg}
      viewBox="0 0 320 200"
      aria-hidden="true"
      focusable="false">
      {index === 2 && (
        <g {...common}>
          <path d="M52 96 L160 34 L268 96" />
          <path d="M78 88 V168 H242 V88" />
          <rect x="118" y="112" width="84" height="14" fill={colour} stroke="none" />
          <rect x="118" y="140" width="56" height="14" fill={colour} stroke="none" opacity="0.55" />
        </g>
      )}
      {index === 3 && (
        <g {...common}>
          <rect x="44" y="58" width="64" height="64" rx="8" />
          <rect x="128" y="58" width="64" height="64" rx="8" fill={colour} fillOpacity="0.16" />
          <rect x="212" y="58" width="64" height="64" rx="8" />
          <text x="76" y="104" textAnchor="middle" className={styles.motifLetter} fill={colour} stroke="none">S</text>
          <text x="160" y="104" textAnchor="middle" className={styles.motifLetter} fill={colour} stroke="none">C</text>
          <text x="244" y="104" textAnchor="middle" className={styles.motifLetter} fill={colour} stroke="none">R</text>
          <path d="M44 156 H276" strokeDasharray="2 14" />
        </g>
      )}
      {index === 4 && (
        <g {...common}>
          <path d="M84 138 V92 a76 62 0 0 1 152 0 v46" />
          <rect x="62" y="126" width="40" height="56" rx="12" fill={colour} stroke="none" />
          <rect x="218" y="126" width="40" height="56" rx="12" fill={colour} stroke="none" />
          {[0, 1, 2, 3, 4].map((bar) => (
            <line
              key={bar}
              x1={128 + bar * 16}
              y1={154 - [14, 30, 42, 26, 12][bar]}
              x2={128 + bar * 16}
              y2={154 + [14, 30, 42, 26, 12][bar]}
            />
          ))}
        </g>
      )}
      {index === 5 && (
        <g {...common}>
          <rect x="62" y="34" width="168" height="132" rx="8" />
          <rect x="86" y="58" width="120" height="16" fill={colour} stroke="none" opacity="0.8" />
          <rect x="86" y="90" width="120" height="16" fill={colour} stroke="none" opacity="0.45" />
          <rect x="86" y="122" width="76" height="16" fill={colour} stroke="none" opacity="0.45" />
          <path d="M216 128 L268 156 L238 162 L250 190 L232 196 L220 168 L198 186 Z" fill={colour} stroke="none" />
        </g>
      )}
      {index === 6 && (
        <g {...common}>
          {[
            [70, 60, 13],
            [140, 42, 9],
            [222, 66, 15],
            [96, 128, 10],
            [176, 112, 13],
            [256, 140, 9],
            [128, 166, 8],
            [238, 176, 7],
          ].map(([x, y, r], dot) => (
            <circle key={dot} cx={x} cy={y} r={r} fill={colour} fillOpacity={dot % 2 ? 0.35 : 0.85} stroke="none" />
          ))}
          <path d="M70 60 L176 112 L256 140 M140 42 L176 112 L96 128" strokeWidth="3" strokeDasharray="1 10" opacity="0.7" />
        </g>
      )}
      {index === 7 && (
        <g {...common}>
          <rect x="48" y="52" width="224" height="96" rx="6" />
          {[0, 1, 2, 3, 4, 5].map((hole) => (
            <g key={hole}>
              <rect x={62 + hole * 36} y="64" width="18" height="14" fill={colour} stroke="none" opacity="0.75" />
              <rect x={62 + hole * 36} y="122" width="18" height="14" fill={colour} stroke="none" opacity="0.75" />
            </g>
          ))}
          <path d="M138 84 L196 100 L138 116 Z" fill={colour} stroke="none" />
        </g>
      )}
      {index < 2 && (
        <g {...common}>
          <circle cx="160" cy="100" r="52" />
          <circle cx="160" cy="100" r="10" fill={colour} stroke="none" />
        </g>
      )}
    </svg>
  );
}

function Arrow() {
  return (
    <span className={styles.arrow} aria-hidden="true">
      →
    </span>
  );
}

export function StyleThirtyOneArchive() {
  const introKeywords = LANDING.KEYWORDS.slice(0, 3).join(", ");
  const aboutNotices = [
    { label: "Notice A — from the engineer", text: ABOUT.CONTENT1 },
    { label: "Notice B — biographical note", text: ABOUT.CONTENT2 },
    { label: "Notice C — further information", text: ABOUT.CONTENT3 },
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
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.main}>
        {/* Wayfinding bar */}
        <header className={styles.wayfindingBar}>
          <p className={styles.networkLabel}>
            Portfolio network <span aria-hidden="true">·</span> Style 31{" "}
            <span aria-hidden="true">·</span> Transit timetable
          </p>
          <p className={styles.networkCounts}>
            {PRODUCTS.length} lines <span aria-hidden="true">·</span>{" "}
            {TECHSTACK.ICONS.length} stations indexed{" "}
            <span aria-hidden="true">·</span> {LANDING.KEYWORDS.length} service
            qualities
          </p>
          <nav className={styles.wayfindingNav} aria-label="Sections on this page">
            <a href="#departures">
              Departures <Arrow />
            </a>
            <a href="#lines">
              Lines <Arrow />
            </a>
            <a href="#information">
              Information <Arrow />
            </a>
            <a href="#index">
              Station index <Arrow />
            </a>
            <a href="#notices">
              Service notices <Arrow />
            </a>
          </nav>
        </header>

        {/* Terminus station sign */}
        <section className={styles.terminusSign} aria-labelledby="station-name">
          <div className={styles.lineStripes} aria-hidden="true">
            {LINES.map((line) => (
              <span key={line.code} style={{ background: line.colour }} />
            ))}
          </div>
          <div className={styles.signBody}>
            <p className={styles.signKicker}>
              Terminus <span aria-hidden="true">·</span> all lines start here{" "}
              <span aria-hidden="true">·</span> station code ADE (design label)
            </p>
            <h1 id="station-name" className={styles.stationName}>
              {LANDING.NAME}
            </h1>
            <p className={styles.signRole}>
              {LANDING.ROLE} <Arrow /> {PRODUCTS.length} lines,{" "}
              {TECHSTACK.ICONS.length} stations, one engineer
            </p>
          </div>
          <div className={styles.tactileEdge} aria-hidden="true" />
        </section>

        {/* Passenger information + connections */}
        <section className={styles.infoPanel} aria-label="Passenger information">
          <div className={styles.infoText}>
            <h2 className={styles.panelHeading}>
              <span className={styles.infoRoundel} aria-hidden="true">
                i
              </span>
              Passenger information
            </h2>
            <p className={styles.introLine}>
              {LANDING.CONTENT} {introKeywords} — and every other quality
              listed on the service-qualities index below.
            </p>
            <p className={styles.extrasText}>{LANDING.EXTRAS}</p>
            <p className={styles.educationLine}>
              <span className={styles.educationLabel}>Education interchange</span>
              {EDUCATION.TITLE} — {EDUCATION.DEGREE}
            </p>
          </div>
          <div className={styles.connectionsBoard}>
            <h2 className={styles.panelHeading}>Connections</h2>
            <ul className={styles.connectionList}>
              {contactLinks.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer">
                    <span>{label}</span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>
            <p className={styles.connectionsNote}>
              All connections leave this station. Mind the gap between tabs.
            </p>
          </div>
        </section>

        {/* Service qualities index (keywords) */}
        <section className={styles.qualities} aria-labelledby="qualities-heading">
          <div className={styles.sectionSign}>
            <h2 id="qualities-heading">Service qualities index</h2>
            <p>
              {LANDING.KEYWORDS.length} qualities, in the order published.
              Qualities are design labels from the portfolio, not a service
              guarantee.
            </p>
          </div>
          <ol className={styles.qualityList}>
            {LANDING.KEYWORDS.map((keyword, index) => (
              <li key={keyword}>
                <span className={styles.qualityCode}>
                  Q{String(index + 1).padStart(2, "0")}
                </span>
                <span>{keyword}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Departure board */}
        <section
          id="departures"
          className={styles.departures}
          aria-labelledby="departures-heading">
          <div className={styles.sectionSign}>
            <h2 id="departures-heading">Departures</h2>
            <p>
              One row per line. There are no departure times on a portfolio
              network: platform numbers are design labels, stop counts are
              the true size of each project stack, and connections list only
              the links that actually exist.
            </p>
          </div>
          <div className={styles.board}>
            <table className={styles.boardTable}>
              <caption className={styles.boardCaption}>
                Departure board: {PRODUCTS.length} project lines from the{" "}
                {LANDING.NAME} terminus
              </caption>
              <thead>
                <tr>
                  <th scope="col">Line</th>
                  <th scope="col">Destination</th>
                  <th scope="col">Platform</th>
                  <th scope="col">Stops</th>
                  <th scope="col">Connections</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCTS.map((product, index) => {
                  const line = LINES[index];
                  return (
                    <tr key={product.TITLE}>
                      <td>
                        <span
                          className={styles.lineChip}
                          style={{ background: line.colour }}>
                          {line.code}
                        </span>
                      </td>
                      <th scope="row" className={styles.destinationCell}>
                        <a href={`#line-${index + 1}`}>
                          {product.TITLE} <Arrow />
                        </a>
                        <span className={styles.destinationCode}>
                          {line.station}
                        </span>
                      </th>
                      <td className={styles.tabular}>{index + 1}</td>
                      <td className={styles.tabular}>{product.STACK.length}</td>
                      <td className={styles.boardConnections}>
                        {connectionsOf(product).join(" · ")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <figure className={styles.networkFigure}>
            <NetworkDiagram />
            <figcaption>
              Schematic network diagram, not to scale. Each coloured line is
              one project; each stop dot is one technology in its stack. The
              departure board above and the line guides below carry the same
              information as text.
            </figcaption>
          </figure>
        </section>

        {/* Line guides (projects) */}
        <section id="lines" className={styles.lines} aria-labelledby="lines-heading">
          <div className={styles.sectionSign}>
            <h2 id="lines-heading">Line guides</h2>
            <p>
              Every line in full: route diagram, description, and the
              connections that exist for it. Stops are the real technologies
              in each project stack.
            </p>
          </div>

          {PRODUCTS.map((product, index) => {
            const line = LINES[index];
            const thumbnail = thumbnailOf(product);
            return (
              <article
                key={product.TITLE}
                id={`line-${index + 1}`}
                className={styles.lineGuide}
                style={{ "--line": line.colour } as CSSProperties}
                aria-labelledby={`line-${index + 1}-title`}>
                <header className={styles.lineBand}>
                  <span className={styles.lineBandCode}>{line.code}</span>
                  <h3 id={`line-${index + 1}-title`} className={styles.lineBandTitle}>
                    {product.TITLE}
                  </h3>
                  <span className={styles.lineBandMeta}>
                    {line.station} <span aria-hidden="true">·</span> platform{" "}
                    {index + 1} <span aria-hidden="true">·</span>{" "}
                    {product.STACK.length} stops <Arrow />
                  </span>
                </header>

                <div className={styles.lineBody}>
                  <div className={styles.lineText}>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))}
                    <div className={styles.lineConnections}>
                      <span className={styles.lineConnectionsLabel}>
                        Connections from this line
                      </span>
                      <ul>
                        {product.LINKS.LINK ? (
                          <li>
                            <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                              Live site <Arrow />
                            </a>
                          </li>
                        ) : null}
                        {product.LINKS.CODE ? (
                          <li>
                            <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                              Code <Arrow />
                            </a>
                          </li>
                        ) : null}
                        {product.LINKS.VIDEO ? (
                          <li>
                            <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                              Video <Arrow />
                            </a>
                          </li>
                        ) : null}
                      </ul>
                    </div>
                  </div>

                  <figure className={styles.posterFigure}>
                    {thumbnail ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={thumbnail}
                        alt={`Screenshot of ${product.TITLE}`}
                        loading="lazy"
                      />
                    ) : (
                      <LineMotif index={index} colour={line.colour} />
                    )}
                    <figcaption>
                      {line.code} platform poster —{" "}
                      {thumbnail
                        ? `${product.TITLE} screenshot`
                        : `drawn sign for ${product.TITLE}, no screenshot on file`}
                    </figcaption>
                  </figure>
                </div>

                <div className={styles.routeDiagram}>
                  <p className={styles.routeLabel}>
                    {line.code} route diagram — {product.STACK.length} stops
                    from {LANDING.NAME} terminus
                  </p>
                  <ol className={styles.stopList}>
                    {product.STACK.map((tech, stopIndex) => (
                      <li
                        key={`${tech}-${stopIndex}`}
                        className={
                          stopIndex === 0
                            ? styles.stopFirst
                            : stopIndex === product.STACK.length - 1
                              ? styles.stopLast
                              : styles.stop
                        }>
                        <span className={styles.stopDot} aria-hidden="true" />
                        <span className={styles.stopName}>
                          {prettyTechName(tech)}
                        </span>
                        <span className={styles.stopNumber}>
                          {String(stopIndex + 1).padStart(2, "0")}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            );
          })}
        </section>

        {/* Passenger information notices (about) */}
        <section
          id="information"
          className={styles.information}
          aria-labelledby="information-heading">
          <div className={styles.sectionSign}>
            <h2 id="information-heading">Passenger information</h2>
            <p>
              Three notices, printed in full and in order. Notice B is the
              third-person biographical note; Notices A and C are in the
              engineer&apos;s own voice.
            </p>
          </div>
          <div className={styles.noticeGrid}>
            {aboutNotices.map((notice) => (
              <article key={notice.label} className={styles.infoNotice}>
                <h3>
                  <span className={styles.infoRoundel} aria-hidden="true">
                    i
                  </span>
                  {notice.label}
                </h3>
                {paragraphs(notice.text).map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </article>
            ))}
            <article className={styles.educationPanel}>
              <h3>
                <span className={styles.infoRoundel} aria-hidden="true">
                  i
                </span>
                Education interchange
              </h3>
              <p className={styles.educationSchool}>{EDUCATION.TITLE}</p>
              <p>{EDUCATION.DEGREE}</p>
              <p className={styles.educationNote}>
                Change here for the {PRODUCTS.length} project lines above.
              </p>
            </article>
          </div>
        </section>

        {/* Station index (full stack) */}
        <section id="index" className={styles.stationIndex} aria-labelledby="index-heading">
          <div className={styles.sectionSign}>
            <h2 id="index-heading">Station index</h2>
            <p>
              All {TECHSTACK.ICONS.length} technologies in the full stack,
              with the project lines that actually stop at each one. A stop
              marked index-only is in the stack but on no project line above;
              it is not given a fake line.
            </p>
          </div>
          <div className={styles.indexPanel}>
            <table className={styles.indexTable}>
              <caption className={styles.indexCaption}>
                Station index: {TECHSTACK.ICONS.length} technologies and the
                lines serving each
              </caption>
              <thead>
                <tr>
                  <th scope="col">Code</th>
                  <th scope="col">Station</th>
                  <th scope="col">Lines serving</th>
                </tr>
              </thead>
              <tbody>
                {TECHSTACK.ICONS.map((tech, index) => {
                  const serving = linesServing(tech);
                  return (
                    <tr key={tech}>
                      <td className={styles.indexCode}>
                        S{String(index + 1).padStart(2, "0")}
                      </td>
                      <th scope="row">{prettyTechName(tech)}</th>
                      <td>
                        {serving.length > 0 ? (
                          <span className={styles.servingChips}>
                            {serving.map((line) => (
                              <span
                                key={line.code}
                                className={styles.servingChip}
                                style={{ background: line.colour }}>
                                {line.code}
                              </span>
                            ))}
                          </span>
                        ) : (
                          <span className={styles.indexOnly}>index-only</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Service notices (blog) */}
        <section id="notices" className={styles.serviceNotices} aria-labelledby="notices-heading">
          <div className={styles.sectionSign}>
            <h2 id="notices-heading">Service notices</h2>
            <p>
              {BLOGPOSTS.length} notices currently posted. Both links leave
              this station.
            </p>
          </div>
          <div className={styles.noticeBoards}>
            {BLOGPOSTS.map((post, index) => (
              <article key={post.LINK} className={styles.serviceNotice}>
                <p className={styles.serviceNoticeLabel}>
                  Service notice N{index + 1}
                </p>
                <h3>
                  <a href={post.LINK} target="_blank" rel="noreferrer">
                    {post.TITLE} <Arrow />
                  </a>
                </h3>
              </article>
            ))}
          </div>
        </section>

        {/* Way out */}
        <footer className={styles.wayOut}>
          <div className={styles.lineStripes} aria-hidden="true">
            {LINES.map((line) => (
              <span key={line.code} style={{ background: line.colour }} />
            ))}
          </div>
          <p className={styles.wayOutLabel}>
            Way out <Arrow />
          </p>
          <p className={styles.wayOutName}>
            {LANDING.NAME} — {LANDING.ROLE}
          </p>
          <p className={styles.wayOutMeta}>
            Style 31, transit timetable. Portfolio network only: no real
            operator, route, fare, or schedule is claimed anywhere on this
            page.
          </p>
          <ul className={styles.wayOutLinks}>
            {contactLinks.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer">
                  {label} <Arrow />
                </a>
              </li>
            ))}
          </ul>
          <div className={styles.tactileEdge} aria-hidden="true" />
        </footer>
      </main>

      <FavoritesFooter />
      <StylePager currentStyle={31} archive />
    </div>
  );
}
