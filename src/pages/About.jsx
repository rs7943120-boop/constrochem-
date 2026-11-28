import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AboutHero from '../components/AboutHero'
import CompanyOverview from '../components/CompanyOverview'
import MissionVisionValues from '../components/MissionVisionValues'
import CompanyJourney from '../components/CompanyJourney'
import GlobalSourcing from '../components/GlobalSourcing'
import QualityAssurance from '../components/QualityAssurance'
import AboutCTA from '../components/AboutCTA'
import ContactForm from '../components/ContactForm'
function About() {
  return (
    <>
      <Navbar activeSection="about" />
      <main>
        <AboutHero />
        <CompanyOverview />
        <MissionVisionValues />
        <CompanyJourney />
        <GlobalSourcing />
        <QualityAssurance />
        <AboutCTA />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}

export default About

