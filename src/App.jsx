import { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import Contact from './pages/Contact.jsx'
import IndustriesPage, { IndustryDetail } from './pages/IndustriesPage.jsx'
import SustainabilityPage from './pages/SustainabilityPage.jsx'

function App() {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const handleNavigation = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handleNavigation)
    return () => window.removeEventListener('popstate', handleNavigation)
  }, [])

  useEffect(() => {
    const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
    const prefixLinks = () => {
      document.querySelectorAll('a[href^="/"]').forEach((anchor) => {
        const href = anchor.getAttribute('href')
        if (href && !href.startsWith(`${basePath}/`) && href !== basePath) {
          anchor.setAttribute('href', `${basePath}${href}`)
        }
      })
    }

    prefixLinks()
    const observer = new MutationObserver(prefixLinks)
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['href'],
    })
    return () => observer.disconnect()
  }, [])

  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
  const appPath = pathname.startsWith(basePath) ? pathname.slice(basePath.length) : pathname
  const route = appPath.replace(/\/$/, '')

  useEffect(() => {
    const metadata = {
      '/': ['Chemical Importer & Supplier in India | Constrochem', 'Constrochem Resource Pvt. Ltd. sources, imports and supplies speciality and commodity chemicals to businesses across India.'],
      '/about': ['About Constrochem | Chemical Sourcing & Distribution', 'Learn about Constrochem Resource Pvt. Ltd., a chemical sourcing, importing and distribution company serving businesses across India.'],
      '/products': ['Speciality & Commodity Chemicals | Constrochem', 'Explore Constrochem’s chemical portfolio and enquire about product specifications, availability, bulk supply and distribution.'],
      '/industries': ['Industrial Chemical Supplier in India | Constrochem', 'Chemical sourcing and supply for industrial and commercial applications across India, subject to product suitability and availability.'],
      '/contact': ['Chemical Supply Enquiries | Contact Constrochem', 'Contact Constrochem Resource Pvt. Ltd. about chemical sourcing, imports, product availability and supply requirements.'],
      '/sustainability': ['Responsible Chemical Sourcing | Constrochem', 'Read about Constrochem’s approach to considered sourcing, procurement and supply coordination.'],
    }
    const [title, description] = metadata[route || '/'] || metadata['/industries']
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [route])

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return

    const targetId = decodeURIComponent(hash)
    const retryDelays = [0, 100, 300]
    const timers = retryDelays.map((delay) => window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ block: 'start' })
    }, delay))

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [pathname, route])
  if (route === '/about') return <About />
  if (route === '/products') return <ProductsPage />
  if (route === '/contact') return <Contact />
  if (route === '/sustainability') return <SustainabilityPage />
  const industryMatch = route.match(/^\/industries\/([^/]+)$/)
  if (industryMatch) return <IndustryDetail slug={industryMatch[1]} />
  if (route === '/industries') return <IndustriesPage />
  return <Home />
}

export default App

