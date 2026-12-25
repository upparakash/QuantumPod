// Replace these with your real details before going live.
export const CONTACT_EMAIL = 'quantumpodtech@gmail.com'

// Phone in international format, digits only, with country code (no +, spaces or dashes).
// Example for India: '919876543210'
export const PHONE = '919492606262'
export const PHONE_DISPLAY = '+91 94926 06262'
export const OFFICE_HOURS = 'Mon – Sat, 9:30 am – 6:30 pm IST'

export const WHATSAPP_MESSAGE = "Hi QPod Technologies, I'd like to know more about your services."

// Lead backend: the Web App URL of the Google Apps Script in backend/google-apps-script.gs.
// It emails each lead to you, stores it in a Google Sheet (one tab per category),
// and sends the visitor an acknowledgement email. See backend/README.md.
// While this is empty, forms fall back to sending the details through WhatsApp.
export const LEADS_ENDPOINT = ''

// Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'. Leave empty to disable.
export const GA_ID = ''

export const telLink = `tel:+${PHONE}`
export const whatsappLink = `https://wa.me/${PHONE}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
