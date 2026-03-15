"use client";

import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/5' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="/images/clawsight-logo.png" 
              alt="ClawSight" 
              className="h-9 w-auto"
            />
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#agents" className="font-mono text-xs text-white/60 hover:text-white transition-colors tracking-wider">
              AGENTS
            </a>
            <a href="#prospective" className="font-mono text-xs text-white/60 hover:text-white transition-colors tracking-wider">
              PROSPECTIVE
            </a>
            <a href="#workflow" className="font-mono text-xs text-white/60 hover:text-white transition-colors tracking-wider">
              WORKFLOW
            </a>
          </div>

          {/* Status */}
          <div className="flex items-center gap-3">
            <div 
              className="w-2 h-2 bg-[#2fc076]"
              style={{ animation: "blink 1.4s step-end infinite" }}
            />
            <span className="font-mono text-xs text-[#2fc076] tracking-wider">LIVE</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
