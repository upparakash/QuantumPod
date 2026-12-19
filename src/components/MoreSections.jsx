import { ENGAGEMENT, INTEGRATIONS, ROLES, SECURITY, SOLUTIONS, CLIENT_TYPES, PACKAGES, COMPARE } from '../data'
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


export function Solutions() {
  return (
    <section id="solutions" className="section alt">
      <div className="container">
        <Head label="QP / Solutions" title="Ready-made agents," em="customised for you" text="Start from a proven agent and we tailor it to your business, tools and language. Live in as little as 1–2 weeks." />
        <div className="sols">
          {SOLUTIONS.map((s, i) => (
            <article key={s.title} className={`sol reveal ${s.cat === 'Custom' ? 'sol-custom' : ''}`} style={{ '--d': `${(i % 4) * 50}ms` }}>
              <span className="sol-cat">{s.cat}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <CallbackButton service={s.cat === 'Custom' ? 'Not sure yet' : s.title} className="sol-cb">
                {s.cat === 'Custom' ? 'Tell us your idea →' : 'Request callback →'}
              </CallbackButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Clients() {
  return (
    <section id="clients" className="section">
      <div className="container">
        <Head label="QP / Who we serve" title="AI agents for" em="every size of business" text="From a one-person practice to a global enterprise, we shape the scope, price and support around you." />
        <div className="clients">
          {CLIENT_TYPES.map((c, i) => (
            <article key={c.title} className="client reveal" style={{ '--d': `${(i % 3) * 60}ms` }}>
              <span className="client-tag">{c.tag}</span>
              <h3>{c.title}</h3>
              <p className="muted">{c.text}</p>
              <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <CallbackButton
                service={c.title.startsWith('Agencies') ? 'Partner / white-label programme' : 'Not sure yet'}
                className="btn btn-dark">
                {c.title.startsWith('Agencies') ? 'Become a partner' : 'Talk to us'}
              </CallbackButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Packages() {
  return (
    <section id="pricing" className="section dark">
      <div className="container">
        <div className="sec-head reveal">
          <p className="eyebrow">QP / Pricing</p>
          <h2 className="display-md">Simple packages, <em>clear pricing</em></h2>
          <p className="lead">Every package starts with a free call and a written quote. No surprise bills: model costs are estimated up front and capped.</p>
        </div>
        <div className="packs">
          {PACKAGES.map((p) => (
            <article key={p.name} className={`pack reveal ${p.featured ? 'featured' : ''}`}>
              {p.featured && <span className="pack-badge">Most popular</span>}
              <h3>{p.name}</h3>
              <p className="pack-for">{p.for}</p>
              <p className="pack-price">{p.price}</p>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <CallbackButton service={`${p.name} package`} className={p.featured ? 'btn btn-accent' : 'btn btn-ghost'}>
                Get a quote
              </CallbackButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Compare() {
  return (
    <section className="section">
      <div className="container">
        <Head label="QP / Compare" title="Why AI agents, not" em="just more tools?" />
        <div className="cmp-wrap reveal">
          <table className="cmp">
            <thead>
              <tr><th scope="col"><span className="sr-only">Capability</span></th>{COMPARE.cols.map((c, i) => <th key={c} scope="col" className={i === 2 ? 'hl' : ''}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {COMPARE.rows.map(([label, ...vals]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {vals.map((v, i) => <td key={i} className={i === 2 ? 'hl' : ''}>{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
