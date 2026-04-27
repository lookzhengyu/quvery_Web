import { Check } from 'lucide-react'

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: 'RM49',
      period: '/month',
      badge: null,
      desc: 'Best for small shops starting digital queue.',
      features: [
        '1 store',
        'One store account and password',
        'Use on phone, tablet or laptop',
        'No machine needed',
        'Basic digital queue',
        'Phone & walk-in customers',
        'Basic table control',
        'Auto Mode Included',
        '1–2 devices logged in',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Business',
      price: 'RM89',
      period: '/month',
      badge: 'Recommended',
      desc: 'Best for busier stores needing more control.',
      features: [
        'Everything in Starter, plus:',
        '3–5 devices logged in',
        'Monitoring dashboard',
        'Queue & activity history',
        'Average wait time stats',
        'Busiest time insights',
        'Priority support',
        'Basic setup help',
      ],
      cta: 'Get Started',
      highlighted: true,
    },
    {
      name: 'Custom',
      price: 'Contact',
      period: '',
      badge: null,
      desc: 'Best for multi-store brands or special setups.',
      features: [
        'Everything in Business, plus:',
        'Multi-store management',
        'Owner dashboard',
        'Advanced monitoring',
        'Longer data history',
        'Custom setup',
        'Staff training',
        'Custom support',
      ],
      cta: 'Contact Us',
      highlighted: false,
    },
  ]

  return (
    <section id="pricing" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900/40 via-black to-black"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            Simple pricing.<br />
            <span className="text-zinc-500">No hidden fees.</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Start organizing your queue immediately. Cancel anytime.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 items-center max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-3xl p-8 transition-all duration-300 flex flex-col h-full ${
                plan.highlighted
                  ? 'bg-zinc-900 border border-brand-purple/40 shadow-[0_0_50px_rgba(168,85,247,0.1)] scale-100 lg:scale-[1.05] z-10'
                  : 'glass-panel border-zinc-800/80 hover:bg-zinc-900/60'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-8">
                  <span className="px-3 py-1 text-[10px] font-bold tracking-widest uppercase bg-brand-purple text-white rounded-md shadow-lg shadow-brand-purple/20">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-8 pt-2">
                <h3 className="text-xl font-semibold text-white tracking-tight mb-2">{plan.name}</h3>
                <p className="text-sm text-zinc-400 mb-8 h-10 leading-relaxed">{plan.desc}</p>
                <div className="flex items-baseline gap-1">
                  {plan.price !== 'Contact' && <span className="text-sm text-zinc-500 font-medium">From</span>}
                  <span className="text-4xl sm:text-5xl font-bold text-white tracking-tighter">{plan.price}</span>
                  {plan.period && <span className="text-sm text-zinc-500 font-medium">{plan.period}</span>}
                </div>
              </div>

              <div className="w-full h-px bg-zinc-800/50 mb-8"></div>

              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.highlighted ? 'text-brand-violet' : 'text-zinc-500'}`} />
                    <span className="text-sm text-zinc-300">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`w-full py-4 rounded-full font-semibold text-sm transition-all duration-300 text-center ${
                  plan.highlighted
                    ? 'bg-white text-black hover:bg-zinc-200 shadow-[0_0_20px_rgba(255,255,255,0.1)]'
                    : 'bg-zinc-900 text-white border border-zinc-800 hover:bg-zinc-800 hover:border-zinc-700'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
