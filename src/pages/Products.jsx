import { VERTICALS, OWN_PRODUCTS, PARTNER_ACTIVITIES, SALES_CHANNELS, PRODUCT_PARTNER_STEPS } from '../content'
import { FormButton, FormTabs } from '../components/Forms'
import { PageHero, SectionHead, Steps, CheckList } from '../components/ui'
import { Icon } from '../components/Art'

export default function Products() {
  return (
    <>
      <PageHero label="02 / IT Product Sales & Partnerships" title="Discover. Promote." em="Sell. Scale technology products."
        text="QPod markets and sells both its own software products and partner companies’ products: LMS, VMS, HRMS, CRM, business automation and more."
        aside={<div className="vbadges">{VERTICALS[1].services.slice(0, 6).map((s) => <span key={s}>{s}</span>)}</div>}>
        <a href="#enquiry" className="btn btn-accent">Book a Product Demo</a>
        <a href="#enquiry" className="btn btn-ghost">Become a Product Sales Partner</a>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHead label="A / Our own products" title="Software products" em="ready for your business"
            text="Proven applications we configure, brand and implement for your team." />
          <div className="icards cols-3">
            {OWN_PRODUCTS.map((p, i) => (
              <article key={p.title} className="icard reveal" style={{ '--d': `${(i % 3) * 60}ms` }}>
                <span className="icard-ico"><Icon name={p.icon} /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <FormButton form="productDemo" preset={{ product: p.demo }}
                  className="sol-cb">Book a demo →</FormButton>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container split-2">
          <div className="sec-head reveal">
            <p className="eyebrow">B / Partner company products</p>
            <h2 className="display-md">We help software companies <em>sell more.</em></h2>
            <p className="lead">We collaborate with software companies, technology providers and product owners to market, promote and generate sales for their applications.</p>
            <div className="hero-actions">
              <FormButton form="productPartner">Become a Product Sales Partner</FormButton>
            </div>
          </div>
          <CheckList items={PARTNER_ACTIVITIES} className="big reveal" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead label="QP / Sales channels" title="Every route" em="to market" />
          <div className="chan reveal">
            {SALES_CHANNELS.map((c) => <div key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead label="QP / Partner programme" title="How product" em="partnership works" />
          <Steps items={PRODUCT_PARTNER_STEPS} />
        </div>
      </section>

      <section className="section" id="enquiry">
        <div className="container narrow">
          <SectionHead center label="QP / Enquiry" title="How can we" em="help you?" />
          <FormTabs tabs={[
            { label: 'Looking for a software product?', sub: 'Book a demo or get a quote', form: 'productDemo' },
            { label: 'Want to promote your product?', sub: 'For software companies', form: 'productPartner' },
          ]} />
        </div>
      </section>
    </>
  )
}
