import Navbar from './components/Navbar.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'
import Education from './sections/Education.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <WhatsAppButton />
    </>
  )
}
