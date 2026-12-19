import { CAPABILITIES } from '../data'
import Logo from './Logo'
import { CONTACT_EMAIL, PHONE_DISPLAY, telLink, whatsappLink } from '../config'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="foot-grid">
          <div>
            <Logo />
            <p className="foot-tag">Decode the tech future.<br /><em>Good ideas deserve good agents.</em></p>
          </div>
          <nav aria-label="Services">
            <h2>Services</h2>
            <ul>{CAPABILITIES.map((c) => <li key={c.n}><a href="#capabilities">{c.title}</a></li>)}</ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              <li><a href="#platform">Platform</a></li>
              <li><a href="#solutions">Ready-made agents</a></li>
              <li><a href="#clients">Who we serve</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#clients">Partner programme</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </nav>
          <div>
            <h2>Connect</h2>
            <ul>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li><a href={telLink}>Call {PHONE_DISPLAY}</a></li>
              <li><a href={whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp us ↗</a></li>
              <li><a href="#contact">Start a project ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <p>© {new Date().getFullYear()} QuantumPod Technologies. All rights reserved.</p>
          <p><a href="#top">Privacy Policy</a> · <a href="#top">Terms</a></p>
        </div>
      </div>
    </footer>
  )
}
