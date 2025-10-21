"use client"

import { useState } from "react"
import { ShoppingBag, Menu, X } from 'lucide-react'

interface HeaderProps {
  isScrolled: boolean
}

export default function Header({ isScrolled }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  const handleNavClick = () => {
    setIsOpen(false)
  }

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center hover:scale-110 transition-transform duration-300">
              <span className="text-accent-foreground font-serif text-lg font-bold">M</span>
            </div>
            <span className="font-serif text-lg sm:text-xl font-bold text-foreground hidden sm:inline">MzzDamsel</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <a href="#about" className="text-foreground hover:text-accent transition-colors duration-300 font-medium">
              About
            </a>
            <a href="#products" className="text-foreground hover:text-accent transition-colors duration-300 font-medium">
              Products
            </a>
            <a href="#testimonials" className="text-foreground hover:text-accent transition-colors duration-300 font-medium">
              Reviews
            </a>
            <a href="#contact" className="text-foreground hover:text-accent transition-colors duration-300 font-medium">
              Contact
            </a>
          </nav>

          {/* CTA and Mobile Menu */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button onClick={scrollToContact} className="hidden sm:flex items-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-4 py-2 rounded-lg transition-all hover:shadow-lg hover:scale-105 duration-300 font-semibold">
              <ShoppingBag size={18} />
              <span>Order Now</span>
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground hover:text-accent transition-colors duration-300">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3 animate-fade-in-up border-t border-accent/20">
            <a href="#about" onClick={handleNavClick} className="text-foreground hover:text-accent transition-colors duration-300 py-2 font-medium">
              About
            </a>
            <a href="#products" onClick={handleNavClick} className="text-foreground hover:text-accent transition-colors duration-300 py-2 font-medium">
              Products
            </a>
            <a href="#testimonials" onClick={handleNavClick} className="text-foreground hover:text-accent transition-colors duration-300 py-2 font-medium">
              Reviews
            </a>
            <a href="#contact" onClick={handleNavClick} className="text-foreground hover:text-accent transition-colors duration-300 py-2 font-medium">
              Contact
            </a>
            <button onClick={scrollToContact} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground px-4 py-2 rounded-lg transition-all flex items-center justify-center gap-2 font-semibold hover:shadow-lg">
              <ShoppingBag size={18} />
              <span>Order Now</span>
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
