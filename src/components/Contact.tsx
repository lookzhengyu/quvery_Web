import { MessageSquare, Mail } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative border-t border-zinc-900 bg-black overflow-hidden">
      {/* Cinematic Flow connection into Contact */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-brand-purple/50 to-transparent"></div>
      
      <div className="glow-orb w-[600px] h-[300px] bg-brand-purple/10 bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto relative z-10 text-center px-4">
        <h2 className="text-5xl sm:text-6xl font-bold tracking-tighter text-white mb-6">
          Ready to upgrade?
        </h2>
        <p className="text-lg text-zinc-400 max-w-xl mx-auto mb-12">
          Contact us today to setup your account. We'll have you running in 5 minutes.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#" 
            onClick={(e) => e.preventDefault()}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-black hover:bg-zinc-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.15)] group"
          >
            <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-bold">WhatsApp Us</span>
          </a>
          
          <a 
            href="#" 
            onClick={(e) => e.preventDefault()}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white transition-colors group"
          >
            <Mail className="w-5 h-5 text-zinc-400 group-hover:scale-110 transition-transform" />
            <span className="font-semibold">Email Sales</span>
          </a>
        </div>
      </div>
    </section>
  )
}
