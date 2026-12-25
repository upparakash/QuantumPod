import { useState } from 'react'
import { Icon } from './Art'
import { CLIENT_LOGOS } from '../content'

export function SectionHead({ label, title, em, text, center }) {
  return (
    <div className={`sec-head reveal ${center ? 'center' : ''}`}>
      {label && <p className="eyebrow">{label}</p>}
      <h2 className="display-md">{title} {em && <em>{em}</em>}</h2>
      {text && <p className="lead">{text}</p>}
    </div>
  )
}

export function PageHero({ label, title, em, text, children, aside }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div>
          <p className="eyebrow">{label}</p>
          <h1 className="display">{title} {em && <em>{em}</em>}</h1>
          {text && <p className="lead">{text}</p>}
          {children && <div className="hero-actions">{children}</div>}
        </div>
        {aside && <div className="page-hero-aside">{aside}</div>}
      </div>
    </section>
  )
}

export function Steps({ items }) {
  return (
    <ol className="steps">
      {items.map((p, i) => (
        <li key={p.n} className="step reveal" style={{ '--d': `${i * 60}ms` }}>
          <span className="step-n">{p.n}</span>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </li>
      ))}
    </ol>
  )
}

export function CheckList({ items, className = '' }) {
  return <ul className={`checks ${className}`}>{items.map((x) => <li key={x}>{x}</li>)}</ul>
}

export function IconCards({ items, cols = 3 }) {
  return (
    <div className={`icards cols-${cols}`}>
      {items.map((c, i) => (
        <article key={c.title} className="icard reveal" style={{ '--d': `${(i % cols) * 60}ms` }}>
          <span className="icard-ico"><Icon name={c.icon} /></span>
          <h3>{c.title}</h3>
          <p>{c.text}</p>
        </article>
      ))}
    </div>
  )
}

export function Faq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {items.map((f, i) => (
        <div key={f.q} className={`faq-item ${open === i ? 'open' : ''}`}>
          <h3>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              {f.q}<span aria-hidden="true">{open === i ? '−' : '+'}</span>
            </button>
          </h3>
          <div className="faq-a" hidden={open !== i}><p>{f.a}</p></div>
        </div>
      ))}
    </div>
  )
}

/* Client logos. Renders nothing until approved logos are added to CLIENT_LOGOS. */
export function ClientLogos({ children }) {
  if (!CLIENT_LOGOS.length) return null
  const list = [...CLIENT_LOGOS, ...CLIENT_LOGOS] // doubled for a seamless loop
  return (
    <section className="section tight" id="clients">
      <div className="container">
        <div className="sec-head reveal center">
          <p className="eyebrow">QP / Clients</p>
          <h2 className="display-md">Trusted by Businesses. <em>Driven by Results.</em></h2>
          <p className="lead">We are proud to support businesses across technology, recruitment and enterprise solutions.</p>
        </div>
        <div className="logos" aria-label="Our clients">
          <div className="logos-track">
            {list.map((l, i) => (
              <div className="logo-cell" key={i} aria-hidden={i >= CLIENT_LOGOS.length}>
                <img src={import.meta.env.BASE_URL + l.src} alt={l.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        {children && <div className="center-actions">{children}</div>}
      </div>
    </section>
  )
}
