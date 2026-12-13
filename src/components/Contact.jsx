import { telLink, whatsappLink } from '../config'

export function PhoneIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  )
}

export function WhatsAppIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.89.9-3-.2-.31a8.2 8.2 0 1 1 6.85 3.75Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.96-.15.17-.29.19-.54.06-.24-.12-1.04-.38-1.98-1.22a7.4 7.4 0 0 1-1.37-1.7c-.14-.25 0-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.07-.13-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31c-.22.25-.86.85-.86 2.06 0 1.22.88 2.39 1 2.55.13.17 1.74 2.66 4.22 3.73.59.25 1.05.4 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.46-.6 1.66-1.18.21-.57.21-1.07.15-1.17-.06-.1-.23-.17-.47-.29Z" />
    </svg>
  )
}

/* Buttons used inline (CTA section) */
export function ContactButtons() {
  return (
    <>
      <a className="btn btn-call" href={telLink}><PhoneIcon /> Call us</a>
      <a className="btn btn-wa" href={whatsappLink} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp</a>
    </>
  )
}

/* Floating buttons, always visible in the bottom-right corner */
export default function FloatingContact() {
  return (
    <div className="fab" aria-label="Quick contact">
      <a href={telLink} className="fab-btn fab-call" aria-label="Call us">
        <PhoneIcon size={24} /><span className="fab-tip">Call us</span>
      </a>
      <a href={whatsappLink} className="fab-btn fab-wa" target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp">
        <WhatsAppIcon size={28} /><span className="fab-tip">Chat on WhatsApp</span>
      </a>
    </div>
  )
}
