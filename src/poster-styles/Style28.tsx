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
import styles from "../../styles/Style28.module.css";

/*
  Style 28, Bauhaus / De Stijl, Path A.
  There is no create-graphics catalogue reference for this look, so the
  art direction is built from first principles: the portfolio drawn as
  the floor plan of a small house for the work. Everything is
  orthogonal. Black lines are walls and they overshoot their junctions
  the way De Stijl planes slide past one another; red, blue and yellow
  are flat rectangular planes, never decoration pasted on top. There
  are no circles, no triangles and no diagonals anywhere on the sheet.
  Colour never carries meaning alone: every coloured plane also has a
  number, a label or a word on it.
*/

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
    Figma: "Figma",
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

/* The plan of the house, drawn once in the hero. Walls overshoot,
   planes slide past the walls, doorways are gaps in the black. */
function HeroPlan() {
  return (
    <svg
      viewBox="0 0 560 480"
      className={styles.planSvg}
      aria-hidden="true"
      focusable="false">
      {/* sliding planes, behind and past the walls */}
      <rect x="352" y="0" width="150" height="196" fill="#c8102e" />
      <rect x="0" y="330" width="212" height="150" fill="#1e3fae" />
      <rect x="428" y="300" width="132" height="110" fill="#f2c200" />
      <rect x="96" y="52" width="150" height="96" fill="#e9edf8" />
      {/* outer walls, with a doorway gap low on the right */}
      <rect x="64" y="64" width="400" height="14" fill="#141414" />
      <rect x="64" y="64" width="14" height="340" fill="#141414" />
      <rect x="64" y="390" width="400" height="14" fill="#141414" />
      <rect x="450" y="64" width="14" height="196" fill="#141414" />
      <rect x="450" y="318" width="14" height="86" fill="#141414" />
      {/* partitions, overshooting their junctions */}
      <rect x="262" y="40" width="12" height="240" fill="#141414" />
      <rect x="40" y="252" width="300" height="12" fill="#141414" />
      <rect x="356" y="252" width="12" height="176" fill="#141414" />
      {/* furniture as plain rectangles: table, bench, shelf */}
      <rect x="104" y="292" width="118" height="58" fill="none" stroke="#141414" strokeWidth="8" />
      <rect x="300" y="104" width="104" height="26" fill="#141414" />
      <rect x="104" y="176" width="26" height="52" fill="#c8102e" />
      <rect x="392" y="292" width="40" height="40" fill="#141414" />
      {/* dimension line under the plan */}
      <rect x="64" y="448" width="400" height="4" fill="#141414" />
      <rect x="64" y="436" width="4" height="28" fill="#141414" />
      <rect x="260" y="436" width="4" height="28" fill="#141414" />
      <rect x="460" y="436" width="4" height="28" fill="#141414" />
    </svg>
  );
}

/* One rectangular motif per room, drawn in the plan language.
   No circles, no diagonals: each product reduced to its plan. */
function RoomMotif({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 640 300",
    className: styles.motifSvg,
    "aria-hidden": true,
    focusable: false,
  } as const;

  switch (index) {
    case 0:
      /* Jamroom: concentric rectangular rooms, instrument bars right. */
      return (
        <svg {...common}>
          <rect x="70" y="30" width="300" height="240" fill="none" stroke="#141414" strokeWidth="12" />
          <rect x="120" y="70" width="200" height="160" fill="none" stroke="#c8102e" strokeWidth="12" />
          <rect x="170" y="110" width="100" height="80" fill="#1e3fae" />
          <rect x="440" y="30" width="26" height="240" fill="#141414" />
          <rect x="492" y="80" width="26" height="190" fill="#f2c200" />
          <rect x="544" y="130" width="26" height="140" fill="#c8102e" />
        </svg>
      );
    case 1:
      /* Shift Calendarizer: a calendar of square rooms, three filled. */
      return (
        <svg {...common}>
          {[0, 1, 2, 3, 4, 5].map((col) =>
            [0, 1, 2].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={56 + col * 92}
                y={36 + row * 80}
                width="72"
                height="60"
                fill={
                  col === 1 && row === 0
                    ? "#c8102e"
                    : col === 4 && row === 1
                      ? "#f2c200"
                      : col === 2 && row === 2
                        ? "#1e3fae"
                        : "#ffffff"
                }
                stroke="#141414"
                strokeWidth="7"
              />
            ))
          )}
        </svg>
      );
    case 2:
      /* Shelter Donation Manager: a house built of stepped rectangles. */
      return (
        <svg {...common}>
          <rect x="260" y="24" width="120" height="34" fill="#c8102e" />
          <rect x="196" y="58" width="248" height="34" fill="#c8102e" />
          <rect x="132" y="92" width="376" height="34" fill="#141414" />
          <rect x="164" y="126" width="312" height="140" fill="#ffffff" stroke="#141414" strokeWidth="10" />
          <rect x="282" y="176" width="76" height="90" fill="#1e3fae" />
          <rect x="196" y="156" width="44" height="44" fill="#f2c200" stroke="#141414" strokeWidth="6" />
          <rect x="404" y="156" width="44" height="44" fill="#141414" />
          <rect x="96" y="266" width="448" height="10" fill="#141414" />
        </svg>
      );
    case 3:
      /* Scrabble Buddy: letter tiles climbing in orthogonal steps. */
      return (
        <svg {...common}>
          <rect x="56" y="196" width="84" height="84" fill="#f2c200" stroke="#141414" strokeWidth="7" />
          <rect x="168" y="150" width="84" height="84" fill="#ffffff" stroke="#141414" strokeWidth="7" />
          <rect x="280" y="104" width="84" height="84" fill="#c8102e" stroke="#141414" strokeWidth="7" />
          <rect x="392" y="58" width="84" height="84" fill="#1e3fae" stroke="#141414" strokeWidth="7" />
          <rect x="504" y="24" width="62" height="62" fill="#141414" />
          <rect x="86" y="226" width="24" height="24" fill="#141414" />
          <rect x="310" y="134" width="24" height="24" fill="#ffffff" />
          <rect x="56" y="288" width="528" height="8" fill="#141414" />
        </svg>
      );
    case 4:
      /* Audiobook Generator: a shelf bar over waveform columns. */
      return (
        <svg {...common}>
          <rect x="70" y="40" width="500" height="30" fill="#1e3fae" />
          <rect x="292" y="40" width="56" height="56" fill="#f2c200" stroke="#141414" strokeWidth="6" />
          {[70, 140, 210, 280, 350, 420, 490].map((x, i) => (
            <rect
              key={x}
              x={x}
              y={270 - [90, 150, 70, 170, 100, 140, 80][i]}
              width="40"
              height={[90, 150, 70, 170, 100, 140, 80][i]}
              fill={i % 3 === 0 ? "#c8102e" : i % 3 === 1 ? "#141414" : "#f2c200"}
            />
          ))}
          <rect x="40" y="270" width="560" height="10" fill="#141414" />
        </svg>
      );
    case 5:
      /* Smart Autofill: form fields filled one after another. */
      return (
        <svg {...common}>
          <rect x="90" y="26" width="340" height="248" fill="#ffffff" stroke="#141414" strokeWidth="10" />
          <rect x="122" y="56" width="276" height="42" fill="#f2c200" stroke="#141414" strokeWidth="6" />
          <rect x="122" y="122" width="276" height="42" fill="#1e3fae" />
          <rect x="122" y="188" width="180" height="42" fill="#c8102e" />
          <rect x="470" y="122" width="96" height="26" fill="#141414" />
          <rect x="540" y="96" width="26" height="78" fill="#141414" />
          <rect x="470" y="206" width="52" height="52" fill="#f2c200" stroke="#141414" strokeWidth="6" />
        </svg>
      );
    case 6:
      /* Icon Ether: rectangles of many sizes adrift in one room. */
      return (
        <svg {...common}>
          <rect x="40" y="24" width="560" height="252" fill="none" stroke="#141414" strokeWidth="10" />
          <rect x="84" y="64" width="72" height="72" fill="#c8102e" />
          <rect x="212" y="44" width="48" height="48" fill="#1e3fae" />
          <rect x="320" y="84" width="96" height="40" fill="#f2c200" stroke="#141414" strokeWidth="6" />
          <rect x="484" y="52" width="58" height="58" fill="#141414" />
          <rect x="120" y="190" width="110" height="34" fill="#1e3fae" />
          <rect x="292" y="168" width="54" height="54" fill="#ffffff" stroke="#141414" strokeWidth="7" />
          <rect x="420" y="176" width="84" height="84" fill="#c8102e" />
          <rect x="540" y="196" width="34" height="34" fill="#f2c200" stroke="#141414" strokeWidth="5" />
        </svg>
      );
    default:
      /* Bord: a row of film frames, one of them lit. */
      return (
        <svg {...common}>
          <rect x="48" y="48" width="544" height="204" fill="#141414" />
          <rect x="80" y="80" width="112" height="140" fill="#fafaf7" />
          <rect x="224" y="80" width="112" height="140" fill="#c8102e" />
          <rect x="368" y="80" width="112" height="140" fill="#1e3fae" />
          <rect x="512" y="80" width="48" height="140" fill="#f2c200" />
          <rect x="112" y="118" width="48" height="64" fill="#f2c200" stroke="#141414" strokeWidth="6" />
          <rect x="256" y="118" width="48" height="64" fill="#ffffff" />
          <rect x="400" y="118" width="48" height="64" fill="#fafaf7" />
        </svg>
      );
  }
}

function ProductLinks({ product }: { product: (typeof PRODUCTS)[number] }) {
  return (
    <div className={styles.roomLinks}>
      {product.LINKS.LINK ? (
        <a className={styles.linkLive} href={product.LINKS.LINK} target="_blank" rel="noreferrer">
          Live site <span aria-hidden="true">→</span>
        </a>
      ) : null}
      {product.LINKS.CODE ? (
        <a className={styles.linkCode} href={product.LINKS.CODE} target="_blank" rel="noreferrer">
          Code <span aria-hidden="true">→</span>
        </a>
      ) : null}
      {product.LINKS.VIDEO ? (
        <a className={styles.linkVideo} href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
          Video <span aria-hidden="true">→</span>
        </a>
      ) : null}
    </div>
  );
}

const aboutRooms = [
  { label: "room a", voice: "in my words", text: ABOUT.CONTENT1 },
  { label: "room b", voice: "in their words", text: ABOUT.CONTENT2 },
  { label: "room c", voice: "in my words, continued", text: ABOUT.CONTENT3 },
] as const;

/* Curated filled cells in the schedule, so the primaries land
   asymmetrically instead of on a mechanical every-nth rhythm. */
const keywordFills: Record<number, string> = {
  0: styles.fillRed,
  5: styles.fillBlue,
  11: styles.fillYellow,
  17: styles.fillBlack,
  19: styles.fillRed,
  24: styles.fillBlue,
};

export function Style28() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 28: Bauhaus and De Stijl`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Josefin+Sans:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <div className={styles.sheet}>
          {/* ---------- the title block ---------- */}
          <header className={styles.hero}>
            <div className={styles.heroName}>
              <p className={styles.kicker}>
                <span className={styles.kickerSquare} aria-hidden="true" />
                style 28 · a house for the work, drawn to measure
              </p>
              <h1 className={styles.name} aria-label={LANDING.NAME}>
                <span>adele</span>
                <span>
                  beitvashahi<span className={styles.nameStop} aria-hidden="true" />
                </span>
              </h1>
              <p className={styles.role}>{LANDING.ROLE.toLowerCase()}</p>
              <p className={styles.dimension} aria-hidden="true">
                <span>{PRODUCTS.length} rooms</span>
                <span>{LANDING.KEYWORDS.length} qualities</span>
                <span>{TECHSTACK.ICONS.length} materials</span>
              </p>
            </div>

            <div className={styles.heroPlan}>
              <HeroPlan />
              <p className={styles.planCaption}>
                fig. 1 — plan of the portfolio. walls in black, planes in
                red, blue and yellow. every room below is built work.
              </p>
            </div>

            <div className={styles.heroIntro}>
              <p className={styles.intro}>
                {LANDING.CONTENT}{" "}
                <strong>accessible, fast, secure,</strong> and thoughtfully
                written.
              </p>
              <p className={styles.extras}>{LANDING.EXTRAS}</p>
            </div>

            <div className={styles.titleBlock}>
              <dl>
                <div>
                  <dt>drawn by</dt>
                  <dd>{LANDING.NAME.toLowerCase()}</dd>
                </div>
                <div>
                  <dt>trade</dt>
                  <dd>{LANDING.ROLE.toLowerCase()}</dd>
                </div>
                <div>
                  <dt>trained at</dt>
                  <dd>
                    {EDUCATION.TITLE.toLowerCase()} ·{" "}
                    {EDUCATION.DEGREE.toLowerCase()}
                  </dd>
                </div>
                <div>
                  <dt>sheet</dt>
                  <dd>28 of 34 · scale 1:1 · all walls load-bearing</dd>
                </div>
              </dl>
            </div>

            <nav className={styles.contacts} aria-label="Contact links">
              {contactLinks.map(([label, href], index) => (
                <a
                  key={label}
                  href={href}
                  className={`${styles.contact} ${styles[`contact${index}`]}`}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer">
                  <span>{label}</span>
                  <span aria-hidden="true" className={styles.contactArrow}>
                    →
                  </span>
                </a>
              ))}
            </nav>
          </header>

          {/* ---------- schedule of qualities ---------- */}
          <section aria-labelledby="s28-qualities">
            <div className={styles.sectionHead}>
              <h2 id="s28-qualities">schedule of qualities</h2>
              <span>{LANDING.KEYWORDS.length} entries, specified</span>
            </div>
            <ol className={styles.schedule}>
              {LANDING.KEYWORDS.map((keyword, index) => (
                <li key={keyword} className={keywordFills[index]}>
                  <span className={styles.cellNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.cellText}>{keyword}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- the rooms: eight products ---------- */}
          <section aria-labelledby="s28-rooms">
            <div className={styles.sectionHead}>
              <h2 id="s28-rooms">the rooms</h2>
              <span>{PRODUCTS.length} built works, sharing walls</span>
            </div>
            <p className={styles.sectionNote}>
              Eight products set as rooms in one plan. The black between
              them is wall, not margin: each room is sized by the work it
              holds, and every door is a link out to the real thing.
            </p>
            <div className={styles.rooms}>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
                return (
                  <article
                    key={product.TITLE}
                    className={`${styles.room} ${styles[`roomSpan${index % 4}`]} ${styles[`roomTint${index % 4}`]}`}>
                    <div className={styles.roomHead}>
                      <span className={styles.roomNumber}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3>{product.TITLE.toLowerCase()}</h3>
                      <span className={styles.roomTag} aria-hidden="true">
                        room {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <figure className={styles.roomFigure}>
                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={`${product.TITLE} preview`}
                          loading="lazy"
                        />
                      ) : (
                        <span className={styles.motifPanel} aria-hidden="true">
                          <RoomMotif index={index} />
                        </span>
                      )}
                      <figcaption>
                        {thumbnail
                          ? `room ${String(index + 1).padStart(2, "0")} · elevation, from the built work`
                          : `room ${String(index + 1).padStart(2, "0")} · plan drawing, no elevation on file`}
                      </figcaption>
                    </figure>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph} className={styles.roomText}>
                        {paragraph}
                      </p>
                    ))}
                    <p className={styles.materialsLabel}>
                      materials — {product.TITLE.toLowerCase()}
                    </p>
                    <ul
                      className={styles.materials}
                      aria-label={`${product.TITLE} technology stack`}>
                      {product.STACK.map((tech) => (
                        <li key={tech}>{prettyTechName(tech)}</li>
                      ))}
                    </ul>
                    <ProductLinks product={product} />
                  </article>
                );
              })}
            </div>
          </section>

          {/* ---------- about, three rooms and a foundation ---------- */}
          <section aria-labelledby="s28-about">
            <div className={styles.sectionHead}>
              <h2 id="s28-about">about the builder</h2>
              <span>three rooms, one foundation</span>
            </div>
            <div className={styles.aboutRooms}>
              {aboutRooms.map((room, index) => (
                <article
                  key={room.label}
                  className={`${styles.aboutRoom} ${styles[`aboutSpan${index}`]}`}>
                  <p className={styles.aboutHead}>
                    <span aria-hidden="true" className={styles.aboutSquare} />
                    {room.label} · {room.voice}
                  </p>
                  {room.text.split("\n\n").map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </article>
              ))}
            </div>
            <div className={styles.foundation}>
              <p className={styles.foundationLabel}>foundation</p>
              <p className={styles.foundationTitle}>
                {EDUCATION.TITLE.toLowerCase()}
              </p>
              <p className={styles.foundationDegree}>
                {EDUCATION.DEGREE.toLowerCase()}
              </p>
            </div>
          </section>

          {/* ---------- materials index: full tech stack ---------- */}
          <section aria-labelledby="s28-materials">
            <div className={styles.sectionHead}>
              <h2 id="s28-materials">materials index</h2>
              <span>{TECHSTACK.ICONS.length} tools on site</span>
            </div>
            <ol className={styles.materialsIndex}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li key={tech}>
                  <span
                    aria-hidden="true"
                    className={`${styles.materialSquare} ${styles[`square${index % 4}`]}`}
                  />
                  <span className={styles.cellNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{prettyTechName(tech)}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- notices: blog ---------- */}
          <section aria-labelledby="s28-notes">
            <div className={styles.sectionHead}>
              <h2 id="s28-notes">notices on the wall</h2>
              <span>{BLOGPOSTS.length} pinned up</span>
            </div>
            <div className={styles.notices}>
              {BLOGPOSTS.map((post, index) => (
                <a
                  key={post.LINK}
                  className={styles.notice}
                  href={post.LINK}
                  target="_blank"
                  rel="noreferrer">
                  <span className={styles.noticeNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.noticeTitle}>{post.TITLE}</span>
                  <span aria-hidden="true" className={styles.noticeArrow}>
                    →
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* ---------- colophon title block ---------- */}
          <footer className={styles.colophon}>
            <div className={styles.colophonMain}>
              <p className={styles.colophonName}>
                {LANDING.NAME.toLowerCase()}
                <span className={styles.nameStop} aria-hidden="true" />
              </p>
              <p className={styles.colophonLine}>
                {LANDING.ROLE.toLowerCase()} · {EDUCATION.TITLE.toLowerCase()}{" "}
                · {EDUCATION.DEGREE.toLowerCase()}
              </p>
              <p className={styles.colophonNote}>
                A contemporary portfolio drawn as a plan in primary planes.
                No historical school, workshop or movement affiliation is
                claimed; the walls are the hanging system and the work is
                the house.
              </p>
            </div>
            <nav className={styles.colophonLinks} aria-label="Contact links, repeated">
              {contactLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer">
                  {label} <span aria-hidden="true">→</span>
                </a>
              ))}
            </nav>
          </footer>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={28} />
    </>
  );
}
