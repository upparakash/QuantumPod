import { MARKETING_SERVICES, MARKETING_PACKAGES, MARKETING_STEPS } from '../content'
import { FormButton, LeadForm } from '../components/Forms'
import { PageHero, SectionHead, Steps, CheckList } from '../components/ui'
import { Icon } from '../components/Art'

export default function Marketing() {
  return (
    <>
      <PageHero label="04 / Digital Marketing Solutions" title="Build your brand. Reach your audience." em="Generate business."
        text="Digital marketing as a complete growth programme: social media, branding, performance ads, SEO, B2B lead generation, video and content."
        aside={<div className="vbadges">{['SEO', 'Social Media', 'Google Ads', 'Meta Ads', 'LinkedIn B2B', 'Video & Reels'].map((s) => <span key={s}>{s}</span>)}</div>}>
        <a href="#enquiry" className="btn btn-accent">Get a Digital Marketing Proposal</a>
        <a href="#packages" className="btn btn-ghost">View Packages</a>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHead label="QP / Services" title="Everything your brand" em="needs to grow" />
          <div className="mgroups light">
            {MARKETING_SERVICES.map((g, i) => (
              <article key={g.title} className="mgroup reveal" style={{ '--d': `${(i % 3) * 60}ms` }}>
                <span className="mgroup-ico"><Icon name={g.icon} /></span>
                <h3>{i + 1}. {g.title}</h3>
                <CheckList items={g.items} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark" id="packages">
        <div className="container">
          <div className="sec-head reveal">
            <p className="eyebrow">QP / Packages</p>
            <h2 className="display-md">Digital marketing <em>packages</em></h2>
            <p className="lead">Pick a starting point. Every package is tailored after a free consultation and quoted in writing.</p>
          </div>
          <div className="packs">
            {MARKETING_PACKAGES.map((p) => (
              <article key={p.name} className={`pack reveal ${p.featured ? 'featured' : ''}`}>
                {p.featured && <span className="pack-badge">Most popular</span>}
                <h3>{p.name}</h3>
                <p className="pack-price">{p.sub}</p>
                <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <FormButton form="marketing" preset={{ package: `${p.name} – ${p.sub}` }} className={p.featured ? 'btn btn-accent' : 'btn btn-ghost'}>
                  Get a Proposal
                </FormButton>
              </article>
            ))}
          </div>
          <p className="note light">Advertising spend on Google, Meta or LinkedIn, where applicable, is quoted separately from management fees.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead label="QP / Process" title="How we" em="grow your brand" />
          <Steps items={MARKETING_STEPS} />
        </div>
      </section>

      <section className="section alt" id="enquiry">
        <div className="container form-layout">
          <div className="form-side">
            <p className="eyebrow">QP / Proposal</p>
            <h2 className="display-md">Get a digital marketing <em>proposal.</em></h2>
            <p className="lead">Share your business, current website and social pages, goals and budget. We will reply with a plan, recommended package and expected results.</p>
          </div>
          <div className="form-card"><LeadForm formId="marketing" /></div>
        </div>
      </section>
    </>
  )
}
