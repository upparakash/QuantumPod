import { useEffect, useState } from 'react'
import { SLIDES } from '../data'
import { Arrow, HeroArt } from './Art'
import { CallbackButton } from './Callback'

export default function Hero() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = (d) => setI((p) => (p + d + SLIDES.length) % SLIDES.length)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => go(1), 6500)
    return () => clearInterval(t)
  }, [paused])

  const s = SLIDES[i]
  return (
    <section id="top" className="hero" aria-roledescription="carousel" aria-label="What we do"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">QP / AI agents &amp; automations</p>
          <h1 className="sr-only">Build AI agents and automations — deploy globally, keep state, control costs</h1>
          <div key={i} className="slide-in" aria-live="polite">
            <p className="kicker"><span>{String(i + 1).padStart(2, '0')}</span> / {s.tag}</p>
            <h2 className="display">{s.title[0]} <em>{s.title[1]}</em></h2>
            <p className="lead">{s.text}</p>
          </div>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-accent">Build your agent <Arrow /></a>
            <CallbackButton className="btn btn-ghost" />
          </div>
          <div className="slider-ctrl">
            <button onClick={() => go(-1)} aria-label="Previous slide">←</button>
            <div className="dots">
              {SLIDES.map((sl, k) => (
                <button key={sl.tag} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Show ${sl.tag}`} />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next slide">→</button>
            <span className="count">{String(i + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}</span>
          </div>
        </div>
        <div className="hero-art" key={`a${i}`}><HeroArt kind={s.art} /></div>
      </div>
      <div className="container ticker" aria-hidden="true">
        <span>Agents</span><span>Automations</span><span>Durable state</span><span>Global edge</span><span>Evals</span><span>Cost control</span>
      </div>
    </section>
  )
}
