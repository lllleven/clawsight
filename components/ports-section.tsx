"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { Usb, MonitorSpeaker, CreditCard, Headphones, Plug } from "lucide-react"

const ports = [
  {
    name: "雷雳端口",
    description: "三个雷雳 5 端口，支持高速数据传输和外接显示器",
    icon: Usb,
  },
  {
    name: "HDMI 端口",
    description: "直接连接电视或显示器，支持 8K 分辨率",
    icon: MonitorSpeaker,
  },
  {
    name: "SDXC 卡插槽",
    description: "直接读取相机存储卡，无需转接器",
    icon: CreditCard,
  },
  {
    name: "耳机插孔",
    description: "支持高阻抗耳机，带来专业级音质",
    icon: Headphones,
  },
  {
    name: "MagSafe 端口",
    description: "磁吸充电，安全便捷，支持快速充电",
    icon: Plug,
  },
]

const displaySupport = [
  { chip: "M5", displays: "2 台", resolution: "6K@60Hz" },
  { chip: "M5 Pro", displays: "3 台", resolution: "6K@60Hz" },
  { chip: "M5 Max", displays: "4 台", resolution: "8K@60Hz" },
]

export function PortsSection() {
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
      id="ports"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-secondary/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll opacity-0">
          <p className="text-accent text-sm font-medium tracking-wider mb-4">
            接口与连接
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            丰富接口
            <br />
            <span className="text-muted-foreground">连接无限可能</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            配备雷雳端口、HDMI 端口、SDXC 卡插槽和 MagSafe 端口，满足你的各种连接需求。
          </p>
        </div>

        {/* Laptop Side Image */}
        <div className="relative w-full max-w-4xl mx-auto mb-16 animate-on-scroll opacity-0">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
            <Image
              src="/images/laptop-side.jpg"
              alt="ProBook 接口展示"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Ports Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-20">
          {ports.map((port, index) => (
            <div
              key={port.name}
              className="group p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border hover:border-accent/30 hover:bg-card transition-all animate-on-scroll opacity-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 mb-4 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <port.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">{port.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {port.description}
              </p>
            </div>
          ))}
        </div>

        {/* Display Support */}
        <div className="animate-on-scroll opacity-0">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            多屏显示支持
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {displaySupport.map((item, index) => (
              <div
                key={item.chip}
                className="text-center p-8 bg-card rounded-2xl border border-border"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl font-bold text-foreground mb-2">
                  {item.chip}
                </div>
                <div className="text-accent text-lg font-medium mb-1">
                  最多 {item.displays}
                </div>
                <div className="text-sm text-muted-foreground">
                  外接显示器 · {item.resolution}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
