// Generates one HTML entry per page (with its own SEO tags and structured data),
// plus sitemap.xml and robots.txt. Runs automatically before `npm run dev` and `npm run build`.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PAGES, SITE_URL, COMPANY, TAGLINE } from '../src/site.js'
import { VERTICALS, HOME_FAQ } from '../src/content.js'
import { SOFTWARE_FAQ } from '../src/ai.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const template = readFileSync(join(root, 'scripts/template.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const org = { '@type': 'Organization', '@id': `${SITE_URL}#org`, name: COMPANY, alternateName: 'QPod Technologies', url: SITE_URL, logo: `${SITE_URL}favicon.svg`, slogan: TAGLINE }
const faq = (items) => ({ '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })
const service = (v) => ({
  '@type': 'Service', name: v.title, serviceType: v.title, description: v.text,
  provider: { '@id': `${SITE_URL}#org` }, areaServed: 'IN',
  hasOfferCatalog: { '@type': 'OfferCatalog', name: v.title, itemListElement: v.services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s } })) },
})

for (const page of PAGES) {
  const url = SITE_URL + page.slug
  const graph = [org]
  if (page.id === 'home') {
    graph.push({ '@type': 'WebSite', url: SITE_URL, name: COMPANY, publisher: { '@id': `${SITE_URL}#org` } }, ...VERTICALS.map(service), faq(HOME_FAQ))
  } else {
    graph.push({ '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: page.nav || page.title.split(' | ')[0], item: url },
    ] })
    const v = VERTICALS.find((x) => x.id === page.id)
    if (v) graph.push(service(v))
    if (page.id === 'software') graph.push(faq(SOFTWARE_FAQ))
  }
  const jsonld = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`

  const html = template
    .replaceAll('{{TITLE}}', esc(page.title))
    .replaceAll('{{DESCRIPTION}}', esc(page.description))
    .replaceAll('{{URL}}', url)
    .replaceAll('{{SITE}}', SITE_URL)
    .replaceAll('{{PAGE}}', page.id)
    .replace('{{JSONLD}}', jsonld)

  const dir = join(root, page.slug)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
}

const today = new Date().toISOString().slice(0, 10)
writeFileSync(join(root, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${SITE_URL}${p.slug}</loc><lastmod>${today}</lastmod><priority>${p.id === 'home' ? '1.0' : p.id === 'privacy' ? '0.3' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`)
writeFileSync(join(root, 'public/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`)

console.log(`Generated ${PAGES.length} pages, sitemap.xml and robots.txt`)
