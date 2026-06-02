import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Companies from './components/Companies'
import Courses from './components/Courses'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <Companies />
      <Courses />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}
