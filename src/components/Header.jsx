import { useEffect, useState } from 'react'
import { PAGES } from '../site'
import { pageHref } from '../lib'
import Logo from './Logo'
import { FormButton } from './Forms'

export default function Header({ page }) {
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
            {PAGES.filter((p) => p.nav).map((p) => (
              <li key={p.id}>
                <a href={pageHref(p.id)} aria-current={page === p.id ? 'page' : undefined}>{p.nav}</a>
              </li>
            ))}
          </ul>
          <span onClick={() => setOpen(false)}>
            <FormButton form="consultation" className="btn btn-accent nav-cta">Book a Consultation</FormButton>
          </span>
        </nav>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  )
}
