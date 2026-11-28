import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Expertise from '../components/Expertise'
import Products from '../components/Products'
import Industries from '../components/Industries'
import WhyChooseUs from '../components/contact'
import WhatWeDo from '../components/WhatWeDo'
import OurStrength from '../components/OurStrength'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
          <WhyChooseUs />
        <WhatWeDo />
        <Products />
        <Industries />
        <OurStrength />
        <Expertise />

      
        <section id="about" className="sr-only" aria-label="About Constrochem" />
        <section id="sustainability" className="sr-only" aria-label="Sustainability" />
        <section id="contact" className="sr-only" aria-label="Contact Us" />
      </main>
      <Footer />
    </>
  )
}

export default Home

