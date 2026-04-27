import { ChevronRight, Play } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center pt-32 pb-24 overflow-hidden selection:bg-brand-purple/30">
      {/* Cinematic Lighting */}
      <div className="glow-orb w-[800px] h-[600px] bg-brand-purple/20 top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="glow-orb w-[600px] h-[600px] bg-brand-blue/20 top-[30%] right-0 translate-x-1/3"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-3 px-1 py-1 pr-4 rounded-full bg-zinc-900/80 border border-zinc-800 shadow-lg backdrop-blur-md mb-8 hover:bg-zinc-800 transition-colors cursor-pointer group">
          <span className="px-2.5 py-1 rounded-full bg-brand-purple text-white text-[10px] font-bold tracking-widest uppercase shadow-[0_0_10px_rgba(168,85,247,0.5)]">New</span>
          <span className="text-xs font-medium text-zinc-300">QueueFlow is now available in Malaysia</span>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-500 group-hover:translate-x-0.5 transition-transform" />
        </div>

        {/* Massive Cinematic Typography */}
        <h1 className="text-5xl sm:text-7xl lg:text-[6rem] font-bold tracking-tighter leading-[1.05] mb-8 max-w-5xl relative">
          <span className="text-white drop-shadow-md">No machine.</span>
          <br className="hidden sm:block" />
          <span className="text-white drop-shadow-md"> No mess.</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-violet via-brand-purple to-brand-blue">
            Smarter queue management.
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
          Manage waiting customers, table status, and service flow perfectly from any phone, tablet, or laptop. Focus on your food, not the queue.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20 lg:mb-32 w-full">
          <a href="#contact" className="btn-primary w-full sm:w-auto group">
            Start for free
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#demo" className="btn-secondary w-full sm:w-auto">
            <Play className="w-4 h-4 mr-1 text-zinc-400" />
            Watch demo
          </a>
        </div>

        {/* Multi-Device Mockup Composition */}
        <div className="relative w-full max-w-6xl mx-auto perspective-[2000px]">
          
          {/* Base Glow */}
          <div className="absolute inset-0 top-[20%] bg-gradient-to-t from-brand-purple/20 to-brand-blue/10 blur-[120px] -z-10 rounded-full"></div>
          
          {/* Desktop/Tablet Mockup (Background, slight tilt) */}
          <div className="relative rounded-2xl overflow-hidden glass-panel-heavy border border-zinc-700/50 shadow-[0_20px_100px_rgba(0,0,0,0.8)] z-10 w-full lg:w-[90%] mx-auto aspect-[16/10] sm:aspect-[16/9] flex flex-col transform rotate-x-[2deg] scale-[0.98] lg:hover:rotate-x-[0deg] lg:hover:scale-[1] transition-transform duration-700 ease-out">
            
            <div className="h-10 bg-zinc-900/80 border-b border-zinc-800/80 flex items-center px-4 justify-between shrink-0">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
              </div>
              <div className="px-24 py-1 rounded-md bg-zinc-950/50 border border-zinc-800 text-[10px] text-zinc-500 font-medium hidden sm:block">
                queueflow.app/merchant
              </div>
              <div className="w-16"></div>
            </div>

            <div className="flex-1 bg-[#09090b] p-4 sm:p-6 lg:p-8 flex flex-col gap-6 overflow-hidden relative">
              {/* Desktop UI Fake Data */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center">
                    <span className="text-zinc-400 font-bold text-xs">QF</span>
                  </div>
                  <span className="text-sm font-semibold text-zinc-200">The Grand Table</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                <div className="md:col-span-1 flex flex-col gap-4">
                  <span className="text-xs font-semibold text-zinc-500 uppercase">Waiting (12)</span>
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-semibold text-zinc-200">Walk-in #002</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-blue/10 text-brand-blue font-medium">10m</span>
                    </div>
                    <div className="text-xs text-zinc-500">Party of 2</div>
                  </div>
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 opacity-50">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-semibold text-zinc-200">John D.</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 font-medium">Wait</span>
                    </div>
                    <div className="text-xs text-zinc-500">Party of 4</div>
                  </div>
                </div>
                <div className="md:col-span-2 flex flex-col gap-4 hidden sm:flex">
                  <span className="text-xs font-semibold text-zinc-500 uppercase">Tables</span>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 aspect-video flex flex-col justify-between">
                      <span className="text-sm font-bold text-emerald-400">T-01</span>
                      <span className="text-[10px] px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold self-start">OPEN</span>
                    </div>
                    <div className="p-4 rounded-xl bg-brand-purple/5 border border-brand-purple/20 aspect-video flex flex-col justify-between">
                      <span className="text-sm font-bold text-brand-violet">T-02</span>
                      <span className="text-[10px] px-2 py-1 rounded bg-brand-purple/20 text-brand-violet font-bold self-start">USED</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping Mobile Phone Mockup */}
          <div className="absolute -bottom-10 sm:-bottom-20 right-4 sm:right-12 lg:right-24 z-30 w-32 sm:w-48 lg:w-64 animate-float">
            <div className="relative rounded-[24px] sm:rounded-[36px] bg-black border-4 border-zinc-800 p-2 shadow-[0_30px_60px_rgba(0,0,0,0.9)] overflow-hidden aspect-[9/19]">
              {/* Fake Phone Notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1/3 h-4 bg-zinc-800 rounded-b-xl z-20"></div>
              
              <div className="bg-[#0a0b14] w-full h-full rounded-[16px] sm:rounded-[24px] flex flex-col relative overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-3 sm:px-4 pt-4 sm:pt-6 pb-2">
                  <div className="flex items-center text-zinc-400 gap-1">
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 rotate-180" />
                    <span className="text-[8px] sm:text-xs">Leave Queue</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-brand-purple rounded-md px-1.5 sm:px-2 py-0.5 sm:py-1">
                    <div className="w-3 h-3 sm:w-4 sm:h-4 rounded bg-white/20 flex items-center justify-center">
                      <span className="text-white text-[6px] sm:text-[8px] font-bold">QF</span>
                    </div>
                    <span className="text-white text-[8px] sm:text-xs font-semibold">The Grand Table</span>
                  </div>
                </div>

                <div className="px-3 sm:px-4 flex-1 flex flex-col gap-2 sm:gap-4 overflow-y-auto pb-4 custom-scrollbar">
                  
                  {/* Card 1: Assigned Table */}
                  <div className="bg-[#0f1225] border border-[#1e2448] rounded-xl sm:rounded-2xl p-3 sm:p-5 flex flex-col items-center text-center shadow-[inset_0_0_20px_rgba(59,130,246,0.05)]">
                    <span className="text-[#64748b] text-[6px] sm:text-[10px] font-bold tracking-widest uppercase mb-1 sm:mb-2">Assigned Table</span>
                    <span className="text-[#475569] text-[6px] sm:text-[10px] uppercase tracking-widest mb-1 sm:mb-2">Table Number</span>
                    <div className="text-3xl sm:text-5xl font-bold text-white mb-2 sm:mb-4 tracking-wider">T - 16</div>
                    <p className="text-zinc-400 text-[8px] sm:text-xs leading-snug">Go straight to this table reference and tap "I'm Here" when you arrive.</p>
                  </div>

                  {/* Card 2: Ready Alert */}
                  <div className="bg-[#1a140d] border border-[#3b2a14] rounded-xl sm:rounded-2xl p-3 sm:p-5 flex flex-col items-center text-center shadow-[inset_0_0_20px_rgba(245,158,11,0.05)]">
                    <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-[#d97706]/20 flex items-center justify-center mb-2 sm:mb-3">
                      <svg className="w-4 h-4 sm:w-6 sm:h-6 text-[#f59e0b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                    </div>
                    <h3 className="text-white text-[11px] sm:text-base font-bold mb-1 sm:mb-2">Your table is ready!</h3>
                    <p className="text-[#d97706] text-[8px] sm:text-xs leading-snug">Go to your assigned table reference and confirm once you arrive.</p>
                  </div>

                  {/* Timer & Button Area */}
                  <div className="mt-auto flex flex-col items-center gap-3 sm:gap-5 pt-2">
                    <span className="text-[#64748b] text-[8px] sm:text-sm">Time remaining to confirm</span>
                    
                    {/* Fake Circle Progress */}
                    <div className="relative w-12 h-12 sm:w-20 sm:h-20 flex items-center justify-center rounded-full border-[3px] sm:border-[5px] border-[#f59e0b] border-t-zinc-800">
                      <div className="flex flex-col items-center mt-1">
                        <span className="text-white font-bold text-sm sm:text-2xl leading-none">56</span>
                        <span className="text-zinc-500 text-[6px] sm:text-[10px] mt-0.5">secs</span>
                      </div>
                    </div>

                    <button className="w-full bg-[#10b981] hover:bg-[#059669] text-white rounded-lg sm:rounded-xl py-2.5 sm:py-3.5 flex items-center justify-center gap-1.5 sm:gap-2 shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-colors">
                      <svg className="w-3.5 h-3.5 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-[11px] sm:text-sm font-bold">I'm Here</span>
                    </button>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Floating Glass Element: Auto Mode */}
          <div className="absolute top-1/4 -left-4 sm:left-4 lg:-left-8 z-20 animate-float-slow" style={{ animationDelay: '1s' }}>
            <div className="glass-panel-heavy p-3 sm:p-4 rounded-2xl w-40 sm:w-56 border-brand-purple/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-zinc-900 border border-brand-purple/50 flex items-center justify-center relative">
                  <div className="w-2 h-2 rounded-full bg-brand-violet shadow-[0_0_10px_rgba(168,85,247,1)] animate-pulse"></div>
                  <div className="absolute inset-0 rounded-full border border-brand-purple animate-ping opacity-20"></div>
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs font-bold text-white tracking-tight">Auto Mode Active</div>
                  <div className="text-[8px] sm:text-[10px] text-brand-violet">Calling #042 to T-01</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
