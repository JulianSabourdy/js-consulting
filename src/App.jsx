import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Offers from './components/Offers.jsx'
import IaSection from './components/IaSection.jsx'
import Journey from './components/Journey.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Offers />
        <IaSection />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
