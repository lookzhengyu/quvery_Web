import Navbar from './components/Navbar'
import Hero from './components/Hero'
import UseCases from './components/UseCases'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Features from './components/Features'
import Benefits from './components/Benefits'
import HowItWorks from './components/HowItWorks'
import Comparison from './components/Comparison'
import Pricing from './components/Pricing'
import WhyChoose from './components/WhyChoose'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-brand-purple/30 selection:text-white relative">
      
      {/* Global Background Grid */}
      <div className="fixed inset-0 bg-grid-pattern opacity-[0.4] pointer-events-none z-0"></div>

      {/* Global Background Flow Lines */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex justify-center">
        {/* Left Line */}
        <div className="flow-line-container -ml-[600px] hidden lg:block">
          <div className="flow-dot" style={{ animationDelay: '0s' }}></div>
          <div className="flow-dot" style={{ animationDelay: '4s' }}></div>
        </div>
        {/* Right Line */}
        <div className="flow-line-container ml-[600px] hidden lg:block">
          <div className="flow-dot" style={{ animationDelay: '2s' }}></div>
          <div className="flow-dot" style={{ animationDelay: '6s' }}></div>
        </div>
        {/* Mobile Center Line */}
        <div className="flow-line-container block lg:hidden ml-4">
          <div className="flow-dot" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>

      <Navbar />
      
      <main className="relative z-10 flex flex-col">
        <Hero />
        <UseCases />
        <Problem />
        <Solution />
        <Features />
        <HowItWorks />
        <Benefits />
        <Comparison />
        <Pricing />
        <WhyChoose />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
