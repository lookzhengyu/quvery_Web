import { Coffee, Scissors, Utensils, Stethoscope, Store, Tent } from 'lucide-react'

export default function UseCases() {
  const cases = [
    { name: 'Restaurants', icon: <Utensils className="w-6 h-6" /> },
    { name: 'Cafés', icon: <Coffee className="w-6 h-6" /> },
    { name: 'Salons', icon: <Scissors className="w-6 h-6" /> },
    { name: 'Clinics', icon: <Stethoscope className="w-6 h-6" /> },
    { name: 'Counters', icon: <Store className="w-6 h-6" /> },
    { name: 'Events', icon: <Tent className="w-6 h-6" /> },
  ]

  return (
    <section className="py-12 border-b border-zinc-900 bg-zinc-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-center text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-8">
          Perfect for any business with a waiting area
        </h3>
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {cases.map((item, i) => (
            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">
              <div className="opacity-70">{item.icon}</div>
              <span className="text-sm font-medium">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
