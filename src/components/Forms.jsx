import { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import { FORMS } from '../forms'
import { LEADS_ENDPOINT } from '../config'
import { pageHref, readFile, submitLead } from '../lib'

/* ---------- One field ---------- */
function Field({ f, preset }) {
  const id = useId()
  const def = preset?.[f.n]
  const cls = `lf-field ${f.f || ['textarea', 'checks', 'file'].includes(f.t) ? 'full' : ''}`
  const label = <>{f.l}{f.r && <span className="req" aria-hidden="true"> *</span>}</>

  if (f.t === 'radio' || f.t === 'checks') {
    return (
      <fieldset className={cls}>
        <legend>{label}</legend>
        <div className="lf-opts">
          {f.o.map((o, i) => (
            <label key={o} className="lf-opt">
              <input type={f.t === 'radio' ? 'radio' : 'checkbox'} name={f.n} value={o}
                defaultChecked={def === o} required={f.r && f.t === 'radio' && i === 0} />
              <span>{o}</span>
            </label>
          ))}
        </div>
      </fieldset>
    )
  }

  let input
  if (f.t === 'select') {
    input = (
      <select id={id} name={f.n} required={f.r} defaultValue={def && f.o.includes(def) ? def : ''}>
        <option value="" disabled>Select…</option>
        {f.o.map((o) => <option key={o}>{o}</option>)}
      </select>
    )
  } else if (f.t === 'textarea') {
    input = <textarea id={id} name={f.n} rows="3" required={f.r} placeholder={f.ph} defaultValue={def} />
  } else if (f.t === 'file') {
    input = <input id={id} name={f.n} type="file" accept={f.accept} required={f.r} />
  } else {
    const extra = f.t === 'tel' ? { pattern: '[+0-9 ()-]{7,20}', autoComplete: 'tel' }
      : f.t === 'email' ? { autoComplete: 'email' }
      : f.t === 'number' ? { min: 1 } : {}
    input = <input id={id} name={f.n} type={f.t} required={f.r} placeholder={f.ph} defaultValue={def} {...extra} />
  }

  return (
    <div className={cls}>
      <label htmlFor={id}>{label}</label>
      {input}
      {f.t === 'file' && <small>PDF, Word, PowerPoint, Excel or image, up to 5 MB.</small>}
    </div>
  )
}

/* ---------- A complete lead form ---------- */
export function LeadForm({ formId, preset, showHead = true, onClose }) {
  const form = FORMS[formId]
  const [status, setStatus] = useState('idle') // idle | sending | sent | whatsapp | error
  const [error, setError] = useState('')
  const started = useRef(Date.now())

  const submit = async (e) => {
    e.preventDefault()
    const el = e.currentTarget
    const fd = new FormData(el)

    // Spam protection: hidden honeypot field and a minimum fill time.
    if (fd.get('company_website') || Date.now() - started.current < 3000) {
      setStatus('sent')
      return
    }

    const values = {}
    let file = null
    try {
      for (const f of form.fields) {
        if (f.t === 'file') file = await readFile(fd.get(f.n))
        else if (f.t === 'checks') values[f.n] = fd.getAll(f.n).join(', ')
        else values[f.n] = String(fd.get(f.n) ?? '').trim()
      }
      if (form.fields.some((f) => f.t === 'checks' && f.r && !values[f.n])) {
        throw new Error('Please choose at least one option for every required question.')
      }
      setStatus('sending')
      setError('')
      const result = await submitLead({ form: form.title, category: form.category(values), values, file })
      setStatus(result)
      el.reset()
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  if (status === 'sent' || status === 'whatsapp') {
    return (
      <div className="lf-done" role="status">
        <span className="lf-tick" aria-hidden="true">✓</span>
        <h3>Thank you, we have your details.</h3>
        <p>
          {status === 'sent'
            ? 'Our team will contact you within one business day. A confirmation has been sent to your email.'
            : 'Please press send in the WhatsApp message that just opened. Our team will contact you within one business day.'}
        </p>
        {onClose
          ? <button type="button" className="btn btn-accent" onClick={onClose}>Done</button>
          : <button type="button" className="btn btn-ghost" onClick={() => { started.current = Date.now(); setStatus('idle') }}>Submit another</button>}
      </div>
    )
  }

  return (
    <form className="lf" onSubmit={submit} noValidate={false}>
      {showHead && (
        <div className="lf-head">
          <h3>{form.title}</h3>
          <p>{form.intro}</p>
        </div>
      )}
      <div className="lf-grid">
        {form.fields.map((f) => <Field key={f.n} f={f} preset={preset} />)}
      </div>
      {/* Honeypot: hidden from people, bots fill it in */}
      <div className="lf-hp" aria-hidden="true">
        <label>Company website<input name="company_website" tabIndex="-1" autoComplete="off" /></label>
      </div>
      <label className="lf-consent">
        <input type="checkbox" required />
        <span>I agree to be contacted by QPod Technologies about this enquiry and accept the <a href={pageHref('privacy')} target="_blank" rel="noopener">Privacy Policy</a>.</span>
      </label>
      {status === 'error' && <p className="lf-err" role="alert">{error || 'Something went wrong. Please try again, or call or WhatsApp us.'}</p>}
      <button className="btn btn-accent lf-send" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : form.submit}
      </button>
      {!LEADS_ENDPOINT && <p className="lf-note">Your details will open in WhatsApp so you can send them to us.</p>}
    </form>
  )
}

/* ---------- Tabbed forms, e.g. "Companies" / "Vendors" ---------- */
export function FormTabs({ tabs, id }) {
  const [active, setActive] = useState(0)
  return (
    <div className="ftabs" id={id}>
      <div className="ftabs-bar" role="tablist">
        {tabs.map((t, i) => (
          <button key={t.label} role="tab" type="button" aria-selected={i === active}
            className={i === active ? 'on' : ''} onClick={() => setActive(i)}>
            <strong>{t.label}</strong>{t.sub && <span>{t.sub}</span>}
          </button>
        ))}
      </div>
      <div className="ftabs-panel" role="tabpanel">
        <LeadForm key={active} formId={tabs[active].form} preset={tabs[active].preset} />
      </div>
    </div>
  )
}

/* ---------- Pop-up forms opened from any button ---------- */
const Ctx = createContext(() => {})
export const useOpenForm = () => useContext(Ctx)

export function FormButton({ form = 'consultation', preset, className = 'btn btn-accent', children, ...rest }) {
  const open = useOpenForm()
  return (
    <button type="button" className={className} onClick={() => open(form, preset)} {...rest}>
      {children || FORMS[form].submit}
    </button>
  )
}

export default function FormProvider({ children }) {
  const ref = useRef(null)
  const [state, setState] = useState({ form: 'consultation', preset: null, n: 0 })

  const open = (form, preset = null) => {
    setState((s) => ({ form, preset, n: s.n + 1 }))
    ref.current?.showModal()
  }
  const close = () => ref.current?.close()

  useEffect(() => {
    const d = ref.current
    const onClick = (e) => { if (e.target === d) d.close() }
    d?.addEventListener('click', onClick)
    return () => d?.removeEventListener('click', onClick)
  }, [])

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog ref={ref} className="cb" aria-label={FORMS[state.form].title}>
        <button className="cb-x" onClick={close} aria-label="Close">×</button>
        <LeadForm key={state.n} formId={state.form} preset={state.preset} onClose={close} />
      </dialog>
    </Ctx.Provider>
  )
}
