import { PAGES } from './site'
import { GA_ID, LEADS_ENDPOINT, PHONE } from './config'

const BASE = import.meta.env.BASE_URL

/** Link to a page by id, optionally to a section on it. */
export function pageHref(id, hash = '') {
  const page = PAGES.find((p) => p.id === id)
  return BASE + (page ? page.slug : '') + (hash ? `#${hash}` : '')
}

/* ---------- Analytics ---------- */
export function initAnalytics() {
  if (!GA_ID) return
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
}

export function track(event, params = {}) {
  if (window.gtag) window.gtag('event', event, params)
}

/* ---------- Leads ---------- */
const MAX_FILE = 5 * 1024 * 1024

export function readFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.size) return resolve(null)
    if (file.size > MAX_FILE) return reject(new Error('The file is larger than 5 MB. Please upload a smaller file.'))
    const r = new FileReader()
    r.onload = () => resolve({ name: file.name, type: file.type, data: String(r.result).split(',')[1] })
    r.onerror = () => reject(new Error('Could not read the file.'))
    r.readAsDataURL(file)
  })
}

/**
 * Sends a lead. Returns 'sent' (stored and emailed) or 'whatsapp' (fallback opened).
 * Throws on failure.
 */
export async function submitLead({ form, category, values, file }) {
  const payload = {
    category,
    form,
    submittedAt: new Date().toISOString(),
    page: window.location.href,
    ...values,
  }

  track('generate_lead', { lead_category: category, form_name: form })

  if (LEADS_ENDPOINT) {
    // text/plain avoids a CORS preflight, which Google Apps Script does not answer.
    const res = await fetch(LEADS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...payload, file }),
    })
    const json = await res.json().catch(() => ({}))
    if (!res.ok || !json.ok) throw new Error(json.error || 'Submission failed')
    return 'sent'
  }

  // Fallback while no backend is configured: send the details over WhatsApp.
  const lines = [`*${form}*`, `Category: ${category}`]
  for (const [k, v] of Object.entries(values)) {
    if (v) lines.push(`${k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())}: ${v}`)
  }
  if (file) lines.push(`(Attachment "${file.name}" will be shared separately)`)
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
  return 'whatsapp'
}
