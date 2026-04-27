import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      q: 'Do I need to buy any hardware or ticket machine?',
      a: 'No. QueueFlow runs entirely on the web. You can use any existing smartphone, tablet, or laptop you already have in your store. Just log in and start.',
    },
    {
      q: 'How do customers check their queue status?',
      a: 'If they are added via phone number, they receive a link to track their live status on their own phone. They don\'t need to download any app.',
    },
    {
      q: 'What is Auto Mode?',
      a: 'Auto Mode is a smart assistant feature. When you mark a table as "Clean and Open", Auto Mode automatically suggests the next best customer based on party size and waiting time.',
    },
    {
      q: 'Can multiple staff use it at the same time?',
      a: 'Yes. Depending on your plan, multiple devices can be logged in at the same time. The data syncs instantly across all devices.',
    },
  ]

  return (
    <section id="faq" className="section-padding relative">
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-white mb-6">
            Common Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className={`border-b border-zinc-800/80 transition-colors ${openIndex === i ? 'bg-zinc-900/20' : 'hover:bg-zinc-900/10'}`}
            >
              <button
                className="w-full py-6 text-left flex justify-between items-center gap-4 group"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className={`font-semibold transition-colors ${openIndex === i ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-300'}`}>
                  {faq.q}
                </span>
                <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center shrink-0 border border-zinc-800">
                  {openIndex === i ? <Minus className="w-4 h-4 text-zinc-400" /> : <Plus className="w-4 h-4 text-zinc-400" />}
                </div>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-40 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-zinc-500 text-sm leading-relaxed pr-12">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
