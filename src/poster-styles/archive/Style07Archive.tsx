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
import styles from "../../../styles/archive/Style07Archive.module.css";

const contactLinks = [
  ["GitHub", ABOUT.LINKS.GITHUB, "PORT-01 / SOURCE"],
  ["LinkedIn", ABOUT.LINKS.LINKEDIN, "PORT-02 / PROFILE"],
  ["Resume", ABOUT.LINKS.RESUME, "PORT-03 / DOCUMENT"],
  ["Email", ABOUT.LINKS.EMAIL, "PORT-04 / DIRECT"],
  ["dev.to", ABOUT.LINKS.DEVDOTTO, "PORT-05 / WRITING"],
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
  };
  return names[name] || name.replace(/^\w/, (letter) => letter.toUpperCase());
}

function paragraphs(text: string) {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

/* Principal plate: workstation cross-section seen through its casing.
   Density is brightness, as in a radiograph. Orange marks joints only.
   All callout words are design labels for parts of the drawing. */
function MachinePlate() {
  return (
    <svg
      className={styles.machine}
      viewBox="0 0 920 660"
      role="img"
      aria-label="Drawn X-ray cross-section of a workstation: translucent shell, motherboard, processor, memory, expansion board, drive bays, power supply, cooling fan and rear ports, with orange joints and leader lines to labels">
      <defs>
        <pattern id="s7-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#3a3a36" strokeWidth="1" />
        </pattern>
        <pattern id="s7-pins" width="11" height="11" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.7" fill="#8f8c82" />
        </pattern>
      </defs>

      {/* exposure field ticks */}
      {Array.from({ length: 23 }).map((_, i) => (
        <line key={`t${i}`} x1={40 + i * 38} y1="14" x2={40 + i * 38} y2={i % 5 === 0 ? 30 : 22} stroke="#55534c" strokeWidth="1" />
      ))}
      {Array.from({ length: 16 }).map((_, i) => (
        <line key={`l${i}`} x1="14" y1={40 + i * 38} x2={i % 5 === 0 ? 30 : 22} y2={40 + i * 38} stroke="#55534c" strokeWidth="1" />
      ))}

      {/* hinged side panel, swung open below-left of the shell */}
      <g className={styles.shellGhost}>
        <path d="M196 560 L96 622 L96 636 L196 580 Z" />
        <path d="M120 612 L188 574 M140 622 L196 592" />
      </g>
      <circle cx="196" cy="568" r="7" className={styles.joint} />
      <circle cx="196" cy="568" r="2.4" fill="#0b0b0a" />

      {/* translucent outer shell */}
      <rect x="196" y="64" width="560" height="512" rx="10" className={styles.shell} />
      <rect x="212" y="80" width="528" height="480" rx="6" className={styles.shellInner} />
      {/* corner screws */}
      {[[224, 92], [728, 92], [224, 548], [728, 548]].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="8" className={styles.screw} />
          <path d={`M${cx - 5} ${cy} H${cx + 5} M${cx} ${cy - 5} V${cy + 5}`} stroke="#0b0b0a" strokeWidth="1.6" />
        </g>
      ))}
      {/* shell vent slots, top */}
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={`v${i}`} x1={300 + i * 30} y1="92" x2={318 + i * 30} y2="92" stroke="#6d6a61" strokeWidth="3" strokeLinecap="round" />
      ))}

      {/* motherboard */}
      <rect x="244" y="128" width="392" height="356" className={styles.board} />
      {/* traces */}
      <g className={styles.traces}>
        <path d="M268 160 H420 V210 H560 M268 440 H380 V396 H600 M300 128 V300 H356 M596 160 V330 H520 M268 250 H330 V340 H268 M450 484 V420 H612" />
        <path d="M268 190 H360 M268 410 H340 M560 250 H612 M500 160 H612" />
      </g>
      {[[268, 160], [420, 210], [560, 210], [380, 396], [600, 396], [356, 300], [520, 330], [612, 420]].map(([cx, cy]) => (
        <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="3" fill="#c9c5b8" />
      ))}
      {/* standoffs */}
      {[[258, 142], [622, 142], [258, 470], [622, 470]].map(([cx, cy]) => (
        <circle key={`s${cx}${cy}`} cx={cx} cy={cy} r="5" className={styles.joint} />
      ))}

      {/* processor socket + heatsink fins */}
      <rect x="384" y="176" width="128" height="128" className={styles.dense} />
      <rect x="396" y="188" width="104" height="104" fill="url(#s7-pins)" stroke="#8f8c82" strokeWidth="1" />
      <rect x="424" y="216" width="48" height="48" className={styles.chipCore} />
      <g className={styles.fins}>
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`f${i}`} x1={392 + i * 14} y1="176" x2={392 + i * 14} y2="150" />
        ))}
      </g>
      <circle cx="384" cy="176" r="6" className={styles.joint} />
      <circle cx="512" cy="304" r="6" className={styles.joint} />

      {/* memory sticks */}
      {[0, 1, 2, 3].map((i) => (
        <g key={`ram${i}`}>
          <rect x={544 + i * 20} y="150" width="12" height="150" className={i % 2 ? styles.denseSoft : styles.dense} />
          {Array.from({ length: 6 }).map((_, j) => (
            <rect key={j} x={546 + i * 20} y={160 + j * 22} width="8" height="14" fill="#0b0b0a" opacity="0.55" />
          ))}
          <circle cx={550 + i * 20} cy="306" r="3.4" className={styles.joint} />
        </g>
      ))}

      {/* chipset + capacitors */}
      <rect x="282" y="356" width="62" height="62" className={styles.denseSoft} />
      <path d="M282 387 H344 M313 356 V418" stroke="#0b0b0a" strokeWidth="1.4" opacity="0.6" />
      {[368, 392, 416].map((cx) => (
        <g key={`cap${cx}`}>
          <circle cx={cx} cy="452" r="11" className={styles.denseSoft} />
          <path d={`M${cx - 7} 452 H${cx + 7}`} stroke="#0b0b0a" strokeWidth="1.6" />
        </g>
      ))}

      {/* expansion board with its own fan */}
      <rect x="268" y="316" width="300" height="26" className={styles.dense} />
      <rect x="300" y="342" width="212" height="54" className={styles.boardSolid} />
      <circle cx="360" cy="369" r="22" className={styles.fanRing} />
      <circle cx="360" cy="369" r="13" className={styles.fanRing} />
      <circle cx="360" cy="369" r="4" className={styles.joint} />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <line key={deg} x1="360" y1="369" x2={360 + 20 * Math.cos((deg * Math.PI) / 180)} y2={369 + 20 * Math.sin((deg * Math.PI) / 180)} stroke="#c9c5b8" strokeWidth="2" />
      ))}
      <rect x="452" y="354" width="44" height="30" fill="url(#s7-hatch)" stroke="#8f8c82" />
      <circle cx="268" cy="329" r="6" className={styles.joint} />
      <circle cx="568" cy="329" r="6" className={styles.joint} />

      {/* drive bays, right column */}
      {[0, 1, 2].map((i) => (
        <g key={`bay${i}`}>
          <rect x="652" y={140 + i * 66} width="72" height="52" className={styles.bay} />
          <circle cx="672" cy={166 + i * 66} r="14" className={styles.fanRing} />
          <circle cx="672" cy={166 + i * 66} r="3.4" className={styles.joint} />
          <line x1="694" y1={152 + i * 66} x2="716" y2={152 + i * 66} stroke="#8f8c82" strokeWidth="2" />
          <line x1="694" y1={166 + i * 66} x2="716" y2={166 + i * 66} stroke="#55534c" strokeWidth="2" />
          <line x1="694" y1={180 + i * 66} x2="708" y2={180 + i * 66} stroke="#55534c" strokeWidth="2" />
        </g>
      ))}

      {/* power supply, bottom */}
      <rect x="244" y="500" width="300" height="48" className={styles.bay} />
      <circle cx="292" cy="524" r="19" className={styles.fanRing} />
      <circle cx="292" cy="524" r="11" className={styles.fanRing} />
      <circle cx="292" cy="524" r="3.6" className={styles.joint} />
      {[30, 110, 190, 270].map((deg) => (
        <path key={deg} d={`M292 524 L${292 + 17 * Math.cos((deg * Math.PI) / 180)} ${524 + 17 * Math.sin((deg * Math.PI) / 180)}`} stroke="#c9c5b8" strokeWidth="2.4" />
      ))}
      <path d="M330 512 H520 M330 524 H500 M330 536 H520" stroke="#55534c" strokeWidth="2" />
      {/* cable coil from PSU to board */}
      <path d="M544 524 C600 524 612 470 596 430 C584 400 560 396 544 410" className={styles.cable} />
      <path d="M544 512 C588 506 596 462 584 434" className={styles.cable} />
      <circle cx="544" cy="518" r="6" className={styles.joint} />

      {/* rear ports, right edge */}
      {[372, 404, 436, 468].map((y, i) => (
        <g key={`port${y}`}>
          <rect x="724" y={y} width="32" height="20" className={styles.port} />
          <circle cx="740" cy={y + 10} r="3" className={i === 1 ? styles.joint : styles.portDot} />
        </g>
      ))}

      {/* cooling fan, rear */}
      <circle cx="688" cy="470" r="34" className={styles.fanRing} />
      <circle cx="688" cy="470" r="24" className={styles.fanRing} />
      <circle cx="688" cy="470" r="5" className={styles.joint} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <path key={deg} d={`M688 470 Q${688 + 20 * Math.cos(((deg + 24) * Math.PI) / 180)} ${470 + 20 * Math.sin(((deg + 24) * Math.PI) / 180)} ${688 + 32 * Math.cos((deg * Math.PI) / 180)} ${470 + 32 * Math.sin((deg * Math.PI) / 180)}`} stroke="#a9a599" strokeWidth="2" fill="none" />
      ))}

      {/* leader lines to mono callouts (design labels) */}
      <g className={styles.leaders}>
        <path d="M448 150 V104 H352" />
        <path d="M584 150 V104 H668" />
        <path d="M268 329 H150 V300" />
        <path d="M688 140 V104" />
        <path d="M740 414 H824 V386" />
        <path d="M688 504 V596 H612" />
        <path d="M196 568 H110 V540" />
        <path d="M292 543 V596 H368" />
      </g>
      <g className={styles.callouts}>
        <text x="346" y="98" textAnchor="end">J-1 PROCESSOR SOCKET</text>
        <text x="674" y="98">J-2 MEMORY BANK</text>
        <text x="144" y="294" textAnchor="end">J-3 EXPANSION</text>
        <text x="688" y="98" textAnchor="middle">DRIVE BAYS</text>
        <text x="830" y="380">J-4 PORTS</text>
        <text x="606" y="602" textAnchor="end">COOLING</text>
        <text x="104" y="534" textAnchor="end">HINGE</text>
        <text x="374" y="602">POWER</text>
        <text x="196" y="44">SHELL, SEEN THROUGH</text>
        <text x="756" y="44" textAnchor="end">PLATE 07-A</text>
      </g>
    </svg>
  );
}

/* One cutaway per subsystem, drawn for that project. */
function Cutaway({ index, title }: { index: number; title: string }) {
  const common = {
    viewBox: "0 0 320 190",
    role: "img" as const,
    "aria-label": `Drawn cutaway diagram for ${title}`,
    className: styles.cutaway,
  };
  switch (index % 8) {
    case 0: // Jamroom: node bus
      return (
        <svg {...common}>
          <rect x="14" y="14" width="292" height="162" className={styles.cutFrame} />
          <path d="M40 95 H280 M90 95 V45 M160 95 V140 M230 95 V45" className={styles.cutLine} />
          {[[40, 95], [90, 45], [160, 140], [230, 45], [280, 95]].map(([cx, cy], i) => (
            <g key={i}><circle cx={cx} cy={cy} r="17" className={styles.fanRing} /><circle cx={cx} cy={cy} r="4" className={i === 2 ? styles.joint : styles.portDot} /></g>
          ))}
          <path d="M90 45 Q160 10 230 45 M40 95 Q160 165 280 95" className={styles.cutDash} />
          <text x="160" y="106" textAnchor="middle" className={styles.cutText}>BUS</text>
        </svg>
      );
    case 1: // Shift Calendarizer: scan head over grid
      return (
        <svg {...common}>
          <rect x="14" y="14" width="292" height="162" className={styles.cutFrame} />
          {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => (
            <rect key={`${r}-${c}`} x={44 + c * 48} y={44 + r * 30} width="40" height="22" className={(r === 1 && c === 2) ? styles.dense : styles.bay} />
          )))}
          <line x1="30" y1="82" x2="290" y2="82" className={styles.scanLine} />
          <circle cx="160" cy="82" r="6" className={styles.joint} />
          <path d="M160 30 V76 M148 42 L160 30 L172 42" className={styles.cutLine} />
        </svg>
      );
    case 2: // Shelter Donation Manager: form manifold
      return (
        <svg {...common}>
          <rect x="14" y="14" width="292" height="162" className={styles.cutFrame} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="40" y={38 + i * 42} width="150" height="26" className={styles.bay} />
              <line x1="52" y1={51 + i * 42} x2={130 + i * 18} y2={51 + i * 42} stroke="#8f8c82" strokeWidth="3" />
              <path d={`M190 ${51 + i * 42} H238 V95`} className={styles.cutLine} />
            </g>
          ))}
          <ellipse cx="262" cy="72" rx="30" ry="12" className={styles.fanRing} />
          <path d="M232 72 V118 A30 12 0 0 0 292 118 V72 M232 95 A30 12 0 0 0 292 95" className={styles.cutLine} />
          <circle cx="238" cy="95" r="6" className={styles.joint} />
        </svg>
      );
    case 3: // Scrabble Buddy: dictionary core, letter tiles
      return (
        <svg {...common}>
          <rect x="14" y="14" width="292" height="162" className={styles.cutFrame} />
          {["S", "C", "R", "A", "B", "B", "L", "E"].map((letter, i) => (
            <g key={i}>
              <rect x={34 + i * 33} y={i % 2 ? 96 : 62} width="28" height="28" className={i === 3 ? styles.dense : styles.bay} />
              <text x={48 + i * 33} y={(i % 2 ? 96 : 62) + 20} textAnchor="middle" className={i === 3 ? styles.cutTextDark : styles.cutText}>{letter}</text>
            </g>
          ))}
          <path d="M34 146 H286 M160 124 V146" className={styles.cutLine} />
          <circle cx="160" cy="146" r="6" className={styles.joint} />
          <text x="160" y="42" textAnchor="middle" className={styles.cutText}>DICTIONARY CORE</text>
        </svg>
      );
    case 4: // Audiobook Generator: waveform spool
      return (
        <svg {...common}>
          <rect x="14" y="14" width="292" height="162" className={styles.cutFrame} />
          <circle cx="76" cy="95" r="46" className={styles.fanRing} />
          <circle cx="76" cy="95" r="30" className={styles.fanRing} />
          <circle cx="76" cy="95" r="6" className={styles.joint} />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line key={deg} x1="76" y1="95" x2={76 + 44 * Math.cos((deg * Math.PI) / 180)} y2={95 + 44 * Math.sin((deg * Math.PI) / 180)} stroke="#8f8c82" strokeWidth="2" />
          ))}
          {Array.from({ length: 14 }).map((_, i) => {
            const h = 14 + 34 * Math.abs(Math.sin(i * 1.15));
            return <line key={i} x1={148 + i * 10} y1={95 - h / 2} x2={148 + i * 10} y2={95 + h / 2} stroke="#e8e4d8" strokeWidth="4" strokeLinecap="round" />;
          })}
          <path d="M122 95 H140" className={styles.cutLine} />
        </svg>
      );
    case 5: // Smart Autofill: form harness
      return (
        <svg {...common}>
          <rect x="14" y="14" width="292" height="162" className={styles.cutFrame} />
          {[0, 1].map((r) => [0, 1, 2].map((c) => (
            <rect key={`${r}-${c}`} x={40 + c * 62} y={40 + r * 52} width="50" height="34" className={styles.bay} />
          )))}
          <path d="M65 57 H255 M65 109 H255 M65 57 V109 M127 57 V109 M189 57 V109 M251 57 V109" className={styles.cutDash} />
          <circle cx="160" cy="83" r="20" className={styles.fanRing} />
          <circle cx="160" cy="83" r="6" className={styles.joint} />
          <path d="M174 97 L196 122" className={styles.cutLine} />
          <text x="160" y="160" textAnchor="middle" className={styles.cutText}>FIELD HARNESS</text>
        </svg>
      );
    case 6: // Icon Ether: particle chamber
      return (
        <svg {...common}>
          <rect x="14" y="14" width="292" height="162" className={styles.cutFrame} />
          <circle cx="160" cy="95" r="58" className={styles.cutDash} />
          <circle cx="160" cy="95" r="34" className={styles.fanRing} />
          {[[92, 58], [228, 52], [248, 128], [78, 132], [160, 40], [196, 96], [124, 118]].map(([cx, cy], i) => (
            <g key={i}>
              <rect x={cx - 9} y={cy - 9} width="18" height="18" className={i === 5 ? styles.dense : styles.bay} transform={`rotate(${i * 17} ${cx} ${cy})`} />
              <path d={`M${cx} ${cy} L160 95`} className={styles.cutDash} />
            </g>
          ))}
          <circle cx="160" cy="95" r="6" className={styles.joint} />
        </svg>
      );
    default: // Bord: watch-list reel
      return (
        <svg {...common}>
          <rect x="14" y="14" width="292" height="162" className={styles.cutFrame} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={36 + i * 66} y="48" width="54" height="76" className={i === 1 ? styles.denseSoft : styles.bay} />
              <path d={`M${44 + i * 66} 62 H${82 + i * 66} M${44 + i * 66} 76 H${74 + i * 66}`} stroke="#8f8c82" strokeWidth="3" />
              <circle cx={63 + i * 66} cy="106" r="7" className={styles.fanRing} />
            </g>
          ))}
          <path d="M30 144 H290" className={styles.cutLine} />
          {[36, 102, 168, 234].map((x) => <line key={x} x1={x + 27} y1="124" x2={x + 27} y2="144" className={styles.cutLine} />)}
          <circle cx="129" cy="144" r="6" className={styles.joint} />
        </svg>
      );
  }
}

export function StyleSevenArchive() {
  return (
    <>
      <Head>
        <title>{`${LANDING.NAME} — Poster Style 7: X-ray Hard Tech`}</title>
        <meta name="description" content={LANDING.META_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;800;900&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.page}>
        <div className={styles.sheet}>
          <span className={`${styles.reg} ${styles.regTL}`} aria-hidden="true" />
          <span className={`${styles.reg} ${styles.regTR}`} aria-hidden="true" />
          <span className={`${styles.reg} ${styles.regBL}`} aria-hidden="true" />
          <span className={`${styles.reg} ${styles.regBR}`} aria-hidden="true" />

          <div className={styles.scanBar}>
            <span><i className={styles.originDot} aria-hidden="true" /> SCAN 07 / X-RAY HARD TECH</span>
            <span>SUBJECT: {LANDING.NAME.toUpperCase()}</span>
            <span>{LANDING.ROLE.toUpperCase()}</span>
            <span>{PRODUCTS.length} SUBSYSTEMS · {TECHSTACK.ICONS.length} PARTS · {LANDING.KEYWORDS.length} READOUTS</span>
          </div>

          <header className={styles.hero}>
            <div className={styles.heroText}>
              <p className={styles.role}>{LANDING.ROLE} — unit under inspection</p>
              <h1 className={styles.name} aria-label={LANDING.NAME}>
                <span>Adele</span>
                <span>Beitvashahi</span>
              </h1>
              <p className={styles.intro}>
                {LANDING.CONTENT}{" "}
                <strong>accessible, fast, secure,</strong> and thoughtfully
                written. The casing comes off below: every subsystem, part,
                and joint on file.
              </p>
              <p className={styles.extras}>{LANDING.EXTRAS}</p>
              <dl className={styles.facts}>
                <div><dt>Education</dt><dd>{EDUCATION.TITLE} — {EDUCATION.DEGREE}</dd></div>
                <div><dt>Subsystems on file</dt><dd>{PRODUCTS.length} (design count, from data)</dd></div>
                <div><dt>Parts listed</dt><dd>{TECHSTACK.ICONS.length} (design count, from data)</dd></div>
              </dl>
              <nav className={styles.ports} aria-label="Contact links">
                {contactLinks.map(([label, href, port]) => (
                  <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    <span className={styles.portLabel}>{port}</span>
                    <span className={styles.portName}>{label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </nav>
            </div>

            <figure className={styles.plate}>
              <MachinePlate />
              <figcaption>
                Plate 07-A. Workstation cross-section, drawn in code. Bone is
                dense material, black is hollow, safety orange marks the
                joints that carry load. Callouts are design labels for the
                drawing, not measurements.
              </figcaption>
            </figure>
          </header>

          <section className={styles.section} aria-labelledby="s7-readout">
            <div className={styles.sectionHead}>
              <span>READOUT</span>
              <h2 id="s7-readout">Scan readout</h2>
              <span>{LANDING.KEYWORDS.length} entries</span>
            </div>
            <ol className={styles.readout}>
              {LANDING.KEYWORDS.map((keyword, i) => (
                <li key={keyword}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {keyword}
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section} aria-labelledby="s7-subsystems">
            <div className={styles.sectionHead}>
              <span>SECTION A</span>
              <h2 id="s7-subsystems">Subsystems</h2>
              <span>{PRODUCTS.length} plates</span>
            </div>

            <div className={styles.subsystems}>
              {PRODUCTS.map((product, index) => {
                const thumbnail =
                  "THUMBNAIL" in product.LINKS ? product.LINKS.THUMBNAIL : undefined;
                return (
                  <article
                    key={product.TITLE}
                    className={`${styles.subsystem} ${index % 2 ? styles.subsystemAlt : ""}`}>
                    <div className={styles.subHead}>
                      <span className={styles.subNumber}>
                        <i aria-hidden="true" />
                        SUBSYSTEM {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>JOINT J-{index + 1} · {product.STACK.length} PARTS</span>
                    </div>
                    <figure className={styles.subFigure}>
                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={`${product.TITLE} preview, shown inverted into the X-ray tonal range`}
                          loading="lazy"
                        />
                      ) : (
                        <Cutaway index={index} title={product.TITLE} />
                      )}
                      <figcaption>
                        {thumbnail
                          ? `Subsystem ${String(index + 1).padStart(2, "0")} — scan of record, inverted.`
                          : `Subsystem ${String(index + 1).padStart(2, "0")} — cutaway drawn in code, no scan on file.`}
                      </figcaption>
                    </figure>
                    <div className={styles.subBody}>
                      <h3>{product.TITLE}</h3>
                      {product.CONTENT.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      <table className={styles.spec}>
                        <caption>Spec rows for {product.TITLE} (design labels and true counts)</caption>
                        <tbody>
                          <tr>
                            <th scope="row">Parts fitted</th>
                            <td>{product.STACK.length}</td>
                          </tr>
                          <tr>
                            <th scope="row">Stack</th>
                            <td>{product.STACK.map(prettyTechName).join(" · ")}</td>
                          </tr>
                          {product.LINKS.LINK ? (
                            <tr>
                              <th scope="row">Live unit</th>
                              <td><a href={product.LINKS.LINK} target="_blank" rel="noreferrer">Open live ↗</a></td>
                            </tr>
                          ) : null}
                          {product.LINKS.CODE ? (
                            <tr>
                              <th scope="row">Source</th>
                              <td><a href={product.LINKS.CODE} target="_blank" rel="noreferrer">Open code ↗</a></td>
                            </tr>
                          ) : null}
                          {product.LINKS.VIDEO ? (
                            <tr>
                              <th scope="row">Motion record</th>
                              <td><a href={product.LINKS.VIDEO} target="_blank" rel="noreferrer">Open video ↗</a></td>
                            </tr>
                          ) : null}
                        </tbody>
                      </table>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="s7-report">
            <div className={styles.sectionHead}>
              <span>SECTION B</span>
              <h2 id="s7-report">Inspection report</h2>
              <span>{ABOUT.TITLE}</span>
            </div>
            <div className={styles.report}>
              <div className={styles.finding}>
                <h3><span>FINDING 01</span> First person, on the record</h3>
                {paragraphs(ABOUT.CONTENT1).map((p, i) => (
                  <p key={i}><span className={styles.paraNo}>{String(i + 1).padStart(2, "0")}</span>{p}</p>
                ))}
              </div>
              <div className={styles.finding}>
                <h3><span>FINDING 02</span> Working method</h3>
                {paragraphs(ABOUT.CONTENT3).map((p, i) => (
                  <p key={i}><span className={styles.paraNo}>{String(i + 1).padStart(2, "0")}</span>{p}</p>
                ))}
                <div className={styles.recordBlock}>
                  <span>EDUCATION RECORD</span>
                  <strong>{EDUCATION.TITLE}</strong>
                  <p>{EDUCATION.DEGREE}</p>
                </div>
              </div>
              <aside className={styles.inspectorNote}>
                <h3><span>APPENDED NOTE</span> Inspector&rsquo;s summary, third person</h3>
                {paragraphs(ABOUT.CONTENT2).map((p, i) => (
                  <p key={i}><span className={styles.paraNo}>{String(i + 1).padStart(2, "0")}</span>{p}</p>
                ))}
              </aside>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="s7-bom">
            <div className={styles.sectionHead}>
              <span>SECTION C</span>
              <h2 id="s7-bom">Bill of materials</h2>
              <span>{TECHSTACK.ICONS.length} parts</span>
            </div>
            <ol className={styles.bom}>
              {TECHSTACK.ICONS.map((tech, i) => (
                <li key={tech}>
                  <span className={styles.partNo}>P-{String(i + 1).padStart(3, "0")}</span>
                  <span className={styles.partName}>{prettyTechName(tech)}</span>
                  <span className={styles.leader} aria-hidden="true" />
                  <span className={styles.partQty}>×1</span>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section} aria-labelledby="s7-bulletins">
            <div className={styles.sectionHead}>
              <span>SECTION D</span>
              <h2 id="s7-bulletins">Service bulletins</h2>
              <span>{BLOGPOSTS.length} issued</span>
            </div>
            <ol className={styles.bulletins}>
              {BLOGPOSTS.map((post, i) => (
                <li key={post.LINK}>
                  <span className={styles.bulletinNo}>SB-{String(i + 1).padStart(2, "0")}</span>
                  <a href={post.LINK} target="_blank" rel="noreferrer">
                    {post.TITLE} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <footer className={styles.colophon}>
            <div>
              <span>END OF SCAN</span>
              <strong>{LANDING.NAME} — {LANDING.ROLE}</strong>
              <p>Sheet 07 of the poster series. Drawn in code; no casing was harmed.</p>
            </div>
            <nav aria-label="Contact links, repeated">
              {contactLinks.map(([label, href]) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {label} ↗
                </a>
              ))}
            </nav>
          </footer>
        </div>
      </main>
      <FavoritesFooter />
      <StylePager currentStyle={7} archive />
    </>
  );
}
