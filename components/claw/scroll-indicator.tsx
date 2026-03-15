"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export function ScrollIndicator() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY < window.innerHeight * 0.3);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-30">
      <div className="relative group cursor-pointer">
        {/* Square container */}
        <div className="relative w-36 h-14 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          {/* Animated border with traveling highlight */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 144 56">
            {/* Base border */}
            <rect
              x="0.5"
              y="0.5"
              width="143"
              height="55"
              fill="none"
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="1"
            />
            {/* Animated traveling light */}
            <rect
              x="0.5"
              y="0.5"
              width="143"
              height="55"
              fill="none"
              stroke="url(#travelingLight)"
              strokeWidth="1.5"
              className="traveling-border"
            />
            <defs>
              <linearGradient id="travelingLight" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="transparent">
                  <animate 
                    attributeName="stop-color" 
                    values="transparent;rgba(255,98,0,0.8);transparent" 
                    dur="2s" 
                    repeatCount="indefinite"
                  />
                </stop>
                <stop offset="50%" stopColor="rgba(255,98,0,0.8)">
                  <animate 
                    attributeName="stop-color" 
                    values="rgba(255,98,0,0.8);transparent;rgba(255,98,0,0.8)" 
                    dur="2s" 
                    repeatCount="indefinite"
                  />
                </stop>
                <stop offset="100%" stopColor="transparent">
                  <animate 
                    attributeName="stop-color" 
                    values="transparent;rgba(255,98,0,0.8);transparent" 
                    dur="2s" 
                    repeatCount="indefinite"
                  />
                </stop>
              </linearGradient>
            </defs>
          </svg>

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#ff6200]/60" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#ff6200]/60" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#ff6200]/60" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#ff6200]/60" />

          {/* Content */}
          <div className="flex items-center gap-2 text-white/70">
            <span className="font-mono text-xs tracking-wider">滚动浏览</span>
            <ChevronDown className="w-4 h-4 animate-float" />
          </div>
        </div>

        {/* Subtle glow on hover */}
        <div 
          className="absolute inset-0 blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(255,98,0,0.6), transparent 70%)",
          }}
        />
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(4px);
          }
        }
        .animate-float {
          animation: float 2s ease-in-out infinite;
        }
        .traveling-border {
          stroke-dasharray: 398;
          stroke-dashoffset: 398;
          animation: travel 3s linear infinite;
        }
        @keyframes travel {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
}
