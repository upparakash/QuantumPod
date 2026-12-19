import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import FloatingContact from './components/Contact'
import CallbackProvider from './components/Callback'
import { Platform, Capabilities, Why, Industries, Process, UseCases, Faq, Cta } from './components/Sections'
import { Integrations, Engagement, Roles, Security, Assessment, Solutions, Clients, Packages, Compare } from './components/MoreSections'

export default function App() {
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
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <CallbackProvider>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Platform />
        <Integrations />
        <Capabilities />
        <Solutions />
        <Clients />
        <Engagement />
        <Packages />
        <Why />
        <Compare />
        <Roles />
        <Industries />
        <Process />
        <Security />
        <UseCases />
        <Assessment />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <FloatingContact />
    </CallbackProvider>
  )
}
