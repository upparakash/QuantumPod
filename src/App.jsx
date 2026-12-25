import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingContact from './components/Contact'
import FormProvider from './components/Forms'
import Home from './pages/Home'
import Software from './pages/Software'
import Products from './pages/Products'
import Staffing from './pages/Staffing'
import Marketing from './pages/Marketing'
import { About, Clients, Partner, Contact, Careers, Privacy } from './pages/Other'

const PAGE_COMPONENTS = { home: Home, about: About, software: Software, products: Products, staffing: Staffing, marketing: Marketing, clients: Clients, partner: Partner, contact: Contact, careers: Careers, privacy: Privacy }

export default function App({ page }) {
  const Page = PAGE_COMPONENTS[page] || Home

  // Reveal-on-scroll for elements with .reveal
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      }),
      { threshold: 0.1 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [page])

  return (
    <FormProvider>
      <a href="#main" className="skip">Skip to content</a>
      <Header page={page} />
      <main id="main">
        <Page />
      </main>
      <Footer />
      <FloatingContact />
    </FormProvider>
  )
}
