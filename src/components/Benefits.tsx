import { Building2, Users2, Smile } from 'lucide-react'

export default function Benefits() {
  const benefits = [
    {
      icon: <Building2 className="w-6 h-6 text-white" />,
      target: 'For Owners',
      title: 'Keep stores running smoothly',
      points: [
        'No expensive hardware costs',
        'Monitor operations from anywhere',
        'Understand busiest times with logs',
        'Prevent lost sales from walk-aways',
      ],
      glow: 'bg-brand-blue/20',
      borderGlow: 'border-brand-blue/30',
    },
    {
      icon: <Users2 className="w-6 h-6 text-white" />,
      target: 'For Staff',
      title: 'Work faster with less stress',
      points: [
        'No more shouting names',
        'Stop answering "how long more?"',
        'Auto Mode helps find tables fast',
        'Easy to learn, simple to use',
      ],
      glow: 'bg-brand-purple/20',
      borderGlow: 'border-brand-purple/30',
    },
    {
      icon: <Smile className="w-6 h-6 text-white" />,
      target: 'For Customers',
      title: 'Wait comfortably anywhere',
      points: [
        'No need to download any app',
        'Check live queue status on phone',
        'Wait in car or walk around safely',
        'Fair and transparent queue order',
      ],
      glow: 'bg-emerald-500/20',
      borderGlow: 'border-emerald-500/30',
    },
  ]

  return (
    <section className="section-padding relative">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            A Better Experience <br className="sm:hidden" /><span className="text-zinc-500">For Everyone</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            QueueFlow doesn't just help the owner. It makes the job easier for staff and the wait better for customers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((b, i) => (
            <div key={i} className="premium-border p-[1px] group">
              <div className="h-full bg-zinc-950/80 backdrop-blur-sm rounded-[15px] p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${b.borderGlow} ${b.glow} shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                    {b.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{b.target}</span>
                    <h3 className="text-lg font-semibold text-zinc-100 tracking-tight">{b.title}</h3>
                  </div>
                </div>
                <ul className="space-y-4">
                  {b.points.map((point, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="w-1 h-1 rounded-full bg-zinc-600 mt-2.5 shrink-0"></div>
                      <span className="text-sm text-zinc-400">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
