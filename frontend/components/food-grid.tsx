"use client"

import { FOOD_IMAGES } from "@/lib/foodImages"

type Food = {
  _id: string
  name: string
  price: number
  category: string
}

export default function FoodGrid({
  foods,
  addToCart,
  isLoading,
}: {
  foods: Food[]
  addToCart: (food: Food) => void
  isLoading: boolean
}) {
  if (isLoading) {
    return (
      <div className="py-20 text-center text-lg text-gray-500">
        Loading menu...
      </div>
    )
  }

  return (
    <section id="menu" className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Our <span className="text-orange-600">Premium Menu</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {foods.map((food) => (
            <div
              key={food._id}
              className="bg-white rounded-3xl shadow-xl overflow-hidden"
            >
              {/* ✅ REAL IMAGE */}
              <img
                src={FOOD_IMAGES[food.name] || "/placeholder-food.jpg"}
                alt={food.name}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <span className="inline-block mb-2 px-3 py-1 text-sm font-semibold bg-green-200 text-green-800 rounded-full">
                  {food.category}
                </span>

                <h3 className="text-xl font-bold mt-2">{food.name}</h3>

                <div className="flex items-center justify-between mt-4">
                  <p className="text-2xl font-bold text-orange-600">
                    ₹{food.price}
                  </p>

                  <button
                    onClick={() => addToCart(food)}
                    className="px-5 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full font-semibold hover:scale-105 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
