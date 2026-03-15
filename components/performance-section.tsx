"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Cpu, Zap, Gauge, Sparkles } from "lucide-react"

const chips = [
  {
    name: "M5",
    description: "速度快出新境界，设备端 AI 高能表现，非常适合高校学生、商务用户以及满怀热情的创作新锐。",
    speedBoost: "6x",
    icon: Cpu,
  },
  {
    name: "M5 Pro",
    description: "性能更为强悍，是科学家、工程师、软件开发者和专业创意人士处理繁重项目的重磅利器。",
    speedBoost: "7.8x",
    icon: Zap,
  },
  {
    name: "M5 Max",
    description: "为专业级笔电打造的最强芯片，助力 3D 特效艺术家、AI 开发者和电影作曲家们大显身手。",
    speedBoost: "8x",
    icon: Sparkles,
  },
]

const stats = [
  { label: "AI 性能提升", value: "8x", suffix: "倍" },
  { label: "图形处理速度", value: "3x", suffix: "倍" },
  { label: "神经网络引擎", value: "40", suffix: "核心" },
  { label: "内存带宽", value: "800", suffix: "GB/s" },
]

function AnimatedCounter({
  value,
  suffix,
  duration = 2000,
}: {
  value: string
  suffix: string
  duration?: number
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true
            const numValue = parseFloat(value)
            const steps = 60
            const increment = numValue / steps
            let current = 0
            const timer = setInterval(() => {
              current += increment
              if (current >= numValue) {
                setCount(numValue)
                clearInterval(timer)
              } else {
                setCount(current)
              }
            }, duration / steps)
          }
        })
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value, duration])

  return (
    <div ref={ref} className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground">
      {count.toFixed(value.includes(".") ? 1 : 0)}
      <span className="text-accent">{suffix}</span>
    </div>
  )
}

export function PerformanceSection() {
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
      id="performance"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll opacity-0">
          <p className="text-accent text-sm font-medium tracking-wider mb-4">
            性能
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            M5、M5 Pro、M5 Max
            <br />
            <span className="text-muted-foreground">要多快请自选</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            我们迄今最先进的专业级笔电芯片在此集结。M5 全系每款芯片，都有着超凡的单线程和多线程中央处理器性能。
          </p>
        </div>

        {/* Chip Image */}
        <div className="relative w-full max-w-3xl mx-auto mb-20 animate-on-scroll opacity-0">
          <div className="relative aspect-square rounded-3xl overflow-hidden">
            <Image
              src="/images/chip.jpg"
              alt="M5 芯片"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center animate-on-scroll opacity-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Chips Comparison */}
        <div className="grid md:grid-cols-3 gap-6">
          {chips.map((chip, index) => (
            <div
              key={chip.name}
              className="group relative bg-card border border-border rounded-2xl p-8 hover:border-accent/50 transition-all duration-300 animate-on-scroll opacity-0"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <chip.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{chip.name}</h3>
                  <p className="text-accent text-sm">
                    速度提升至 {chip.speedBoost}
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {chip.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
