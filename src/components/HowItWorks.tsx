export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Sign Up',
      desc: 'Create an account for your store in seconds.',
    },
    {
      num: '02',
      title: 'Setup Tables',
      desc: 'Add your tables (e.g. T-01, Window-1) quickly.',
    },
    {
      num: '03',
      title: 'Open Dashboard',
      desc: 'Login on your store tablet, phone, or laptop browser.',
    },
    {
      num: '04',
      title: 'Start Flowing',
      desc: 'Add customers and manage your queue stress-free.',
    },
  ]

  return (
    <section id="how-it-works" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            Ready to use in <span className="text-emerald-400">5 Minutes</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            No technician needed. No installation wait time. 
          </p>
        </div>

        <div className="relative">
          {/* Vertical Flow Line background */}
          <div className="absolute left-[27px] sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-px bg-zinc-800"></div>

          <div className="space-y-12">
            {steps.map((step, i) => (
              <div key={i} className={`relative flex items-center gap-8 sm:gap-16 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                
                {/* Desktop Spacer */}
                <div className="hidden sm:block flex-1"></div>

                {/* Number Node */}
                <div className="relative z-10 w-14 h-14 shrink-0 rounded-full bg-zinc-950 border border-zinc-700 flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,1)]">
                  <span className="text-sm font-bold text-zinc-300">{step.num}</span>
                  {/* Glowing dot indicator */}
                  <div className="absolute -inset-1 rounded-full border border-emerald-500/30 opacity-0 hover:opacity-100 transition-opacity animate-pulse"></div>
                </div>

                {/* Content */}
                <div className={`flex-1 ${i % 2 === 0 ? 'sm:text-right' : 'sm:text-left'}`}>
                  <div className="glass-panel p-6 rounded-2xl hover:bg-zinc-900 transition-colors inline-block text-left w-full sm:w-[90%]">
                    <h3 className="text-lg font-bold text-zinc-100 mb-2">{step.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
