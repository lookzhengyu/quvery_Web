export default function Footer() {
  return (
    <footer className="py-12 bg-black text-center border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-5 h-5 rounded bg-zinc-800 flex items-center justify-center">
            <span className="text-zinc-400 font-bold text-[8px] tracking-tighter">QF</span>
          </div>
        </div>
        <div className="flex justify-center gap-6 mb-8 text-sm text-zinc-500">
          <a href="#" className="hover:text-zinc-300">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-300">Terms of Service</a>
        </div>
        <p className="text-xs text-zinc-600">
          &copy; {new Date().getFullYear()} QueueFlow Malaysia. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
