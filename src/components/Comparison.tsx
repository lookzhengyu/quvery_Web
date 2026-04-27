import { Check, X, Minus } from 'lucide-react'

export default function Comparison() {
  const features = [
    {
      name: 'Hardware required',
      values: [
        { type: 'manual', status: 'yes', text: 'None' },
        { type: 'manual', status: 'yes', text: 'None' },
        { type: 'hardware', status: 'no', text: 'Expensive Machine & Printer' },
        { type: 'queueflow', status: 'best', text: 'No Machine Needed' },
      ],
    },
    {
      name: 'Customer visibility',
      values: [
        { type: 'manual', status: 'no', text: 'Blind waiting' },
        { type: 'manual', status: 'partial', text: 'Manual replies only' },
        { type: 'hardware', status: 'yes', text: 'Screen display' },
        { type: 'queueflow', status: 'best', text: 'Live web tracking' },
      ],
    },
    {
      name: 'Staff effort',
      values: [
        { type: 'manual', status: 'no', text: 'High (shouting)' },
        { type: 'manual', status: 'no', text: 'High (typing)' },
        { type: 'hardware', status: 'yes', text: 'Low' },
        { type: 'queueflow', status: 'best', text: 'Lowest (Auto Mode)' },
      ],
    },
    {
      name: 'Setup time',
      values: [
        { type: 'manual', status: 'yes', text: 'Instant' },
        { type: 'manual', status: 'yes', text: 'Instant' },
        { type: 'hardware', status: 'no', text: 'Weeks (Installation)' },
        { type: 'queueflow', status: 'best', text: '5 Minutes' },
      ],
    },
    {
      name: 'Data & Analytics',
      values: [
        { type: 'manual', status: 'no', text: 'None' },
        { type: 'manual', status: 'no', text: 'None' },
        { type: 'hardware', status: 'yes', text: 'Basic' },
        { type: 'queueflow', status: 'best', text: 'Detailed Insights' },
      ],
    },
  ]

  const renderIcon = (status: string) => {
    switch (status) {
      case 'yes':
        return <Check className="w-5 h-5 text-zinc-500 mx-auto" />
      case 'no':
        return <X className="w-5 h-5 text-red-500/30 mx-auto" />
      case 'partial':
        return <Minus className="w-5 h-5 text-amber-500/30 mx-auto" />
      case 'best':
        return <div className="w-6 h-6 rounded-full bg-brand-purple/20 flex items-center justify-center mx-auto shadow-[0_0_15px_rgba(168,85,247,0.3)]"><Check className="w-4 h-4 text-brand-violet" /></div>
      default:
        return null
    }
  }

  return (
    <section className="section-padding relative">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            The smart choice is <span className="gradient-text-brand drop-shadow-sm">obvious.</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Traditional methods are messy. Hardware systems are expensive. QueueFlow hits the sweet spot.
          </p>
        </div>

        <div className="overflow-x-auto pb-12 pt-4 px-4">
          <div className="min-w-[900px] relative">
            
            {/* The Main Matrix Background */}
            <div className="absolute inset-0 top-16 bg-zinc-950 rounded-[20px] border border-zinc-800/80 shadow-2xl z-0"></div>

            {/* Header Row */}
            <div className="grid grid-cols-5 relative z-10 mb-6">
              <div className="p-4 flex items-end pb-6">
                <span className="text-xs font-semibold text-zinc-600 uppercase tracking-widest">Compare</span>
              </div>
              <div className="p-4 text-center flex flex-col justify-end pb-6">
                <span className="font-semibold text-zinc-500">Paper & Pen</span>
              </div>
              <div className="p-4 text-center flex flex-col justify-end pb-6">
                <span className="font-semibold text-zinc-500">WhatsApp</span>
              </div>
              <div className="p-4 text-center flex flex-col justify-end pb-6">
                <span className="font-semibold text-zinc-500">Hardware Kiosk</span>
              </div>

              {/* Elevated QueueFlow Header */}
              <div className="relative p-6 text-center flex flex-col justify-center bg-zinc-900 border border-brand-purple/50 rounded-t-[20px] shadow-[0_-10px_40px_rgba(168,85,247,0.15)] transform scale-105 z-20">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-purple to-brand-blue rounded-t-[20px]"></div>
                <span className="font-bold text-white tracking-tight text-lg">QueueFlow</span>
              </div>
            </div>

            {/* Features Rows */}
            <div className="relative z-10">
              {features.map((row, idx) => (
                <div key={idx} className="grid grid-cols-5 border-b border-zinc-800/50 last:border-0 hover:bg-zinc-900/30 transition-colors">
                  <div className="p-5 flex items-center">
                    <span className="text-sm font-medium text-zinc-300">{row.name}</span>
                  </div>
                  {row.values.map((val, vIdx) => (
                    <div 
                      key={vIdx} 
                      className={`p-5 text-center flex flex-col items-center justify-center gap-2 relative ${
                        val.type === 'queueflow' 
                          ? 'bg-zinc-900 border-x border-brand-purple/50 transform scale-105 z-20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' 
                          : 'border-l border-zinc-800/50'
                      } ${idx === features.length - 1 && val.type === 'queueflow' ? 'rounded-b-[20px] pb-8 border-b' : ''}`}
                    >
                      {renderIcon(val.status)}
                      <span className={`text-[11px] sm:text-xs ${val.status === 'best' ? 'text-zinc-200 font-semibold mt-1' : 'text-zinc-600'}`}>
                        {val.text}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
