"use client";

import { useRef, useEffect, useState } from "react";

export function FooterCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="prospective" ref={sectionRef} className="relative min-h-screen overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(0.4)" }}
      >
        <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/26.03.152-DZz2El0TzbuXw9UVRVRpcVY7kZaTOX.mp4" type="video/mp4" />
      </video>

      {/* Overlay for extra darkening */}
      <div className="absolute inset-0 bg-black/30" />
      
      {/* Top fade transition from previous section */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black/90 to-transparent pointer-events-none z-10" />

      {/* Content */}
      <div 
        className={`relative z-10 text-center px-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <h2 
          className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <span style={{ color: "#ff6200" }}>链接信息和构想</span>
          <span className="text-white">，做出更快、更明智的抉择</span>
        </h2>
      </div>

      {/* Back to top */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col items-center gap-2 text-white/40 hover:text-white/70 transition-colors group"
        >
          <span className="text-xs font-mono tracking-wider">回到顶部</span>
          <svg 
            className="w-4 h-4 animate-bounce" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
