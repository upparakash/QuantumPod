import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import FloatingContact from './components/Contact'
import { Platform, Capabilities, Why, Industries, Process, UseCases, Faq, Cta } from './components/Sections'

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
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Platform />
        <Capabilities />
        <Why />
        <Industries />
        <Process />
        <UseCases />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
