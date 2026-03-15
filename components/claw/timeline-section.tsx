"use client";

import { useRef, useEffect, useState } from "react";
import { PixelAvatar } from "./pixel-avatar";
import { TIMELINE, AGENTS, LAYER_COLORS, type TimelineItem } from "@/lib/claw-data";

// Animated counter component
function AnimatedNumber({ value, isActive, color }: { value: number; isActive: boolean; color: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimated = useRef(false);
  
  useEffect(() => {
    if (isActive && !hasAnimated.current) {
      hasAnimated.current = true;
      const duration = 1200;
      const steps = 30;
      const increment = value / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(current));
        }
      }, duration / steps);
      
      return () => clearInterval(timer);
    }
  }, [isActive, value]);
  
  return (
    <span style={{ color, fontFamily: "'Space Grotesk', sans-serif" }}>
      {displayValue}%
    </span>
  );
}

function TimelineCard({ item, isActive }: { item: TimelineItem; isActive: boolean }) {
  const agentData = item.agent ? AGENTS.find(a => a.id === item.agent) : null;
  const layerColor = agentData ? LAYER_COLORS[agentData.layer] : "#ff6200";

  const tagColor = (c: string) => {
    if (c === "up") return { borderColor: "rgba(47,192,118,.4)", color: "#2fc076", bg: "rgba(47,192,118,.1)" };
    if (c === "dn") return { borderColor: "rgba(217,64,64,.4)", color: "#d94040", bg: "rgba(217,64,64,.1)" };
    if (c === "warn") return { borderColor: "rgba(255,98,0,.4)", color: "#ff6200", bg: "rgba(255,98,0,.1)" };
    return { borderColor: "rgba(255,255,255,.1)", color: "#6a6a7a", bg: "rgba(255,255,255,.05)" };
  };

  // Indicator lights up when card has been revealed (isActive means index <= activeIndex)
  const isLit = isActive;

  return (
    <div 
      className={`relative transition-all duration-700 ${
        isActive ? 'opacity-100 translate-x-0' : 'opacity-30 translate-x-4'
      }`}
    >
      {/* Time marker */}
      <div className="absolute left-0 top-0 flex items-center gap-4">
        <div 
          className={`w-4 h-4 border-2 transition-all duration-500 ${isLit ? 'scale-125' : ''}`}
          style={{ 
            borderColor: isLit ? "#ff6200" : "rgba(255,255,255,.2)",
            backgroundColor: isLit ? "#ff6200" : "transparent"
          }}
        />
        <span className="font-mono text-sm text-white/50">{item.ts}</span>
      </div>

      {/* Card content */}
      <div className="ml-24 mt-0 pb-16">
        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          {item.agent && agentData && (
            <div className="p-1 border border-white/10 bg-black/50">
              <PixelAvatar agentId={agentData.id} size={28} />
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              {item.agent && (
                <span className="font-mono text-sm font-bold" style={{ color: layerColor }}>
                  {item.agent}
                </span>
              )}
              <span className="font-mono text-sm text-white/60">{item.label}</span>
            </div>
            {item.src && (
              <span className="font-mono text-xs text-white/30">SOURCE: {item.src}</span>
            )}
          </div>
        </div>

        {/* Text content */}
        {item.txt && (
          <p className="text-white/70 leading-relaxed mb-4 max-w-2xl">
            {item.txt}
          </p>
        )}

        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {item.tags.map((t, i) => {
              const colors = tagColor(t.c);
              return (
                <span 
                  key={i}
                  className="font-mono text-xs px-3 py-1 border"
                  style={{ 
                    borderColor: colors.borderColor,
                    color: colors.color,
                    backgroundColor: colors.bg
                  }}
                >
                  {t.t}
                </span>
              );
            })}
          </div>
        )}

        {/* Stats */}
        {item.stats && (
          <div className="grid grid-cols-3 gap-4 mb-4">
            {item.stats.map((s, i) => (
              <div key={i} className="p-4 bg-white/[0.02] border border-white/5">
                <div 
                  className="text-3xl font-bold mb-1"
                  style={{ color: s.color, fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {s.val}
                </div>
                <div className="font-mono text-xs text-white/40">{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Scenarios - The highlight moment */}
        {item.scenarios && (
          <div className="space-y-3">
            {item.scenarios.map((s, i) => (
              <div 
                key={i}
                className="flex items-start gap-6 p-5 bg-white/[0.02] border border-white/5 transition-all duration-500"
                style={{ borderLeftWidth: 3, borderLeftColor: s.color }}
              >
                <div className="text-5xl font-bold shrink-0">
                  <AnimatedNumber value={s.pct} isActive={isActive} color={s.color} />
                </div>
                <div>
                  <div className="font-bold mb-1" style={{ color: s.color }}>{s.label}</div>
                  <div className="text-white/60 text-sm leading-relaxed">{s.txt}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Next actions */}
        {item.next && (
          <div className="p-5 bg-[#ff6200]/5 border border-[#ff6200]/20">
            <div className="font-mono text-xs text-[#ff6200] tracking-wider mb-4">
              // 下一轮优先级指令 → Jack
            </div>
            <div className="space-y-2">
              {item.next.map((n, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="font-mono text-sm font-bold text-[#ff6200] shrink-0">P{i + 1}</span>
                  <span className="text-white/70">{n}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function TimelineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      const viewportHeight = window.innerHeight;
      
      // Start revealing when section enters viewport
      if (sectionTop > viewportHeight) {
        setActiveIndex(-1);
        return;
      }
      
      // Calculate progress through the section - balanced timing
      // Start when section top reaches 70% of viewport height
      const startOffset = viewportHeight * 0.7;
      const scrollProgress = (startOffset - sectionTop) / (sectionHeight * 0.85);
      const clampedProgress = Math.max(0, Math.min(1, scrollProgress));
      
      // Map progress to timeline items
      // Last two items (Mason + Carter) appear together
      const totalSteps = TIMELINE.length - 1; // Treat last two as one step
      const rawIndex = Math.floor(clampedProgress * totalSteps);
      // When reaching the second-to-last item, show all remaining items
      const newIndex = rawIndex >= TIMELINE.length - 2 
        ? TIMELINE.length - 1 
        : Math.min(rawIndex, TIMELINE.length - 1);
      setActiveIndex(newIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-20"
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-white/30 tracking-widest">03</span>
            <span className="font-mono text-sm text-white/50 tracking-wider">实战推演</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            一次真实事件怎么跑完
          </h2>
          
          {/* Incident banner */}
          <div className="flex items-center gap-4 p-4 bg-white/[0.02] border border-white/5">
            <div 
              className="w-3 h-3 bg-[#d94040]"
              style={{ animation: "blink 1s step-end infinite" }}
            />
            <span className="font-mono text-sm text-[#d94040]">ACTIVE INCIDENT</span>
            <span className="text-white/60">特朗普声明 · 美伊局势 · 原油盘面</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-0 bottom-0 w-px bg-white/10" />
          
          {/* Progress line */}
          <div 
            className="absolute left-[7px] top-0 w-px bg-[#ff6200] transition-all duration-500"
            style={{ height: `${((activeIndex + 1) / TIMELINE.length) * 100}%` }}
          />

          {/* Timeline items */}
          <div className="space-y-0">
            {TIMELINE.map((item, index) => {
              // Last two items (Mason + Carter) appear together
              const isLastTwo = index >= TIMELINE.length - 2;
              const lastTwoActive = activeIndex >= TIMELINE.length - 2;
              const isActive = isLastTwo ? lastTwoActive : index <= activeIndex;
              
              return (
                <TimelineCard 
                  key={index}
                  item={item}
                  isActive={isActive}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
