import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { CAPABILITIES, SOLUTIONS, FAQ } from './src/data.js'

const SITE = 'https://www.mherno.org/'

// Builds the JSON-LD structured data from src/data.js so it always matches the page.
function jsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${SITE}#org`, name: 'QuantumPod Technologies', url: SITE, logo: `${SITE}favicon.svg`, slogan: 'Decode the tech future' },
      { '@type': 'WebSite', url: SITE, name: 'QuantumPod', publisher: { '@id': `${SITE}#org` } },
      {
        '@type': 'Service',
        serviceType: 'AI agent development and automation',
        provider: { '@id': `${SITE}#org` },
        areaServed: 'Worldwide',
        audience: { '@type': 'BusinessAudience', audienceType: 'Startups, small and medium businesses, enterprises, agencies, education and public sector' },
        description: 'Design, build, deploy and operate AI agents and automations with durable state, global deployment, and cost and performance controls.',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'AI agent services and solutions',
          itemListElement: [...CAPABILITIES, ...SOLUTIONS.filter((s) => s.cat !== 'Custom')].map((x) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: x.title, description: x.text },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }
  return {
    name: 'json-ld',
    transformIndexHtml: (html) =>
      html.replace('<!--JSONLD-->', `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`),
  }
}

// GitHub Pages serves this project at /QuantumPod/.
// If you move to a custom domain, set BASE_PATH=/ (or change the default below).
export default defineConfig({
  base: process.env.BASE_PATH ?? '/QuantumPod/',
  plugins: [react(), jsonLd()],
})
