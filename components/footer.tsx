"use client"

import { Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                <span className="text-foreground font-serif text-lg font-bold">M</span>
              </div>
              <span className="font-serif text-lg font-bold">MzzDamsel</span>
            </div>
            <p className="text-background/80 text-sm">
              Premium cakes and desserts crafted with love for your special moments.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <a href="#about" className="hover:text-background transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-background transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-background transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-background transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Custom Cakes
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Express Delivery
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Corporate Orders
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Consultations
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-accent hover:bg-accent/90 flex items-center justify-center transition-colors"
              >
                <Instagram size={20} className="text-foreground" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-accent hover:bg-accent/90 flex items-center justify-center transition-colors"
              >
                <Facebook size={20} className="text-foreground" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-accent hover:bg-accent/90 flex items-center justify-center transition-colors"
              >
                <Twitter size={20} className="text-foreground" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-background/70">
            <p>&copy; 2025 MzzDamsel Cakes. All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-background transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-background transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
