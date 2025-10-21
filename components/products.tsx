"use client"

import { useEffect, useState } from "react"
import { Heart } from 'lucide-react'

const products = [
  {
    id: 1,
    name: "Velvet Dream Cake",
    category: "Signature Cake",
    price: "₦12,500",
    image: "/elegant-red-velvet-cake-with-gold-accents-luxury.jpg",
    description: "Rich red velvet with cream cheese frosting",
  },
  {
    id: 2,
    name: "Chocolate Bliss",
    category: "Premium Cake",
    price: "₦14,000",
    image: "/decadent-chocolate-layer-cake-luxury-bakery.jpg",
    description: "Layers of dark chocolate perfection",
  },
  {
    id: 3,
    name: "Banana Bread Delight",
    category: "Specialty",
    price: "₦8,500",
    image: "/homemade-banana-bread-fresh-baked-artisan.jpg",
    description: "Moist, flavorful banana bread",
  },
  {
    id: 4,
    name: "Strawberry Romance",
    category: "Seasonal",
    price: "₦13,000",
    image: "/fresh-strawberry-cake-elegant-design-luxury.jpg",
    description: "Fresh strawberries with vanilla cream",
  },
]

export default function Products() {
  const [isVisible, setIsVisible] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })
    const element = document.getElementById("products-section")
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]))
  }

  return (
    <section id="products" id="products-section" className="py-12 sm:py-20 md:py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Best-Selling Cakes & Treats
          </h2>
          <p className="text-foreground/70 text-base sm:text-lg max-w-2xl mx-auto">Handpicked favorites from our customers</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
                {/* Image Container */}
                <div className="relative overflow-hidden h-48 sm:h-56 bg-muted">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full transition-all hover:scale-110 duration-300 shadow-md"
                  >
                    <Heart
                      size={20}
                      className={`transition-all duration-300 ${favorites.includes(product.id) ? "fill-accent text-accent scale-110" : "text-foreground"}`}
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6 flex flex-col flex-grow">
                  <p className="text-accent text-xs sm:text-sm font-semibold mb-2 uppercase tracking-wide">{product.category}</p>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground mb-2">{product.name}</h3>
                  <p className="text-foreground/70 text-sm mb-4 flex-grow">{product.description}</p>
                  <div className="flex justify-between items-center gap-2">
                    <span className="font-serif text-xl sm:text-2xl font-bold text-accent">{product.price}</span>
                    <button className="bg-accent hover:bg-accent/90 text-accent-foreground px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all hover:shadow-lg hover:scale-105 duration-300">
                      Order
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
