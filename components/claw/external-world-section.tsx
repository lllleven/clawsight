"use client";

import React, { useEffect, useRef, useState } from "react";

export function ExternalWorldSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = sectionRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;

      // Calculate progress through the section (0 to 1)
      const scrolled = viewportHeight - rect.top;
      const totalScrollable = sectionHeight + viewportHeight;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animation phases based on scroll progress
  const phase1Start = 0.05;
  const phase1End = 0.25;
  const phase2Start = 0.25;
  const phase2End = 0.45;
  const phase3Start = 0.45;
  const phase3End = 0.75;

  // Phase 1: First line appears
  const line1Opacity = scrollProgress < phase1Start ? 0 :
    scrollProgress < phase1End ? (scrollProgress - phase1Start) / (phase1End - phase1Start) : 1;
  const line1Y = scrollProgress < phase1End ? 30 * (1 - line1Opacity) :
    scrollProgress > phase2End ? -60 * ((scrollProgress - phase2End) / (phase3End - phase2End)) : 0;

  // Phase 2: Second line appears
  const line2Opacity = scrollProgress < phase2Start ? 0 :
    scrollProgress < phase2End ? (scrollProgress - phase2Start) / (phase2End - phase2Start) : 1;
  const line2Y = scrollProgress < phase2End ? 30 * (1 - line2Opacity) :
    scrollProgress > phase2End ? -60 * ((scrollProgress - phase2End) / (phase3End - phase2End)) : 0;

  // Phase 3: Overview appears
  const overviewOpacity = scrollProgress < phase3Start ? 0 :
    scrollProgress < phase3End ? (scrollProgress - phase3Start) / (phase3End - phase3Start) : 1;
  const overviewY = 40 * (1 - overviewOpacity);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[300vh] bg-black"
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Section label */}
        <div
          className="absolute top-24 left-1/2 -translate-x-1/2 font-mono text-sm text-white/40 tracking-widest"
          style={{
            opacity: line1Opacity,
            transform: `translateY(${20 * (1 - line1Opacity)}px)`,
          }}
        >
          外部世界
        </div>

        {/* Main content container */}
        <div className="relative flex flex-col items-center justify-center px-8 max-w-5xl mx-auto text-center">
          {/* Line 1: Data sources */}
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              opacity: line1Opacity,
              transform: `translateY(${line1Y}px)`,
              transition: "transform 0.1s ease-out",
              background: "linear-gradient(180deg, #7dd3e8 0%, #5ba3b5 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            政府官网、通讯社、目击视频…
          </h2>

          {/* Line 2: Tagline */}
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-bold mt-4 leading-tight"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              opacity: line2Opacity,
              transform: `translateY(${line2Y}px)`,
              transition: "transform 0.1s ease-out",
              background: "linear-gradient(180deg, #9cb8c2 0%, #6a8a94 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            超乎想象的渠道
          </h2>

          {/* Overview paragraph */}
          <div
            className="mt-16 max-w-3xl"
            style={{
              opacity: overviewOpacity,
              transform: `translateY(${overviewY}px)`,
              transition: "transform 0.1s ease-out",
            }}
          >
            <p className="text-base md:text-lg text-white/60 leading-relaxed">
              不只是获取信息，更是深刻理解。追踪进展，连接线索，验证来源，推演影响，
              <span className="text-white/90">由多个 Agent 动态协作</span>，
              把零散信息，转化为完整洞察。
            </p>
          </div>
        </div>

        {/* Subtle background gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 50% 40%, rgba(100,160,180,0.08) 0%, transparent 60%)",
            opacity: overviewOpacity,
          }}
        />
      </div>
    </section>
  );
}
