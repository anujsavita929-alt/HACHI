'use client'

const FinalCTA = () => {
  return (
    <section className="relative py-24 px-4 md:px-8 bg-gradient-to-br from-[#0D150D] to-[#080D08] overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4A840]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4A8C5C]/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#F5F0E8] mb-6 animate-slide-up">
          Visit Hachi Tonight
        </h2>
        <p className="text-xl text-[#C4B99A] mb-4 font-sans">
          Sector 3, Vinay Nagar, Gwalior
        </p>
        <p className="text-lg text-[#C4B99A] mb-10 font-sans">
          Open till 10:30 PM
        </p>

        <a
          href="https://maps.google.com/?q=Hachi+By+M&M+Gwalior"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[#D4A840] text-black font-serif font-bold text-lg transition-all hover:bg-[#E8B85F] active:scale-95 shadow-lg shadow-[#D4A840]/20"
        >
          Get Directions
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </a>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="p-6 rounded-lg border border-[#2E4A2E] bg-[#162016]/50 backdrop-blur">
            <div className="text-3xl mb-2">🍜</div>
            <h3 className="font-serif text-[#F5F0E8] font-bold mb-2">Fresh Daily</h3>
            <p className="text-sm text-[#C4B99A]">Handcrafted with love, every single day</p>
          </div>
          <div className="p-6 rounded-lg border border-[#2E4A2E] bg-[#162016]/50 backdrop-blur">
            <div className="text-3xl mb-2">⭐</div>
            <h3 className="font-serif text-[#F5F0E8] font-bold mb-2">4.9 Rated</h3>
            <p className="text-sm text-[#C4B99A]">Loved by 39+ happy guests</p>
          </div>
          <div className="p-6 rounded-lg border border-[#2E4A2E] bg-[#162016]/50 backdrop-blur">
            <div className="text-3xl mb-2">✨</div>
            <h3 className="font-serif text-[#F5F0E8] font-bold mb-2">Night Garden</h3>
            <p className="text-sm text-[#C4B99A]">Dine under fairy lights & wisteria</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FinalCTA
