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
import styles from "../../styles/Style12.module.css";

/*
  Style 12, Ethereal night glow, Path A.
  Art direction from charles-create-graphics, night-glow branch:
  one dark hue (violet-black), one subject giving off the only light
  (a flower lit from inside, burned white at the core with a pale
  cyan halo), its light spilling past its outline onto the nearest
  things (leaves, floor, rain pane), a second scene laid over the
  ground (rain on a pane running off three edges, smoke low on the
  left), halftone only in the lit haze, one grain over ground and
  ghost word but not over the bloom's core, a broken Archivo ghost
  word cut by the right edge and crossed by the bloom and the pane,
  and small white Helvetica beside the picture. The title is the
  look's tracked-caps voice, set across the stem under the bloom.
  Picture substitution, stated in the colophon: the look wants
  generated night photographs. Scope forbids paid generation, stock
  and the private profile photo, so the scene is drawn in code as
  inline SVG and the only photographs are the existing project
  thumbnails, graded into the ground's hue.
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
    playwright: "Playwright",
    airtable: "Airtable",
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function paragraphs(text: string) {
  return text
    .split("\n\n")
    .map((part) => part.trim())
    .filter(Boolean);
}

/* Deterministic scatter: same rain and dust on server and client. */
function scatter(count: number, seed: number) {
  return Array.from({ length: count }, (_, i) => {
    const a = ((Math.sin(seed + i * 127.1) * 43758.5453) % 1 + 1) % 1;
    const b = ((Math.sin(seed + i * 311.7) * 12543.1234) % 1 + 1) % 1;
    const c = ((Math.sin(seed + i * 74.7) * 24634.6345) % 1 + 1) % 1;
    return { a, b, c };
  });
}

/* One petal, pointed and slightly hooked, drawn pointing up from
   the origin. Every use turns and stretches it differently so the
   bloom never reads as a symmetrical icon. */
const PETAL =
  "M0 0 C-34 -52 -40 -128 -14 -196 C-6 -216 4 -232 16 -244 C30 -214 38 -160 30 -104 C24 -58 14 -24 0 0 Z";

function HeroScene() {
  const rain = scatter(90, 12);
  const dust = scatter(70, 41);
  const outerPetals: Array<[number, number, number, number]> = [
    // rotation, scaleX, scaleY, opacity
    [-96, 1.06, 0.92, 0.5],
    [-64, 0.9, 1.08, 0.62],
    [-34, 1.12, 1.0, 0.72],
    [-6, 0.94, 1.14, 0.8],
    [24, 1.08, 0.96, 0.74],
    [54, 0.88, 1.1, 0.64],
    [86, 1.02, 0.9, 0.52],
    [118, 0.92, 0.82, 0.44],
    [-128, 0.96, 0.84, 0.42],
  ];
  const innerPetals: Array<[number, number, number]> = [
    [-72, 0.72, 0.62],
    [-40, 0.8, 0.7],
    [-12, 0.68, 0.76],
    [16, 0.78, 0.66],
    [46, 0.7, 0.72],
    [74, 0.76, 0.58],
  ];
  return (
    <>
    <svg
      className={styles.heroArt}
      viewBox="0 0 1440 1000"
      preserveAspectRatio="xMaxYMid slice"
      role="img"
      aria-label="A single flower glowing white and pale cyan in a dark violet room at night. It is the only light: it falls on the leaves, the floor and the rain on a pane beside it.">
      <defs>
        <linearGradient id="s12-wall" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#07060a" />
          <stop offset="38%" stopColor="#141118" />
          <stop offset="72%" stopColor="#1d1a24" />
          <stop offset="100%" stopColor="#100e16" />
        </linearGradient>
        <linearGradient id="s12-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#17141f" />
          <stop offset="100%" stopColor="#050408" />
        </linearGradient>
        <radialGradient id="s12-halo-wide" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d7fafb" stopOpacity="0.34" />
          <stop offset="42%" stopColor="#9fd8dc" stopOpacity="0.14" />
          <stop offset="74%" stopColor="#6fa8b4" stopOpacity="0.045" />
          <stop offset="100%" stopColor="#6fa8b4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s12-halo-tight" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="30%" stopColor="#d7fafb" stopOpacity="0.42" />
          <stop offset="68%" stopColor="#a8e6ea" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#a8e6ea" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s12-pool" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d7fafb" stopOpacity="0.4" />
          <stop offset="55%" stopColor="#9fd8dc" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#9fd8dc" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s12-petal-out" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#eafcfd" />
          <stop offset="55%" stopColor="#bfe9ec" />
          <stop offset="100%" stopColor="#7d7694" />
        </linearGradient>
        <linearGradient id="s12-petal-in" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#e6fbfc" />
          <stop offset="100%" stopColor="#bfe9ec" />
        </linearGradient>
        <pattern id="s12-haze-dots" width="13" height="13" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.7" fill="#d7fafb" />
        </pattern>
        <filter id="s12-blur-lg" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="34" />
        </filter>
        <filter id="s12-blur-sm" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="s12-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <clipPath id="s12-haze-clip">
          <ellipse cx="790" cy="300" rx="330" ry="210" />
        </clipPath>
      </defs>

      {/* the ground: a violet-black wall, no light of its own */}
      <rect width="1440" height="1000" fill="url(#s12-wall)" />
      <ellipse cx="300" cy="240" rx="430" ry="260" fill="#2e2a3a" opacity="0.35" filter="url(#s12-blur-lg)" />
      <ellipse cx="1180" cy="760" rx="460" ry="280" fill="#241f30" opacity="0.4" filter="url(#s12-blur-lg)" />
      <ellipse cx="640" cy="880" rx="520" ry="200" fill="#0a0810" opacity="0.55" filter="url(#s12-blur-lg)" />

      {/* floorboards, unlit except where the bloom reaches them */}
      <path d="M0 848 L1440 818 L1440 1000 L0 1000 Z" fill="url(#s12-floor)" />
      <g stroke="#000000" strokeWidth="3" opacity="0.5">
        <path d="M120 1000 L520 842 M420 1000 L700 838 M760 1000 L880 834 M1120 1000 L1060 830 M1400 1000 L1240 826" />
        <path d="M0 900 L1440 874 M0 952 L1440 930" strokeWidth="2" />
      </g>
      <path d="M0 848 L1440 818" stroke="#4a4558" strokeWidth="2" opacity="0.5" />

      {/* second scene: rain on a pane, off the top, right and bottom */}
      <g>
        <rect x="1092" y="0" width="348" height="1000" fill="#8f88a3" opacity="0.07" />
        <path d="M1092 0 V1000" stroke="#8f88a3" strokeWidth="2" opacity="0.35" />
        {rain.map((drop, i) => {
          const x = 1108 + drop.a * 320;
          const y = drop.b * 980;
          const len = 26 + drop.c * 120;
          const nearBloom = Math.max(0, 1 - Math.abs(x - 1092) / 340);
          return (
            <path
              key={i}
              d={`M${x.toFixed(1)} ${y.toFixed(1)} l${(drop.c * 6 - 3).toFixed(1)} ${len.toFixed(1)}`}
              stroke="#cfc9dd"
              strokeWidth={i % 9 === 0 ? 2.4 : 1.3}
              strokeLinecap="round"
              opacity={0.1 + drop.c * 0.22 + nearBloom * 0.3}
            />
          );
        })}
        {rain.slice(0, 26).map((drop, i) => (
          <circle
            key={`bead-${i}`}
            cx={1112 + drop.b * 312}
            cy={drop.a * 960 + 14}
            r={1.6 + drop.c * 2.2}
            fill="#e8f6f7"
            opacity={0.16 + drop.c * 0.3}
          />
        ))}
      </g>

      {/* smoke low on the left, the second scene's other layer */}
      <ellipse cx="240" cy="806" rx="380" ry="64" fill="#8f88a3" opacity="0.1" filter="url(#s12-blur-lg)" />
      <ellipse cx="520" cy="856" rx="300" ry="48" fill="#8f88a3" opacity="0.08" filter="url(#s12-blur-lg)" />

      {/* dust in the dark, none of it lit yet */}
      {dust.map((speck, i) => (
        <circle
          key={i}
          cx={speck.a * 1440}
          cy={speck.b * 820}
          r={0.8 + speck.c * 1.3}
          fill="#cfc9dd"
          opacity={0.08 + speck.c * 0.16}
        />
      ))}

      {/* scratches crossing the ghost word's band */}
      <g stroke="#cfc9dd" strokeWidth="1" opacity="0.14">
        <path d="M120 690 L560 648 M180 724 L640 684 M60 300 L420 268" />
      </g>

      {/* one grain over ground and ghost word; the bloom stays clean */}
      <rect width="1440" height="1000" filter="url(#s12-grain)" opacity="0.07" />

    </svg>
    <svg
      className={`${styles.heroArt} ${styles.heroSubject}`}
      viewBox="0 0 1440 1000"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true">
      {/* the light, spilling past the outline onto what is nearest */}
      <circle cx="968" cy="404" r="470" fill="url(#s12-halo-wide)" className={styles.halo} />
      <ellipse cx="930" cy="884" rx="330" ry="52" fill="url(#s12-pool)" />
      <ellipse cx="1092" cy="470" rx="90" ry="330" fill="url(#s12-pool)" opacity="0.55" />

      {/* halftone only inside the lit haze, never in the blacks */}
      <g clipPath="url(#s12-haze-clip)" opacity="0.16">
        <rect x="440" y="70" width="720" height="470" fill="url(#s12-haze-dots)" />
      </g>

      {/* stem running off the bottom edge, leaves catching the light
          on the sides that face the bloom */}
      <path
        d="M930 470 C916 610 902 790 884 1000"
        fill="none"
        stroke="#17131f"
        strokeWidth="17"
        strokeLinecap="round"
      />
      <path
        d="M936 480 C924 610 912 790 896 1000"
        fill="none"
        stroke="#a8e6ea"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />
      <g>
        <path
          d="M908 700 C790 640 668 648 584 724 C676 786 812 782 908 700 Z"
          fill="#120e1a"
        />
        <path
          d="M908 700 C790 640 668 648 584 724"
          fill="none"
          stroke="#a8e6ea"
          strokeWidth="3.4"
          opacity="0.7"
        />
        <path
          d="M896 806 C990 736 1112 728 1206 792 C1122 866 988 876 896 806 Z"
          fill="#0e0b15"
        />
        <path
          d="M896 806 C990 736 1112 728 1206 792"
          fill="none"
          stroke="#a8e6ea"
          strokeWidth="3"
          opacity="0.5"
        />
        <path
          d="M916 596 C838 552 758 556 700 606 C772 650 862 644 916 596 Z"
          fill="#151020"
        />
        <path
          d="M916 596 C838 552 758 556 700 606"
          fill="none"
          stroke="#d7fafb"
          strokeWidth="3"
          opacity="0.8"
        />
      </g>

      {/* the bloom: outer petals translucent, core burned white */}
      <circle cx="912" cy="378" r="250" fill="url(#s12-halo-tight)" className={styles.halo} />
      <g transform="translate(930 452)">
        {outerPetals.map(([rotate, sx, sy, opacity], i) => (
          <path
            key={i}
            d={PETAL}
            fill="url(#s12-petal-out)"
            opacity={opacity}
            transform={`rotate(${rotate}) scale(${sx} ${sy})`}
          />
        ))}
        {/* notches torn out of two outer petals */}
        <path d="M-196 -96 l26 10 l-22 16 Z" fill="#141118" opacity="0.85" transform="rotate(-14)" />
        <path d="M172 -150 l24 14 l-26 12 Z" fill="#141118" opacity="0.8" transform="rotate(10)" />
        {innerPetals.map(([rotate, sx, sy], i) => (
          <path
            key={`in-${i}`}
            d={PETAL}
            fill="url(#s12-petal-in)"
            opacity={0.92}
            transform={`translate(${(i % 3) * 7 - 7} ${-6 - (i % 2) * 8}) rotate(${rotate}) scale(${sx} ${sy})`}
          />
        ))}
        <ellipse cx="2" cy="-58" rx="58" ry="72" fill="#ffffff" />
        <ellipse cx="-8" cy="-84" rx="34" ry="44" fill="#ffffff" />
        {/* stamens, the brightest points, unevenly placed */}
        <g stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M-6 -96 C-34 -140 -58 -158 -86 -166" />
          <path d="M4 -104 C-8 -152 -22 -178 -44 -196" />
          <path d="M12 -100 C22 -150 38 -176 62 -190" />
          <path d="M16 -88 C48 -124 76 -138 104 -142" />
          <path d="M-14 -84 C-52 -108 -84 -116 -112 -112" />
        </g>
        <g fill="#ffffff">
          <circle cx="-88" cy="-167" r="7" />
          <circle cx="-46" cy="-198" r="6" />
          <circle cx="64" cy="-192" r="7.5" />
          <circle cx="106" cy="-143" r="6" />
          <circle cx="-114" cy="-112" r="5.5" />
          <circle cx="8" cy="-150" r="5" />
        </g>
      </g>

      {/* a faint ring round the subject, hairline only */}
      <circle cx="930" cy="392" r="318" fill="none" stroke="#cfc9dd" strokeWidth="1" opacity="0.22" />
      <g stroke="#cfc9dd" strokeWidth="1.4" opacity="0.5">
        <path d="M612 392 h-26 M612 379 v26" />
      </g>
    </svg>
    </>
  );
}

/* Panes without a thumbnail: the project's initial as a ghost
   letter on the ground, halftone in one haze, one lit point.
   The lit point moves from pane to pane; nothing repeats exactly. */
const LIT_POINTS: Array<[number, number]> = [
  [560, 150],
  [210, 330],
  [620, 360],
  [300, 140],
  [520, 250],
  [180, 190],
  [660, 180],
  [380, 380],
];

function PaneArt({ index, title }: { index: number; title: string }) {
  const [lx, ly] = LIT_POINTS[index % LIT_POINTS.length];
  const rain = scatter(34, 90 + index * 17);
  const initial = title.replace(/[^A-Za-z]/g, "").charAt(0) || "A";
  return (
    <svg
      className={styles.paneArt}
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`Drawn night pane for ${title}: its initial as a ghost letter, rain, and one lit point`}>
      <defs>
        <linearGradient id={`s12-pane-${index}`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#0a0810" />
          <stop offset="60%" stopColor="#1d1a24" />
          <stop offset="100%" stopColor="#100e16" />
        </linearGradient>
        <radialGradient id={`s12-pane-glow-${index}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="26%" stopColor="#d7fafb" stopOpacity="0.5" />
          <stop offset="64%" stopColor="#a8e6ea" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#a8e6ea" stopOpacity="0" />
        </radialGradient>
        <pattern id={`s12-pane-dots-${index}`} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.6" fill="#d7fafb" />
        </pattern>
        <clipPath id={`s12-pane-clip-${index}`}>
          <ellipse cx={lx} cy={ly} rx="230" ry="150" />
        </clipPath>
      </defs>
      <rect width="800" height="500" fill={`url(#s12-pane-${index})`} />
      <text
        x={index % 2 ? 470 : 60}
        y="430"
        fontFamily="Archivo, Helvetica, sans-serif"
        fontWeight="900"
        fontSize="460"
        letterSpacing="-18"
        fill="#8f88a3"
        opacity="0.22">
        {initial}
      </text>
      {rain.map((drop, i) => (
        <path
          key={i}
          d={`M${(drop.a * 800).toFixed(1)} ${(drop.b * 460).toFixed(1)} l${(drop.c * 5 - 2.5).toFixed(1)} ${(24 + drop.c * 84).toFixed(1)}`}
          stroke="#cfc9dd"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity={0.08 + drop.c * 0.2}
        />
      ))}
      <g clipPath={`url(#s12-pane-clip-${index})`} opacity="0.15">
        <rect x={lx - 240} y={ly - 160} width="480" height="320" fill={`url(#s12-pane-dots-${index})`} />
      </g>
      <circle cx={lx} cy={ly} r="150" fill={`url(#s12-pane-glow-${index})`} />
      <circle cx={lx} cy={ly} r="7" fill="#ffffff" />
      <circle
        cx={lx}
        cy={ly}
        r={86 + (index % 3) * 22}
        fill="none"
        stroke="#cfc9dd"
        strokeWidth="1"
        opacity="0.25"
      />
      <ellipse cx="400" cy="472" rx="430" ry="34" fill="#050408" opacity="0.6" />
    </svg>
  );
}

function ContactLinks({ label }: { label: string }) {
  return (
    <nav className={styles.contact} aria-label={label}>
      {contactLinks.map(([name, href]) => (
        <a
          key={name}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer">
          {name}
        </a>
      ))}
    </nav>
  );
}

export function Style12() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} - Poster Style 12: Ethereal Night Glow`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@900&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.art}>
            <HeroScene />
            <p className={styles.ghost} aria-hidden="true">
              <span>BUIL</span>
              <span className={styles.ghostSecond}>DING.</span>
            </p>
            <p className={styles.trackedTitle} aria-hidden="true">
              Keep going
            </p>
            <p className={styles.heroLabel}>No. 12</p>
            <p className={styles.heroLabelSide}>Ethereal night glow</p>
          </div>

          <div className={styles.heroText}>
            <h1 className={styles.name}>{LANDING.NAME}</h1>
            <p className={styles.role}>{LANDING.ROLE}</p>
            <p className={styles.intro}>
              {LANDING.CONTENT} accessible, lightweight, scalable, fast,
              secure, and thoughtfully written.
            </p>
            <p className={styles.caption}>
              some nights the work is the only light in the room.
              <br />
              it is enough to see the next thing by.
            </p>
            <ContactLinks label="Contact links" />
            <p className={styles.educationLine}>
              {EDUCATION.TITLE}
              <br />
              {EDUCATION.DEGREE}
            </p>
          </div>
        </header>

        <section className={styles.keywords} aria-labelledby="s12-keywords">
          <div className={`${styles.sectionHead} ${styles.headKeywords}`}>
            <p className={styles.label}>What the software is</p>
            <h2 id="s12-keywords">Said plainly, {LANDING.KEYWORDS.length} ways</h2>
          </div>
          <ol className={styles.keywordList}>
            {LANDING.KEYWORDS.map((keyword) => (
              <li key={keyword}>
                <span className={styles.lead} aria-hidden="true">
                  {"//"}
                </span>{" "}
                {keyword}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.work} aria-labelledby="s12-work">
          <div className={styles.sectionHead}>
            <p className={styles.label}>The work</p>
            <h2 id="s12-work">{PRODUCTS.length} panes, one light each</h2>
          </div>
          <div className={styles.panes}>
            {PRODUCTS.map((product, index) => {
              const thumbnail =
                "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
              return (
                <article
                  className={`${styles.pane} ${styles[`pane${index}`] || ""}`}
                  key={product.TITLE}>
                  <figure className={styles.paneFigure}>
                    {thumbnail ? (
                      <span className={styles.thumbWrap}>
                        <img
                          className={styles.thumb}
                          src={thumbnail}
                          alt={`${product.TITLE} preview, graded into the night ground`}
                          loading="lazy"
                        />
                        <span className={styles.thumbGrade} aria-hidden="true" />
                        <span className={styles.thumbLight} aria-hidden="true" />
                      </span>
                    ) : (
                      <PaneArt index={index} title={product.TITLE} />
                    )}
                    <figcaption>
                      {thumbnail
                        ? "the project preview, graded to the ground's hue"
                        : "a drawn pane: ghost initial, rain, one lit point"}
                    </figcaption>
                  </figure>
                  <div className={styles.paneText}>
                    <p className={styles.paneNumber}>
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {String(PRODUCTS.length).padStart(2, "0")}
                    </p>
                    <h3>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p className={styles.stackLine}>
                      <span className={styles.stackLabel}>Built with</span>{" "}
                      {product.STACK.map(prettyTechName).join(", ")}
                    </p>
                    <div className={styles.paneLinks}>
                      {product.LINKS.LINK ? (
                        <a href={product.LINKS.LINK} target="_blank" rel="noreferrer">
                          Live
                        </a>
                      ) : null}
                      {product.LINKS.CODE ? (
                        <a href={product.LINKS.CODE} target="_blank" rel="noreferrer">
                          Code
                        </a>
                      ) : null}
                      {product.LINKS.VIDEO ? (
                        <a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">
                          Video
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.about} aria-labelledby="s12-about">
          <div className={`${styles.sectionHead} ${styles.headAbout}`}>
            <p className={styles.label}>{ABOUT.TITLE}</p>
            <h2 id="s12-about">The person beside the light</h2>
          </div>
          <p className={styles.aboutLead}>{LANDING.EXTRAS}</p>
          <div className={styles.aboutCols}>
            <div className={styles.aboutColA}>
              <h3>In his own words</h3>
              {paragraphs(ABOUT.CONTENT1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className={styles.aboutColB}>
              <h3>How others see it</h3>
              {paragraphs(ABOUT.CONTENT2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className={styles.aboutColC}>
              <h3>After hours</h3>
              {paragraphs(ABOUT.CONTENT3).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className={styles.educationBlock}>
                <span className={styles.stackLabel}>Education</span>
                <br />
                {EDUCATION.TITLE}
                <br />
                {EDUCATION.DEGREE}
              </p>
            </div>
          </div>
        </section>

        <section className={styles.stack} aria-labelledby="s12-stack">
          <div className={`${styles.sectionHead} ${styles.headStack}`}>
            <p className={styles.label}>Tools</p>
            <h2 id="s12-stack">{TECHSTACK.ICONS.length} things within reach</h2>
          </div>
          <ol className={styles.stackList}>
            {TECHSTACK.ICONS.map((tech, index) => (
              <li key={tech}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {prettyTechName(tech)}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.blog} aria-labelledby="s12-blog">
          <div className={`${styles.sectionHead} ${styles.headBlog}`}>
            <p className={styles.label}>Writing</p>
            <h2 id="s12-blog">Notes left on</h2>
          </div>
          <div className={styles.notes}>
            {BLOGPOSTS.map((post, index) => (
              <a
                className={`${styles.note} ${index ? styles.noteSecond : ""}`}
                key={post.LINK}
                href={post.LINK}
                target="_blank"
                rel="noreferrer">
                <span className={styles.noteMeta}>
                  {post.LINK.includes("dev.to") ? "dev.to" : "GitHub"}
                </span>
                <span className={styles.noteTitle}>{post.TITLE}</span>
              </a>
            ))}
          </div>
        </section>

        <footer className={styles.colophon}>
          <p className={styles.colophonName}>
            {LANDING.NAME}, {LANDING.ROLE}. {EDUCATION.TITLE},{" "}
            {EDUCATION.DEGREE}.
          </p>
          <ContactLinks label="Contact links, repeated" />
          <p className={styles.colophonNote}>
            Style 12 of 34, ethereal night glow. The room, the rain and
            the flower are drawn in code; no photograph was generated or
            borrowed. The only pictures are the project previews above,
            graded into the ground.
          </p>
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={12} />
    </>
  );
}
