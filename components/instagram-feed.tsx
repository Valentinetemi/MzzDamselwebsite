"use client"

import { useEffect, useState } from "react"
import { Instagram } from "lucide-react"

const instagramPosts = [
  {
    id: 1,
    image: "/instagram-cake-photo-aesthetic.jpg",
    likes: "2.4K",
  },
  {
    id: 2,
    image: "/beautiful-dessert-plating-instagram.jpg",
    likes: "1.8K",
  },
  {
    id: 3,
    image: "/luxury-cake-design-gold-accents.jpg",
    likes: "3.1K",
  },
  {
    id: 4,
    image: "/wedding-cake-elegant-design.jpg",
    likes: "2.9K",
  },
  {
    id: 5,
    image: "/custom-birthday-cake-colorful.jpg",
    likes: "2.2K",
  },
  {
    id: 6,
    image: "/chocolate-dessert-premium-bakery.jpg",
    likes: "2.7K",
  },
]

export default function InstagramFeed() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })
    const element = document.getElementById("instagram-section")
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="instagram-section" className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Instagram size={28} className="text-accent" />
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">Follow Our Journey</h2>
          </div>
          <p className="text-foreground/70 text-lg">@mzzdamselcakes on Instagram</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {instagramPosts.map((post, index) => (
            <div
              key={post.id}
              className={`group relative overflow-hidden rounded-lg aspect-square transition-all duration-700 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <img
                src={post.image || "/placeholder.svg"}
                alt="Instagram post"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-center">
                  <Instagram size={32} className="mx-auto mb-2" />
                  <p className="font-semibold">{post.likes}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-lg font-semibold transition-colors">
            <Instagram size={20} />
            Follow Us on Instagram
          </button>
        </div>
      </div>
    </section>
  )
}
