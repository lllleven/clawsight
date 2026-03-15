"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

const displayFeatures = [
  { label: "HDR 峰值亮度", value: "1600", unit: "尼特" },
  { label: "HDR 持续亮度", value: "1000", unit: "尼特" },
  { label: "对比度", value: "1000000:1", unit: "" },
  { label: "色彩", value: "10亿", unit: "色" },
  { label: "最高刷新率", value: "120", unit: "Hz" },
  { label: "最低亮度", value: "1", unit: "尼特" },
]

export function DisplaySection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="display"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-secondary/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll opacity-0">
          <p className="text-accent text-sm font-medium tracking-wider mb-4">
            显示屏
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Liquid 视网膜 XDR
            <br />
            <span className="text-muted-foreground">所见格外精彩</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            无论是在光线强烈的户外，还是需要暗光环境的工作室，看起来都更舒服。惊艳的 Liquid 视网膜 XDR 显示屏，HDR 峰值亮度达 1600 尼特。
          </p>
        </div>

        {/* Display Image */}
        <div className="relative w-full max-w-5xl mx-auto mb-16 animate-on-scroll opacity-0">
          <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl shadow-accent/10">
            <Image
              src="/images/display.jpg"
              alt="Liquid 视网膜 XDR 显示屏"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Display Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {displayFeatures.map((feature, index) => (
            <div
              key={feature.label}
              className="text-center p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border hover:border-accent/30 transition-all animate-on-scroll opacity-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
                {feature.value}
                <span className="text-lg text-accent">{feature.unit}</span>
              </div>
              <p className="text-xs text-muted-foreground">{feature.label}</p>
            </div>
          ))}
        </div>

        {/* ProMotion Feature */}
        <div className="mt-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-on-scroll opacity-0">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              ProMotion 技术
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              ProMotion 自适应刷新率技术可根据屏幕上内容的移动速度自动调节刷新率，最高可达 120Hz，无论是滚动浏览还是玩游戏，都格外流畅灵敏。
            </p>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-accent via-accent to-accent/50 rounded-full animate-pulse" />
              </div>
              <span className="text-accent font-medium">120Hz</span>
            </div>
          </div>
          <div className="animate-on-scroll opacity-0" style={{ animationDelay: "0.2s" }}>
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              纳米纹理屏
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              对于光线较强的工作环境，无论室内还是户外，选配纳米纹理显示屏都可以尽可能减少反光，消除干扰，同时确保出色观感。
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-card/50 rounded-xl">
                <div className="text-lg font-bold text-foreground">减少</div>
                <div className="text-xs text-muted-foreground">反光</div>
              </div>
              <div className="text-center p-4 bg-card/50 rounded-xl">
                <div className="text-lg font-bold text-foreground">清晰</div>
                <div className="text-xs text-muted-foreground">可见</div>
              </div>
              <div className="text-center p-4 bg-card/50 rounded-xl">
                <div className="text-lg font-bold text-foreground">户外</div>
                <div className="text-xs text-muted-foreground">适用</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
