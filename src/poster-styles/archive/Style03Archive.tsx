import Head from "next/head";
import type { ReactNode } from "react";
import {
  ABOUT,
  BLOGPOSTS,
  EDUCATION,
  LANDING,
  PRODUCTS,
  TECHSTACK,
} from "../../data/portfolio.data";
import { FavoritesFooter, StylePager } from "../StylePager";
import styles from "../../../styles/archive/Style03Archive.module.css";

/* Style 3 — Botanical plate.
   The portfolio mounted as one herbarium sheet: the engineer is the
   principal specimen, each project a numbered figure classified beneath
   it. All artwork is engraved line work drawn in SVG; every plate and
   figure number is a portfolio design label, not a botanical record. */

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN],
  ["Resume", ABOUT.LINKS.RESUME],
  ["Email", ABOUT.LINKS.EMAIL],
  ["dev.to", ABOUT.LINKS.DEVDOTTO],
] as const;

const romanNumerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

/* Habit lines: plain-language design descriptions of each project,
   set the way a plate caption describes how a plant grows. */
const habitLines: Record<string, string> = {
  Jamroom: "A many-voiced instrument, played in company",
  "Shift Calendarizer": "A reader of images; keeps time faithfully",
  "Shelter Donation Manager": "A keeper of gifts and their records",
  "Scrabble Buddy": "A finder of words, exact in its dictionary",
  "Audiobook Generator": "A voice lent to the printed page",
  "Smart Autofill": "A tireless clerk of forms",
  "Icon Ether": "A drift of small emblems, perpetually in motion",
  Bord: "A watch-list for the moving picture",
};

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

/* ------------------------------------------------------------------ */
/* Engraved artwork, drawn in code                                     */
/* ------------------------------------------------------------------ */

/* One leaflet of a pinnate leaf: a washed blade, a midrib, side veins. */
function Leaflet({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path
        className={styles.leafWash}
        d="M0 0 Q17 -10 36 -6 Q20 5 0 0 Z"
      />
      <path className={styles.engrave} d="M1 -0.5 L34 -5" fill="none" />
      <path
        className={styles.engraveFine}
        d="M9 -2 L13 -7 M17 -3 L21 -8 M25 -4 L29 -8"
        fill="none"
      />
    </g>
  );
}

/* A pinnate leaf: a central rachis carrying pairs of leaflets that
   shrink toward the tip, finished with a terminal leaflet. */
function PinnateLeaf({
  transform,
  pairs = 6,
}: {
  transform: string;
  pairs?: number;
}) {
  const leaflets = Array.from({ length: pairs }, (_, i) => {
    const x = 16 + i * 20;
    const scale = 1.05 - i * 0.11;
    return { x, scale, key: i };
  });
  const tipX = 16 + pairs * 20;

  return (
    <g transform={transform}>
      <path
        className={styles.engrave}
        d={`M0 0 Q ${tipX / 2} -7 ${tipX + 26} -4`}
        fill="none"
      />
      {leaflets.map(({ x, scale, key }) => (
        <g key={key}>
          <Leaflet
            transform={`translate(${x} ${-x * 0.045}) rotate(-42) scale(${scale})`}
          />
          <Leaflet
            transform={`translate(${x} ${-x * 0.045}) rotate(42) scale(${scale} ${-scale})`}
          />
        </g>
      ))}
      <Leaflet transform={`translate(${tipX} -4) rotate(-6) scale(0.62)`} />
    </g>
  );
}

/* A simple ovate leaf with midrib and arching side veins. */
function SimpleLeaf({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path
        className={styles.leafWash}
        d="M0 0 Q26 -20 62 -14 Q70 -12 74 -6 Q48 14 12 8 Q2 5 0 0 Z"
      />
      <path className={styles.engrave} d="M2 0 Q36 -8 72 -7" fill="none" />
      <path
        className={styles.engraveFine}
        d="M16 -3 Q22 -12 30 -15 M30 -5 Q37 -13 45 -15 M45 -6 Q51 -12 58 -13 M16 -1 Q22 5 29 7 M32 -3 Q38 3 45 4"
        fill="none"
      />
    </g>
  );
}

/* The terminal flower: eight washed petals around a dotted centre. */
function Flower({
  transform,
  scale = 1,
}: {
  transform: string;
  scale?: number;
}) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  const stamens = Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    return {
      x: Math.cos(angle) * 13,
      y: Math.sin(angle) * 13,
      key: i,
    };
  });

  return (
    <g transform={`${transform} scale(${scale})`}>
      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            className={styles.petalWash}
            d="M0 -6 Q13 -22 7 -44 Q4 -54 0 -58 Q-4 -54 -7 -44 Q-13 -22 0 -6 Z"
          />
          <path
            className={styles.engraveFine}
            d="M0 -10 L0 -52 M-4 -18 Q-6 -34 -3 -46 M4 -18 Q6 -34 3 -46"
            fill="none"
          />
        </g>
      ))}
      <circle className={styles.flowerCentre} cx="0" cy="0" r="10" />
      {stamens.map(({ x, y, key }) => (
        <g key={key}>
          <path
            className={styles.engraveFine}
            d={`M0 0 L${x.toFixed(1)} ${y.toFixed(1)}`}
            fill="none"
          />
          <circle className={styles.stamenDot} cx={x} cy={y} r="2.1" />
        </g>
      ))}
    </g>
  );
}

/* A closed bud on a short stalk. */
function Bud({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path
        className={styles.petalWash}
        d="M0 0 Q-11 -12 -8 -30 Q-5 -42 0 -48 Q5 -42 8 -30 Q11 -12 0 0 Z"
      />
      <path
        className={styles.engraveFine}
        d="M0 -4 Q-4 -24 0 -44 M-6 -10 Q-8 -26 -4 -38 M6 -10 Q8 -26 4 -38"
        fill="none"
      />
      <path
        className={styles.leafWash}
        d="M0 2 Q-14 -2 -20 -14 Q-8 -14 0 -4 Q8 -14 20 -14 Q14 -2 0 2 Z"
      />
    </g>
  );
}

/* The principal specimen of the plate: stem, pinnate leaves, flower,
   buds, seed pods, roots below a ruled ground line, and three lettered
   dissection details joined to the plant by dashed leader lines. */
function PrincipalSpecimen() {
  const hatchTicks = Array.from({ length: 26 }, (_, i) => 30 + i * 18);
  const rootHairs = Array.from({ length: 14 }, (_, i) => i);

  return (
    <svg
      className={styles.specimenArt}
      viewBox="0 0 540 660"
      role="img"
      aria-label="Engraved botanical-style illustration drawn for this portfolio: a flowering plant with pinnate leaves, buds, seed pods and roots, with three circular dissection details.">
      {/* dissection detail: flower section */}
      <g>
        <circle className={styles.dissectionRing} cx="82" cy="150" r="52" />
        <circle className={styles.dissectionRingInner} cx="82" cy="150" r="46" />
        <Flower transform="translate(82 150)" scale={0.62} />
        <text className={styles.figureLetter} x="82" y="224">
          a
        </text>
        <path
          className={styles.leaderLine}
          d="M132 138 Q190 110 238 92"
          fill="none"
        />
      </g>

      {/* dissection detail: seed */}
      <g>
        <circle className={styles.dissectionRing} cx="468" cy="452" r="48" />
        <circle className={styles.dissectionRingInner} cx="468" cy="452" r="42" />
        <path
          className={styles.seedWash}
          d="M468 420 Q492 444 486 474 Q480 496 468 496 Q456 496 450 474 Q444 444 468 420 Z"
        />
        <path
          className={styles.engraveFine}
          d="M468 426 Q476 458 468 490 M458 436 Q452 460 458 482 M478 436 Q484 460 478 482"
          fill="none"
        />
        <circle className={styles.stamenDot} cx="468" cy="444" r="3" />
        <text className={styles.figureLetter} x="468" y="520">
          b
        </text>
        <path
          className={styles.leaderLine}
          d="M422 442 Q386 438 356 438"
          fill="none"
        />
      </g>

      {/* dissection detail: leaf vein */}
      <g>
        <circle className={styles.dissectionRing} cx="78" cy="452" r="42" />
        <circle className={styles.dissectionRingInner} cx="78" cy="452" r="36" />
        <path
          className={styles.leafWash}
          d="M48 476 Q64 430 106 428 Q104 468 68 478 Q54 480 48 476 Z"
        />
        <path
          className={styles.engrave}
          d="M52 474 Q76 452 102 432"
          fill="none"
        />
        <path
          className={styles.engraveFine}
          d="M64 464 Q66 452 71 443 M76 455 Q80 443 87 436 M64 466 Q73 468 82 464 M76 457 Q85 459 92 454"
          fill="none"
        />
        <text className={styles.figureLetter} x="78" y="514">
          c
        </text>
        <path
          className={styles.leaderLine}
          d="M118 436 Q156 418 198 402"
          fill="none"
        />
      </g>

      {/* main stem, with a shaded side hatch */}
      <path
        className={styles.stemLine}
        d="M272 528 C262 440 282 352 270 262 C264 214 266 168 272 128"
        fill="none"
      />
      <path
        className={styles.engraveFine}
        d="M278 520 C270 440 288 356 277 268 M276 500 l7 -3 M279 452 l7 -3 M282 404 l7 -3 M280 356 l7 -3 M276 308 l7 -3 M273 262 l7 -3 M271 216 l7 -3"
        fill="none"
      />

      {/* branches carrying pinnate leaves, alternating up the stem */}
      <path
        className={styles.stemLine}
        d="M270 452 Q232 438 208 408"
        fill="none"
      />
      <PinnateLeaf transform="translate(212 410) rotate(196) scale(0.8)" pairs={5} />
      <path
        className={styles.stemLine}
        d="M276 398 Q314 384 336 356"
        fill="none"
      />
      <PinnateLeaf transform="translate(332 358) rotate(-20) scale(0.76)" pairs={5} />
      <path
        className={styles.stemLine}
        d="M272 336 Q236 324 214 298"
        fill="none"
      />
      <PinnateLeaf
        transform="translate(218 300) rotate(202) scale(0.78)"
        pairs={5}
      />
      <path
        className={styles.stemLine}
        d="M272 282 Q306 270 326 246"
        fill="none"
      />
      <PinnateLeaf
        transform="translate(322 248) rotate(-30) scale(0.7)"
        pairs={5}
      />
      <SimpleLeaf transform="translate(268 478) rotate(168) scale(0.9)" />
      <SimpleLeaf transform="translate(274 486) rotate(14) scale(0.82)" />

      {/* bud stalks and hanging seed pods */}
      <path
        className={styles.stemLine}
        d="M270 214 Q238 198 224 168"
        fill="none"
      />
      <Bud transform="translate(222 166) rotate(-14)" />
      <path
        className={styles.stemLine}
        d="M272 196 Q304 182 316 154"
        fill="none"
      />
      <Bud transform="translate(318 152) rotate(12) scale(0.85)" />
      <path
        className={styles.stemLine}
        d="M278 372 Q322 380 338 408"
        fill="none"
      />
      <g transform="translate(340 410) rotate(18)">
        <path
          className={styles.seedWash}
          d="M0 0 Q14 26 8 58 Q4 74 0 78 Q-4 74 -8 58 Q-14 26 0 0 Z"
        />
        <path
          className={styles.engraveFine}
          d="M0 6 L0 72 M-6 22 Q0 28 6 22 M-7 40 Q0 46 7 40 M-6 56 Q0 62 6 56"
          fill="none"
        />
      </g>
      <path
        className={styles.stemLine}
        d="M266 420 Q228 430 214 456"
        fill="none"
      />
      <g transform="translate(212 458) rotate(-16) scale(0.85)">
        <path
          className={styles.seedWash}
          d="M0 0 Q14 26 8 58 Q4 74 0 78 Q-4 74 -8 58 Q-14 26 0 0 Z"
        />
        <path
          className={styles.engraveFine}
          d="M0 6 L0 72 M-6 22 Q0 28 6 22 M-7 40 Q0 46 7 40"
          fill="none"
        />
      </g>

      {/* terminal flower */}
      <Flower transform="translate(272 86)" scale={1.08} />

      {/* ground line and roots */}
      <path className={styles.groundLine} d="M24 528 L516 528" fill="none" />
      {hatchTicks.map((x) => (
        <path
          key={x}
          className={styles.engraveFine}
          d={`M${x} 528 l-9 12`}
          fill="none"
        />
      ))}
      <path
        className={styles.stemLine}
        d="M272 528 C266 562 248 588 222 606 M272 528 C274 566 268 596 258 622 M272 528 C282 560 300 586 326 602 M272 528 C258 552 236 568 208 574 M272 528 C288 550 312 564 340 568"
        fill="none"
      />
      {rootHairs.map((i) => {
        const x = 216 + i * 9;
        const y = 576 + (i % 4) * 12;
        return (
          <path
            key={i}
            className={styles.engraveFine}
            d={`M${x} ${y} q${i % 2 === 0 ? -8 : 8} 8 ${i % 2 === 0 ? -13 : 13} 16`}
            fill="none"
          />
        );
      })}
      <text className={styles.figureLetter} x="272" y="652">
        fig. principalis
      </text>
    </svg>
  );
}

/* A small engraved sprig for each project figure. The motif changes
   with the figure: flower, berries, seed head, fern, vine, roots,
   pod, and a pair of broad leaves. */
function Sprig({ variant }: { variant: number }) {
  const stem = (
    <>
      <path
        className={styles.stemLine}
        d="M100 222 C96 176 104 128 100 84"
        fill="none"
      />
      <SimpleLeaf transform="translate(98 188) rotate(172) scale(0.72)" />
      <SimpleLeaf transform="translate(102 164) rotate(8) scale(0.66)" />
      <SimpleLeaf transform="translate(99 140) rotate(178) scale(0.56)" />
    </>
  );

  const motifs = [
    /* I — flower */
    <g key="flower">
      {stem}
      <Flower transform="translate(100 52)" scale={0.72} />
      <path
        className={styles.stemLine}
        d="M100 104 Q76 94 66 72 M100 96 Q124 86 132 64"
        fill="none"
      />
      <Bud transform="translate(64 70) rotate(-16) scale(0.7)" />
      <Bud transform="translate(134 62) rotate(14) scale(0.62)" />
    </g>,
    /* II — berries */
    <g key="berries">
      {stem}
      <path
        className={styles.stemLine}
        d="M100 92 Q78 70 62 66 M100 88 Q100 62 100 48 M100 92 Q124 70 140 66 M100 104 Q84 88 74 86 M100 104 Q118 88 128 86"
        fill="none"
      />
      {[
        [60, 62],
        [100, 42],
        [142, 62],
        [72, 82],
        [130, 82],
        [84, 58],
        [118, 56],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle className={styles.berryWash} cx={cx} cy={cy} r="11" />
          <path
            className={styles.engraveFine}
            d={`M${cx - 6} ${cy - 4} Q${cx} ${cy - 9} ${cx + 6} ${cy - 4}`}
            fill="none"
          />
          <circle className={styles.stamenDot} cx={cx - 3} cy={cy - 4} r="1.8" />
        </g>
      ))}
    </g>,
    /* III — seed head */
    <g key="seedhead">
      {stem}
      <path
        className={styles.stemLine}
        d="M100 88 C98 62 99 38 100 16"
        fill="none"
      />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = 78 - i * 12;
        const reach = 30 - i * 3;
        return (
          <g key={i}>
            <path
              className={styles.seedWash}
              d={`M100 ${y} Q${100 - reach} ${y - 4} ${100 - reach - 8} ${y - 18} Q${100 - 12} ${y - 12} 100 ${y} Z`}
            />
            <path
              className={styles.seedWash}
              d={`M100 ${y} Q${100 + reach} ${y - 4} ${100 + reach + 8} ${y - 18} Q${100 + 12} ${y - 12} 100 ${y} Z`}
            />
          </g>
        );
      })}
      <path
        className={styles.engraveFine}
        d="M100 16 l-6 -12 M100 16 l0 -14 M100 16 l6 -12"
        fill="none"
      />
    </g>,
    /* IV — fern fronds */
    <g key="fern">
      <path
        className={styles.stemLine}
        d="M100 224 C100 196 100 176 100 158"
        fill="none"
      />
      <PinnateLeaf transform="translate(100 168) rotate(-96) scale(0.78)" />
      <PinnateLeaf
        transform="translate(98 178) rotate(-138) scale(0.62)"
        pairs={5}
      />
      <PinnateLeaf
        transform="translate(102 178) rotate(-42) scale(0.62)"
        pairs={5}
      />
      <PinnateLeaf
        transform="translate(96 196) rotate(-162) scale(0.48)"
        pairs={5}
      />
      <PinnateLeaf
        transform="translate(104 196) rotate(-18) scale(0.48)"
        pairs={5}
      />
      <path
        className={styles.groundLine}
        d="M34 224 L166 224"
        fill="none"
      />
    </g>,
    /* V — climbing vine */
    <g key="vine">
      <path
        className={styles.stemLine}
        d="M74 224 C70 176 128 160 124 118 C121 86 82 84 84 58 C86 38 110 36 112 52 C114 64 100 68 96 58"
        fill="none"
      />
      <SimpleLeaf transform="translate(84 196) rotate(176) scale(0.7)" />
      <SimpleLeaf transform="translate(118 140) rotate(-6) scale(0.64)" />
      <SimpleLeaf transform="translate(92 96) rotate(184) scale(0.56)" />
      <Flower transform="translate(140 66)" scale={0.44} />
      <path
        className={styles.stemLine}
        d="M112 52 Q128 58 136 62"
        fill="none"
      />
    </g>,
    /* VI — roots and sprout */
    <g key="roots">
      <path className={styles.groundLine} d="M26 128 L174 128" fill="none" />
      {[40, 66, 92, 118, 144].map((x) => (
        <path
          key={x}
          className={styles.engraveFine}
          d={`M${x} 128 l-8 10`}
          fill="none"
        />
      ))}
      <path
        className={styles.stemLine}
        d="M100 128 C99 104 100 84 100 64"
        fill="none"
      />
      <SimpleLeaf transform="translate(100 66) rotate(-128) scale(0.72)" />
      <SimpleLeaf transform="translate(100 66) rotate(-52) scale(0.72)" />
      <Bud transform="translate(100 58) scale(0.66)" />
      <path
        className={styles.stemLine}
        d="M100 128 C94 158 78 182 56 196 M100 128 C100 164 96 194 88 218 M100 128 C108 158 124 182 146 194 M100 128 C90 148 70 160 48 164 M100 128 C112 148 132 158 154 160"
        fill="none"
      />
      {[58, 76, 94, 112, 130].map((x, i) => (
        <path
          key={x}
          className={styles.engraveFine}
          d={`M${x} ${176 + (i % 3) * 12} q${i % 2 === 0 ? -7 : 7} 7 ${i % 2 === 0 ? -11 : 11} 14`}
          fill="none"
        />
      ))}
    </g>,
    /* VII — hanging pods */
    <g key="pods">
      {stem}
      <path
        className={styles.stemLine}
        d="M100 96 Q72 88 60 104 M100 88 Q100 66 108 54 M100 96 Q128 88 140 104"
        fill="none"
      />
      {[
        "translate(58 106) rotate(-14)",
        "translate(110 52) rotate(8) scale(0.9)",
        "translate(142 106) rotate(14)",
      ].map((transform) => (
        <g key={transform} transform={transform}>
          <path
            className={styles.seedWash}
            d="M0 0 Q13 24 7 54 Q3 68 0 72 Q-3 68 -7 54 Q-13 24 0 0 Z"
          />
          <path
            className={styles.engraveFine}
            d="M0 6 L0 66 M-5 20 Q0 26 5 20 M-6 36 Q0 42 6 36 M-5 50 Q0 56 5 50"
            fill="none"
          />
        </g>
      ))}
    </g>,
    /* VIII — broad leaf pair with flower spike */
    <g key="broadleaf">
      <path
        className={styles.stemLine}
        d="M100 224 C99 188 100 150 100 112"
        fill="none"
      />
      <SimpleLeaf transform="translate(98 206) rotate(164) scale(1.12)" />
      <SimpleLeaf transform="translate(102 196) rotate(16) scale(1.04)" />
      <SimpleLeaf transform="translate(99 162) rotate(176) scale(0.82)" />
      <path
        className={styles.stemLine}
        d="M100 112 C100 88 100 62 100 38"
        fill="none"
      />
      {[96, 78, 60, 44].map((y, i) => (
        <g key={y}>
          <Flower
            transform={`translate(${100 - 16 + i * 2} ${y})`}
            scale={0.3}
          />
          <Flower
            transform={`translate(${100 + 16 - i * 2} ${y - 8})`}
            scale={0.3}
          />
        </g>
      ))}
      <Bud transform="translate(100 34) scale(0.55)" />
    </g>,
  ];

  return (
    <svg
      className={styles.sprigArt}
      viewBox="0 0 200 240"
      aria-hidden="true"
      focusable="false">
      {motifs[variant % motifs.length]}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Page sections                                                       */
/* ------------------------------------------------------------------ */

function PlateHead() {
  return (
    <Head>
      <title>{`${LANDING.NAME} — Poster Style 3: Botanical Plate`}</title>
      <meta name="description" content={LANDING.META_DESCRIPTION} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=IM+Fell+English+SC&display=swap"
        rel="stylesheet"
      />
    </Head>
  );
}

function SpecimenDataTable({
  product,
}: {
  product: (typeof PRODUCTS)[number];
}) {
  const rows: Array<[string, ReactNode]> = [
    [
      "Materials",
      product.STACK.map((tech) => prettyTechName(tech)).join(", "),
    ],
  ];

  if (product.LINKS.LINK) {
    rows.push([
      "Living specimen",
      <a
        key="live"
        href={product.LINKS.LINK}
        target="_blank"
        rel="noreferrer">
        View the live project <span aria-hidden="true">↗</span>
      </a>,
    ]);
  }
  if (product.LINKS.CODE) {
    rows.push([
      "Pressed source",
      <a
        key="code"
        href={product.LINKS.CODE}
        target="_blank"
        rel="noreferrer">
        Read the code <span aria-hidden="true">↗</span>
      </a>,
    ]);
  }
  if (product.LINKS.VIDEO) {
    rows.push([
      "Moving plate",
      <a
        key="video"
        href={product.LINKS.VIDEO}
        target="_blank"
        rel="noreferrer">
        Watch the demonstration <span aria-hidden="true">↗</span>
      </a>,
    ]);
  }

  return (
    <table className={styles.dataTable}>
      <caption className={styles.visuallyHidden}>
        {`Specimen data for ${product.TITLE}`}
      </caption>
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function StyleThreeArchive() {
  const aboutLead = ABOUT.CONTENT1.split("\n\n");
  const aboutVerso = ABOUT.CONTENT2.split("\n\n");
  const aboutNotes = ABOUT.CONTENT3.split("\n\n");

  return (
    <>
      <PlateHead />
      <div className={styles.cabinet}>
        <main className={styles.sheet}>
          <span className={`${styles.tape} ${styles.tapeTopLeft}`} aria-hidden="true" />
          <span className={`${styles.tape} ${styles.tapeTopRight}`} aria-hidden="true" />
          <span className={`${styles.tape} ${styles.tapeBottomLeft}`} aria-hidden="true" />
          <span className={`${styles.tape} ${styles.tapeBottomRight}`} aria-hidden="true" />

          {/* ---------- Plate frontispiece ---------- */}
          <header className={styles.frontispiece}>
            <div className={styles.plateHeader}>
              <span className={styles.plateHeaderSide}>
                Portfolio poster series
              </span>
              <p className={styles.plateNumber}>Plate III</p>
              <span className={styles.plateHeaderSide}>
                Botanical plate
              </span>
            </div>
            <p className={styles.plateSubtitle}>
              A portfolio in the manner of a botanical plate — the engineer
              and his works, classified as specimens
            </p>

            <div className={styles.heroGrid}>
              <figure className={styles.heroFigure}>
                <PrincipalSpecimen />
                <figcaption>
                  The principal specimen, drawn in code. Details:{" "}
                  <em>a</em>, the flower; <em>b</em>, the seed; <em>c</em>,
                  the leaf. A design figure, not a botanical record.
                </figcaption>
              </figure>

              <div className={styles.heroText}>
                <p className={styles.classification}>
                  Class — Software · Order — Product engineering
                </p>
                <h1 className={styles.specimenName}>{LANDING.NAME}</h1>
                <p className={styles.roleLine}>
                  <em>{LANDING.ROLE}</em>, in full flower
                </p>
                <div className={styles.ruleOrnament} aria-hidden="true">
                  <span />
                  <i>❦</i>
                  <span />
                </div>
                <p className={styles.intro}>
                  {LANDING.CONTENT}{" "}
                  <em>
                    accessible, lightweight, scalable, fast, secure,
                    responsive,
                  </em>{" "}
                  and thoughtfully written — software cultivated to be
                  beautiful, modular, maintainable, and future proof.
                </p>
                <p className={styles.introSecond}>{LANDING.EXTRAS}</p>

                <nav
                  className={styles.correspondence}
                  aria-label="Contact links">
                  <span className={styles.correspondenceLabel}>
                    Correspondence
                  </span>
                  <ul>
                    {contactLinks.map(([label, href]) => (
                      <li key={label}>
                        <a
                          href={href}
                          target={
                            href.startsWith("http") ? "_blank" : undefined
                          }
                          rel="noreferrer">
                          {label} <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <aside
                  className={styles.labelSlip}
                  aria-label="Specimen label">
                  <p className={styles.labelSlipTitle}>
                    Herbarium label — portfolio
                  </p>
                  <dl>
                    <div>
                      <dt>Specimen</dt>
                      <dd>
                        <em>{LANDING.NAME}</em>
                      </dd>
                    </div>
                    <div>
                      <dt>Determined as</dt>
                      <dd>{LANDING.ROLE}</dd>
                    </div>
                    <div>
                      <dt>Raised at</dt>
                      <dd>
                        {EDUCATION.TITLE} — {EDUCATION.DEGREE}
                      </dd>
                    </div>
                    <div>
                      <dt>Figures below</dt>
                      <dd>
                        {PRODUCTS.length} works, Fig. I–
                        {romanNumerals[PRODUCTS.length - 1]}
                      </dd>
                    </div>
                  </dl>
                </aside>
              </div>
            </div>

            <div className={styles.diagnostic}>
              <h2 className={styles.diagnosticTitle}>
                Diagnostic characters
              </h2>
              <p className={styles.diagnosticList}>
                {LANDING.KEYWORDS.map((keyword, index) => (
                  <span key={keyword}>
                    <em>{keyword}</em>
                    {index < LANDING.KEYWORDS.length - 1 ? (
                      <span aria-hidden="true"> · </span>
                    ) : (
                      <span aria-hidden="true">.</span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </header>

          {/* ---------- Specimen figures: the works ---------- */}
          <section
            className={styles.section}
            aria-labelledby="plate-works">
            <div className={styles.sectionHeading}>
              <span aria-hidden="true">❦</span>
              <h2 id="plate-works">The Works, Figured</h2>
              <p>
                Eight specimens of software, each classified by its
                materials and habit
              </p>
            </div>

            <div className={styles.specimens}>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS
                    ? product.LINKS.THUMBNAIL
                    : undefined;
                const figureId = `fig-${index + 1}`;

                return (
                  <article
                    className={`${styles.specimen} ${
                      index % 2 === 1 ? styles.specimenReversed : ""
                    }`}
                    key={product.TITLE}
                    aria-labelledby={figureId}>
                    <div className={styles.specimenHeader}>
                      <span className={styles.figureNumber}>
                        Fig. {romanNumerals[index]}
                      </span>
                      <span className={styles.headerRule} aria-hidden="true" />
                      <span className={styles.figureCount}>
                        {index + 1} of {PRODUCTS.length}
                      </span>
                    </div>

                    <div className={styles.specimenBody}>
                      <figure className={styles.specimenFigure}>
                        {thumbnail ? (
                          <>
                            <span
                              className={styles.photoMount}>
                              <span
                                className={`${styles.tape} ${styles.tapePhotoLeft}`}
                                aria-hidden="true"
                              />
                              <span
                                className={`${styles.tape} ${styles.tapePhotoRight}`}
                                aria-hidden="true"
                              />
                              <img
                                src={thumbnail}
                                alt={`${product.TITLE} preview`}
                                loading="lazy"
                              />
                            </span>
                            <span className={styles.figureSprig}>
                              <Sprig variant={index} />
                            </span>
                          </>
                        ) : (
                          <span className={styles.engravedMount}>
                            <Sprig variant={index} />
                          </span>
                        )}
                        <figcaption>
                          {thumbnail
                            ? `Photographic plate of ${product.TITLE}, with its engraved sprig.`
                            : `Engraved figure of ${product.TITLE}, drawn for this plate.`}
                        </figcaption>
                      </figure>

                      <div className={styles.specimenText}>
                        <h3 id={figureId} className={styles.specimenTitle}>
                          {product.TITLE}
                        </h3>
                        <p className={styles.habitLine}>
                          Habit — <em>{habitLines[product.TITLE]}</em>
                        </p>
                        <p className={styles.classificationLine}>
                          {product.STACK.map((tech) =>
                            prettyTechName(tech)
                          ).join(" · ")}
                        </p>
                        {product.CONTENT.map((paragraph) => (
                          <p
                            className={styles.specimenDescription}
                            key={paragraph}>
                            {paragraph}
                          </p>
                        ))}
                        <SpecimenDataTable product={product} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ---------- Collector's notes: about ---------- */}
          <section
            className={styles.section}
            aria-labelledby="plate-notes">
            <div className={styles.sectionHeading}>
              <span aria-hidden="true">❦</span>
              <h2 id="plate-notes">Collector&rsquo;s Notes</h2>
              <p>
                On the specimen himself, in his own hand, with the
                biographical note from the verso transcribed in full
              </p>
            </div>

            <div className={styles.notesLayout}>
              <div className={styles.notesMain}>
                <p className={styles.dropCapParagraph}>{aboutLead[0]}</p>
                <div className={styles.notesColumns}>
                  {aboutLead.slice(1).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {aboutNotes.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <aside className={styles.marginNotes}>
                <div className={styles.marginNote}>
                  <h3>Field marks</h3>
                  <p>
                    Curiosity, perennial. Identifies problems at a glance;
                    builds and tinkers in many mediums — art, cooking,
                    music, dancing, photography.
                  </p>
                </div>
                <div className={styles.localityLabel}>
                  <p className={styles.labelSlipTitle}>Locality label</p>
                  <dl>
                    <div>
                      <dt>Institution</dt>
                      <dd>{EDUCATION.TITLE}</dd>
                    </div>
                    <div>
                      <dt>Degree</dt>
                      <dd>{EDUCATION.DEGREE}</dd>
                    </div>
                  </dl>
                </div>
                <div className={styles.marginNote}>
                  <h3>Season</h3>
                  <p>
                    Looking for a company where he is challenged every
                    day. If you are that company — let&rsquo;s talk.
                  </p>
                </div>
              </aside>
            </div>

            {/* The third-person biography, printed in full as the
                annotation written on the reverse of the sheet, so it
                sits beside the collector's own first-person notes
                without being folded into them. */}
            <div
              className={styles.versoNote}
              aria-labelledby="plate-verso">
              <div className={styles.versoHeader}>
                <h3 id="plate-verso">Verso annotation</h3>
                <p>Biographical note, transcribed in full</p>
              </div>
              <div className={styles.versoColumns}>
                {aboutVerso.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>

          {/* ---------- Index of materials: full stack ---------- */}
          <section
            className={styles.section}
            aria-labelledby="plate-index">
            <div className={styles.sectionHeading}>
              <span aria-hidden="true">❦</span>
              <h2 id="plate-index">Index of Materials</h2>
              <p>
                Every tool in the cabinet, {TECHSTACK.ICONS.length} in
                number, entered in order
              </p>
            </div>

            <ol className={styles.materialIndex}>
              {TECHSTACK.ICONS.map((tech, index) => (
                <li key={tech}>
                  <span className={styles.indexNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <em>{prettyTechName(tech)}</em>
                  <span className={styles.indexLeader} aria-hidden="true" />
                  <span className={styles.indexMark} aria-hidden="true">
                    ❦
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- Published notes: blog ---------- */}
          <section
            className={styles.section}
            aria-labelledby="plate-references">
            <div className={styles.sectionHeading}>
              <span aria-hidden="true">❦</span>
              <h2 id="plate-references">Published Notes</h2>
              <p>References and further reading, by the collector</p>
            </div>

            <ol className={styles.references}>
              {BLOGPOSTS.map((post, index) => (
                <li key={post.LINK}>
                  <span className={styles.referenceNumber}>
                    [{index + 1}]
                  </span>
                  <a href={post.LINK} target="_blank" rel="noreferrer">
                    {post.TITLE} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- Colophon ---------- */}
          <footer className={styles.colophon}>
            <div className={styles.ruleOrnament} aria-hidden="true">
              <span />
              <i>❦</i>
              <span />
            </div>
            <p className={styles.colophonMain}>
              End of Plate III. <em>Build something useful, and press it
              well.</em>
            </p>
            <nav
              className={styles.colophonLinks}
              aria-label="Contact links">
              {contactLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer">
                  {label}
                </a>
              ))}
            </nav>
            <p className={styles.colophonSmall}>
              Plate III of the portfolio poster series. Drawn and set in
              code for {LANDING.NAME}; no specimens were pressed in the
              making of this page.
            </p>
          </footer>
        </main>
      </div>
      <FavoritesFooter />
      <StylePager currentStyle={3} archive />
    </>
  );
}
