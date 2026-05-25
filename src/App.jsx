import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import WorkExperience from './components/WorkExperience'
import Organization from './components/Organization'
import Skills from './components/Skills'
import Certification from './components/Certification'
import Strengths from './components/Strengths'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <WorkExperience />
        <Organization />
        <Skills />
        <Certification />
        <Strengths />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
