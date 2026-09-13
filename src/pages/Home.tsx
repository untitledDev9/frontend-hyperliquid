import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import IntroSplash from '../components/IntroSplash'
import ConnectShowcase from '../sections/ConnectShowcase'
import MarketPulse from '../sections/MarketPulse'
import Features from '../sections/Features'
import HowItWorks from '../sections/HowItWorks'
import Networks from '../sections/Networks'
import CTA from '../sections/CTA'
import Footer from '../components/Footer'

function Home() {
  return (
    <div className="min-h-screen bg-neutral-950">
      <IntroSplash />
      <Navbar />
      <Hero />
      <ConnectShowcase />
      <MarketPulse />
      <Features />
      <HowItWorks />
      <Networks />
      <CTA />
      <Footer />
      {/* mmm */}
    </div>
  )
  
}

export default Home
