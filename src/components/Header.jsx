import { useEffect, useState } from 'react'
import { NAV } from '../data'
import { Arrow } from './Art'
import Logo from './Logo'
import { CallbackButton } from './Callback'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Logo />
        <nav aria-label="Main" className={`nav ${open ? 'is-open' : ''}`}>
          <ul>
            {NAV.map((l) => (
              <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
            ))}
          </ul>
          <span onClick={() => setOpen(false)}>
            <CallbackButton className="btn btn-accent nav-cta">Request a callback <Arrow /></CallbackButton>
          </span>
        </nav>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  )
}
