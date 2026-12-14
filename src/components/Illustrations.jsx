// Original, hand-built SVG illustrations. Colours come from CSS custom
// properties so they follow the light/dark theme automatically.

const codeLines = [
  { x: 0, w: 64, c: "var(--accent)" }, { x: 72, w: 110, c: "var(--ink-3)" },
  { x: 18, w: 46, c: "var(--accent-2)" }, { x: 72, w: 150, c: "var(--ink-3)" },
  { x: 18, w: 90, c: "var(--ink-3)" }, { x: 116, w: 60, c: "var(--accent)" },
  { x: 36, w: 120, c: "var(--accent-2)" },
  { x: 36, w: 70, c: "var(--ink-3)" }, { x: 114, w: 84, c: "var(--ink-3)" },
  { x: 18, w: 30, c: "var(--accent)" },
  { x: 0, w: 24, c: "var(--ink-3)" },
];
// group consecutive segments onto rows
const rows = [[0, 1], [2, 3], [4, 5], [6], [7, 8], [9], [10]];

export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 560 560" role="img" aria-labelledby="hero-art-title">
      <title id="hero-art-title">Illustration of a code editor, a phone app and a performance score</title>
      <defs>
        <linearGradient id="ha-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
        <radialGradient id="ha-bg" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="var(--accent)" stopOpacity=".22" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <filter id="ha-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#000" floodOpacity=".28" />
        </filter>
      </defs>

      {/* backdrop */}
      <g className="layer" style={{ "--depth": 0.3 }}>
        <circle cx="280" cy="280" r="250" fill="url(#ha-bg)" />
        <circle className="spin-slow" cx="280" cy="280" r="230" fill="none" stroke="var(--line-strong)" strokeDasharray="2 10" />
        <circle className="spin-rev" cx="280" cy="280" r="182" fill="none" stroke="var(--line-strong)" />
        <g className="spin-slow" style={{ transformOrigin: "280px 280px" }}>
          <circle cx="510" cy="280" r="6" fill="var(--accent)" />
          <circle cx="50" cy="280" r="4" fill="var(--accent-2)" />
        </g>
        <g className="spin-rev" style={{ transformOrigin: "280px 280px" }}>
          <circle cx="280" cy="98" r="5" fill="var(--accent-2)" />
        </g>
      </g>

      {/* editor window */}
      <g className="layer" style={{ "--depth": 0.8 }}>
        <g className="float-a" filter="url(#ha-shadow)">
          <rect x="70" y="120" width="330" height="250" rx="18" fill="var(--surface)" stroke="var(--line-strong)" />
          <path d="M70 156h330" stroke="var(--line-strong)" />
          <circle cx="94" cy="138" r="5" fill="#FF5F57" />
          <circle cx="112" cy="138" r="5" fill="#FEBC2E" />
          <circle cx="130" cy="138" r="5" fill="#28C840" />
          <rect x="250" y="131" width="120" height="14" rx="7" fill="var(--ink-4)" />
          <g transform="translate(96 180)">
            {rows.map((row, r) => (
              <g key={r}>
                <text x="-10" y={r * 24 + 9} className="ln">{r + 1}</text>
                {row.map((i, k) => (
                  <rect
                    key={k}
                    className="code-line"
                    style={{ "--i": r * 2 + k, fill: codeLines[i].c }}
                    x={codeLines[i].x + 10}
                    y={r * 24}
                    width={codeLines[i].w}
                    height="10"
                    rx="5"
                  />
                ))}
              </g>
            ))}
            <rect className="caret" x="46" y={6 * 24 - 2} width="2" height="14" fill="var(--accent)" />
          </g>
        </g>
      </g>

      {/* phone */}
      <g className="layer" style={{ "--depth": 1.4 }}>
        <g className="float-b" filter="url(#ha-shadow)">
          <rect x="330" y="230" width="150" height="270" rx="26" fill="var(--bg-2)" stroke="var(--line-strong)" />
          <rect x="384" y="242" width="42" height="8" rx="4" fill="var(--ink-4)" />
          <rect x="346" y="266" width="118" height="80" rx="14" fill="url(#ha-glow)" />
          <path className="spark" d="M356 328 C376 312 388 322 400 308 S430 300 452 284" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <rect x="346" y="360" width="56" height="10" rx="5" fill="var(--ink-3)" />
          <rect x="346" y="378" width="96" height="8" rx="4" fill="var(--ink-4)" />
          <rect x="346" y="402" width="118" height="36" rx="10" fill="var(--surface)" stroke="var(--line-strong)" />
          <circle cx="364" cy="420" r="8" fill="var(--accent-2)" />
          <rect x="380" y="414" width="60" height="6" rx="3" fill="var(--ink-3)" />
          <rect x="380" y="424" width="40" height="5" rx="2.5" fill="var(--ink-4)" />
          <rect className="pulse-btn" x="346" y="450" width="118" height="32" rx="16" fill="var(--accent)" />
          <text x="405" y="471" textAnchor="middle" className="btn-text">Get started</text>
        </g>
      </g>

      {/* score badge */}
      <g className="layer" style={{ "--depth": 1.9 }}>
        <g className="float-c" filter="url(#ha-shadow)">
          <rect x="40" y="360" width="170" height="86" rx="20" fill="var(--surface)" stroke="var(--line-strong)" />
          <circle cx="86" cy="403" r="24" fill="none" stroke="var(--ink-4)" strokeWidth="6" />
          <circle className="gauge" cx="86" cy="403" r="24" fill="none" stroke="#28C840" strokeWidth="6" strokeLinecap="round" pathLength="100" transform="rotate(-90 86 403)" />
          <text x="86" y="409" textAnchor="middle" className="gauge-text">100</text>
          <text x="122" y="398" className="chip-label">Performance</text>
          <text x="122" y="418" className="chip-sub">SEO · A11y</text>
        </g>
      </g>

      {/* tags */}
      <g className="layer" style={{ "--depth": 2.4 }}>
        <g className="float-b">
          <rect x="350" y="70" width="128" height="44" rx="22" fill="var(--text)" />
          <text x="414" y="98" textAnchor="middle" className="tag-dark">&lt;React /&gt;</text>
        </g>
        <g className="float-a">
          <rect x="10" y="190" width="56" height="56" rx="16" fill="var(--accent-2)" />
          <text x="38" y="225" textAnchor="middle" className="tag-ts">TS</text>
        </g>
        {/* cursor */}
        <g className="cursor-move">
          <path d="M0 0 L0 26 L7 19 L12 30 L17 28 L12 17 L22 17 Z" fill="var(--text)" stroke="var(--bg)" strokeWidth="2" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}

export function ContactArt() {
  return (
    <svg className="contact-art" viewBox="0 0 320 220" aria-hidden="true">
      <path
        className="trail"
        d="M10 190 C 60 180, 70 120, 120 130 S 190 170, 210 110"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeDasharray="6 8"
        strokeLinecap="round"
      />
      <g className="plane">
        <path d="M200 70 L300 30 L262 130 L238 100 Z" fill="var(--text)" />
        <path d="M238 100 L300 30 L228 92 Z" fill="var(--accent)" />
        <path d="M228 92 L238 100 L232 120 Z" fill="var(--accent-2)" />
      </g>
    </svg>
  );
}

export function CircleText({ text }) {
  return (
    <svg className="circle-text" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="ct-path" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="var(--accent)" />
      <text>
        <textPath href="#ct-path" startOffset="0">{text}</textPath>
      </text>
      <path d="M86 86 L114 114 M114 92 V114 H92" stroke="var(--on-accent)" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-90 100 100)" />
    </svg>
  );
}
