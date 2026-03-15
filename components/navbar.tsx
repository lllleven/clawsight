"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"

const navItems = [
  { name: "概览", href: "#hero" },
  { name: "性能", href: "#performance" },
  { name: "显示屏", href: "#display" },
  { name: "电池", href: "#battery" },
  { name: "接口", href: "#ports" },
  { name: "购买", href: "#buy" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <Link href="#hero" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-foreground flex items-center justify-center">
              <span className="text-background text-xs font-bold">P</span>
            </div>
            <span className="text-sm font-medium text-foreground/80">ProBook</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="#buy"
              className="text-xs bg-accent hover:bg-accent/90 text-accent-foreground px-4 py-1.5 rounded-full transition-colors"
            >
              立即购买
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-t border-border">
          <div className="px-4 py-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="#buy"
              className="block text-sm bg-accent hover:bg-accent/90 text-accent-foreground px-4 py-2 rounded-full text-center transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              立即购买
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
