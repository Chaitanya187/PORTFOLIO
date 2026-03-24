import { motion, useScroll, useSpring } from 'framer-motion'
import ClickSpark from './components/ClickSpark/ClickSpark'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Training from './components/Training/Training'
import Certifications from './components/Certifications/Certifications'
import Achievements from './components/Achievements/Achievements'
import Education from './components/Education/Education'
import Resume from './components/Resume/Resume'
import Footer from './components/Footer/Footer'
import { Noise } from './components/Animations/AnimationHooks'
import './components/Animations/Animations.css'

function SectionSeparator() {
  return <div className="section-separator" />
}

function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <ClickSpark sparkColor="#7c3aed" sparkSize={12} sparkRadius={20} sparkCount={10} duration={500}>
      <Noise opacity={0.025} />
      {/* Scroll Progress Bar */}
      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
      />
      <Navbar />
      <Hero />
      <SectionSeparator />
      <About />
      <SectionSeparator />
      <Skills />
      <SectionSeparator />
      <Projects />
      <SectionSeparator />
      <Training />
      <SectionSeparator />
      <Certifications />
      <SectionSeparator />
      <Achievements />
      <SectionSeparator />
      <Education />
      <SectionSeparator />
      <Resume />
      <SectionSeparator />
      <Footer />
    </ClickSpark>
  )
}

export default App
