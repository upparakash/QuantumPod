const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

const ICONS = {
  agent: <><rect x="5" y="8" width="14" height="11" rx="3" /><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5" /></>,
  flow: <><circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M7 6h10M6 8l5 8M18 8l-5 8" /></>,
  multi: <><circle cx="8" cy="9" r="3" /><circle cx="16" cy="9" r="3" /><path d="M3 19c1-3 3-4 5-4s4 1 5 4M11 19c1-3 3-4 5-4s4 1 5 4" /></>,
  doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
  clock: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>,
  chart: <><path d="M4 20V4M4 20h16" /><path d="M8 16l4-5 3 3 5-7" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10h8" /></>,
  code: <><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" /></>,
  box: <><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></>,
  people: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c.8-3.6 3.2-5.5 6-5.5s5.2 1.9 6 5.5" /><circle cx="17" cy="9" r="2.5" /><path d="M16.5 14.6c2.3.3 3.9 2 4.5 4.9" /></>,
  megaphone: <><path d="M4 10v4h3l7 4V6L7 10z" /><path d="M17.5 9a4 4 0 0 1 0 6M7 14l1.5 5h2.5l-1-5" /></>,
  device: <><rect x="3" y="4" width="13" height="10" rx="1.5" /><path d="M7 18h5M9.5 14v4" /><rect x="17" y="8" width="4.5" height="11" rx="1" /></>,
  spark: <><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 16l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" /></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
  wrench: <><path d="M14.5 5.5a4 4 0 0 0 4.9 5L20 11l-9 9a2.1 2.1 0 0 1-3-3l9-9-.5-.6a4 4 0 0 1-2-1.9z" /></>,
  plug: <><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4" /></>,
  cloud: <><path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.6 4.2 4.2 0 0 0 7 18z" /></>,
  book: <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5M8 7h7" /></>,
  clip: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3" /></>,
  pen: <><path d="M4 20l4-1 11-11-3-3L5 16z" /><path d="M14 6l3 3" /></>,
  target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r=".8" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
  handshake: <><path d="M3 11l4-4 5 2 5-2 4 4-7 7a2 2 0 0 1-2.8 0z" /><path d="M12 9l-3 3 2 2" /></>,
  video: <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10.5l5-3v9l-5-3z" /></>,
  phone: <><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
}

export function Icon({ name, size = 24 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" {...S} aria-hidden="true">{ICONS[name]}</svg>
}

export function Arrow() {
  return <svg width="18" height="18" viewBox="0 0 24 24" {...S} strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
}

/* Original hero illustrations, one per slide */
export function HeroArt({ kind }) {
  const common = { viewBox: '0 0 400 320', className: `art art-${kind}`, role: 'img' }
  if (kind === 'build')
    return (
      <svg {...common} aria-label="Agent graph being assembled from blocks">
        <g className="grid-lines">{[...Array(9)].map((_, i) => <path key={i} d={`M${i * 50} 0V320`} />)}</g>
        <rect x="40" y="40" width="130" height="70" rx="12" className="card" />
        <text x="58" y="70" className="mono">prompt</text><text x="58" y="92" className="mono dim">system.md</text>
        <rect x="230" y="40" width="130" height="70" rx="12" className="card" />
        <text x="248" y="70" className="mono">tools</text><text x="248" y="92" className="mono dim">crm · mail · db</text>
        <rect x="135" y="200" width="130" height="80" rx="40" className="card accent" />
        <text x="200" y="246" textAnchor="middle" className="mono strong">agent</text>
        <path d="M105 110 C105 160 170 160 180 200" className="wire" />
        <path d="M295 110 C295 160 230 160 220 200" className="wire" />
      </svg>
    )
  if (kind === 'deploy')
    return (
      <svg {...common} aria-label="Agents deployed across a global network">
        <circle cx="200" cy="160" r="120" className="globe" />
        <ellipse cx="200" cy="160" rx="55" ry="120" className="globe" />
        <ellipse cx="200" cy="160" rx="120" ry="45" className="globe" />
        <path d="M80 160H320" className="globe" />
        {[[120, 100], [270, 90], [230, 220], [150, 230], [300, 170], [200, 60]].map(([x, y], i) => (
          <g key={i} style={{ animationDelay: `${i * 0.35}s` }} className="node">
            <circle cx={x} cy={y} r="14" className="pulse" /><circle cx={x} cy={y} r="5" className="dot" />
          </g>
        ))}
      </svg>
    )
  if (kind === 'persist')
    return (
      <svg {...common} aria-label="Timeline of an agent keeping state across days">
        <path d="M30 170H370" className="wire solid" />
        {['Mon', 'Tue', 'Wed', 'Thu'].map((d, i) => (
          <g key={d}>
            <circle cx={70 + i * 87} cy="170" r="9" className={i === 3 ? 'dot' : 'ring'} />
            <text x={70 + i * 87} y="205" textAnchor="middle" className="mono dim">{d}</text>
          </g>
        ))}
        <rect x="40" y="60" width="150" height="60" rx="10" className="card" />
        <text x="56" y="86" className="mono">checkpoint #3</text><text x="56" y="106" className="mono dim">await approval…</text>
        <rect x="220" y="230" width="150" height="60" rx="10" className="card accent" />
        <text x="236" y="256" className="mono strong">resumed ✓</text><text x="236" y="276" className="mono strong">state: 18 KB</text>
      </svg>
    )
  return (
    <svg {...common} aria-label="Dashboard of model costs and latency">
      <rect x="30" y="30" width="340" height="260" rx="16" className="card" />
      <text x="54" y="64" className="mono dim">spend / day</text>
      <text x="54" y="96" className="mono big">$12.40</text>
      <text x="230" y="64" className="mono dim">p95 latency</text>
      <text x="230" y="96" className="mono big">820ms</text>
      {[60, 90, 70, 110, 80, 50, 40, 45].map((h, i) => (
        <rect key={i} x={60 + i * 36} y={260 - h} width="22" height={h} rx="4" className={i > 4 ? 'bar accent' : 'bar'} style={{ animationDelay: `${i * 0.08}s` }} />
      ))}
      <path d="M50 150H350" className="wire" />
      <text x="346" y="144" textAnchor="end" className="mono dim">budget</text>
    </svg>
  )
}
