"use client"

import { useState } from "react"

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      alert("Registration successful! 🎉")
      setIsSubmitting(false)
      setFormData({ name: "", email: "", phone: "", address: "" })
    }, 1500)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="register" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-cream">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-charcoal mb-4">
            Join{" "}
            <span className="bg-gradient-to-r from-saffron to-maroon bg-clip-text text-transparent">Swaad Express</span>
          </h2>
          <p className="text-xl text-charcoal/70">Register now for exclusive offers and faster checkout</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-charcoal mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-cream/50 border-2 border-transparent rounded-2xl focus:border-saffron focus:bg-white transition-all outline-none text-charcoal text-lg"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-charcoal mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-cream/50 border-2 border-transparent rounded-2xl focus:border-saffron focus:bg-white transition-all outline-none text-charcoal text-lg"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-charcoal mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-cream/50 border-2 border-transparent rounded-2xl focus:border-saffron focus:bg-white transition-all outline-none text-charcoal text-lg"
                placeholder="+91 98765 43210"
              />
            </div>

            <div>
              <label htmlFor="address" className="block text-sm font-semibold text-charcoal mb-2">
                Delivery Address
              </label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows={3}
                className="w-full px-6 py-4 bg-cream/50 border-2 border-transparent rounded-2xl focus:border-saffron focus:bg-white transition-all outline-none text-charcoal text-lg resize-none"
                placeholder="Enter your complete delivery address"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-saffron to-maroon text-white text-xl font-bold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? "Registering..." : "Register Now 🎉"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
