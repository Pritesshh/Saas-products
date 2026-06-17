import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SocialProof from './components/SocialProof'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Features from './components/Features'
import Comparison from './components/Comparison'
import HowItWorks from './components/HowItWorks'
import WhyChooseUs from './components/WhyChooseUs'
import Preview from './components/Preview'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import WaitlistForm from './components/WaitlistForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Problem />
        <Solution />
        <Features />
        <Comparison />
        <HowItWorks />
        <WhyChooseUs />
        <Preview />
        <Pricing />
        <FAQ />
        <FinalCTA />
        <WaitlistForm />
      </main>
      <Footer />
    </div>
  )
}
