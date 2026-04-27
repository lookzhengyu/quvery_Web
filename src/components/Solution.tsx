import { Play } from 'lucide-react'

export default function Solution() {
  return (
    <section id="solution" className="py-32 relative">
      <div className="glow-orb w-[600px] h-[600px] bg-brand-cyan/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-8">
          The clear path to <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-blue">faster service.</span>
        </h2>
        
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-16 leading-relaxed">
          QueueFlow replaces chaos with a single, synchronized web application. Your staff manages tables and calls numbers, while customers track their wait in real-time. No hardware required.
        </p>

        <div className="relative max-w-3xl mx-auto">
          {/* Main glowing connection center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent"></div>
          
          <div className="grid grid-cols-3 gap-4 sm:gap-8 items-center relative z-10">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-xl flex items-center justify-center">
                <div className="text-xs sm:text-sm font-bold text-zinc-300">Staff</div>
              </div>
              <span className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-widest">Web App</span>
            </div>

            <div className="flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center animate-pulse">
                <Play className="w-4 h-4 text-brand-cyan ml-0.5" />
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-xl flex items-center justify-center">
                <div className="text-xs sm:text-sm font-bold text-zinc-300">Customer</div>
              </div>
              <span className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-widest">Mobile Link</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
