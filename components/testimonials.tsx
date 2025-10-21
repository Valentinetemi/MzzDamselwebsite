"use client"

import { useEffect, useState } from "react"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Chioma Okafor",
    role: "Event Planner",
    content:
      "MzzDamsel Cakes delivered the most stunning wedding cake I've ever seen. The taste was as beautiful as the design!",
    rating: 5,
    image: "/professional-woman-headshot.jpg",
  },
  {
    id: 2,
    name: "Tunde Adeyemi",
    role: "Business Owner",
    content:
      "Fast, reliable, and absolutely delicious. They made my corporate event memorable with their custom designs.",
    rating: 5,
    image: "/professional-man-headshot.jpg",
  },
  {
    id: 3,
    name: "Zainab Hassan",
    role: "Bride",
    content:
      "The attention to detail is incredible. Every bite was perfection. Highly recommended for any celebration!",
    rating: 5,
    image: "/professional-woman-smiling-headshot.jpg",
  },
]

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })
    const element = document.getElementById("testimonials-section")
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="testimonials" id="testimonials-section" className="py-12 sm:py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            What Our Clients Say
          </h2>
          <p className="text-foreground/70 text-base sm:text-lg">Trusted by thousands of happy customers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`bg-card p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground/80 mb-6 leading-relaxed italic text-sm sm:text-base">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-accent/30"
                />
                <div>
                  <h4 className="font-semibold text-foreground text-sm sm:text-base">{testimonial.name}</h4>
                  <p className="text-foreground/60 text-xs sm:text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
