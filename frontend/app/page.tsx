"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import LoginRegister from "@/components/login-register"
import FoodGrid from "@/components/food-grid"
import OrderPanel from "@/components/order-panel"
import OrderSuccess from "@/components/order-success"

/* 🔹 Types (only to fix TS errors, no logic change) */
type Food = {
  _id: string
  name: string
  price: number
  category: string
}

type CartItem = Food & {
  quantity: number
}

export default function Home() {
  const [step, setStep] = useState<"landing" | "auth" | "menu" | "success">("landing")
  const [userId, setUserId] = useState<string | null>(null)
  const [foods, setFoods] = useState<Food[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [isLoadingFoods, setIsLoadingFoods] = useState(false)

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId")
    if (storedUserId) {
      setUserId(storedUserId)
      setStep("menu")
      fetchFoods()
    }
  }, [])

  const fetchFoods = async () => {
    setIsLoadingFoods(true)
    try {
      const response = await fetch("https://food-booking-backend-nhl7.onrender.com/api/foods")

      const data = await response.json()
      console.log("[v0] Fetched foods from API:", data)
      setFoods(data)
    } catch (error) {
      console.error("[v0] Error fetching foods:", error)
      alert("Failed to load menu. Please check if backend is running at localhost:5000")
    } finally {
      setIsLoadingFoods(false)
    }
  }

  const handleAuthSuccess = (newUserId: string) => {
    console.log("[v0] User authenticated with ID:", newUserId)
    localStorage.setItem("userId", newUserId)
    setUserId(newUserId)
    setStep("menu")
    fetchFoods()
  }

  const goToAuth = () => {
    setStep("auth")
    setTimeout(() => {
      document.getElementById("auth")?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }

  /* 🔹 FIXED: MongoDB uses _id, not id */
  const addToCart = (food: Food) => {
    const existingItem = cart.find((item) => item._id === food._id)

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item._id === food._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )
    } else {
      setCart([...cart, { ...food, quantity: 1 }])
    }
  }

  /* 🔹 FIXED: consistent _id usage */
  const updateQuantity = (id: string, delta: number) => {
    setCart(
      cart
        .map((item) =>
          item._id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const handleOrderSuccess = () => {
    setStep("success")
    setCart([])
    setTimeout(() => {
      document.getElementById("success")?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }

  const backToMenu = () => {
    setStep("menu")
    setTimeout(() => {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }

  return (
    <div className="min-h-screen bg-cream">
      <Navbar isLoggedIn={!!userId} />
      <Hero goToAuth={goToAuth} />

      {step === "landing" && !userId && (
        <div className="py-20">
          <div className="max-w-4xl mx-auto text-center px-4">
            <h2 className="text-4xl font-bold text-charcoal mb-6">
              Please{" "}
              <span className="bg-gradient-to-r from-saffron to-maroon bg-clip-text text-transparent">
                Login or Register
              </span>{" "}
              to Continue
            </h2>
            <button
              onClick={goToAuth}
              className="px-8 py-4 bg-gradient-to-r from-saffron to-maroon text-white text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all"
            >
              Get Started
            </button>
          </div>
        </div>
      )}

      {(step === "auth" || (step === "landing" && !userId)) && (
        <LoginRegister onAuthSuccess={handleAuthSuccess} />
      )}

      {step === "menu" && userId && (
        <>
          <FoodGrid foods={foods} addToCart={addToCart} isLoading={isLoadingFoods} />
          <OrderPanel
            cart={cart}
            updateQuantity={updateQuantity}
            userId={userId}
            onOrderSuccess={handleOrderSuccess}
          />
        </>
      )}

      {step === "success" && <OrderSuccess backToMenu={backToMenu} />}
    </div>
  )
}
