import { VERTICALS, SOFTWARE_CAPS, REQUIREMENT_EXAMPLE } from '../content'
import { AI_PILLARS, AI_SOLUTIONS, DEV_PROCESS, DEV_MODELS, AI_SECURITY, TECH_STACK, AI_COMPARE, SOFTWARE_FAQ } from '../ai'
import { FormButton, LeadForm } from '../components/Forms'
import { PageHero, SectionHead, IconCards, Steps, Faq } from '../components/ui'
import { HeroArt } from '../components/Art'

export default function Software() {
  const v = VERTICALS[0]
  return (
    <>
      <PageHero label="01 / Software Development & AI Solutions" title="Turn your business ideas into" em="digital solutions."
        text="Custom software, web and mobile apps, business process automation, AI agents and agentic AI, integrations, blockchain and cloud: designed around your process, your problem and the result you expect."
        aside={<HeroArt kind="build" />}>
        <a href="#requirement" className="btn btn-accent">Submit Your Requirement</a>
        <FormButton form="consultation" preset={{ interest: 'Software Development & AI' }} className="btn btn-ghost">Book a Free Demo</FormButton>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHead label="QP / Capabilities" title="What we" em="build" />
          <IconCards items={SOFTWARE_CAPS} />
          <ul className="pills small reveal svc-pills">{v.services.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <div className="sec-head reveal">
            <p className="eyebrow">QP / AI Agents & Agentic AI</p>
            <h2 className="display-md">Build AI and agents. <em>Then keep them running.</em></h2>
            <p className="lead">Build AI faster, deploy it to a global network, keep agent state for hours or days, and track and control model costs and performance.</p>
          </div>
          <div className="pillars dark-pillars">
            {AI_PILLARS.map((p, i) => (
              <article key={p.k} className="pillar reveal" style={{ '--d': `${i * 80}ms` }}>
                <span className="pill-k">{String(i + 1).padStart(2, '0')} · {p.k}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="solutions">
        <div className="container">
          <SectionHead label="QP / Ready-made AI agents" title="Proven agents," em="customised for you"
            text="Start from an agent that already works and we tailor it to your business, tools and language." />
          <div className="sols">
            {AI_SOLUTIONS.map((s, i) => (
              <article key={s.title} className={`sol reveal ${s.cat === 'Custom' ? 'sol-custom' : ''}`} style={{ '--d': `${(i % 4) * 50}ms` }}>
                <span className="sol-cat">{s.cat}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <FormButton form="software" preset={{ requirementType: 'AI Agent Development', expectedOutput: s.cat === 'Custom' ? '' : s.title }} className="sol-cb">
                  {s.cat === 'Custom' ? 'Tell us your idea →' : 'Request this agent →'}
                </FormButton>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead label="QP / Process" title="How we" em="deliver" />
          <Steps items={DEV_PROCESS} />
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead label="QP / Engagement" title="Ways to" em="work with us" />
          <div className="engage">
            {DEV_MODELS.map((e, i) => (
              <article key={e.n} className="eng reveal" style={{ '--d': `${i * 70}ms` }}>
                <span className="eng-n">{e.n}</span>
                <h3>{e.title}</h3>
                <p className="eng-best">Best for: {e.best}</p>
                <p className="muted">{e.text}</p>
                <FormButton form="consultation" preset={{ interest: 'Software Development & AI', message: `Interested in: ${e.title}` }} className="btn btn-dark">Discuss this</FormButton>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <div className="sec-head reveal">
            <p className="eyebrow">QP / Trust</p>
            <h2 className="display-md">Security &amp; <em>governance</em></h2>
          </div>
          <div className="secu">
            {AI_SECURITY.map((s) => (
              <div key={s.title} className="secu-item reveal"><span aria-hidden="true">◆</span><h3>{s.title}</h3><p>{s.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead label="QP / Compare" title="Why automate with" em="AI agents?" />
          <div className="cmp-wrap reveal">
            <table className="cmp">
              <thead>
                <tr><th scope="col"><span className="sr-only">Capability</span></th>{AI_COMPARE.cols.map((c, i) => <th key={c} scope="col" className={i === 2 ? 'hl' : ''}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {AI_COMPARE.rows.map(([label, ...vals]) => (
                  <tr key={label}><th scope="row">{label}</th>{vals.map((x, i) => <td key={i} className={i === 2 ? 'hl' : ''}>{x}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <SectionHead label="QP / Technology" title="Technologies we" em="work with" />
          <div className="integ">
            {TECH_STACK.map((g) => (
              <div key={g.group} className="integ-row reveal">
                <h3>{g.group}</h3>
                <ul className="pills small">{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="requirement">
        <div className="container form-layout">
          <div className="form-side">
            <p className="eyebrow">QP / Requirement</p>
            <h2 className="display-md">Tell us the problem. <em>We design the solution.</em></h2>
            <p className="lead">You do not need a technical specification. Describe what happens today and what you want to happen.</p>
            <div className="io stacked">
              <div className="io-box"><span className="io-k">Example input</span><p>{REQUIREMENT_EXAMPLE.input}</p></div>
              <div className="io-box out"><span className="io-k">Expected output</span><p>{REQUIREMENT_EXAMPLE.output}</p></div>
            </div>
          </div>
          <div className="form-card"><LeadForm formId="software" /></div>
        </div>
      </section>

      <section className="section">
        <div className="container faq-grid">
          <SectionHead label="QP / FAQ" title="Software & AI" em="questions" />
          <Faq items={SOFTWARE_FAQ} />
        </div>
      </section>
    </>
  )
}
