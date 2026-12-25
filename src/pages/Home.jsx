import { VERTICALS, SOFTWARE_CAPS, REQUIREMENT_EXAMPLE, OWN_PRODUCTS, PARTNER_ACTIVITIES, IT_STAFFING, NONIT_STAFFING, MARKETING_SERVICES, MARKETING_PACKAGES, PARTNER_TYPES, PARTNERSHIP_OPTIONS, WHY_QPOD, HOME_FAQ } from '../content'
import { pageHref } from '../lib'
import { Arrow, Icon } from '../components/Art'
import { FormButton } from '../components/Forms'
import { SectionHead, CheckList, Faq, ClientLogos } from '../components/ui'
import { ContactButtons } from '../components/Contact'

function HomeHero() {
  return (
    <section className="home-hero">
      <div className="container home-hero-grid">
        <div className="home-hero-copy">
          <p className="eyebrow">QuantumPod Technologies · QPod</p>
          <h1 className="display">Building Digital Solutions. <em>Empowering Businesses.</em> Connecting Talent.</h1>
          <p className="lead">QPod Technologies helps businesses accelerate growth through customised software development, AI-powered automation, technology product sales, IT &amp; Non-IT staffing and digital marketing solutions.</p>
          <div className="hero-actions">
            <a href="#solutions" className="btn btn-accent">Explore Our Solutions <Arrow /></a>
            <FormButton form="consultation" className="btn btn-light">Book a Free Consultation</FormButton>
            <a href={pageHref('partner')} className="btn btn-ghost">Partner With Us</a>
          </div>
        </div>
        <div className="vgrid" id="solutions">
          {VERTICALS.map((v, i) => (
            <a key={v.id} href={pageHref(v.id)} className="vtile" style={{ '--d': `${i * 90}ms` }}>
              <span className="vtile-top"><span className="vtile-ico"><Icon name={v.icon} size={26} /></span><span className="vtile-n">{v.n}</span></span>
              <h2>{v.short}</h2>
              <p>{v.services.slice(0, 3).join(' · ')}</p>
              <span className="vtile-go">Explore <Arrow /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function HomeSoftware() {
  return (
    <section className="section" id="software">
      <div className="container">
        <SectionHead label="01 / Software Development & AI Automation" title="Turn Your Business Ideas into" em="Digital Solutions."
          text="Customised software, application development, workflow automation, AI integration and agentic AI solutions." />
        <div className="mini-caps">
          {SOFTWARE_CAPS.map((c) => (
            <div key={c.title} className="mini-cap reveal"><span><Icon name={c.icon} size={20} /></span>{c.title}</div>
          ))}
        </div>
        <div className="io reveal">
          <div className="io-box">
            <span className="io-k">Your input</span>
            <p>{REQUIREMENT_EXAMPLE.input}</p>
          </div>
          <span className="io-arrow" aria-hidden="true">→</span>
          <div className="io-box out">
            <span className="io-k">Our solution</span>
            <p>{REQUIREMENT_EXAMPLE.output}</p>
          </div>
          <div className="io-cta">
            <p>Tell us your process, problem and expected output. We design the solution.</p>
            <div className="hero-actions">
              <FormButton form="software">Submit Your Requirement</FormButton>
              <FormButton form="consultation" preset={{ interest: 'Software Development & AI' }} className="btn btn-ghost">Book a Free Demo</FormButton>
              <a className="link-arrow" href={pageHref('software')}>All software & AI services <Arrow /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function HomeProductsStaffing() {
  return (
    <section className="section alt">
      <div className="container split">
        <article className="panel reveal" id="products">
          <p className="eyebrow">02 / IT Product Sales & Partnerships</p>
          <h2 className="display-sm">Discover. Promote. <em>Sell. Scale</em> Technology Products.</h2>
          <div className="panel-cols">
            <div>
              <h3>A. Our own products</h3>
              <CheckList items={OWN_PRODUCTS.map((p) => p.title)} />
            </div>
            <div>
              <h3>B. Partner company products</h3>
              <CheckList items={PARTNER_ACTIVITIES.slice(0, 6)} />
            </div>
          </div>
          <div className="panel-actions">
            <FormButton form="productDemo">Book a Product Demo</FormButton>
            <FormButton form="productPartner" className="btn btn-dark">Become a Product Sales Partner</FormButton>
          </div>
          <a className="link-arrow" href={pageHref('products')}>Explore IT products <Arrow /></a>
        </article>

        <article className="panel reveal" id="staffing" style={{ '--d': '100ms' }}>
          <p className="eyebrow">03 / IT & Non-IT Staffing Solutions</p>
          <h2 className="display-sm">Connecting Businesses with the <em>Right Talent.</em></h2>
          <div className="panel-cols">
            <div>
              <h3>IT staffing</h3>
              <CheckList items={IT_STAFFING.slice(0, 6)} />
            </div>
            <div>
              <h3>Non-IT staffing</h3>
              <CheckList items={NONIT_STAFFING} />
            </div>
          </div>
          <div className="panel-actions">
            <FormButton form="hiring">Submit Hiring Requirement</FormButton>
            <FormButton form="vendor" className="btn btn-dark">Partner With QPod – Vendor Collaboration</FormButton>
          </div>
          <a className="link-arrow" href={pageHref('careers')}>Looking for a job? Submit your resume <Arrow /></a>
        </article>
      </div>
    </section>
  )
}

function HomeMarketing() {
  return (
    <section className="section dark" id="marketing">
      <div className="container">
        <SectionHead label="04 / Digital Marketing Solutions" title="Build Your Brand. Reach Your Audience." em="Generate Business."
          text="A complete business growth programme: not just social media posting." />
        <div className="mgroups">
          {MARKETING_SERVICES.map((g, i) => (
            <div key={g.title} className="mgroup reveal" style={{ '--d': `${(i % 3) * 60}ms` }}>
              <span className="mgroup-ico"><Icon name={g.icon} /></span>
              <h3>{g.title}</h3>
              <p>{g.items.slice(0, 3).join(' · ')}</p>
            </div>
          ))}
        </div>
        <div className="pack-strip reveal">
          {MARKETING_PACKAGES.map((p) => (
            <div key={p.name} className={p.featured ? 'on' : ''}>
              <strong>{p.name}</strong><span>{p.sub}</span>
            </div>
          ))}
          <div className="pack-strip-cta">
            <FormButton form="marketing">Get a Digital Marketing Proposal</FormButton>
            <a className="link-arrow light" href={pageHref('marketing', 'packages')}>Compare packages <Arrow /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhyQpod() {
  return (
    <section className="section">
      <div className="container why-grid">
        <SectionHead label="QP / Why QPod" title="One partner for" em="technology, talent and growth"
          text="Most businesses juggle a software agency, a staffing vendor, a product reseller and a marketing agency. With QPod, it is one team and one point of contact." />
        <ol className="why-list">
          {WHY_QPOD.map((w) => (
            <li key={w.n} className="reveal"><span>{w.n}</span><div><h3>{w.title}</h3><p>{w.text}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Partnership() {
  return (
    <section className="section alt" id="partner">
      <div className="container">
        <SectionHead label="QP / Partnerships" title="Let’s" em="Grow Together."
          text="We collaborate with companies and professionals who want to build, sell, hire and market together." />
        <ul className="pills small reveal">{PARTNER_TYPES.map((p) => <li key={p}>{p}</li>)}</ul>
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
        <div className="center-actions">
          <a className="btn btn-accent" href={pageHref('partner')}>Become a QPod Partner <Arrow /></a>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeSoftware />
      <HomeProductsStaffing />
      <HomeMarketing />
      <WhyQpod />
      <ClientLogos><a className="btn btn-accent" href="#solutions">Explore Our Solutions <Arrow /></a></ClientLogos>
      <Partnership />
      <section className="section">
        <div className="container faq-grid">
          <SectionHead label="QP / FAQ" title="Questions," em="answered" />
          <Faq items={HOME_FAQ} />
        </div>
      </section>
      <section className="section dark cta">
        <div className="container">
          <p className="eyebrow">QP / Get started</p>
          <h2 className="display">What are you ready to <em>make real?</em></h2>
          <p className="lead">Software, a product, the right people or more customers: tell us what you need and we will come back within one business day.</p>
          <div className="hero-actions">
            <FormButton form="consultation">Book a Free Consultation</FormButton>
            <ContactButtons />
          </div>
        </div>
      </section>
    </>
  )
}
