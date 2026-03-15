"use client";

import React, { useEffect, useRef } from "react";

export default function ClawSightParticleHero() {
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const bgCanvas = bgCanvasRef.current;
    if (!bgCanvas) return;

    let disposed = false;
    let animationId = 0;

    const bgCtx = bgCanvas.getContext("2d");
    if (!bgCtx) return;

    let columns: { x: number; y: number; speed: number; length: number; phase: number }[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    const fontSize = 18;

    const resizeBinary = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      bgCanvas.width = width * dpr;
      bgCanvas.height = height * dpr;
      bgCanvas.style.width = `${width}px`;
      bgCanvas.style.height = `${height}px`;
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Array.from({ length: Math.ceil(width / fontSize) }, (_, i) => ({
        x: i * fontSize,
        y: Math.random() * height,
        speed: 0.8 + Math.random() * 1.2,
        length: 9 + Math.floor(Math.random() * 24),
        phase: Math.random() * Math.PI * 2,
      }));
      bgCtx.fillStyle = "#02050b";
      bgCtx.fillRect(0, 0, width, height);
    };

    const drawBinary = (time: number) => {
      bgCtx.fillStyle = "rgba(2,5,11,0.15)";
      bgCtx.fillRect(0, 0, width, height);

      for (const col of columns) {
        for (let i = 0; i < col.length; i++) {
          const y = col.y - i * fontSize;
          if (y < -fontSize || y > height + fontSize) continue;
          const bit = Math.sin(time * 0.003 + col.phase + i * 0.35) > 0 ? "1" : "0";
          const alpha = Math.max(0.02, 1 - i / (col.length + 2));
          bgCtx.fillStyle = `rgba(255,138,36,${alpha * 0.12})`;
          bgCtx.shadowColor = "rgba(255,130,30,0.05)";
          bgCtx.shadowBlur = 3;
          bgCtx.font = `${fontSize}px monospace`;
          bgCtx.fillText(bit, col.x, y);
        }
        bgCtx.shadowBlur = 0;

        col.y += col.speed;
        if (col.y - col.length * fontSize > height) {
          col.y = -Math.random() * 280;
          col.speed = 0.8 + Math.random() * 1.2;
          col.length = 9 + Math.floor(Math.random() * 24);
        }
      }
    };

    const animate = (time: number) => {
      if (disposed) return;
      drawBinary(time);
      animationId = requestAnimationFrame(animate);
    };

    resizeBinary();
    animationId = requestAnimationFrame(animate);

    const onResize = () => resizeBinary();
    window.addEventListener("resize", onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#02050b] text-white">
      {/* Binary rain background */}
      <canvas ref={bgCanvasRef} className="absolute inset-0" />

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(255,130,32,0.06),transparent_40%)]" />
      
      {/* Bottom fade transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black/80 pointer-events-none z-10" />

      {/* Logo with glow effect */}
      <div className="absolute left-[57%] top-1/2 -translate-y-1/2 z-10">
        <div className="relative">
          {/* Outer glow layers */}
          <div
            className="absolute inset-0 blur-3xl opacity-30"
            style={{
              background: "radial-gradient(ellipse, rgba(255,120,30,0.6) 0%, transparent 70%)",
              animation: "pulse-glow 3s ease-in-out infinite",
            }}
          />
          <div
            className="absolute inset-0 blur-xl opacity-20"
            style={{
              background: "radial-gradient(ellipse, rgba(255,180,80,0.8) 0%, transparent 60%)",
              animation: "pulse-glow 3s ease-in-out infinite 0.5s",
            }}
          />

          {/* Logo image with glow filter */}
          <img
            src="/images/clawsight-logo.png"
            alt="ClawSight"
            className="relative w-[320px] md:w-[420px] lg:w-[500px] h-auto"
            style={{
              filter: "drop-shadow(0 0 20px rgba(255,120,30,0.4)) drop-shadow(0 0 40px rgba(255,120,30,0.2)) drop-shadow(0 0 60px rgba(255,100,0,0.15))",
              animation: "logo-breathe 4s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 flex h-full items-center px-24 md:px-34 lg:px-50">
        <div className="max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-[#2fc076] tracking-wider">
            <div className="w-2 h-2 bg-[#2fc076]" style={{ animation: "blink 1.4s step-end infinite" }} />
            SYSTEM ACTIVE · 6 AGENTS ONLINE
          </div>
          <h1 className="text-5xl font-black leading-[1.1] md:text-7xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            从碎片到全局，
            <br />
            <span className="text-[#ff6200] inline-block mt-1 text-[2.75rem] md:text-[3.5rem] lg:text-[4.25rem]">全时态追踪推演</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/60 md:text-lg">
            以高度解耦的 Agent 分工杜绝大模型幻觉，
            <br />
            用状态驱动的闭环反馈实现全时态的追踪。
          </p>
          <div className="mt-12 flex items-center gap-4">
            <button className="px-6 py-3 bg-[#ff6200] text-black font-mono text-sm font-medium hover:bg-[#ff7a1a] transition-colors">
              开始使用
            </button>
            <button className="px-6 py-3 border border-white/20 text-white/70 font-mono text-sm hover:border-white/40 hover:text-white transition-colors">
              关于我们
            </button>
          </div>
        </div>
      </div>

      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes pulse-glow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.15);
            opacity: 0.5;
          }
        }
        @keyframes logo-breathe {
          0%, 100% {
            filter: drop-shadow(0 0 20px rgba(255,120,30,0.4)) drop-shadow(0 0 40px rgba(255,120,30,0.2)) drop-shadow(0 0 60px rgba(255,100,0,0.15)) brightness(1.05) contrast(1.1);
          }
          50% {
            filter: drop-shadow(0 0 30px rgba(255,120,30,0.6)) drop-shadow(0 0 50px rgba(255,120,30,0.35)) drop-shadow(0 0 80px rgba(255,100,0,0.25)) brightness(1.1) contrast(1.15);
          }
        }
      `}</style>
    </div>
  );
}
