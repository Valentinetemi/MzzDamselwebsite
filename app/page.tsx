"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Stats from "@/components/stats"
import About from "@/components/about"
import Products from "@/components/products"
import Testimonials from "@/components/testimonials"
import QuickOrder from "@/components/quick-order"
import InstagramFeed from "@/components/instagram-feed"
import Footer from "@/components/footer"

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Header isScrolled={isScrolled} />
      <Hero />
      <Stats />
      <About />
      <Products />
      <Testimonials />
      <QuickOrder />
      <InstagramFeed />
      <Footer />
    </main>
  )
}
