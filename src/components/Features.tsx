import { Zap, Monitor, LayoutGrid, BarChart3 } from 'lucide-react'

export default function Features() {
  return (
    <section id="features" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            Everything you need.<br />
            <span className="text-zinc-500">Nothing you don't.</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Powerful tools designed for busy stores. No training manual needed.
          </p>
        </div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 auto-rows-[300px]">
          
          {/* Bento Item 1: Auto Mode (Large) */}
          <div className="md:col-span-2 premium-border bento-glow-purple p-[1px] group">
            <div className="h-full bg-zinc-950 rounded-[15px] p-8 flex flex-col sm:flex-row items-center gap-8 overflow-hidden relative">
              <div className="flex-1 z-10">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-5 text-brand-purple">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-bold text-zinc-100 mb-3 tracking-tight">Auto Mode Assistant</h3>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
                  Help staff call the next suitable customer instantly. QueueFlow matches party sizes with available tables automatically, so you never waste time thinking.
                </p>
              </div>
              
              {/* Mini UI Mockup */}
              <div className="w-full sm:w-64 shrink-0 bg-zinc-900 border border-zinc-800 rounded-xl p-4 shadow-2xl relative z-10 transform sm:translate-x-4 sm:translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-zinc-300">Auto Mode</span>
                  <div className="w-8 h-4 rounded-full bg-brand-purple relative">
                    <div className="absolute right-0.5 top-0.5 w-3 h-3 rounded-full bg-white shadow-sm"></div>
                  </div>
                </div>
                <div className="p-3 bg-zinc-950 rounded-lg border border-brand-purple/20">
                  <div className="text-[10px] text-zinc-500 mb-1">Suggested Match</div>
                  <div className="text-sm font-bold text-brand-violet">Call #014 to T-02</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Item 2: Table Control (Small) */}
          <div className="md:col-span-1 premium-border bento-glow-emerald p-[1px] group">
            <div className="h-full bg-zinc-950 rounded-[15px] p-8 flex flex-col relative overflow-hidden">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-5 text-emerald-400">
                <LayoutGrid className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-zinc-100 mb-2 tracking-tight">Table Control</h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                See open, used and clean tables in one clear bird's-eye view.
              </p>
              
              {/* Mini UI */}
              <div className="mt-auto grid grid-cols-2 gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded flex justify-between">
                  <span className="text-[10px] font-bold text-emerald-400">T-01</span>
                </div>
                <div className="p-2 bg-zinc-900 border border-zinc-800 rounded flex justify-between">
                  <span className="text-[10px] font-bold text-zinc-500">T-02</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Item 3: Works Anywhere (Small) */}
          <div className="md:col-span-1 premium-border p-[1px] group">
            <div className="h-full bg-zinc-950 rounded-[15px] p-8 flex flex-col relative overflow-hidden">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-5 text-zinc-300">
                <Monitor className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-zinc-100 mb-2 tracking-tight">Any Device</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Use QueueFlow from a phone, tablet or laptop. No expensive machines required.
              </p>
            </div>
          </div>

          {/* Bento Item 4: Analytics (Medium/Large) */}
          <div className="md:col-span-2 premium-border bento-glow-blue p-[1px] group">
            <div className="h-full bg-zinc-950 rounded-[15px] p-8 flex flex-col relative overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-5 text-brand-blue">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-100 mb-2 tracking-tight">Monitoring Dashboard</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
                    Track your daily numbers, busiest hours, and average wait times to optimize your staff and operations.
                  </p>
                </div>
                
                {/* Mini UI Chart */}
                <div className="hidden sm:flex items-end gap-2 h-24 mt-4 opacity-50 group-hover:opacity-100 transition-opacity">
                  <div className="w-6 bg-brand-blue/40 rounded-t-sm h-1/3"></div>
                  <div className="w-6 bg-brand-blue/60 rounded-t-sm h-2/3"></div>
                  <div className="w-6 bg-brand-blue/80 rounded-t-sm h-full"></div>
                  <div className="w-6 bg-brand-blue/50 rounded-t-sm h-1/2"></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
