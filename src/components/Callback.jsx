import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { CAPABILITIES, ENGAGEMENT, SOLUTIONS, PACKAGES, CLIENT_TYPES } from '../data'
import { PHONE, WEB3FORMS_KEY } from '../config'

const Ctx = createContext(() => {})
export const useCallbackRequest = () => useContext(Ctx)

export const SERVICE_OPTIONS = [
  ...CAPABILITIES.map((c) => c.title),
  ...ENGAGEMENT.map((e) => e.title),
  ...SOLUTIONS.filter((s) => s.cat !== 'Custom').map((s) => s.title),
  ...PACKAGES.map((p) => `${p.name} package`),
  ...CLIENT_TYPES.filter((c) => c.title.startsWith('Agencies')).map(() => 'Partner / white-label programme'),
  'Free AI automation assessment',
  'Not sure yet',
]

const TIMES = ['As soon as possible', 'Morning (9am – 12pm)', 'Afternoon (12pm – 4pm)', 'Evening (4pm – 7pm)']

export function CallbackButton({ service, className = 'btn btn-ghost', children = 'Request a callback', ...rest }) {
  const open = useCallbackRequest()
  return <button type="button" className={className} onClick={() => open(service)} {...rest}>{children}</button>
}

export default function CallbackProvider({ children }) {
  const ref = useRef(null)
  const [service, setService] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const open = (s = '') => {
    setService(SERVICE_OPTIONS.includes(s) ? s : 'Not sure yet')
    setStatus('idle')
    ref.current?.showModal()
  }
  const close = () => ref.current?.close()

  // Close when clicking the backdrop
  useEffect(() => {
    const d = ref.current
    const onClick = (e) => { if (e.target === d) d.close() }
    d?.addEventListener('click', onClick)
    return () => d?.removeEventListener('click', onClick)
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setStatus('sending')

    if (WEB3FORMS_KEY) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: `Callback request: ${data.service}`, from_name: 'QuantumPod website', ...data }),
        })
        const json = await res.json()
        setStatus(json.success ? 'sent' : 'error')
      } catch {
        setStatus('error')
      }
      return
    }

    // No form service configured: send the request through WhatsApp instead.
    const text = [
      '*Callback request*',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.email && `Email: ${data.email}`,
      data.company && `Company: ${data.company}`,
      `Service: ${data.service}`,
      `Best time: ${data.time}`,
      data.message && `Details: ${data.message}`,
    ].filter(Boolean).join('\n')
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setStatus('sent')
  }

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog ref={ref} className="cb" aria-labelledby="cb-title">
        <button className="cb-x" onClick={close} aria-label="Close">×</button>
        {status === 'sent' ? (
          <div className="cb-done">
            <p className="eyebrow">QP / Callback</p>
            <h2 id="cb-title" className="display-sm">Thanks, <em>we'll call you soon.</em></h2>
            <p className="muted">
              {WEB3FORMS_KEY ? 'Your request reached our team. Expect a call within one business day.' : 'Send the WhatsApp message that just opened and our team will call you back within one business day.'}
            </p>
            <button className="btn btn-accent" onClick={close}>Done</button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <p className="eyebrow">QP / Callback</p>
            <h2 id="cb-title" className="display-sm">Request a <em>callback</em></h2>
            <p className="muted cb-sub">Leave your number and an AI specialist will call you back, usually within one business day.</p>
            <div className="cb-grid">
              <label>Full name *<input name="name" required autoComplete="name" /></label>
              <label>Phone *<input name="phone" type="tel" required autoComplete="tel" pattern="[+0-9 ()-]{7,20}" placeholder="+91 98765 43210" /></label>
              <label>Email<input name="email" type="email" autoComplete="email" /></label>
              <label>Company<input name="company" autoComplete="organization" /></label>
              <label>Service *
                <select name="service" value={service} onChange={(e) => setService(e.target.value)} required>
                  {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label>Best time to call
                <select name="time" defaultValue={TIMES[0]}>{TIMES.map((t) => <option key={t}>{t}</option>)}</select>
              </label>
              <label className="full">What should we know? <textarea name="message" rows="3" placeholder="The workflow you want to automate, tools you use, timeline…" /></label>
            </div>
            {status === 'error' && <p className="cb-err" role="alert">Something went wrong. Please try again, or call or WhatsApp us directly.</p>}
            <button className="btn btn-accent cb-send" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Request my callback'}
            </button>
          </form>
        )}
      </dialog>
    </Ctx.Provider>
  )
}
