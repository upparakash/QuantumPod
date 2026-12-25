import { pageHref } from '../lib'

export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {/* Q in deep red */}
      <circle cx="24" cy="28" r="14" fill="none" stroke="#a3192a" strokeWidth="8" />
      <path d="M30 36l8 9" stroke="#a3192a" strokeWidth="8" strokeLinecap="round" />
      {/* P in light grey */}
      <path d="M36 52V16h8a10 10 0 0 1 0 20h-8" fill="none" stroke="#d4d4d8" strokeWidth="8" strokeLinejoin="round" />
      {/* slash */}
      <path d="M44 6L26 58" stroke="#131315" strokeWidth="4" />
      <circle cx="7" cy="54" r="2.5" fill="#d6334c" />
    </svg>
  )
}

export default function Logo() {
  return (
    <a href={pageHref("home")} className="logo" aria-label="QuantumPod Technologies home">
      <LogoMark />
      <span>
        <span>Quantum<b>Pod</b></span>
        <small>Technologies <i>· Decode the tech future</i></small>
      </span>
    </a>
  )
}
