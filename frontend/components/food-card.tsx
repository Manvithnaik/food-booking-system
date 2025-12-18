"use client"

import { useState, useEffect } from "react"

export default function FoodCard({ food, addToCart, delay }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, delay)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div
      className={`group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } hover:-translate-y-2`}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={food.image || `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(food.name)}`}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-4 right-4 px-4 py-1.5 bg-banana text-charcoal text-sm font-semibold rounded-full shadow-lg">
          {food.category}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-charcoal mb-2">{food.name}</h3>

        <div className="flex items-center justify-between mt-4">
          <div>
            <span className="text-3xl font-bold bg-gradient-to-r from-saffron to-maroon bg-clip-text text-transparent">
              ₹{food.price}
            </span>
          </div>

          <button
            onClick={() => addToCart(food)}
            className="px-6 py-2.5 bg-gradient-to-r from-saffron to-maroon text-white font-semibold rounded-full shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-saffron/20 to-transparent rounded-br-full" />
    </div>
  )
}
