import { ENGAGEMENT, INTEGRATIONS, ROLES, SECURITY } from '../data'
import { CallbackButton } from './Callback'

function Head({ label, title, em, text }) {
  return (
    <div className="sec-head reveal">
      <p className="eyebrow">{label}</p>
      <h2 className="display-md">{title} <em>{em}</em></h2>
      {text && <p className="lead">{text}</p>}
    </div>
  )
}

export function Integrations() {
  return (
    <section className="section tight">
      <div className="container">
        <Head label="QP / Integrations" title="Works with" em="your stack" text="Model-agnostic and tool-agnostic. We connect agents to the systems you already use through APIs, webhooks and MCP servers." />
        <div className="integ">
          {INTEGRATIONS.map((g) => (
            <div key={g.group} className="integ-row reveal">
              <h3>{g.group}</h3>
              <ul className="pills small">{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Engagement() {
  return (
    <section id="engagement" className="section">
      <div className="container">
        <Head label="QP / Engagement" title="Ways to" em="work with us" text="Start small with an audit, ship one agent, or bring in a whole AI team. Every model starts with a free call." />
        <div className="engage">
          {ENGAGEMENT.map((e, i) => (
            <article key={e.n} className="eng reveal" style={{ '--d': `${i * 70}ms` }}>
              <span className="eng-n">{e.n}</span>
              <h3>{e.title}</h3>
              <p className="eng-best">Best for: {e.best}</p>
              <p className="muted">{e.text}</p>
              <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <CallbackButton service={e.title} className="btn btn-dark" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Roles() {
  return (
    <section className="section alt">
      <div className="container">
        <Head label="QP / Teams" title="Built for" em="every team" />
        <div className="roles">
          {ROLES.map((r, i) => (
            <div key={r.role} className="role reveal" style={{ '--d': `${i * 50}ms` }}>
              <h3>{r.role}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Security() {
  return (
    <section id="security" className="section dark">
      <div className="container">
        <div className="sec-head reveal">
          <p className="eyebrow">QP / Trust</p>
          <h2 className="display-md">Security &amp; <em>governance</em></h2>
          <p className="lead">Agents act on real systems, so guardrails are part of the design, not an add-on.</p>
        </div>
        <div className="secu">
          {SECURITY.map((s) => (
            <div key={s.title} className="secu-item reveal">
              <span aria-hidden="true">◆</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Assessment() {
  return (
    <section className="section tight">
      <div className="container">
        <div className="assess reveal">
          <div>
            <p className="eyebrow">QP / Free assessment</p>
            <h2 className="display-sm">Get a free <em>AI automation assessment.</em></h2>
            <p className="muted">In one call we map a workflow, estimate the time saved and the monthly model cost, and tell you whether it is worth building. No obligation.</p>
          </div>
          <CallbackButton service="Free AI automation assessment" className="btn btn-accent">Book my free assessment</CallbackButton>
        </div>
      </div>
    </section>
  )
}
