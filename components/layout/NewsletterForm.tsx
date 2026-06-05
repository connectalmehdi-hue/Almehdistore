'use client'

export default function NewsletterForm() {
  return (
    <form className="flex w-full md:w-auto gap-2" onSubmit={e => e.preventDefault()}>
      <input type="email" placeholder="Enter your email"
        className="flex-1 md:w-64 px-4 py-3 rounded-full text-sm outline-none border border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:bg-white/20" />
      <button type="submit" className="bg-white text-[#1a2744] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#e8f0fe] transition-colors shrink-0">
        Subscribe
      </button>
    </form>
  )
}
