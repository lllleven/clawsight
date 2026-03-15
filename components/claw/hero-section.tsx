"use client";

import dynamic from "next/dynamic";

// Dynamic import to avoid SSR issues with Three.js
const ParticleHero = dynamic(() => import("./particle-hero"), {
  ssr: false,
  loading: () => (
    <section className="relative min-h-screen flex items-center justify-center bg-[#02050b]">
      <div className="text-white/30 font-mono text-sm">Loading...</div>
    </section>
  ),
});

export function HeroSection() {
  return <ParticleHero />;
}
