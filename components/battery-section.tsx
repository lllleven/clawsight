"use client"

import { useEffect, useRef, useState } from "react"
import { Battery, Zap, Clock } from "lucide-react"

export function BatterySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [batteryLevel, setBatteryLevel] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in")
            
            // Animate battery level
            if (!hasAnimated.current && entry.target.id === "battery-animation") {
              hasAnimated.current = true
              let level = 0
              const timer = setInterval(() => {
                level += 2
                if (level >= 100) {
                  setBatteryLevel(100)
                  clearInterval(timer)
                } else {
                  setBatteryLevel(level)
                }
              }, 30)
            }
          }
        })
      },
      { threshold: 0.3 }
    )

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="battery"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll opacity-0">
          <p className="text-accent text-sm font-medium tracking-wider mb-4">
            电池续航
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            最长可达 24 小时
            <br />
            <span className="text-muted-foreground">从早用到晚</span>
          </h2>
        </div>

        {/* Battery Animation */}
        <div
          id="battery-animation"
          className="max-w-2xl mx-auto mb-20 animate-on-scroll opacity-0"
        >
          <div className="relative">
            {/* Battery Container */}
            <div className="relative h-32 bg-secondary rounded-3xl overflow-hidden border-4 border-muted">
              {/* Battery Level */}
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent via-accent to-accent/80 transition-all duration-100 ease-linear"
                style={{ width: `${batteryLevel}%` }}
              />
              {/* Battery Percentage */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold text-foreground">
                  {batteryLevel}%
                </span>
              </div>
            </div>
            {/* Battery Cap */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-3 h-12 bg-muted rounded-r-lg" />
          </div>
          
          {/* Battery Stats */}
          <div className="flex justify-center gap-8 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">24</div>
              <div className="text-sm text-muted-foreground">小时续航</div>
            </div>
            <div className="w-px bg-border" />
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">30</div>
              <div className="text-sm text-muted-foreground">分钟快充至 50%</div>
            </div>
            <div className="w-px bg-border" />
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">+14</div>
              <div className="text-sm text-muted-foreground">小时比 Intel 版</div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-card rounded-2xl border border-border animate-on-scroll opacity-0">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-secondary flex items-center justify-center">
              <Battery className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">全天续航</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              无论是写代码、学习还是在线刷剧，不用总是担心电量，一心一意追寻热爱就好。
            </p>
          </div>

          <div
            className="text-center p-8 bg-card rounded-2xl border border-border animate-on-scroll opacity-0"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-secondary flex items-center justify-center">
              <Zap className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">快速充电</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              需要充电时，快速充电功能只需 30 分钟，就能充至最高 50% 电量。
            </p>
          </div>

          <div
            className="text-center p-8 bg-card rounded-2xl border border-border animate-on-scroll opacity-0"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-secondary flex items-center justify-center">
              <Clock className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">性能不减</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              接不接电源，各机型的性能都一样火力全开，随时随地全速运转。
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
