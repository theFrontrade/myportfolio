// Original, hand-built SVG illustrations. Colours come from CSS custom
// properties so they follow the light/dark theme automatically.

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
