"use client"

import { useEffect, useState } from "react"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })
    const element = document.getElementById("about-section")
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" id="about-section" className="py-12 sm:py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500">
              <img
                src="/professional-baker-decorating-beautiful-cake-in-ki.jpg"
                alt="MzzDamsel Cakes - Cake in the Making"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              About MzzDamsel Cakes
            </h2>
            <p className="text-foreground/80 text-base sm:text-lg mb-4 leading-relaxed">
              We're passionate about creating premium, custom cakes and desserts that celebrate life's special moments.
              With over a decade of expertise, we've perfected the art of combining quality ingredients with artistic
              design.
            </p>
            <p className="text-foreground/80 text-base sm:text-lg mb-8 leading-relaxed">
              Every cake is handcrafted by our team of trained bakers who take pride in delivering excellence. From
              intimate gatherings to grand celebrations, we bring your dessert dreams to life.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="p-4 sm:p-6 bg-secondary/20 rounded-xl border border-secondary/30 hover:border-accent/50 transition-colors duration-300">
                <h3 className="font-semibold text-foreground mb-2 text-lg">Fast Delivery</h3>
                <p className="text-foreground/70 text-sm">Express orders available within 24 hours</p>
              </div>
              <div className="p-4 sm:p-6 bg-secondary/20 rounded-xl border border-secondary/30 hover:border-accent/50 transition-colors duration-300">
                <h3 className="font-semibold text-foreground mb-2 text-lg">Custom Designs</h3>
                <p className="text-foreground/70 text-sm">Personalized cakes for your unique vision</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
