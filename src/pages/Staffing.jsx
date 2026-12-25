import { IT_STAFFING, NONIT_STAFFING, HIRING_MODELS, HIRING_STEPS, INDUSTRIES } from '../content'
import { pageHref } from '../lib'
import { FormButton, FormTabs } from '../components/Forms'
import { PageHero, SectionHead, Steps, CheckList } from '../components/ui'
import { Arrow } from '../components/Art'

export default function Staffing() {
  return (
    <>
      <PageHero label="03 / IT & Non-IT Staffing Solutions" title="Connecting businesses with" em="the right talent."
        text="Recruitment, staffing and workforce solutions across India: Full-Time, Contract, C2C, C2H, bulk hiring, RPO and staff augmentation for IT and Non-IT roles."
        aside={<div className="vbadges">{['Full-Time', 'Contract', 'C2C', 'C2H', 'Bulk Hiring', 'RPO'].map((s) => <span key={s}>{s}</span>)}</div>}>
        <a href="#enquiry" className="btn btn-accent">Submit Hiring Requirement</a>
        <a href="#enquiry" className="btn btn-ghost">Partner With QPod – Vendor Collaboration</a>
      </PageHero>

      <section className="section">
        <div className="container split">
          <article className="panel reveal">
            <p className="eyebrow">IT staffing solutions</p>
            <h2 className="display-sm">Technology talent, <em>on time.</em></h2>
            <p className="muted">Developers, testers, cloud, data, ERP, support and leadership roles, screened for real skills.</p>
            <CheckList items={IT_STAFFING} />
            <FormButton form="hiring" preset={{ staffingType: 'IT' }}>Hire IT Talent</FormButton>
          </article>
          <article className="panel reveal" style={{ '--d': '100ms' }}>
            <p className="eyebrow">Non-IT staffing solutions</p>
            <h2 className="display-sm">Volume and specialist hiring, <em>done right.</em></h2>
            <p className="muted">Sales, operations, back office, BPO and industry-specific roles, from single hires to large drives.</p>
            <CheckList items={NONIT_STAFFING} />
            <FormButton form="hiring" preset={{ staffingType: 'Non-IT' }}>Hire Non-IT Talent</FormButton>
          </article>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead label="QP / Hiring models" title="Choose how you" em="want to hire" />
          <div className="models">
            {HIRING_MODELS.map((m, i) => (
              <div key={m.title} className="model reveal" style={{ '--d': `${(i % 4) * 50}ms` }}>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead label="QP / Process" title="From requirement to" em="joining" />
          <Steps items={HIRING_STEPS} />
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <SectionHead label="QP / Industries" title="Industries we" em="hire for" />
          <ul className="pills reveal">{INDUSTRIES.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>

      <section className="section alt" id="enquiry">
        <div className="container narrow">
          <SectionHead center label="QP / Enquiry" title="Employers and" em="recruitment partners" />
          <FormTabs tabs={[
            { label: 'For companies / employers', sub: 'Submit a hiring requirement', form: 'hiring' },
            { label: 'For vendors / recruitment partners', sub: 'Agencies, recruiters, HR consultants', form: 'vendor' },
          ]} />
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="assess reveal">
            <div>
              <p className="eyebrow">QP / Candidates</p>
              <h2 className="display-sm">Looking for your next <em>job?</em></h2>
              <p className="muted">Submit your resume and explore IT and Non-IT opportunities with QPod and our clients.</p>
            </div>
            <a className="btn btn-accent" href={pageHref('careers')}>Submit Your Resume <Arrow /></a>
          </div>
        </div>
      </section>
    </>
  )
}
