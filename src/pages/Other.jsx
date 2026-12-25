import { VERTICALS, WHY_QPOD, INDUSTRIES, CLIENT_LOGOS, PARTNER_TYPES, PARTNERSHIP_OPTIONS, IT_STAFFING, NONIT_STAFFING } from '../content'
import { CONTACT_EMAIL, PHONE_DISPLAY, OFFICE_HOURS, telLink, whatsappLink } from '../config'
import { pageHref } from '../lib'
import { FormButton, FormTabs, LeadForm } from '../components/Forms'
import { PageHero, SectionHead, CheckList, ClientLogos } from '../components/ui'
import { Arrow, Icon } from '../components/Art'

function VerticalCards() {
  return (
    <div className="vcards">
      {VERTICALS.map((v, i) => (
        <a key={v.id} href={pageHref(v.id)} className="vcard reveal" style={{ '--d': `${i * 60}ms` }}>
          <span className="icard-ico"><Icon name={v.icon} /></span>
          <span className="vtile-n">{v.n}</span>
          <h3>{v.title}</h3>
          <p>{v.text}</p>
          <span className="link-arrow">Explore <Arrow /></span>
        </a>
      ))}
    </div>
  )
}

/* ---------- About ---------- */
export function About() {
  return (
    <>
      <PageHero label="QP / About us" title="A multi-service technology and" em="business solutions partner."
        text="QuantumPod Technologies (QPod) helps businesses grow through software, AI automation, technology products, talent and digital marketing.">
        <FormButton form="consultation">Book a Free Consultation</FormButton>
        <a className="btn btn-ghost" href={pageHref('partner')}>Partner With Us</a>
      </PageHero>

      <section className="section">
        <div className="container split-2">
          <div className="reveal">
            <p className="eyebrow">Who we are</p>
            <h2 className="display-sm">More than a software company.</h2>
          </div>
          <div className="prose reveal">
            <p>QPod Technologies was built on a simple idea: growing businesses need more than code. They need the right software, the right products, the right people and the right customers, and they need them to work together.</p>
            <p>That is why we operate across four business verticals: software development and AI automation, IT product sales and partnerships, IT and Non-IT staffing, and digital marketing. Clients can start with one service and add others as they grow, with one team that already understands their business.</p>
            <p>We also work with a growing network of software companies, product owners, recruitment vendors, agencies and consultants, so every client gets broader reach and every partner gets new opportunities.</p>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="mv">
            <div className="reveal"><p className="eyebrow">Our mission</p><h3>Make technology, talent and growth simple for every business.</h3></div>
            <div className="reveal"><p className="eyebrow">Our vision</p><h3>To be the digital business platform businesses and partners grow with.</h3></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead label="QP / What we do" title="Four verticals," em="one partner" />
          <VerticalCards />
        </div>
      </section>

      <section className="section alt">
        <div className="container why-grid">
          <SectionHead label="QP / Values" title="How we" em="work" />
          <ol className="why-list">
            {WHY_QPOD.map((w) => <li key={w.n} className="reveal"><span>{w.n}</span><div><h3>{w.title}</h3><p>{w.text}</p></div></li>)}
          </ol>
        </div>
      </section>
    </>
  )
}

/* ---------- Clients ---------- */
export function Clients() {
  return (
    <>
      <PageHero label="QP / Clients" title="Trusted by businesses." em="Driven by results."
        text="We are proud to support businesses across technology, recruitment and enterprise solutions." />
      {CLIENT_LOGOS.length ? <ClientLogos /> : (
        <section className="section tight">
          <div className="container">
            <div className="assess reveal">
              <div>
                <p className="eyebrow">QP / Client stories</p>
                <h2 className="display-sm">Client logos and case studies <em>coming soon.</em></h2>
                <p className="muted">We are preparing approved client stories. Want to know how we have helped businesses like yours? Let us talk.</p>
              </div>
              <FormButton form="consultation">Talk to Our Team</FormButton>
            </div>
          </div>
        </section>
      )}
      <section className="section">
        <div className="container">
          <SectionHead label="QP / Industries" title="Industries we" em="serve" />
          <ul className="pills reveal">{INDUSTRIES.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead label="QP / Solutions" title="How we help" em="our clients" />
          <VerticalCards />
          <div className="center-actions"><a className="btn btn-accent" href={pageHref('home', 'solutions')}>Explore Our Solutions <Arrow /></a></div>
        </div>
      </section>
    </>
  )
}

/* ---------- Partner ---------- */
export function Partner() {
  return (
    <>
      <PageHero label="QP / Partner with us" title="Let’s" em="grow together."
        text="Software companies, SaaS products, staffing firms, recruitment vendors, independent recruiters, agencies and consultants: build, sell, hire and market with QPod.">
        <a className="btn btn-accent" href="#enquiry">Become a QPod Partner</a>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHead label="QP / Who we partner with" title="We collaborate" em="with" />
          <div className="ptypes">
            {PARTNER_TYPES.map((p, i) => <div key={p} className="ptype reveal" style={{ '--d': `${(i % 4) * 50}ms` }}><span>{String(i + 1).padStart(2, '0')}</span>{p}</div>)}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead label="QP / Partnership options" title="Four ways to" em="partner" />
          <div className="popts">
            {PARTNERSHIP_OPTIONS.map((o, i) => (
              <article key={o.id} className="popt reveal" style={{ '--d': `${i * 60}ms` }}>
                <span className="icard-ico"><Icon name={o.icon} /></span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
                <FormButton form={o.form} preset={o.preset} className="link-arrow as-btn">Enquire <Arrow /></FormButton>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="enquiry">
        <div className="container narrow">
          <SectionHead center label="QP / Partner enquiry" title="Choose your" em="partnership" />
          <FormTabs tabs={PARTNERSHIP_OPTIONS.map((o) => ({ label: o.title.replace(' Partnership', ''), form: o.form, preset: o.preset }))} />
        </div>
      </section>
    </>
  )
}

/* ---------- Contact ---------- */
export function Contact() {
  const quick = [
    { label: 'Software requirement', form: 'software' },
    { label: 'Product demo', form: 'productDemo' },
    { label: 'Hiring requirement', form: 'hiring' },
    { label: 'Marketing proposal', form: 'marketing' },
    { label: 'Vendor registration', form: 'vendor' },
    { label: 'Partnership', form: 'partner' },
  ]
  return (
    <>
      <PageHero label="QP / Contact us" title="Let’s talk about" em="your business."
        text="Call, WhatsApp or send us a message. We reply within one business day." />
      <section className="section">
        <div className="container form-layout">
          <div className="form-side">
            <div className="ccards">
              <a href={telLink} className="ccard reveal"><Icon name="phone" /><span><strong>Call us</strong>{PHONE_DISPLAY}</span></a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="ccard reveal"><Icon name="chat" /><span><strong>WhatsApp</strong>Chat with our team</span></a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="ccard reveal"><Icon name="mail" /><span><strong>Email</strong>{CONTACT_EMAIL}</span></a>
              <div className="ccard reveal"><Icon name="clock" /><span><strong>Office hours</strong>{OFFICE_HOURS}</span></div>
            </div>
            <h3 className="quick-h">Have a specific need?</h3>
            <div className="quick">
              {quick.map((q) => <FormButton key={q.form} form={q.form} className="quick-btn">{q.label} <Arrow /></FormButton>)}
            </div>
          </div>
          <div className="form-card"><LeadForm formId="contact" /></div>
        </div>
      </section>
    </>
  )
}

/* ---------- Careers ---------- */
export function Careers() {
  return (
    <>
      <PageHero label="QP / Careers" title="Find your next" em="opportunity."
        text="We hire for QPod and for our clients across IT and Non-IT roles: full-time, contract, C2H and C2C.">
        <a className="btn btn-accent" href="#apply">Submit Your Resume</a>
      </PageHero>
      <section className="section">
        <div className="container split">
          <article className="panel reveal">
            <p className="eyebrow">IT opportunities</p>
            <h2 className="display-sm">Technology roles</h2>
            <CheckList items={['Software Developers (Java, .NET, Python, JavaScript)', 'Frontend & Mobile Developers', 'QA & Automation Testers', 'Cloud, DevOps & Data Engineers', 'ERP, CRM & SAP Consultants', 'AI / ML Engineers', 'IT Support & Infrastructure']} />
          </article>
          <article className="panel reveal">
            <p className="eyebrow">Non-IT opportunities</p>
            <h2 className="display-sm">Business roles</h2>
            <CheckList items={['Sales & Business Development', 'Marketing & Digital Marketing', 'Customer Support & BPO', 'Operations & Back Office', 'HR & Recruitment', 'Accounts & Finance', 'Freshers & Trainees']} />
          </article>
        </div>
      </section>
      <section className="section alt" id="apply">
        <div className="container form-layout">
          <div className="form-side">
            <p className="eyebrow">QP / Apply</p>
            <h2 className="display-md">Submit your <em>resume.</em></h2>
            <p className="lead">Share your profile once. Our recruiters will contact you when a role matches your skills, experience and location.</p>
            <CheckList items={['No fees charged to candidates', 'Your details are shared only with your consent', 'Full-time, contract, C2H and C2C roles']} />
          </div>
          <div className="form-card"><LeadForm formId="candidate" /></div>
        </div>
      </section>
    </>
  )
}

/* ---------- Privacy ---------- */
export function Privacy() {
  return (
    <>
      <PageHero label="QP / Legal" title="Privacy" em="Policy" text="How we collect, use and protect the information you share with us." />
      <section className="section">
        <div className="container prose narrow">
          <p><em>Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })}</em></p>
          <h2>Information we collect</h2>
          <p>When you fill in a form on this website we collect the details you provide, such as your name, company, email, mobile number, your requirement and any document you upload. We also collect anonymous usage data through analytics tools to improve the website.</p>
          <h2>How we use it</h2>
          <p>We use your information only to respond to your enquiry, provide the services you request, send you a confirmation, and contact you about related opportunities. Candidate profiles are shared with employers only for relevant roles.</p>
          <h2>Sharing</h2>
          <p>We do not sell your personal data. We share it only with service providers that help us run this website and our business (such as email and storage providers), or when required by law.</p>
          <h2>Storage and security</h2>
          <p>Your information is stored securely with access limited to authorised staff, and kept only as long as needed for the purpose it was collected for.</p>
          <h2>Your rights</h2>
          <p>You can ask us to access, correct or delete your personal data at any time by emailing <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
          <h2>Contact</h2>
          <p>QuantumPod Technologies · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · {PHONE_DISPLAY}</p>
        </div>
      </section>
    </>
  )
}
