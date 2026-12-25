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
import styles from "../../../styles/archive/Style11Archive.module.css";

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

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

/* Deterministic soft specks where the scene hazes into the paper. */
const specks = Array.from({ length: 90 }, (_, i) => {
  const x = (i * 137 + 41) % 1200;
  const y = 8 + ((i * 89 + 23) % 300);
  const r = 1.6 + ((i * 7) % 5) * 1.1;
  const o = 0.16 + ((i * 13) % 10) * 0.07;
  return { x, y, r, o, key: i };
});

const flowerDots = Array.from({ length: 70 }, (_, i) => {
  const left = i % 2 === 0;
  const x = left ? 60 + ((i * 53) % 330) : 810 + ((i * 47) % 330);
  const y = 545 + ((i * 31) % 130);
  const r = 3 + ((i * 5) % 4);
  return { x, y, r, key: i, warm: i % 3 !== 0 };
});

/* The sunlit garden and loggia, drawn in code. Reused small in the
   ORIGINAL inset so the inset honestly shows the same drawn scene. */
function GardenScene({ idPrefix, small }: { idPrefix: string; small?: boolean }) {
  const sky = `${idPrefix}-sky`;
  const hill = `${idPrefix}-hill`;
  const lawn = `${idPrefix}-lawn`;
  const dots = `${idPrefix}-dots`;
  const fade = `${idPrefix}-fade`;
  return (
    <svg
      className={small ? styles.sceneSmall : styles.scene}
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Drawn sunlit garden with a loggia, cypress trees and flower beds dissolving into ivory paper">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7e8c3" />
          <stop offset="55%" stopColor="#f3d9a4" />
          <stop offset="100%" stopColor="#eec98e" />
        </linearGradient>
        <linearGradient id={hill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a9a5b" />
          <stop offset="100%" stopColor="#5c703f" />
        </linearGradient>
        <linearGradient id={lawn} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6d8148" />
          <stop offset="100%" stopColor="#42552e" />
        </linearGradient>
        <pattern id={dots} width="11" height="11" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.7" fill="#7a2d1e" opacity="0.5" />
        </pattern>
        <linearGradient id={fade} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000" />
          <stop offset="34%" stopColor="#555" />
          <stop offset="58%" stopColor="#bbb" />
          <stop offset="78%" stopColor="#fff" />
          <stop offset="100%" stopColor="#fff" />
        </linearGradient>
        <mask id={`${idPrefix}-mask`}>
          <rect x="0" y="0" width="1200" height="700" fill={`url(#${fade})`} />
          {specks.map((s) => (
            <circle key={s.key} cx={s.x} cy={s.y} r={s.r + 2.4} fill="#fff" opacity={s.o} />
          ))}
        </mask>
      </defs>

      <g mask={small ? undefined : `url(#${idPrefix}-mask)`}>
        <rect x="0" y="0" width="1200" height="700" fill={`url(#${sky})`} />
        {/* sun, screened */}
        <circle cx="905" cy="150" r="92" fill="#e8a33d" />
        <circle cx="905" cy="150" r="92" fill={`url(#${dots})`} />
        <circle cx="905" cy="150" r="118" fill="none" stroke="#c97e2c" strokeWidth="3" opacity="0.55" />
        {/* birds */}
        <g stroke="#4a3a26" strokeWidth="3.4" fill="none" strokeLinecap="round" opacity="0.75">
          <path d="M238 128 q14 -12 28 0 q14 -12 28 0" />
          <path d="M330 96 q11 -10 22 0 q11 -10 22 0" />
          <path d="M160 180 q10 -9 20 0 q10 -9 20 0" />
        </g>
        {/* distant hills */}
        <path d="M0 392 C180 300 340 330 520 372 C720 418 900 330 1200 386 L1200 700 L0 700 Z" fill={`url(#${hill})`} opacity="0.82" />
        <path d="M0 448 C220 386 430 420 640 446 C860 474 1030 420 1200 452 L1200 700 L0 700 Z" fill="#55683a" opacity="0.9" />

        {/* loggia */}
        <g>
          <rect x="408" y="330" width="384" height="196" fill="#e9d3a8" />
          <rect x="408" y="330" width="384" height="196" fill={`url(#${dots})`} opacity="0.35" />
          <path d="M382 336 L600 252 L818 336 Z" fill="#a64a2c" />
          <path d="M382 336 L600 252 L818 336" fill="none" stroke="#7c331d" strokeWidth="7" />
          <g stroke="#8a3d24" strokeWidth="3" opacity="0.65">
            <path d="M440 318 L600 256 L760 318" fill="none" />
            <path d="M496 300 L600 260 L704 300" fill="none" />
          </g>
          <rect x="566" y="282" width="68" height="46" fill="#f2e2ba" stroke="#8a6a3c" strokeWidth="4" />
          <circle cx="600" cy="305" r="13" fill="#b3502f" />
          {/* arches */}
          {[448, 540, 632].map((x) => (
            <g key={x}>
              <path d={`M${x} 526 L${x} 408 A34 34 0 0 1 ${x + 68} 408 L${x + 68} 526 Z`} fill="#5d4630" />
              <path d={`M${x + 9} 526 L${x + 9} 412 A25 25 0 0 1 ${x + 59} 412 L${x + 59} 526 Z`} fill="#8a6a45" opacity="0.85" />
            </g>
          ))}
          <rect x="392" y="520" width="416" height="16" fill="#c9a86a" />
          {/* climbing roses */}
          <g fill="#b3502f">
            {Array.from({ length: 16 }, (_, i) => (
              <circle key={i} cx={414 + ((i * 61) % 372)} cy={344 + ((i * 37) % 150)} r={4 + (i % 3) * 1.6} opacity="0.9" />
            ))}
          </g>
          <g fill="#5c703f">
            {Array.from({ length: 14 }, (_, i) => (
              <ellipse key={i} cx={424 + ((i * 71) % 356)} cy={352 + ((i * 43) % 146)} rx="11" ry="5" transform={`rotate(${(i * 29) % 70 - 35} ${424 + ((i * 71) % 356)} ${352 + ((i * 43) % 146)})`} opacity="0.85" />
            ))}
          </g>
        </g>

        {/* cypresses */}
        {[300, 356, 848, 908].map((x, i) => (
          <g key={x}>
            <rect x={x - 4} y="512" width="8" height="34" fill="#5d4630" />
            <path
              d={`M${x} ${196 + (i % 2) * 34} C${x + 30} ${300 + (i % 2) * 20} ${x + 24} 430 ${x + 13} 522 L${x - 13} 522 C${x - 24} 430 ${x - 30} ${300 + (i % 2) * 20} ${x} ${196 + (i % 2) * 34} Z`}
              fill="#33482a"
            />
            <path d={`M${x - 6} ${240 + (i % 2) * 30} C${x + 8} 340 ${x + 4} 440 ${x - 2} 516`} fill="none" stroke="#5c7a44" strokeWidth="5" opacity="0.8" />
          </g>
        ))}

        {/* olive tree, left */}
        <g>
          <path d="M150 540 C142 470 150 430 128 386 M150 540 C162 478 188 448 224 424 M150 540 C148 486 132 452 104 428" fill="none" stroke="#6a5136" strokeWidth="13" strokeLinecap="round" />
          <g fill="#6d8148">
            <ellipse cx="128" cy="372" rx="104" ry="58" />
            <ellipse cx="224" cy="404" rx="82" ry="48" opacity="0.92" />
            <ellipse cx="78" cy="414" rx="70" ry="44" opacity="0.92" />
          </g>
          <g fill="#93a75e">
            {Array.from({ length: 22 }, (_, i) => (
              <ellipse key={i} cx={52 + ((i * 47) % 250)} cy={338 + ((i * 29) % 104)} rx="13" ry="5" transform={`rotate(${(i * 37) % 80 - 40} ${52 + ((i * 47) % 250)} ${338 + ((i * 29) % 104)})`} opacity="0.9" />
            ))}
          </g>
        </g>
        {/* round tree, right */}
        <g>
          <path d="M1052 546 C1048 486 1040 452 1014 420 M1052 546 C1060 490 1082 458 1110 436" fill="none" stroke="#6a5136" strokeWidth="12" strokeLinecap="round" />
          <ellipse cx="1058" cy="392" rx="108" ry="66" fill="#5c703f" />
          <ellipse cx="1006" cy="420" rx="72" ry="46" fill="#6d8148" opacity="0.95" />
          <g fill="#b3502f">
            {Array.from({ length: 12 }, (_, i) => (
              <circle key={i} cx={972 + ((i * 41) % 180)} cy={352 + ((i * 31) % 88)} r="5" opacity="0.92" />
            ))}
          </g>
        </g>

        {/* lawn, path, beds */}
        <path d="M0 526 L1200 526 L1200 700 L0 700 Z" fill={`url(#${lawn})`} />
        <path d="M552 700 L586 534 L614 534 L652 700 Z" fill="#e3c896" />
        <g stroke="#b99a62" strokeWidth="4">
          <path d="M578 576 L626 576" />
          <path d="M570 620 L636 620" />
          <path d="M560 664 L646 664" />
        </g>
        <path d="M0 560 C180 536 360 548 520 560 L520 700 L0 700 Z" fill="#4c6134" opacity="0.85" />
        <path d="M1200 560 C1020 536 840 548 680 560 L680 700 L1200 700 Z" fill="#4c6134" opacity="0.85" />
        {flowerDots.map((f) => (
          <circle key={f.key} cx={f.x} cy={f.y} r={f.r} fill={f.warm ? "#c25436" : "#e8c96a"} opacity="0.95" />
        ))}
        <g stroke="#33482a" strokeWidth="4" strokeLinecap="round" opacity="0.8">
          {Array.from({ length: 18 }, (_, i) => {
            const x = 40 + i * 64;
            return <path key={i} d={`M${x} 694 q4 -22 12 -30 M${x + 14} 694 q-2 -20 -10 -28`} fill="none" />;
          })}
        </g>
        {/* halftone screen over the whole scene */}
        <rect x="0" y="0" width="1200" height="700" fill={`url(#${dots})`} opacity="0.28" />
      </g>
      {/* specks drifting into the paper above the scene */}
      {!small && (
      <g fill="#a64a2c">
        {specks.slice(0, 46).map((s) => (
          <circle key={s.key} cx={s.x} cy={s.y * 0.72} r={s.r} opacity={s.o * 0.75} />
        ))}
      </g>
      )}
    </svg>
  );
}

/* Small drawn motifs for plates without a thumbnail, one per project. */
function PlateMotif({ index, title }: { index: number; title: string }) {
  const ink = "#33482a";
  const red = "#a63a2a";
  const ochre = "#c98a2d";
  const common = {
    fill: "none",
    stroke: ink,
    strokeWidth: 5,
    strokeLinecap: "round" as const,
  };
  return (
    <svg
      className={styles.motif}
      viewBox="0 0 400 300"
      role="img"
      aria-label={`Drawn halftone motif for ${title}`}>
      <rect x="0" y="0" width="400" height="300" fill="#efe0bd" />
      <circle cx="330" cy="58" r="34" fill={ochre} opacity="0.85" />
      {index === 0 && (
        <g {...common}>
          {[34, 62, 90, 118].map((r) => (
            <circle key={r} cx="200" cy="160" r={r} stroke={r % 56 === 34 ? red : ink} opacity="0.9" />
          ))}
          <circle cx="200" cy="160" r="13" fill={red} stroke="none" />
          <path d="M96 252 q26 -18 52 0 q26 18 52 0 q26 -18 52 0 q26 18 52 0" stroke={red} />
        </g>
      )}
      {index === 1 && (
        <g {...common}>
          <rect x="92" y="52" width="216" height="196" fill="#f7ecd2" />
          <path d="M92 104 L308 104 M92 152 L308 152 M92 200 L308 200 M146 52 L146 248 M200 52 L200 248 M254 52 L254 248" strokeWidth="3.4" />
          <rect x="200" y="152" width="54" height="48" fill={red} stroke="none" opacity="0.88" />
          <path d="M128 52 L128 34 M272 52 L272 34" stroke={red} strokeWidth="8" />
        </g>
      )}
      {index === 2 && (
        <g {...common}>
          <path d="M70 150 L200 62 L330 150" stroke={red} strokeWidth="9" />
          <path d="M104 150 L104 252 M296 150 L296 252 M76 252 L324 252" />
          <path d="M200 226 C150 188 140 150 168 134 C188 123 200 140 200 152 C200 140 212 123 232 134 C260 150 250 188 200 226 Z" fill={red} stroke="none" opacity="0.92" />
        </g>
      )}
      {index === 3 && (
        <g fontFamily="Georgia, serif" fontSize="54" textAnchor="middle">
          {["S", "C", "R", "A", "B", "B", "L", "E"].map((letter, i) => (
            <g key={i}>
              <rect x={52 + (i % 4) * 76} y={66 + Math.floor(i / 4) * 92} width="62" height="76" fill={i === 4 ? red : "#f7ecd2"} stroke={ink} strokeWidth="4" />
              <text x={83 + (i % 4) * 76} y={120 + Math.floor(i / 4) * 92} fill={i === 4 ? "#f7ecd2" : ink}>{letter}</text>
            </g>
          ))}
        </g>
      )}
      {index === 4 && (
        <g {...common}>
          {Array.from({ length: 15 }, (_, i) => {
            const h = 34 + Math.abs(Math.sin(i * 1.35)) * 118;
            return <path key={i} d={`M${56 + i * 20} ${170 - h / 2} L${56 + i * 20} ${170 + h / 2}`} stroke={i % 4 === 0 ? red : ink} strokeWidth="8" />;
          })}
          <path d="M70 262 q32 -16 64 0 q32 16 64 0 q32 -16 64 0 q32 16 64 0" stroke={ochre} />
        </g>
      )}
      {index === 5 && (
        <g {...common}>
          <rect x="86" y="44" width="228" height="216" fill="#f7ecd2" />
          {[84, 126, 168].map((y) => (
            <g key={y}>
              <rect x="112" y={y} width="176" height="28" strokeWidth="3.6" />
              <path d={`M124 ${y + 14} q18 -10 36 0 q18 10 36 0`} stroke={red} strokeWidth="3.6" />
            </g>
          ))}
          <rect x="112" y="210" width="92" height="30" fill={red} stroke="none" />
          <path d="M286 66 l18 18 l30 -34" stroke={ochre} strokeWidth="8" />
        </g>
      )}
      {index === 6 && (
        <g>
          {Array.from({ length: 26 }, (_, i) => {
            const x = 48 + ((i * 67) % 304);
            const y = 44 + ((i * 43) % 212);
            return i % 3 === 0 ? (
              <rect key={i} x={x} y={y} width="22" height="22" fill="none" stroke={red} strokeWidth="4" transform={`rotate(${(i * 23) % 50 - 25} ${x + 11} ${y + 11})`} />
            ) : (
              <circle key={i} cx={x} cy={y} r={6 + (i % 4) * 2.4} fill={i % 3 === 1 ? ink : ochre} opacity="0.9" />
            );
          })}
          <path d="M60 258 C140 210 260 292 344 232" {...common} stroke={red} strokeDasharray="3 12" />
        </g>
      )}
      {index === 7 && (
        <g {...common}>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={56 + i * 104} y="72" width="88" height="156" fill={i === 1 ? "#e5cf9e" : "#f7ecd2"} />
              <path d={`M${56 + i * 104} 112 L${144 + i * 104} 112 M${56 + i * 104} 188 L${144 + i * 104} 188`} strokeWidth="3.4" />
              <circle cx={100 + i * 104} cy="150" r="17" stroke={red} />
            </g>
          ))}
          <path d="M52 258 L348 258" stroke={ochre} strokeWidth="7" />
        </g>
      )}
    </svg>
  );
}

function ContactList({ className }: { className?: string }) {
  return (
    <nav className={className} aria-label="Contact links">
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

function SectionHead({
  folio,
  kicker,
  title,
  note,
  id,
}: {
  folio: string;
  kicker: string;
  title: string;
  note: string;
  id: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <span className={styles.folioMark}>{folio}</span>
      <div>
        <p className={styles.kicker}>{kicker}</p>
        <h2 id={id}>{title}</h2>
      </div>
      <span className={styles.sectionNote}>{note}</span>
    </div>
  );
}

export function Style11Archive() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 11: Vintage Editorial Halftone`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,900&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Courier+Prime:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <div className={styles.sheet}>
          {/* Folio furniture */}
          <div className={styles.folioBar}>
            <span>Style No. 11</span>
            <span className={styles.folioTitle}>Vintage editorial halftone</span>
            <span>A portfolio, printed as a poster</span>
            <span>Folio 1</span>
          </div>

          {/* Poster plate */}
          <header className={styles.poster}>
            <div className={styles.masthead}>
              <p className={styles.roleLine}>
                {LANDING.ROLE} <span aria-hidden="true">·</span> portfolio plate
              </p>
              <h1 className={styles.name} aria-label={LANDING.NAME}>
                <span>Adele</span>
                <span className={styles.nameItalic}>Beitvashahi</span>
              </h1>
            </div>

            <figure className={styles.originalInset}>
              <div className={styles.insetFrame}>
                <GardenScene idPrefix="inset" small />
              </div>
              <figcaption>
                <strong>Original</strong>
                <span>Same scene, drawn in code. No photograph.</span>
              </figcaption>
            </figure>

            <div className={styles.plateArea}>
              <p className={styles.giantWord} aria-hidden="true">
                BUILD
              </p>
              <div className={styles.sceneWrap}>
                <GardenScene idPrefix="hero" />
              </div>
              <div className={styles.couplets}>
                <p>
                  I like turning ideas into reality,
                  <br />
                  and I can do anything I set my mind to.
                </p>
                <p>
                  I&rsquo;m infinitely curious, perpetually learning,
                  <br />
                  and have a passion for problem solving!
                </p>
                <p className={styles.coupletNote}>
                  Typed lines from the about text, folio 3.
                </p>
              </div>
            </div>
            <p className={styles.plateCaption}>
              Plate 0 — The garden at full sun, hazing into the paper. The
              word behind it is screened in the scene&rsquo;s own red.
            </p>
          </header>

          {/* Standfirst row */}
          <section className={styles.standfirst} aria-label="Introduction">
            <div className={styles.standLead}>
              <p className={styles.kicker}>Standfirst</p>
              <p className={styles.intro}>
                {LANDING.CONTENT}{" "}
                <em>accessible, lightweight, scalable, fast, secure,</em> and
                thoughtfully written — the full index of qualities is typed
                below.
              </p>
              <ContactList className={styles.contactList} />
            </div>
            <div className={styles.standBody}>
              <p>{LANDING.EXTRAS}</p>
            </div>
            <aside className={styles.educationSlip}>
              <p className={styles.kicker}>Education</p>
              <strong>{EDUCATION.TITLE}</strong>
              <p>{EDUCATION.DEGREE}</p>
              <p className={styles.slipNote}>
                {PRODUCTS.length} plates · {TECHSTACK.ICONS.length} specimen
                lines · {LANDING.KEYWORDS.length} qualities indexed
              </p>
            </aside>
          </section>

          {/* Keyword index */}
          <section className={styles.keywordIndex} aria-labelledby="s11-keywords">
            <SectionHead
              folio="Folio 1, verso"
              kicker="Index of qualities"
              title="Typed in full"
              note={`${LANDING.KEYWORDS.length} entries`}
              id="s11-keywords"
            />
            <ol className={styles.keywordList}>
              {LANDING.KEYWORDS.map((keyword, index) => (
                <li key={keyword}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {keyword}
                </li>
              ))}
            </ol>
          </section>

          {/* Editorial plates */}
          <section className={styles.plates} aria-labelledby="s11-work">
            <SectionHead
              folio="Folio 2"
              kicker="The plates"
              title="Work, printed"
              note={`${PRODUCTS.length} plates, I–VIII`}
              id="s11-work"
            />
            {PRODUCTS.map((product, index) => {
              const thumbnail =
                "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
              return (
                <article
                  className={`${styles.plate} ${index % 2 ? styles.plateFlip : ""}`}
                  key={product.TITLE}>
                  <figure className={styles.plateFigure}>
                    <div className={styles.plateImage}>
                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={`${product.TITLE} preview`}
                          loading="lazy"
                        />
                      ) : (
                        <PlateMotif index={index} title={product.TITLE} />
                      )}
                    </div>
                    <figcaption className={styles.typedCaption}>
                      Plate {roman[index]}. {product.TITLE} —{" "}
                      {thumbnail
                        ? "thumbnail, warmed and dot-screened for print."
                        : "drawn motif, dot-screened. No thumbnail on file."}
                    </figcaption>
                  </figure>
                  <div className={styles.plateCopy}>
                    <p className={styles.plateFolio}>
                      <span>Plate {roman[index]}</span>
                      <span>Folio 2.{index + 1}</span>
                    </p>
                    <h3>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p className={styles.stackLine}>
                      <span>Set in</span>{" "}
                      {product.STACK.map(prettyTechName).join(", ")}
                    </p>
                    <div className={styles.plateLinks}>
                      {product.LINKS.LINK ? (
                        <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                          Live plate <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      {product.LINKS.CODE ? (
                        <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                          Code <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      {product.LINKS.VIDEO ? (
                        <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                          Motion <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Typed manuscript */}
          <section className={styles.manuscript} aria-labelledby="s11-about">
            <SectionHead
              folio="Folio 3"
              kicker="Typed manuscript"
              title="About, as written"
              note="Three columns, in order"
              id="s11-about"
            />
            <div className={styles.manuscriptGrid}>
              <article className={styles.msColumn}>
                <p className={styles.msHead}>Column one — first person</p>
                {ABOUT.CONTENT1.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph.trim()}</p>
                ))}
              </article>
              <article className={styles.msColumn}>
                <p className={styles.msHead}>Column two — third-person note, as written</p>
                {ABOUT.CONTENT2.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph.trim()}</p>
                ))}
              </article>
              <article className={styles.msColumn}>
                <p className={styles.msHead}>Column three — first person</p>
                {ABOUT.CONTENT3.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph.trim()}</p>
                ))}
                <div className={styles.msEducation}>
                  <p className={styles.msHead}>Education slip</p>
                  <p>
                    {EDUCATION.TITLE}
                    <br />
                    {EDUCATION.DEGREE}
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* Printer's specimen index */}
          <section className={styles.specimen} aria-labelledby="s11-stack">
            <SectionHead
              folio="Folio 4"
              kicker="Printer&rsquo;s specimen index"
              title="The stack, set in type"
              note={`${TECHSTACK.ICONS.length} specimen lines`}
              id="s11-stack"
            />
            <ol className={styles.specimenList}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li key={tech} className={styles[`specimen${index % 4}`]}>
                  <span className={styles.specimenNo}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.specimenName}>{prettyTechName(tech)}</span>
                  <span className={styles.leader} aria-hidden="true" />
                  <span className={styles.specimenKind}>
                    {index % 4 === 0
                      ? "display"
                      : index % 4 === 1
                        ? "italic"
                        : index % 4 === 2
                          ? "text"
                          : "small caps"}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* Contents */}
          <section className={styles.contents} aria-labelledby="s11-blog">
            <SectionHead
              folio="Folio 5"
              kicker="Contents"
              title="Published notes"
              note={`${BLOGPOSTS.length} entries`}
              id="s11-blog"
            />
            <ol className={styles.contentsList}>
              {BLOGPOSTS.map((post, index) => (
                <li key={post.LINK}>
                  <a href={post.LINK} target="_blank" rel="noreferrer">
                    <span className={styles.contentsNo}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.contentsTitle}>{post.TITLE}</span>
                    <span className={styles.leader} aria-hidden="true" />
                    <span className={styles.contentsFolio}>
                      folio 5.{index + 1} ↗
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {/* Colophon */}
          <footer className={styles.colophon}>
            <div>
              <p className={styles.kicker}>Colophon</p>
              <p className={styles.colophonName}>{LANDING.NAME}</p>
              <p>
                {LANDING.ROLE} · {EDUCATION.TITLE}, {EDUCATION.DEGREE}
              </p>
              <p className={styles.colophonNote}>
                Style No. 11, vintage editorial halftone. Scene and motifs
                drawn in code; couplets typed from the about text; no
                photograph, publisher, or date is claimed.
              </p>
            </div>
            <ContactList className={styles.colophonContacts} />
          </footer>

          <div className={styles.folioBarBottom}>
            <span>End of folio 5</span>
            <span aria-hidden="true">❦</span>
            <span>Style No. 11</span>
          </div>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={11} archive />
    </>
  );
}
