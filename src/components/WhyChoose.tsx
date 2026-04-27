import { HandCoins, Fingerprint, ShieldCheck } from 'lucide-react'

export default function WhyChoose() {
  const reasons = [
    {
      icon: <HandCoins className="w-5 h-5 text-zinc-300" />,
      title: 'No Hardware Investment',
      desc: 'Don\'t spend thousands on ticket machines, TVs, and thermal paper. Use the devices you already have.',
    },
    {
      icon: <Fingerprint className="w-5 h-5 text-zinc-300" />,
      title: 'Simple and Focused',
      desc: 'We don\'t do POS, we don\'t do inventory. We only do queue management, and we make it incredibly easy.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-zinc-300" />,
      title: 'Reliable Cloud System',
      desc: 'Your data is safe and synced in real-time. If your tablet dies, just log in on another phone and continue.',
    },
  ]

  return (
    <section className="section-padding relative border-y border-zinc-900">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <h2 className="text-4xl font-bold tracking-tight text-white mb-6">
              Why <span className="text-zinc-500">QueueFlow?</span>
            </h2>
            <p className="text-lg text-zinc-400">
              We built this specifically for busy stores that need speed, not complexity.
            </p>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
            {reasons.map((reason, i) => (
              <div key={i} className="glass-panel p-8 rounded-3xl hover:bg-zinc-900/60 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800 mb-6">
                  {reason.icon}
                </div>
                <h3 className="text-lg font-semibold text-zinc-100 mb-3 tracking-tight">{reason.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
