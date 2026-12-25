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
import styles from "../../../styles/archive/Style12Archive.module.css";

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
  return text.split("\n\n").map((part) => part.trim()).filter(Boolean);
}

/* Deterministic star field: same sky on server and client. */
function stars(count: number, width: number, height: number, seed: number) {
  return Array.from({ length: count }, (_, i) => {
    const x = ((Math.sin(seed + i * 127.1) * 43758.5453) % 1 + 1) % 1;
    const y = ((Math.sin(seed + i * 311.7) * 12543.1234) % 1 + 1) % 1;
    return {
      cx: Math.round(x * width),
      cy: Math.round(y * height),
      r: i % 11 === 0 ? 2.1 : i % 4 === 0 ? 1.4 : 0.9,
      o: 0.25 + ((i * 37) % 70) / 100,
    };
  });
}

function Pine({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <path
      fill={fill}
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -120 L16 -78 L7 -78 L24 -44 L11 -44 L30 0 L4 0 L4 14 L-4 14 L-4 0 L-30 0 L-11 -44 L-24 -44 L-7 -78 L-16 -78 Z"
    />
  );
}

function HeroScene() {
  return (
    <svg
      className={styles.heroArt}
      viewBox="0 0 1440 920"
      preserveAspectRatio="xMaxYMid slice"
      role="img"
      aria-label="A lone builder figure holding a lantern on a misty indigo shoreline at night; the lantern is the only light in the scene and reflects in still water.">
      <defs>
        <linearGradient id="s12-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05081d" />
          <stop offset="42%" stopColor="#0a1132" />
          <stop offset="72%" stopColor="#16204f" />
          <stop offset="100%" stopColor="#1d2960" />
        </linearGradient>
        <linearGradient id="s12-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141d49" />
          <stop offset="18%" stopColor="#0c1338" />
          <stop offset="100%" stopColor="#04061a" />
        </linearGradient>
        <radialGradient id="s12-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3d6" stopOpacity="0.95" />
          <stop offset="14%" stopColor="#ffd9a0" stopOpacity="0.72" />
          <stop offset="38%" stopColor="#f2b96e" stopOpacity="0.28" />
          <stop offset="68%" stopColor="#c98a4b" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#c98a4b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s12-pool" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd9a0" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#f2b96e" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#f2b96e" stopOpacity="0" />
        </radialGradient>
        <filter id="s12-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <filter id="s12-soft2" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <rect width="1440" height="680" fill="url(#s12-sky)" />
      {stars(150, 1440, 560, 12).map((star, i) => (
        <circle key={i} cx={star.cx} cy={star.cy} r={star.r} fill="#eef1ff" opacity={star.o} />
      ))}
      {/* a few brighter stars with cross sparkle */}
      {[
        [210, 120],
        [1180, 90],
        [760, 70],
        [1330, 240],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} stroke="#eef1ff" strokeWidth="1" opacity="0.55">
          <circle cx={x} cy={y} r="2.4" fill="#ffffff" stroke="none" />
          <path d={`M${x - 13} ${y} H${x + 13} M${x} ${y - 13} V${y + 13}`} />
        </g>
      ))}

      {/* far ridge and mist */}
      <path d="M0 560 L180 500 L360 545 L560 492 L760 540 L980 498 L1180 545 L1440 505 L1440 680 L0 680 Z" fill="#101a42" opacity="0.85" />
      <ellipse cx="420" cy="585" rx="520" ry="42" fill="#8fa0e8" opacity="0.13" filter="url(#s12-soft)" />
      <ellipse cx="1120" cy="610" rx="460" ry="36" fill="#8fa0e8" opacity="0.11" filter="url(#s12-soft)" />

      {/* distant unlit rooftops, left */}
      <g fill="#070c28">
        <path d="M60 640 L60 585 L120 555 L180 585 L180 640 Z" />
        <path d="M185 640 L185 600 L235 575 L285 600 L285 640 Z" />
        <rect x="228" y="548" width="12" height="34" />
      </g>

      {/* tree lines, nearer and darker toward the edges */}
      <g>
        <Pine x={330} y={648} s={0.9} fill="#0a1130" />
        <Pine x={395} y={652} s={1.15} fill="#080e2a" />
        <Pine x={470} y={650} s={0.8} fill="#0a1130" />
        <Pine x={1210} y={650} s={1.05} fill="#080e2a" />
        <Pine x={1285} y={654} s={1.35} fill="#060a22" />
        <Pine x={1370} y={652} s={0.95} fill="#080e2a" />
        <Pine x={90} y={656} s={1.3} fill="#05081d" />
        <Pine x={18} y={660} s={1.0} fill="#060a22" />
      </g>

      {/* shoreline and water */}
      <path d="M0 652 C300 638 620 660 900 650 C1120 642 1300 656 1440 648 L1440 686 L0 686 Z" fill="#05081d" />
      <rect y="680" width="1440" height="240" fill="url(#s12-water)" />
      <path d="M0 681 H1440" stroke="#aebbf2" strokeWidth="1" opacity="0.28" />
      {stars(60, 1440, 200, 77).map((star, i) => (
        <rect key={i} x={star.cx} y={692 + star.cy} width={10 + (i % 5) * 7} height="1.4" fill="#c9d3ff" opacity={star.o * 0.35} />
      ))}

      {/* lantern halo behind the figure: light past the outline */}
      <circle cx="1046" cy="512" r="255" fill="url(#s12-halo)" className={styles.haloBreath} />
      <ellipse cx="1010" cy="668" rx="250" ry="30" fill="url(#s12-pool)" />

      {/* the builder figure: silhouette with amber rim light on the lantern side */}
      <g>
        <path
          d="M958 668 L966 560 L972 492 C974 468 986 452 1002 450 C1020 452 1030 468 1032 494 L1038 562 L1046 668 L1022 668 L1008 578 L996 668 Z"
          fill="#04061a"
        />
        <circle cx="1002" cy="428" r="24" fill="#04061a" />
        {/* hood / collar */}
        <path d="M976 456 C982 432 1022 432 1029 458 C1016 448 989 448 976 456 Z" fill="#04061a" />
        {/* arm reaching to the lantern */}
        <path d="M1024 486 C1040 492 1046 500 1048 510 L1036 518 C1030 506 1024 498 1016 494 Z" fill="#04061a" />
        {/* satchel with tools on the far hip */}
        <path d="M952 548 L986 540 L990 584 L956 590 Z" fill="#04061a" />
        <path d="M960 540 L968 516 M974 538 L986 518" stroke="#04061a" strokeWidth="5" strokeLinecap="round" />
        {/* rim light */}
        <path
          d="M1022 410 C1034 424 1036 442 1029 458 M1032 494 L1038 562 L1046 668"
          fill="none"
          stroke="#ffd9a0"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path d="M1024 486 C1040 492 1046 500 1048 510" fill="none" stroke="#ffd9a0" strokeWidth="2.4" opacity="0.8" />
      </g>

      {/* the lantern itself */}
      <g className={styles.lantern}>
        <path d="M1048 510 C1048 498 1062 498 1062 510" fill="none" stroke="#1a1206" strokeWidth="4" />
        <path d="M1036 512 L1074 512 L1068 522 L1042 522 Z" fill="#120d05" />
        <rect x="1040" y="522" width="30" height="44" rx="5" fill="#2a1c08" />
        <ellipse cx="1055" cy="544" rx="10" ry="16" fill="#fff6df" />
        <ellipse cx="1055" cy="544" rx="17" ry="22" fill="#ffd9a0" opacity="0.45" filter="url(#s12-soft2)" />
        <path d="M1040 522 V566 M1070 522 V566 M1040 544 H1070" stroke="#120d05" strokeWidth="3" />
        <path d="M1038 566 L1072 566 L1066 576 L1044 576 Z" fill="#120d05" />
      </g>

      {/* broken reflection of the lantern in the water */}
      <g fill="#ffd9a0">
        {[
          [1028, 700, 58, 0.55],
          [1038, 722, 40, 0.45],
          [1024, 746, 66, 0.34],
          [1042, 772, 34, 0.3],
          [1030, 800, 52, 0.22],
          [1044, 830, 28, 0.16],
          [1036, 858, 38, 0.1],
        ].map(([x, y, w, o]) => (
          <rect key={y} x={x} y={y} width={w} height="4" rx="2" opacity={o} />
        ))}
      </g>
      {/* figure reflection, barely there */}
      <path d="M972 690 L1032 690 L1024 790 L982 790 Z" fill="#04061a" opacity="0.4" filter="url(#s12-soft2)" />

      {/* foreground reeds */}
      <g stroke="#03051a" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M40 920 C48 850 38 800 58 742 M84 920 C80 858 96 812 88 758 M130 920 C138 866 126 824 146 776" />
        <path d="M1310 920 C1302 852 1320 806 1306 750 M1362 920 C1370 860 1354 818 1376 764 M1412 920 C1406 866 1422 828 1410 780" />
      </g>
      <ellipse cx="720" cy="668" rx="760" ry="30" fill="#aebbf2" opacity="0.08" filter="url(#s12-soft)" />
    </svg>
  );
}

function SceneShell({ index, children, label }: { index: number; children: ReactNode; label: string }) {
  return (
    <svg
      className={styles.sceneArt}
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}>
      <defs>
        <linearGradient id={`s12-scene-${index}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060a22" />
          <stop offset="62%" stopColor="#101a45" />
          <stop offset="100%" stopColor="#1a2658" />
        </linearGradient>
        <radialGradient id={`s12-glow-${index}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3d6" stopOpacity="0.95" />
          <stop offset="22%" stopColor="#ffd9a0" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#f2b96e" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#f2b96e" stopOpacity="0" />
        </radialGradient>
        <filter id={`s12-blur-${index}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <rect width="800" height="600" fill={`url(#s12-scene-${index})`} />
      {stars(70, 800, 380, 40 + index * 13).map((star, i) => (
        <circle key={i} cx={star.cx} cy={star.cy} r={star.r} fill="#eef1ff" opacity={star.o} />
      ))}
      {children}
      <ellipse cx="400" cy="520" rx="430" ry="34" fill="#aebbf2" opacity="0.09" filter={`url(#s12-blur-${index})`} />
    </svg>
  );
}

function ProjectScene({ index, title }: { index: number; title: string }) {
  const glow = `url(#s12-glow-${index})`;
  switch (index) {
    case 0:
      return (
        <SceneShell index={index} label={`Night scene for ${title}: a string of hanging lanterns over silhouetted instruments`}>
          <path d="M0 470 C200 445 420 478 800 452 L800 600 L0 600 Z" fill="#05081d" />
          <path d="M40 90 C260 190 540 190 760 80" fill="none" stroke="#04061a" strokeWidth="4" />
          {[120, 250, 400, 550, 680].map((x, i) => {
            const y = [128, 158, 168, 156, 118][i];
            return (
              <g key={x}>
                <circle cx={x} cy={y + 34} r={i === 2 ? 92 : 52} fill={glow} opacity={i === 2 ? 1 : 0.55} />
                <path d={`M${x} ${y} V${y + 16}`} stroke="#04061a" strokeWidth="3" />
                <rect x={x - 13} y={y + 16} width="26" height="36" rx="6" fill="#2a1c08" />
                <ellipse cx={x} cy={y + 34} rx="8" ry="13" fill="#fff6df" />
              </g>
            );
          })}
          <g fill="#04061a">
            <ellipse cx="250" cy="452" rx="66" ry="20" />
            <path d="M238 452 L252 372 L268 372 L262 452 Z" />
            <path d="M470 470 L486 386 L560 402 L552 470 Z" />
            <circle cx="610" cy="438" r="34" />
            <rect x="606" y="470" width="8" height="34" />
          </g>
        </SceneShell>
      );
    case 1:
      return (
        <SceneShell index={index} label={`Night scene for ${title}: a moonlit window above a calendar grid`}>
          <path d="M0 500 L800 478 L800 600 L0 600 Z" fill="#05081d" />
          <circle cx="620" cy="128" r="118" fill={glow} />
          <circle cx="620" cy="128" r="46" fill="#f4f6ff" />
          <circle cx="602" cy="112" r="40" fill="#101a45" opacity="0.88" />
          <g>
            <rect x="150" y="210" width="380" height="300" rx="6" fill="#070c28" stroke="#39478c" strokeWidth="2" />
            <rect x="150" y="210" width="380" height="52" fill="#0b1234" />
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4, 5, 6].map((col) => {
                const lit = row === 1 && col === 4;
                return (
                  <g key={`${row}-${col}`}>
                    {lit ? <circle cx={196 + col * 48} cy={306 + row * 52} r="46" fill={glow} /> : null}
                    <rect
                      x={176 + col * 48}
                      y={286 + row * 52}
                      width="40"
                      height="40"
                      rx="4"
                      fill={lit ? "#ffd9a0" : "#101a45"}
                      opacity={lit ? 1 : 0.75}
                    />
                  </g>
                );
              })
            )}
          </g>
          <Pine x={700} y={512} s={1.1} fill="#04061a" />
          <Pine x={70} y={516} s={0.9} fill="#04061a" />
        </SceneShell>
      );
    case 2:
      return (
        <SceneShell index={index} label={`Night scene for ${title}: a shelter doorway spilling warm light onto a path`}>
          <path d="M0 486 C240 462 560 492 800 468 L800 600 L0 600 Z" fill="#05081d" />
          <g fill="#04061a">
            <path d="M230 486 L230 300 L400 210 L570 300 L570 486 Z" />
            <path d="M205 308 L400 198 L595 308 L570 330 L400 232 L230 330 Z" />
            <rect x="492" y="238" width="26" height="62" />
          </g>
          <circle cx="400" cy="392" r="170" fill={glow} />
          <rect x="356" y="322" width="88" height="164" fill="#ffe9c4" />
          <rect x="356" y="322" width="88" height="164" fill="none" stroke="#120d05" strokeWidth="5" />
          <path d="M356 486 L300 600 L520 600 L444 486 Z" fill="#ffd9a0" opacity="0.22" />
          <g fill="#0a1130">
            <rect x="272" y="352" width="46" height="56" />
            <rect x="482" y="352" width="46" height="56" />
          </g>
          <Pine x={140} y={500} s={1.25} fill="#04061a" />
          <Pine x={668} y={504} s={1.45} fill="#04061a" />
          <Pine x={728} y={500} s={0.95} fill="#060a22" />
        </SceneShell>
      );
    case 3:
      return (
        <SceneShell index={index} label={`Night scene for ${title}: letter tiles in the dark, one tile lit`}>
          <path d="M0 492 L800 470 L800 600 L0 600 Z" fill="#05081d" />
          {[
            ["S", 120, 300, 0],
            ["C", 216, 268, 0],
            ["R", 312, 306, 0],
            ["A", 408, 262, 1],
            ["B", 504, 300, 0],
            ["B", 600, 272, 0],
            ["L", 168, 410, 0],
            ["E", 264, 438, 0],
          ].map(([letter, x, y, lit]) => (
            <g key={`${letter}-${x}`}>
              {lit ? <circle cx={Number(x) + 40} cy={Number(y) + 40} r="118" fill={glow} /> : null}
              <rect
                x={Number(x)}
                y={Number(y)}
                width="80"
                height="80"
                rx="10"
                fill={lit ? "#ffe9c4" : "#0d153c"}
                stroke={lit ? "#f2b96e" : "#39478c"}
                strokeWidth="2"
              />
              <text
                x={Number(x) + 40}
                y={Number(y) + 56}
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontSize="44"
                fill={lit ? "#3a2708" : "#8fa0e8"}>
                {letter}
              </text>
            </g>
          ))}
          <path d="M80 512 H720" stroke="#39478c" strokeWidth="3" opacity="0.6" />
        </SceneShell>
      );
    case 4:
      return (
        <SceneShell index={index} label={`Night scene for ${title}: a reading lamp whose light carries a voice waveform`}>
          <path d="M0 500 C260 478 540 504 800 482 L800 600 L0 600 Z" fill="#05081d" />
          <circle cx="300" cy="300" r="190" fill={glow} />
          <g>
            <path d="M300 500 L300 356" stroke="#04061a" strokeWidth="12" strokeLinecap="round" />
            <path d="M238 356 L362 356 L330 252 L270 252 Z" fill="#0a1130" stroke="#39478c" strokeWidth="2" />
            <ellipse cx="300" cy="356" rx="62" ry="12" fill="#ffe9c4" />
            <path d="M246 500 H354" stroke="#04061a" strokeWidth="14" strokeLinecap="round" />
            <path d="M238 500 C260 452 340 452 362 500 L340 500 C326 472 274 472 260 500 Z" fill="#04061a" />
          </g>
          <g fill="#ffd9a0">
            {[24, 52, 88, 128, 92, 56, 30].map((h, i) => (
              <rect key={i} x={452 + i * 42} y={300 - h / 2} width="16" height={h} rx="8" opacity={0.45 + i * 0.07} />
            ))}
          </g>
          <path d="M430 300 H770" stroke="#ffd9a0" strokeWidth="2" opacity="0.35" />
        </SceneShell>
      );
    case 5:
      return (
        <SceneShell index={index} label={`Night scene for ${title}: a dark form with one keyhole of light`}>
          <path d="M0 506 L800 486 L800 600 L0 600 Z" fill="#05081d" />
          <rect x="190" y="120" width="420" height="386" rx="10" fill="#070c28" stroke="#39478c" strokeWidth="2" />
          {[168, 232, 296].map((y) => (
            <g key={y}>
              <rect x="232" y={y} width="150" height="16" rx="8" fill="#26336e" />
              <rect x="232" y={y + 28} width="336" height="34" rx="6" fill="#0d153c" stroke="#26336e" strokeWidth="2" />
            </g>
          ))}
          <circle cx="400" cy="438" r="104" fill={glow} />
          <rect x="300" y="404" width="200" height="66" rx="33" fill="#ffe9c4" />
          <circle cx="400" cy="430" r="13" fill="#3a2708" />
          <path d="M393 438 L407 438 L412 462 L388 462 Z" fill="#3a2708" />
          <path d="M560 452 L560 520 L592 492 L610 528 L634 518 L616 484 L652 484 Z" fill="#04061a" stroke="#aebbf2" strokeWidth="2" />
        </SceneShell>
      );
    case 6:
      return (
        <SceneShell index={index} label={`Night scene for ${title}: small glowing icons drifting like fireflies`}>
          <path d="M0 500 C220 474 520 506 800 480 L800 600 L0 600 Z" fill="#05081d" />
          <Pine x={90} y={512} s={1.3} fill="#04061a" />
          <Pine x={716} y={514} s={1.5} fill="#04061a" />
          {[
            [180, 180, 16, 0.5],
            [300, 120, 12, 0.4],
            [430, 210, 20, 1],
            [560, 130, 13, 0.45],
            [640, 260, 17, 0.55],
            [250, 330, 13, 0.4],
            [520, 360, 15, 0.5],
            [380, 400, 11, 0.35],
          ].map(([x, y, r, o], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={Number(r) * 3.4} fill={glow} opacity={o} />
              {i % 3 === 0 ? (
                <rect x={x - r / 1.4} y={y - r / 1.4} width={r * 1.4} height={r * 1.4} rx="4" fill="#ffe9c4" opacity={o + 0.3} />
              ) : i % 3 === 1 ? (
                <path d={`M${x} ${y - r} L${x + r} ${y + r} L${x - r} ${y + r} Z`} fill="#ffe9c4" opacity={o + 0.3} />
              ) : (
                <circle cx={x} cy={y} r={r / 1.5} fill="#fff6df" opacity={o + 0.35} />
              )}
            </g>
          ))}
          <path d="M180 180 C300 260 430 150 640 260" fill="none" stroke="#aebbf2" strokeWidth="1.5" strokeDasharray="2 9" opacity="0.5" />
        </SceneShell>
      );
    default:
      return (
        <SceneShell index={index} label={`Night scene for ${title}: a cinema screen glowing over rows of seats`}>
          <circle cx="400" cy="238" r="230" fill={glow} opacity="0.8" />
          <rect x="170" y="104" width="460" height="268" rx="8" fill="#e9edff" />
          <rect x="170" y="104" width="460" height="268" rx="8" fill="#8fa0e8" opacity="0.35" />
          <path d="M170 372 L300 250 L420 330 L520 238 L630 340 L630 372 Z" fill="#26336e" opacity="0.75" />
          <circle cx="540" cy="168" r="26" fill="#fff6df" />
          <path d="M170 372 L60 600 L740 600 L630 372 Z" fill="#aebbf2" opacity="0.1" />
          <g fill="#04061a">
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3, 4, 5].map((seat) => (
                <path
                  key={`${row}-${seat}`}
                  d={`M${96 + seat * 104 + row * 18} ${600 - row * 52} l0 -44 q0 -18 20 -18 l34 0 q20 0 20 18 l0 44 Z`}
                />
              ))
            )}
          </g>
        </SceneShell>
      );
  }
}

function Constellation() {
  const points: Array<[number, number]> = [
    [60, 190], [150, 120], [235, 160], [320, 78], [420, 118], [505, 60],
    [590, 132], [675, 92], [745, 168], [660, 220], [540, 205], [430, 238],
    [315, 218], [200, 248], [105, 262],
  ];
  return (
    <svg
      className={styles.constellation}
      viewBox="0 0 800 300"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true">
      {stars(90, 800, 300, 99).map((star, i) => (
        <circle key={i} cx={star.cx} cy={star.cy} r={star.r * 0.8} fill="#eef1ff" opacity={star.o * 0.8} />
      ))}
      <polyline
        points={points.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        stroke="#8fa0e8"
        strokeWidth="1.4"
        opacity="0.65"
      />
      {points.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i % 4 === 0 ? 13 : 8} fill="#ffd9a0" opacity="0.16" />
          <circle cx={x} cy={y} r={i % 4 === 0 ? 3.4 : 2.4} fill="#fff6df" />
        </g>
      ))}
    </svg>
  );
}

export function Style12Archive() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 12: Ethereal Night Glow`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <header className={styles.hero}>
          <HeroScene />
          <div className={styles.grain} aria-hidden="true" />
          <div className={styles.ghost} aria-hidden="true">
            <span className={styles.ghostFirst}>Adele</span>
            <span className={styles.ghostLast}>Beitvashahi</span>
            <span className={styles.ghostScript}>still building, by lantern light</span>
          </div>

          <div className={styles.heroTop}>
            <p className={styles.heroLabel}>
              Style 12 · Ethereal night glow · {PRODUCTS.length} night scenes
            </p>
            <h1 className={styles.name}>{LANDING.NAME}</h1>
            <p className={styles.role}>{LANDING.ROLE}</p>
            <p className={styles.heroLine}>One light, carried carefully.</p>
          </div>

          <div className={styles.heroScrim}>
            <p className={styles.intro}>
              {LANDING.CONTENT}{" "}
              <em>accessible, lightweight, scalable, fast, secure,</em> and
              thoughtfully written.
            </p>
            <p className={styles.extras}>{LANDING.EXTRAS}</p>
            <p className={styles.educationLine}>
              <span>Education</span>
              <strong>{EDUCATION.TITLE}</strong> — {EDUCATION.DEGREE}
            </p>
            <nav className={styles.contact} aria-label="Contact links">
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
          </div>
        </header>

        <section className={styles.keywords} aria-labelledby="s12-keywords">
          <div className={styles.sectionHead}>
            <span>Points of light</span>
            <h2 id="s12-keywords">What the software is</h2>
            <span>{LANDING.KEYWORDS.length} qualities</span>
          </div>
          <ol className={styles.keywordList}>
            {LANDING.KEYWORDS.map((keyword, index) => (
              <li key={keyword}>
                <span className={styles.keywordDot} aria-hidden="true" />
                <span className={styles.keywordNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {keyword}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.work} aria-labelledby="s12-work">
          <div className={styles.sectionHead}>
            <span>Night scenes</span>
            <h2 id="s12-work">Work, lit one piece at a time</h2>
            <span>{PRODUCTS.length} scenes</span>
          </div>

          <div className={styles.scenes}>
            {PRODUCTS.map((product, index) => {
              const thumbnail =
                "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : "";
              return (
                <article
                  className={`${styles.scene} ${index % 2 ? styles.sceneFlip : ""}`}
                  key={product.TITLE}>
                  <figure className={styles.sceneFigure}>
                    {thumbnail ? (
                      <div className={styles.thumbWrap}>
                        <img
                          className={styles.thumb}
                          src={thumbnail}
                          alt={`${product.TITLE} preview, graded into the night scene`}
                          loading="lazy"
                        />
                        <div className={styles.thumbGrade} aria-hidden="true" />
                        <div className={styles.thumbLantern} aria-hidden="true">
                          <span />
                        </div>
                      </div>
                    ) : (
                      <ProjectScene index={index} title={product.TITLE} />
                    )}
                    <figcaption>
                      Scene {String(index + 1).padStart(2, "0")} —{" "}
                      {thumbnail
                        ? "project preview, night-graded; the lantern is the scene's light"
                        : "drawn night scene, one lit element"}
                    </figcaption>
                  </figure>

                  <div className={styles.sceneText}>
                    <p className={styles.sceneKicker}>
                      <span aria-hidden="true" className={styles.sceneDot} />
                      Scene {String(index + 1).padStart(2, "0")} of{" "}
                      {String(PRODUCTS.length).padStart(2, "0")}
                    </p>
                    <h3>{product.TITLE}</h3>
                    {product.CONTENT.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p className={styles.stackLabel}>
                      Built with · {product.STACK.length} tools
                    </p>
                    <ul
                      className={styles.sceneStack}
                      aria-label={`${product.TITLE} technology stack`}>
                      {product.STACK.map((tech) => (
                        <li key={tech}>{prettyTechName(tech)}</li>
                      ))}
                    </ul>
                    <div className={styles.sceneLinks}>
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

        <section className={styles.about} aria-labelledby="s12-about">
          <div className={styles.sectionHead}>
            <span>Transcript</span>
            <h2 id="s12-about">Read under a clear sky</h2>
            <span>{ABOUT.TITLE}</span>
          </div>
          <div className={styles.transcript}>
            <div className={styles.transcriptCol}>
              <h3>First light</h3>
              {paragraphs(ABOUT.CONTENT1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className={styles.transcriptCol}>
              <h3>How others see it</h3>
              {paragraphs(ABOUT.CONTENT2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className={styles.transcriptCol}>
              <h3>After hours</h3>
              {paragraphs(ABOUT.CONTENT3).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <aside className={styles.educationCard}>
              <span>Education</span>
              <strong>{EDUCATION.TITLE}</strong>
              <p>{EDUCATION.DEGREE}</p>
              <p className={styles.scriptNote} aria-hidden="true">
                learned by doing, mostly after dark
              </p>
            </aside>
          </div>
        </section>

        <section className={styles.stack} aria-labelledby="s12-stack">
          <div className={styles.sectionHead}>
            <span>Constellation index</span>
            <h2 id="s12-stack">Tools, charted</h2>
            <span>{TECHSTACK.ICONS.length} stars</span>
          </div>
          <Constellation />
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
          <div className={styles.sectionHead}>
            <span>Distant signals</span>
            <h2 id="s12-blog">Notes from further out</h2>
            <span>{BLOGPOSTS.length} signals</span>
          </div>
          <div className={styles.signals}>
            {BLOGPOSTS.map((post, index) => (
              <a
                className={styles.signal}
                key={post.LINK}
                href={post.LINK}
                target="_blank"
                rel="noreferrer">
                <span className={styles.beacon} aria-hidden="true" />
                <span className={styles.signalTrail} aria-hidden="true" />
                <span className={styles.signalMeta}>
                  Signal {String(index + 1).padStart(2, "0")} ·{" "}
                  {post.LINK.includes("dev.to") ? "dev.to" : "GitHub"}
                </span>
                <span className={styles.signalTitle}>{post.TITLE}</span>
                <span className={styles.signalGo}>
                  Follow the light <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <footer className={styles.colophon}>
          <p className={styles.colophonScript} aria-hidden="true">
            thanks for staying up
          </p>
          <p>
            <strong>{LANDING.NAME}</strong> · {LANDING.ROLE} · {EDUCATION.TITLE},{" "}
            {EDUCATION.DEGREE}
          </p>
          <nav className={styles.contact} aria-label="Contact links, repeated">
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
        </footer>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={12} archive />
    </>
  );
}
