"use client"

export default function Hero({ goToAuth }: { goToAuth: () => void }) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1920&q=80"
          alt="Indian Food"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-maroon/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight text-balance">
            Authentic Indian
            <span className="block bg-gradient-to-r from-saffron to-banana bg-clip-text text-transparent">
              Flavours, Delivered Hot
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-cream/90 mb-8 leading-relaxed text-pretty">
            Experience the rich heritage of Indian cuisine, crafted with love and delivered fresh to your doorstep.
          </p>
          <button
            onClick={goToAuth}
            className="group px-8 py-4 bg-gradient-to-r from-saffron to-maroon text-white text-lg font-semibold rounded-full shadow-2xl hover:shadow-saffron/50 transform hover:scale-105 transition-all duration-300"
          >
            Order Now
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent z-10" />
    </section>
  )
}
