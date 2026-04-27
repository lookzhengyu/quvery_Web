export default function Problem() {
  const problems = [
    {
      title: 'Messy Paper Lists',
      desc: 'Scribbled names and crossed-out lines make it hard for staff to quickly identify who is next.',
    },
    {
      title: 'Blind Waiting',
      desc: 'Customers keep crowding the counter asking "how long more?" because they cannot see the queue.',
    },
    {
      title: 'Lost Revenue',
      desc: 'When tables are empty but staff are busy finding the next customer, you lose valuable seating time.',
    },
  ]

  return (
    <section id="problem" className="py-24 relative border-y border-zinc-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
              Traditional methods <br />
              <span className="text-zinc-500">slow you down.</span>
            </h2>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              Using paper, memory, or simple chat apps to manage a busy store inevitably leads to mistakes, stressed staff, and frustrated customers.
            </p>
            
            <div className="space-y-6 relative">
              {/* Connecting line behind items */}
              <div className="absolute top-4 bottom-4 left-[11px] w-px bg-zinc-800 z-0"></div>

              {problems.map((item, i) => (
                <div key={i} className="flex gap-4 relative z-10 group">
                  <div className="w-6 h-6 rounded-full bg-zinc-950 border border-zinc-700 flex items-center justify-center shrink-0 mt-1 transition-colors group-hover:border-red-500/50 group-hover:bg-red-500/10">
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover:bg-red-500 transition-colors"></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-200 mb-1">{item.title}</h3>
                    <p className="text-sm text-zinc-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[400px] w-full hidden md:block">
            {/* Abstract visual of chaos */}
            <div className="absolute inset-0 bg-zinc-900/30 rounded-3xl border border-zinc-800 flex items-center justify-center overflow-hidden">
              <div className="absolute w-[150%] h-[150%] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjMDkwOTBiIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDBMOCA4Wk04IDBMMCA4WiIgc3Ryb2tlPSIjMThhMThiIiBzdHJva2Utd2lkdGg9IjEiPjwvcGF0aD4KPC9zdmc+')] opacity-50"></div>
              
              <div className="relative glass-panel p-6 rounded-2xl border-red-500/20 rotate-[-5deg] w-64 shadow-2xl">
                <div className="w-full h-2 bg-zinc-800 rounded mb-4"></div>
                <div className="w-3/4 h-2 bg-zinc-800 rounded mb-4"></div>
                <div className="w-full h-1 border-t border-dashed border-red-500/50 mb-4"></div>
                <div className="text-xs text-red-400 font-medium">Customer frustrated</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
