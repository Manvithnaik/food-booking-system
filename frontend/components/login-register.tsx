"use client"

import type React from "react"

import { useState } from "react"

interface LoginRegisterProps {
  onAuthSuccess: (userId: string) => void
}

export default function LoginRegister({ onAuthSuccess }: LoginRegisterProps) {
  const [isLogin, setIsLogin] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      const response = await fetch("https://food-booking-backend-nhl7.onrender.com/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      })

      const data = await response.json()
      console.log("[v0] Registration response:", data)

      if (response.ok && data.userId) {
        onAuthSuccess(data.userId)
      } else {
        setError(data.message || "Registration failed")
      }
    } catch (err) {
      console.error("[v0] Registration error:", err)
      setError("Failed to connect to server. Please check if backend is running at localhost:5000")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="auth" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-cream">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-charcoal mb-4">
            {isLogin ? "Welcome Back" : "Join"}{" "}
            <span className="bg-gradient-to-r from-saffron to-maroon bg-clip-text text-transparent">Swaad Express</span>
          </h2>
          <p className="text-xl text-charcoal/70">
            {isLogin ? "Login to continue your order" : "Register now to start ordering delicious food"}
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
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
            )}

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
              <label htmlFor="password" className="block text-sm font-semibold text-charcoal mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full px-6 py-4 bg-cream/50 border-2 border-transparent rounded-2xl focus:border-saffron focus:bg-white transition-all outline-none text-charcoal text-lg"
                placeholder="Enter your password"
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 border-2 border-red-200 rounded-2xl">
                <p className="text-red-600 text-center font-medium">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-saffron to-maroon text-white text-xl font-bold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? "Please wait..." : isLogin ? "Login" : "Register Now"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-saffron hover:text-maroon font-semibold transition-colors"
            >
              {isLogin ? "Need an account? Register here" : "Already have an account? Login here"}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
