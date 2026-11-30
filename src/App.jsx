import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Facts from './components/Facts.jsx'
import Intro from './components/Intro.jsx'
import Ledger from './components/Ledger.jsx'
import Doors from './components/Doors.jsx'
import Situations from './components/Situations.jsx'
import Process from './components/Process.jsx'
import Chapter from './components/Chapter.jsx'
import Pledge from './components/Pledge.jsx'
import Faq from './components/Faq.jsx'
import Offer from './components/Offer.jsx'
import Footer from './components/Footer.jsx'
import useReveal from './hooks/useReveal.js'

export default function App() {
  // Shared so the services and situations sections can pre-fill the offer form.
  const [mode, setMode] = useState('sell')
  const [situation, setSituation] = useState('')

  useReveal()

  const pickSituation = (name) => {
    setMode('sell')
    setSituation(name)
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Facts />
        <Intro />
        <Ledger />
        <Doors onChooseMode={setMode} />
        <Situations onPick={pickSituation} />
        <Process />
        <Chapter />
        <Pledge />
        <Faq />
        <Offer mode={mode} setMode={setMode} situation={situation} setSituation={setSituation} />
      </main>
      <Footer />
    </>
  )
}
