"use client";

import { useRef, useEffect, useState, useCallback } from "react";

const VALUES = [
  {
    num: "01",
    title: "更快发现",
    subtitle: "从原始流到一手抓取",
    desc: "Jack 持续侦察外部世界，维护信源权重，确保第一时间获取关键信息流。",
    color: "#ff6200",
    metric: "< 1min",
    metricLabel: "信息延迟",
  },
  {
    num: "02", 
    title: "更少误判",
    subtitle: "核查链路与低信度退回机制",
    desc: "Claire 交叉验证每条信息，低可信度自动退回补充核实，杜绝噪音污染决策链。",
    color: "#2fc076",
    metric: "0.91",
    metricLabel: "高可信阈值",
  },
  {
    num: "03",
    title: "更可行动",
    subtitle: "情景树、历史基准与下一轮议程",
    desc: "Mason 构建三级情景地图，Arthur 对标历史响应，Carter 输出可直接执行的研究优先级。",
    color: "#2a8cff",
    metric: "3",
    metricLabel: "情景分支",
  },
];

export function ValueSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isSwitching = useRef(false);

  // Track section positioning state
  const hasReachedPosition = useRef(false);
  const scrollLockCount = useRef(0);

  // Handle wheel events for step-by-step navigation
  const handleWheel = useCallback((e: WheelEvent) => {
    if (!sectionRef.current) return;
    
    const rect = sectionRef.current.getBoundingClientRect();
    
    // Section must be at top of viewport (with small tolerance) before starting card switching
    // This ensures user scrolls to the exact position first
    const isSectionAtTop = rect.top <= 50 && rect.top >= -100;
    const isSectionInView = rect.top <= 150 && rect.bottom >= window.innerHeight - 50;
    
    if (!isSectionInView) {
      hasReachedPosition.current = false;
      scrollLockCount.current = 0;
      return;
    }

    // If section hasn't reached top position yet, let normal scrolling happen
    if (!isSectionAtTop && !hasReachedPosition.current) {
      return; // Allow normal scroll to bring section to top
    }

    // Mark that we've reached the correct position
    if (isSectionAtTop && !hasReachedPosition.current) {
      hasReachedPosition.current = true;
      scrollLockCount.current = 0;
      e.preventDefault();
      
      // Initial lock to let user see the first card
      isSwitching.current = true;
      setTimeout(() => {
        isSwitching.current = false;
      }, 500);
      return;
    }

    // Lock scrolling when in this section
    const isAtStart = activeIndex === 0 && e.deltaY < 0;
    const isAtEnd = activeIndex === VALUES.length - 1 && e.deltaY > 0;
    
    if (!isAtStart && !isAtEnd) {
      e.preventDefault();
    } else {
      hasReachedPosition.current = false; // Reset when leaving
      return;
    }

    // Strict lock: only one switch at a time
    if (isSwitching.current) {
      return;
    }

    // For the first module, require extra scroll before moving to second
    if (activeIndex === 0 && e.deltaY > 0) {
      scrollLockCount.current++;
      if (scrollLockCount.current < 3) {
        isSwitching.current = true;
        setTimeout(() => {
          isSwitching.current = false;
        }, 250);
        return;
      }
    }

    // Determine direction and switch only one step
    const direction = e.deltaY > 0 ? 1 : -1;
    
    isSwitching.current = true;
    scrollLockCount.current = 0;
    setActiveIndex(prev => {
      const next = prev + direction;
      return Math.max(0, Math.min(VALUES.length - 1, next));
    });

    // Unlock after animation completes
    setTimeout(() => {
      isSwitching.current = false;
    }, 700);
  }, [activeIndex]);

  useEffect(() => {
    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  return (
    <section 
      ref={sectionRef} 
      className="relative"
      style={{ height: `${VALUES.length * 60 + 100}vh` }}
    >
      {/* Top fade transition from previous section */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/80 to-transparent pointer-events-none z-20" />
      
      {/* Bottom fade transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent pointer-events-none z-20" />

      {/* Sticky container - stays fixed while parent scrolls */}
      <div className="sticky top-0 min-h-screen flex flex-col justify-center py-20 overflow-hidden">
        {/* Background gradient */}
        <div 
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse at 50% 100%, ${VALUES[activeIndex].color}10 0%, transparent 50%)`
          }}
        />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          {/* Section header */}
          <div className="mb-12 text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12 bg-white/20" />
              <span className="font-mono text-xs text-white/30 tracking-widest">04</span>
              <span className="font-mono text-sm text-white/50 tracking-wider">核心价值</span>
              <div className="h-px w-12 bg-white/20" />
            </div>
            <h2 
              className="text-4xl md:text-6xl font-bold mb-6" 
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span style={{ color: '#ff6200' }}>ClawSight</span>
              <span className="text-white">一个永不休息的研究团队</span>
            </h2>
            <p className="text-white/50 max-w-3xl mx-auto text-lg">
              在短时间内打通底层逻辑，拆解复杂模型，自主查数据、做计算，自我纠正，持续性跟进，并自动化交付
            </p>
          </div>

          {/* Value cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {VALUES.map((value, index) => {
              const isActive = activeIndex === index;
              const isPast = activeIndex > index;
              
              return (
                <div
                  key={value.num}
                  onClick={() => setActiveIndex(index)}
                  className="relative p-8 border transition-all duration-500 ease-out cursor-pointer"
                  style={{ 
                    backgroundColor: isActive ? `${value.color}10` : 'rgba(255,255,255,0.02)',
                    borderColor: isActive ? `${value.color}40` : 'rgba(255,255,255,0.05)',
                    transform: isActive ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                    boxShadow: isActive 
                      ? `0 20px 40px -12px ${value.color}30, 0 0 0 1px ${value.color}20`
                      : 'none',
                  }}
                >
                  {/* Glow effect when active */}
                  <div 
                    className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(ellipse at 50% 0%, ${value.color}15 0%, transparent 70%)`,
                      opacity: isActive ? 1 : 0,
                    }}
                  />

                  {/* Number */}
                  <div 
                    className="text-7xl font-bold absolute top-4 right-4 transition-all duration-500"
                    style={{ 
                      color: value.color, 
                      fontFamily: "'Space Grotesk', sans-serif",
                      opacity: isActive ? 0.3 : 0.1,
                    }}
                  >
                    {value.num}
                  </div>

                  {/* Metric */}
                  <div className="mb-6 relative z-10">
                    <div 
                      className="text-4xl font-bold transition-all duration-500"
                      style={{ 
                        color: value.color, 
                        fontFamily: "'Space Grotesk', sans-serif",
                        textShadow: isActive ? `0 0 20px ${value.color}50` : 'none',
                      }}
                    >
                      {value.metric}
                    </div>
                    <div 
                      className="font-mono text-xs mt-1 transition-colors duration-500"
                      style={{ color: isActive ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.4)' }}
                    >
                      {value.metricLabel}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 
                    className="text-2xl font-bold mb-2 relative z-10 transition-colors duration-500" 
                    style={{ 
                      fontFamily: "'Space Grotesk', sans-serif",
                      color: isActive ? '#fff' : 'rgba(255,255,255,0.9)',
                    }}
                  >
                    {value.title}
                  </h3>
                  <p 
                    className="font-mono text-sm mb-4 relative z-10 transition-all duration-500" 
                    style={{ 
                      color: value.color,
                      opacity: isActive ? 1 : 0.7,
                    }}
                  >
                    {value.subtitle}
                  </p>
                  <p 
                    className="leading-relaxed relative z-10 transition-colors duration-500"
                    style={{ color: isActive ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.6)' }}
                  >
                    {value.desc}
                  </p>

                  {/* Bottom accent bar */}
                  <div 
                    className="absolute bottom-0 left-0 h-1 transition-all duration-500"
                    style={{ 
                      backgroundColor: value.color,
                      width: isActive || isPast ? '100%' : '0%',
                      opacity: isActive ? 1 : isPast ? 0.3 : 0,
                    }}
                  />

                  {/* Active indicator dot */}
                  <div 
                    className="absolute -left-2 top-1/2 w-1 h-8 rounded-full transition-all duration-500"
                    style={{
                      backgroundColor: value.color,
                      opacity: isActive ? 1 : 0,
                      transform: `translateY(-50%) scaleY(${isActive ? 1 : 0})`,
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* Progress indicator */}
          <div className="flex justify-center gap-3 mt-8">
            {VALUES.map((value, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className="h-1 rounded-full transition-all duration-500"
                style={{
                  width: activeIndex === index ? '48px' : '24px',
                  backgroundColor: activeIndex >= index ? value.color : 'rgba(255,255,255,0.1)',
                }}
              />
            ))}
          </div>

          {/* CTA Button */}
          <div className="flex justify-center mt-12">
            <button className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold transition-all duration-300 hover:border-white/40 hover:bg-white/5">
              进入 Agent 控制台
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
