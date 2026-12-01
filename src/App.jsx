import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Features from './components/Features'
import Testimonial from './components/Testimonial'
import Payroll from './components/Payroll'
import Operations from './components/Operations'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'

import './App.css'

function App() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Features />
        <Testimonial />
        <Payroll />
        <Operations />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App  