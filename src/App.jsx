import { MotionConfig } from 'framer-motion'
import About from './components/About'
import AchievementsAndCerts from './components/AchievementsAndCerts'
import BackgroundGlow from './components/BackgroundGlow'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-100">
        <BackgroundGlow />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <AchievementsAndCerts />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
