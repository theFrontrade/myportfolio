// Illustrated cover for projects that don't have screenshots yet.
// Three layouts: "mobile" (phones), "dashboard" (admin app), "landing" (marketing site).

const Bars = ({ x, y, widths, h = 14, gap = 26, fill = "#fff", o = 0.9 }) =>
  widths.map((w, i) => <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={fill} opacity={Math.max(0.2, o - i * 0.14)} />);

function Phone({ x, y, s = 1, children }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect width="300" height="610" rx="46" fill="#0d0f14" />
      <rect x="10" y="10" width="280" height="590" rx="38" fill="#f7f8fb" />
      <rect x="110" y="22" width="80" height="22" rx="11" fill="#0d0f14" />
      {children}
    </g>
  );
}

function MobileArt({ id }) {
  return (
    <>
      <Phone x={470} y={240} s={1.05}>
        <rect x="28" y="70" width="244" height="150" rx="24" fill={`url(#${id}-g)`} />
        <text x="48" y="112" fontSize="16" fill="#fff" opacity=".8">Total balance</text>
        <text x="48" y="158" fontSize="38" fontWeight="800" fill="#fff">₦ 2,480,500</text>
        <Bars x={48} y={184} widths={[120]} h={10} o={0.6} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${28 + i * 64} 244)`}>
            <rect width="52" height="52" rx="16" fill="#eef0f6" />
            <circle cx="26" cy="26" r="10" fill={`url(#${id}-g)`} opacity={1 - i * 0.15} />
          </g>
        ))}
        {["BTC", "USDT", "USDC"].map((c, i) => (
          <g key={c} transform={`translate(28 ${330 + i * 78})`}>
            <rect width="244" height="64" rx="16" fill="#fff" stroke="#e7e9f0" />
            <circle cx="34" cy="32" r="18" fill={["#F7931A", "#26A17B", "#2775CA"][i]} />
            <text x="62" y="38" fontSize="17" fontWeight="700" fill="#151821">{c}</text>
            <rect x="160" y="24" width="64" height="16" rx="8" fill="#e7e9f0" />
          </g>
        ))}
      </Phone>
      <Phone x={830} y={140} s={1.05}>
        <text x="30" y="96" fontSize="24" fontWeight="800" fill="#151821">Pay bills</text>
        {["Airtime", "Data", "Electricity", "Cable TV"].map((b, i) => (
          <g key={b} transform={`translate(${28 + (i % 2) * 126} ${120 + Math.floor(i / 2) * 130})`}>
            <rect width="116" height="116" rx="22" fill="#fff" stroke="#e7e9f0" />
            <rect x="20" y="20" width="40" height="40" rx="12" fill={`url(#${id}-g)`} opacity={0.9 - i * 0.12} />
            <text x="20" y="92" fontSize="15" fontWeight="700" fill="#151821">{b}</text>
          </g>
        ))}
        <rect x="28" y="400" width="244" height="120" rx="22" fill="#151821" />
        <text x="50" y="440" fontSize="14" fill="#fff" opacity=".6">Face ID</text>
        <circle cx="150" cy="478" r="22" fill="none" stroke={`url(#${id}-g)`} strokeWidth="4" />
        <rect x="28" y="536" width="244" height="44" rx="22" fill={`url(#${id}-g)`} />
      </Phone>
    </>
  );
}

function DashboardArt({ id }) {
  return (
    <g transform="translate(330 170)">
      <rect width="1180" height="760" rx="28" fill="#f7f8fb" />
      <rect width="250" height="760" rx="28" fill="#fff" />
      <rect x="222" width="28" height="760" fill="#fff" />
      <rect x="32" y="36" width="44" height="44" rx="12" fill={`url(#${id}-g)`} />
      <Bars x={32} y={124} widths={[150, 120, 170, 110, 140, 130]} h={16} gap={46} fill="#9aa1b2" o={0.9} />
      <rect x="20" y="110" width="210" height="44" rx="12" fill={`url(#${id}-g)`} opacity=".14" />
      <g transform="translate(290 40)">
        <Bars x={0} y={0} widths={[300]} h={22} fill="#151821" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * 285} 60)`}>
            <rect width="265" height="140" rx="20" fill={i === 0 ? `url(#${id}-g)` : "#fff"} stroke="#e7e9f0" />
            <rect x="24" y="28" width="90" height="12" rx="6" fill={i === 0 ? "#fff" : "#9aa1b2"} opacity=".8" />
            <rect x="24" y="64" width="150" height="28" rx="10" fill={i === 0 ? "#fff" : "#151821"} />
          </g>
        ))}
        <rect y="230" width="540" height="420" rx="20" fill="#fff" stroke="#e7e9f0" />
        <path d="M30 580 C110 520 150 560 220 470 S330 420 380 380 S470 330 510 300" fill="none" stroke={`url(#${id}-g)`} strokeWidth="8" strokeLinecap="round" />
        <path d="M30 580 C110 520 150 560 220 470 S330 420 380 380 S470 330 510 300 V620 H30Z" fill={`url(#${id}-g)`} opacity=".1" />
        <rect x="570" y="230" width="285" height="420" rx="20" fill="#fff" stroke="#e7e9f0" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(594 ${262 + i * 74})`}>
            <circle cx="20" cy="20" r="20" fill={`url(#${id}-g)`} opacity={0.9 - i * 0.15} />
            <rect x="54" y="8" width="130" height="12" rx="6" fill="#151821" opacity=".8" />
            <rect x="54" y="28" width="90" height="10" rx="5" fill="#9aa1b2" />
          </g>
        ))}
      </g>
    </g>
  );
}

function LandingArt({ id }) {
  return (
    <g transform="translate(330 170)">
      <rect width="1180" height="760" rx="28" fill="#0b1020" />
      <rect x="40" y="36" width="120" height="22" rx="11" fill="#fff" />
      <Bars x={700} y={40} widths={[70]} h={14} fill="#fff" o={0.5} />
      <rect x="800" y="40" width="70" height="14" rx="7" fill="#fff" opacity=".5" />
      <rect x="900" y="40" width="70" height="14" rx="7" fill="#fff" opacity=".5" />
      <rect x="1010" y="28" width="130" height="40" rx="20" fill={`url(#${id}-g)`} />
      <rect x="60" y="190" width="500" height="50" rx="14" fill="#fff" />
      <rect x="60" y="260" width="420" height="50" rx="14" fill="#fff" />
      <Bars x={60} y={350} widths={[460, 380]} h={14} fill="#fff" o={0.5} />
      <rect x="60" y="440" width="190" height="56" rx="28" fill={`url(#${id}-g)`} />
      <rect x="270" y="440" width="170" height="56" rx="28" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="2" />
      <g transform="translate(700 150)">
        <path d="M200 0 L380 70 V220 C380 330 300 410 200 450 C100 410 20 330 20 220 V70 Z" fill={`url(#${id}-g)`} />
        <path d="M130 225 L185 280 L280 175" fill="none" stroke="#fff" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={60 + i * 370} y="620" width="340" height="110" rx="20" fill="#fff" opacity=".06" />
      ))}
    </g>
  );
}

export default function ProjectCover({ project }) {
  const { slug, name, cover } = project;
  const id = `pc-${slug}`;
  const Art = { mobile: MobileArt, dashboard: DashboardArt, landing: LandingArt }[cover.variant];
  return (
    <svg className="project-cover" viewBox="0 0 1600 1000" preserveAspectRatio="xMinYMid slice" role="img" aria-label={`${name} — illustrated preview`}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={cover.from} />
          <stop offset="1" stopColor={cover.to} />
        </linearGradient>
        <radialGradient id={`${id}-bg`} cx=".85" cy=".1" r="1">
          <stop offset="0" stopColor={cover.from} stopOpacity=".55" />
          <stop offset=".6" stopColor={cover.to} stopOpacity=".18" />
          <stop offset="1" stopColor={cover.to} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="var(--bg-2)" />
      <rect width="1600" height="1000" fill={`url(#${id}-bg)`} />
      <g className="cover-art">
        <Art id={id} />
      </g>
      <g className="cover-type">
        <text x="80" y="150" fontSize="104" fontWeight="800" letterSpacing="-4" fill="var(--text)">{name}</text>
        <text x="84" y="206" fontSize="26" fill="var(--muted)" letterSpacing="3" style={{ textTransform: "uppercase" }}>{cover.label}</text>
      </g>
    </svg>
  );
}
