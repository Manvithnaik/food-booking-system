"use client"

import { useState } from "react"

interface OrderPanelProps {
  cart: any[]
  updateQuantity: (id: string, delta: number) => void
  userId: string
  onOrderSuccess: () => void
}

export default function OrderPanel({ cart, updateQuantity, userId, onOrderSuccess }: OrderPanelProps) {
  const [isOrdering, setIsOrdering] = useState(false)

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handlePlaceOrder = async () => {
    if (!userId) {
      alert("Please login to place an order")
      return
    }

    if (cart.length === 0) {
      alert("Your cart is empty")
      return
    }

    setIsOrdering(true)

    try {
      const orderData = {
        userId,
        items: cart.map((item) => ({
          foodId: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        totalAmount: totalPrice,
      }

      console.log("[v0] Placing order:", orderData)

      const response = await fetch("https://food-booking-backend-nhl7.onrender.com/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      })

      const data = await response.json()
      console.log("[v0] Order response:", data)

      if (response.ok && data.success) {
        onOrderSuccess()
      } else {
        alert(data.message || "Failed to place order")
      }
    } catch (error) {
      console.error("[v0] Order error:", error)
      alert("Failed to place order. Please check if backend is running at localhost:5000")
    } finally {
      setIsOrdering(false)
    }
  }

  return (
    <section id="order" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cream to-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-charcoal mb-4">
            Your <span className="bg-gradient-to-r from-saffron to-maroon bg-clip-text text-transparent">Order</span>
          </h2>
          <p className="text-xl text-charcoal/70">Review and finalize your delicious meal</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-saffron/20 to-maroon/20 flex items-center justify-center">
                <span className="text-5xl">🛒</span>
              </div>
              <p className="text-xl text-charcoal/60">Your cart is empty</p>
              <p className="text-charcoal/40 mt-2">Add some delicious items from our menu!</p>
            </div>
          ) : (
            <>
              <div className="space-y-6 mb-8">
                {cart.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center gap-6 p-4 rounded-2xl bg-cream/50 hover:bg-cream transition-colors"
                  >
                    <img
                      src={item.image || `/placeholder.svg?height=80&width=80&query=${encodeURIComponent(item.name)}`}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover shadow-md"
                    />

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-charcoal">{item.name}</h3>
                      <p className="text-saffron font-semibold">₹{item.price}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item._id, -1)}
                        className="w-10 h-10 rounded-full bg-white border-2 border-saffron text-saffron font-bold hover:bg-saffron hover:text-white transition-all shadow-md hover:shadow-lg"
                      >
                        −
                      </button>
                      <span className="text-xl font-bold text-charcoal w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item._id, 1)}
                        className="w-10 h-10 rounded-full bg-gradient-to-r from-saffron to-maroon text-white font-bold hover:shadow-lg transition-all"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right min-w-[80px]">
                      <p className="text-2xl font-bold bg-gradient-to-r from-saffron to-maroon bg-clip-text text-transparent">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-dashed border-charcoal/20 pt-6 mb-8">
                <div className="flex items-center justify-between text-3xl font-bold">
                  <span className="text-charcoal">Total:</span>
                  <span className="bg-gradient-to-r from-saffron to-maroon bg-clip-text text-transparent">
                    ₹{totalPrice}
                  </span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={isOrdering || !userId}
                className="w-full py-4 bg-gradient-to-r from-saffron to-maroon text-white text-xl font-bold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isOrdering ? "Placing Order..." : !userId ? "Login to Place Order" : "Place Order"}
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
