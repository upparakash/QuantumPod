import { VERTICALS } from '../content'
import { CONTACT_EMAIL, PHONE_DISPLAY, OFFICE_HOURS, telLink, whatsappLink } from '../config'
import { pageHref } from '../lib'
import Logo from './Logo'
import { FormButton } from './Forms'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="foot-cta">
          <div>
            <p className="eyebrow">QP / Let’s grow together</p>
            <h2 className="display-sm">Have a project, product, hiring need or partnership in mind?</h2>
          </div>
          <div className="hero-actions">
            <FormButton form="consultation">Book a Free Consultation</FormButton>
            <a className="btn btn-ghost" href={pageHref('partner')}>Become a QPod Partner</a>
          </div>
        </div>
        <div className="foot-grid">
          <div>
            <Logo />
            <p className="foot-tag">Software · AI Automation · IT Products · Staffing · Digital Marketing<br /><em>Good ideas deserve good engineering.</em></p>
          </div>
          <nav aria-label="Solutions">
            <h2>Solutions</h2>
            <ul>{VERTICALS.map((v) => <li key={v.id}><a href={pageHref(v.id)}>{v.title}</a></li>)}</ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              <li><a href={pageHref('about')}>About Us</a></li>
              <li><a href={pageHref('clients')}>Clients</a></li>
              <li><a href={pageHref('partner')}>Partner With Us</a></li>
              <li><a href={pageHref('staffing', 'enquiry')}>Vendor Collaboration</a></li>
              <li><a href={pageHref('careers')}>Careers</a></li>
              <li><a href={pageHref('contact')}>Contact Us</a></li>
            </ul>
          </nav>
          <div>
            <h2>Connect</h2>
            <ul>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li><a href={telLink}>{PHONE_DISPLAY}</a></li>
              <li><a href={whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp us ↗</a></li>
              <li className="foot-hours">{OFFICE_HOURS}</li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <p>© {new Date().getFullYear()} QuantumPod Technologies. All rights reserved.</p>
          <p><a href={pageHref('privacy')}>Privacy Policy</a> · <a href={pageHref('contact')}>Contact</a></p>
        </div>
      </div>
    </footer>
  )
}
