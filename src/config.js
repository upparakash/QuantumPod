// Replace these with your real details before going live.
export const CONTACT_EMAIL = 'hello@example.com'

// Phone in international format, digits only, with country code (no +, spaces or dashes).
// Example for India: '919876543210'
export const PHONE = '910000000000'
export const PHONE_DISPLAY = '+91 00000 00000'

export const WHATSAPP_MESSAGE = "Hi QuantumPod, I'd like to talk about building an AI agent / automation."

// Optional: free access key from https://web3forms.com to receive callback requests by email.
// Leave empty and callback requests are sent through WhatsApp instead.
export const WEB3FORMS_KEY = ''

export const telLink = `tel:+${PHONE}`
export const whatsappLink = `https://wa.me/${PHONE}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
