import { Navbar } from "@/components/claw/navbar";
import { HeroSection } from "@/components/claw/hero-section";
import { AgentShowcase } from "@/components/claw/agent-showcase";
import { TimelineSection } from "@/components/claw/timeline-section";
import { ValueSection } from "@/components/claw/value-section";
import { FooterCTA } from "@/components/claw/footer-cta";
import { FloatingParticles } from "@/components/claw/floating-particles";
import { ScrollIndicator } from "@/components/claw/scroll-indicator";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Google Fonts */}
      <link 
        href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" 
        rel="stylesheet" 
      />
      
      {/* Global floating particles */}
      <FloatingParticles />
      
      <Navbar />
      
      {/* Hero - System introduction */}
      <HeroSection />
      
      {/* Scroll indicator - only visible on first screen */}
      <ScrollIndicator />
      
      {/* Agent showcase - includes External World intro + all agents */}
      <AgentShowcase />
      
      {/* Timeline - Live workflow demonstration */}
      <section id="workflow">
        <TimelineSection />
      </section>
      
      {/* Value proposition */}
      <ValueSection />
      
      {/* Footer with CTA */}
      <FooterCTA />
    </main>
  );
}
