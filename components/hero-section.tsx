"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("slide-up")
          }
        })
      },
      { threshold: 0.1 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/20" />

      {/* Content */}
      <div
        ref={heroRef}
        className="relative z-10 text-center px-4 opacity-0"
        style={{ animationDelay: "0.2s" }}
      >
        <p className="text-accent text-sm font-medium tracking-wider mb-4">
          全新发布
        </p>
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-foreground mb-6">
          ProBook
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl text-muted-foreground font-light mb-4">
          全员疾速派
        </p>
        <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto mb-8">
          M5、M5 Pro 和 M5 Max 现已集结
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-full text-sm font-medium transition-all hover:scale-105">
            进一步了解
          </button>
          <button className="bg-transparent border border-accent text-accent hover:bg-accent/10 px-8 py-3 rounded-full text-sm font-medium transition-all hover:scale-105">
            立即购买
          </button>
        </div>
      </div>

      {/* Product Image */}
      <div className="relative w-full max-w-4xl mx-auto mt-12 px-4">
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
          <Image
            src="/images/laptop-hero.jpg"
            alt="ProBook 笔记本电脑"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  )
}
