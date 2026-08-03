import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { IndustryProjects } from './components/IndustryProjects'
import { EngineeringProjects } from './components/EngineeringProjects'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Education } from './components/Education'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Experience />
        <IndustryProjects />
        <EngineeringProjects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
