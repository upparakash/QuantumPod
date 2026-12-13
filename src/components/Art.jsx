const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

const ICONS = {
  agent: <><rect x="5" y="8" width="14" height="11" rx="3" /><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5" /></>,
  flow: <><circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M7 6h10M6 8l5 8M18 8l-5 8" /></>,
  multi: <><circle cx="8" cy="9" r="3" /><circle cx="16" cy="9" r="3" /><path d="M3 19c1-3 3-4 5-4s4 1 5 4M11 19c1-3 3-4 5-4s4 1 5 4" /></>,
  doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
  clock: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>,
  chart: <><path d="M4 20V4M4 20h16" /><path d="M8 16l4-5 3 3 5-7" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10h8" /></>,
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
