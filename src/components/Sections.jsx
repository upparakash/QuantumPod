import { useState } from 'react'
import { CAPABILITIES, WHY, INDUSTRIES, PROCESS, USE_CASES, FAQ } from '../data'
import { Arrow, Icon } from './Art'
import { CONTACT_EMAIL } from '../config'
import { ContactButtons } from './Contact'
import { CallbackButton } from './Callback'

function Head({ label, title, em, text, dark }) {
  return (
    <div className={`sec-head reveal ${dark ? 'on-dark' : ''}`}>
      <p className="eyebrow">{label}</p>
      <h2 className="display-md">{title} <em>{em}</em></h2>
      {text && <p className="lead">{text}</p>}
    </div>
  )
}

const PILLARS = [
  { k: 'Build', t: 'Build AI faster', d: 'Reusable agent blueprints, tool connectors and eval suites mean your first agent ships in weeks, not quarters.' },
  { k: 'Deploy', t: 'Deploy to a global network', d: 'Agents run on edge infrastructure close to your users, scale to zero when idle and burst when traffic spikes.' },
  { k: 'Persist', t: 'Maintain state for hours or days', d: 'Durable execution with memory and checkpoints, so long workflows survive restarts and wait for people.' },
  { k: 'Control', t: 'Track costs and performance', d: 'Per-agent budgets, tracing, token metering and model routing keep quality high and spend predictable.' },
]

export function Platform() {
  return (
    <section id="platform" className="section">
      <div className="container">
        <Head label="QP / Platform" title="Build AI and agents." em="Then keep them running."
          text="Build AI faster, deploy it to our global network, maintain agent state for hours or days, and track and control model costs and performance." />
        <div className="pillars">
          {PILLARS.map((p, i) => (
            <article key={p.k} className="pillar reveal" style={{ '--d': `${i * 80}ms` }}>
              <span className="pill-k">{String(i + 1).padStart(2, '0')} · {p.k}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </article>
          ))}
        </div>
        <div className="flow-banner reveal">
          <div className="code" aria-label="Example agent definition">
            <span className="c">{'// one agent, end to end'}</span>{'\n'}
            <span className="k">const</span> agent = <span className="f">defineAgent</span>({'{'}{'\n'}
            {'  '}model: <span className="s">"auto-route"</span>,{'\n'}
            {'  '}tools: [crm, email, ledger],{'\n'}
            {'  '}state: <span className="s">"durable"</span>,   <span className="c">{'// survives days'}</span>{'\n'}
            {'  '}budget: {'{'} daily: <span className="n">25</span> {'}'},{'\n'}
            {'  '}regions: <span className="s">"global"</span>,{'\n'}
            {'}'})
          </div>
          <div>
            <p className="eyebrow">Less glue code. More flow.</p>
            <h3 className="display-sm">Everything an agent needs, <em>in one place.</em></h3>
            <p className="muted">Models, tools, memory, scheduling, guardrails and observability come together so your team can focus on the work the agent does, not the plumbing around it.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Capabilities() {
  return (
    <section id="capabilities" className="section dark">
      <div className="container">
        <Head dark label="QP / Services" title="Our" em="capabilities" text="Seven ways we put AI agents and automations to work in your business." />
        <ul className="cap-list">
          {CAPABILITIES.map((c) => (
            <li key={c.n} className="cap reveal">
              <span className="cap-n">{c.n}</span>
              <span className="cap-ico"><Icon name={c.icon} /></span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <CallbackButton service={c.title} className="cap-cb">Request callback <Arrow /></CallbackButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Why() {
  return (
    <section className="section">
      <div className="container why-grid">
        <Head label="QP / Why us" title="Why" em="QuantumPod" text="Demos are easy. Agents that work every day, at scale, on budget, are not. That is the part we are good at." />
        <ol className="why-list">
          {WHY.map((w) => (
            <li key={w.n} className="reveal"><span>{w.n}</span><div><h3>{w.title}</h3><p>{w.text}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Industries() {
  return (
    <section id="industries" className="section tight">
      <div className="container">
        <Head label="QP / Industries" title="Agents for" em="every industry" />
        <ul className="pills reveal">
          {INDUSTRIES.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section id="process" className="section alt">
      <div className="container">
        <Head label="QP / Process" title="Our" em="process" text="Six steps from a messy workflow to an agent you trust in production." />
        <ol className="steps">
          {PROCESS.map((p, i) => (
            <li key={p.n} className="step reveal" style={{ '--d': `${i * 60}ms` }}>
              <span className="step-n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function UseCases() {
  return (
    <section id="use-cases" className="section">
      <div className="container">
        <Head label="QP / Concepts" title="Selected" em="concepts" />
        <div className="cases">
          {USE_CASES.map((u, i) => (
            <article key={u.title} className="case reveal" style={{ '--d': `${i * 80}ms` }}>
              <div className="case-top">
                <span className="case-label">{u.label}</span>
                <p className="case-stat">{u.stat}</p>
                <p className="case-stat-l">{u.statLabel}</p>
              </div>
              <div className="case-body">
                <p className="case-cat">{u.cat}</p>
                <h3>{u.title}</h3>
                <CallbackButton service={u.service} className="cap-arrow" aria-label={`Request a callback about ${u.cat}`}><Arrow /></CallbackButton>
              </div>
            </article>
          ))}
        </div>
        <p className="note">Concepts show what we build. Figures are illustrative targets, not client results.</p>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="section alt">
      <div className="container faq-grid">
        <Head label="QP / FAQ" title="Questions," em="answered" />
        <div className="faq">
          {FAQ.map((f, i) => (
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
      </div>
    </section>
  )
}

export function Cta() {
  return (
    <section id="contact" className="section dark cta">
      <div className="container">
        <p className="eyebrow">QP / 07</p>
        <h2 className="display">What will your first agent <em>make real?</em></h2>
        <p className="lead">Tell us about one workflow that eats your team's week. We will come back with an agent plan, a cost estimate and a timeline.</p>
        <div className="hero-actions">
          <a className="btn btn-accent" href={`mailto:${CONTACT_EMAIL}?subject=AI%20agent%20project`}>Get a quote <Arrow /></a>
          <CallbackButton className="btn btn-ghost" />
          <ContactButtons />
        </div>
      </div>
    </section>
  )
}
