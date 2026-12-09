import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Hero } from './sections/Hero'
import { AboutAndMetrics } from './sections/AboutAndMetrics'
import { Skills } from './sections/Skills'
import { Experience } from './sections/Experience'
import { Projects } from './sections/Projects'
import { EducationAwards } from './sections/EducationAwards'
import { Contact } from './sections/Contact'

function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme')
    return saved ? saved === 'dark' : true
  })

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div id="top" className="min-h-screen">
      <Navbar dark={dark} onToggleTheme={() => setDark((current) => !current)} />
      <main>
        <Hero />
        <AboutAndMetrics />
        <Skills />
        <Experience />
        <Projects />
        <EducationAwards />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
