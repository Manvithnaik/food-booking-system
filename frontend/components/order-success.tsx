"use client"

export default function OrderSuccess({ backToMenu }: { backToMenu: () => void }) {
  return (
    <section
      id="success"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-cream min-h-screen flex items-center justify-center"
    >
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-3xl shadow-2xl p-12">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-banana to-banana/50 flex items-center justify-center animate-bounce">
            <span className="text-7xl">✓</span>
          </div>

          <h2 className="text-5xl font-bold text-charcoal mb-4">
            Order <span className="bg-gradient-to-r from-saffron to-maroon bg-clip-text text-transparent">Placed!</span>
          </h2>

          <p className="text-xl text-charcoal/70 mb-8">
            Your delicious food is being prepared and will be delivered hot to your doorstep soon.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-center gap-3 text-lg text-charcoal/80">
              <span className="w-2 h-2 rounded-full bg-banana animate-pulse" />
              <span>Order confirmed and sent to kitchen</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-lg text-charcoal/80">
              <span className="w-2 h-2 rounded-full bg-saffron animate-pulse delay-100" />
              <span>Estimated delivery: 30-45 minutes</span>
            </div>
          </div>

          <button
            onClick={backToMenu}
            className="px-8 py-4 bg-gradient-to-r from-saffron to-maroon text-white text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all"
          >
            Order More Food
          </button>
        </div>
      </div>
    </section>
  )
}
