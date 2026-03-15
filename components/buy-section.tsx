"use client"

import { useEffect, useRef, useState } from "react"
import { Check, ChevronRight } from "lucide-react"

const products = [
  {
    name: "ProBook 14",
    chip: "M5",
    price: "12,999",
    originalPrice: "14,999",
    features: [
      "14 英寸 Liquid 视网膜 XDR 显示屏",
      "M5 芯片 (10 核 CPU + 10 核 GPU)",
      "16GB 统一内存",
      "512GB 固态硬盘",
      "最长 18 小时电池续航",
    ],
    color: "银色",
    tag: "入门之选",
  },
  {
    name: "ProBook 14",
    chip: "M5 Pro",
    price: "16,999",
    originalPrice: "18,999",
    features: [
      "14 英寸 Liquid 视网膜 XDR 显示屏",
      "M5 Pro 芯片 (12 核 CPU + 18 核 GPU)",
      "24GB 统一内存",
      "512GB 固态硬盘",
      "最长 22 小时电池续航",
    ],
    color: "深空黑色",
    tag: "热门推荐",
    featured: true,
  },
  {
    name: "ProBook 16",
    chip: "M5 Max",
    price: "27,999",
    originalPrice: "29,999",
    features: [
      "16 英寸 Liquid 视网膜 XDR 显示屏",
      "M5 Max 芯片 (16 核 CPU + 40 核 GPU)",
      "48GB 统一内存",
      "1TB 固态硬盘",
      "最长 24 小时电池续航",
    ],
    color: "深空黑色",
    tag: "专业之选",
  },
]

export function BuySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [selectedProduct, setSelectedProduct] = useState(1)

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
      id="buy"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll opacity-0">
          <p className="text-accent text-sm font-medium tracking-wider mb-4">
            立即购买
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            选择你的 ProBook
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            选择适合你的配置，开启高效创作之旅
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              onClick={() => setSelectedProduct(index)}
              className={`relative p-6 lg:p-8 rounded-3xl border-2 transition-all cursor-pointer animate-on-scroll opacity-0 ${
                selectedProduct === index
                  ? "border-accent bg-card"
                  : "border-border bg-card/50 hover:border-muted"
              } ${product.featured ? "md:-mt-4 md:mb-4" : ""}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Tag */}
              <div className="flex items-center justify-between mb-6">
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${
                    product.featured
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {product.tag}
                </span>
                {selectedProduct === index && (
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                    <Check className="w-4 h-4 text-accent-foreground" />
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground">{product.name}</h3>
                <p className="text-accent font-medium">{product.chip}</p>
                <p className="text-sm text-muted-foreground mt-1">{product.color}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-foreground">
                    ¥{product.price}
                  </span>
                  <span className="text-sm text-muted-foreground line-through">
                    ¥{product.originalPrice}
                  </span>
                </div>
                <p className="text-xs text-accent mt-1">起售价</p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-3 rounded-full text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                  selectedProduct === index
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                立即购买
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Additional Options */}
        <div className="mt-16 text-center animate-on-scroll opacity-0">
          <p className="text-muted-foreground mb-6">
            更多配置选项？定制你的专属 ProBook
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-3 rounded-full bg-secondary text-foreground hover:bg-secondary/80 text-sm font-medium transition-all">
              比较各款机型
            </button>
            <button className="px-8 py-3 rounded-full bg-transparent border border-border text-foreground hover:bg-secondary text-sm font-medium transition-all">
              查看全部配置
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
