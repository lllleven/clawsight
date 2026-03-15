"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PixelAvatar } from "./pixel-avatar";
import { AGENTS, LAYER_COLORS, type Agent } from "@/lib/claw-data";

function clamp(v: number, min = 0, max = 1) {
  return Math.min(Math.max(v, min), max);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number) {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function mapRange(value: number, inMin: number, inMax: number) {
  if (inMax === inMin) return 0;
  return clamp((value - inMin) / (inMax - inMin));
}

function useSectionProgress(ref: React.RefObject<HTMLElement>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const total = Math.max(ref.current.offsetHeight - window.innerHeight, 1);
      const passed = clamp(-rect.top, 0, total);
      setProgress(passed / total);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref]);

  return progress;
}

function useRafValue(target: number, speed = 0.12) {
  const [value, setValue] = useState(target);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef(target);

  useEffect(() => {
    targetRef.current = target;
    if (rafRef.current !== null) return;

    const tick = () => {
      setValue((prev) => {
        const next = prev + (targetRef.current - prev) * speed;
        if (Math.abs(next - targetRef.current) < 0.001) {
          rafRef.current = null;
          return targetRef.current;
        }
        rafRef.current = requestAnimationFrame(tick);
        return next;
      });
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [target, speed]);

  return value;
}

function ExternalWorldSection({ progress }: { progress: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const progressRef = useRef(progress);

  const smoothProgress = useRafValue(progress, 0.14);

  useEffect(() => {
    progressRef.current = smoothProgress;
  }, [smoothProgress]);

  const timings = useMemo(() => {
    const introVideo = easeOutCubic(mapRange(smoothProgress, 0.0, 0.12));
    const maskReveal = easeInOutCubic(mapRange(smoothProgress, 0.02, 0.12));
    const giantShrink = easeInOutCubic(mapRange(smoothProgress, 0.0, 0.42));
    const maskSettle = easeInOutCubic(mapRange(smoothProgress, 0.28, 0.56));
    const handoff = easeInOutCubic(mapRange(smoothProgress, 0.58, 0.76));
    const labelIn = easeOutCubic(mapRange(smoothProgress, 0.70, 0.82));
    const secondLineIn = easeOutCubic(mapRange(smoothProgress, 0.76, 0.88));
    const descIn = easeOutCubic(mapRange(smoothProgress, 0.84, 1.0));

    return {
      introVideo,
      maskReveal,
      giantShrink,
      maskSettle,
      handoff,
      labelIn,
      secondLineIn,
      descIn,
    };
  }, [smoothProgress]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const container = containerRef.current;
    if (!canvas || !video || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      const rect = container.getBoundingClientRect();
      const p = progressRef.current;
      const dpr = window.devicePixelRatio || 1;

      if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const introVideo = easeOutCubic(mapRange(p, 0.0, 0.12));
      const maskReveal = easeInOutCubic(mapRange(p, 0.02, 0.12));
      const giantShrink = easeInOutCubic(mapRange(p, 0.0, 0.42));
      const maskSettle = easeInOutCubic(mapRange(p, 0.28, 0.56));
      const handoff = easeInOutCubic(mapRange(p, 0.58, 0.76));

      if (video.readyState >= 2) {
        const videoAspect = video.videoWidth / video.videoHeight;
        const canvasAspect = rect.width / rect.height;

        let drawWidth: number;
        let drawHeight: number;
        let drawX: number;
        let drawY: number;

        if (canvasAspect > videoAspect) {
          drawWidth = rect.width;
          drawHeight = rect.width / videoAspect;
          drawX = 0;
          drawY = (rect.height - drawHeight) / 2;
        } else {
          drawHeight = rect.height;
          drawWidth = rect.height * videoAspect;
          drawX = (rect.width - drawWidth) / 2;
          drawY = 0;
        }

        const backgroundOpacity = lerp(1, 0.22, handoff);
        ctx.globalAlpha = backgroundOpacity;
        ctx.drawImage(video, drawX, drawY, drawWidth, drawHeight);
        ctx.globalAlpha = 1;

        const maskOpacity = clamp(maskReveal * (1 - easeInOutCubic(mapRange(p, 0.58, 0.76))));
        if (maskOpacity > 0.001) {
          ctx.save();
          ctx.globalAlpha = maskOpacity;
          ctx.globalCompositeOperation = "destination-in";

          const giantFontSize = Math.min(rect.width * 1.08, 1600);
          const settledFontSize = Math.min(rect.width / 10.8, 120);
          const phaseOneFontSize = lerp(giantFontSize, rect.width / 3.9, giantShrink);
          const fontSize = lerp(phaseOneFontSize, settledFontSize, maskSettle);

          const startX = rect.width * 0.7;
          const finalX = rect.width / 2;
          const centerX = lerp(startX, finalX, giantShrink);

          const startY = rect.height * 0.72;
          const midY = rect.height / 2 + 18;
          const finalY = rect.height / 2 - 20;
          const yAfterShrink = lerp(startY, midY, giantShrink);
          const textY = lerp(yAfterShrink, finalY, maskSettle);

          const stretchX = lerp(1.18, 1, giantShrink);
          const trackingOffset = lerp(-160, -8, giantShrink);

          ctx.font = `700 ${fontSize}px "Space Grotesk", system-ui, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "white";
          ctx.translate(centerX, textY);
          ctx.scale(stretchX, 1);
          ctx.translate(trackingOffset, 0);
          ctx.fillText("政府官网、通讯社、目击视频…", 0, 0);
          ctx.restore();
          ctx.globalCompositeOperation = "source-over";
        }
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, []);

  const firstLineOpacity = easeOutCubic(mapRange(smoothProgress, 0.64, 0.78));
  const firstLineTranslateY = lerp(26, 0, firstLineOpacity);
  const firstLineScale = lerp(1.08, 1, firstLineOpacity);
  const ghostOpacity = 0;
  const labelOpacity = timings.labelIn;
  const secondLineOpacity = easeOutCubic(mapRange(smoothProgress, 0.68, 0.82));
  const descriptionOpacity = easeOutCubic(mapRange(smoothProgress, 0.74, 0.88));

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center items-center px-6 relative overflow-hidden bg-black"
    >
      <video ref={videoRef} autoPlay muted loop playsInline className="hidden">
        <source src="/videos/info-flash.mp4" type="video/mp4" />
      </video>

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 5 }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(90,138,154,0.08) 0%, rgba(90,138,154,0.03) 28%, transparent 64%)",
          opacity: lerp(0.15, 1, timings.handoff),
          transition: "opacity 80ms linear",
          zIndex: 6,
        }}
      />

      <div className="text-center max-w-6xl relative z-20">
        <p
          className="text-base tracking-[0.35em] mb-10 text-white/90 font-bold"
          style={{
            opacity: labelOpacity,
            transform: `translateY(${lerp(-18, 0, labelOpacity)}px)`,
            transition: "opacity 80ms linear, transform 80ms linear, filter 80ms linear",
          }}
        >
          外部世界
        </p>

        <h2
          className="font-bold"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            lineHeight: 1.08,
            fontSize: "clamp(2.2rem, 5vw, 5rem)",
            background: "linear-gradient(180deg, #8ad4e5 0%, #5f95a6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            opacity: firstLineOpacity,
            filter: `blur(${lerp(6, 0, firstLineOpacity)}px)`,
            transform: `translateY(${firstLineTranslateY}px) scale(${firstLineScale})`,
            transformOrigin: "center center",
            transition: "opacity 80ms linear, transform 80ms linear, filter 80ms linear",
            willChange: "transform, opacity",
          }}
        >
          政府官网、通讯社、目击视频…
        </h2>

        <h2
          className="font-bold mt-2"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            background: "linear-gradient(180deg, #8ad4e5 0%, #5f95a6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: 1.08,
            fontSize: "clamp(2.2rem, 5vw, 5rem)",
            opacity: secondLineOpacity * firstLineOpacity,
            filter: `blur(${lerp(8, 0, secondLineOpacity)}px)`,
            transform: `translateY(${lerp(24, 0, secondLineOpacity)}px)`,
            transition: "opacity 120ms linear, transform 120ms linear",
          }}
        >
          超乎想象的渠道。
        </h2>

        <div
          className="mt-16 max-w-4xl mx-auto"
          style={{
            opacity: descriptionOpacity,
            transform: `translateY(${lerp(30, 0, descriptionOpacity)}px)`,
            transition: "opacity 120ms linear, transform 120ms linear",
          }}
        >
          <p className="text-white/70 text-base md:text-lg leading-relaxed">
            不只是获取信息，更是深刻理解。包括公司招股书、法院公告、监管、数据平台、行业媒体、研究机构、X、Reddit、TG、Discord、GitHub、直播、目击视频、论坛、航班、船舶、卫星、地图热度追踪进展，连接线索，验证来源，推演影响，
            <span className="text-white">由多个 Agent 动态协作</span>
            ，把零散信息，转化为完整洞察。
          </p>
        </div>
      </div>
    </div>
  );
}

function AgentDock({ activeIndex, onSelect, dockProgress }: { activeIndex: number; onSelect: (index: number) => void; dockProgress: number }) {
  const dockScale = easeOutCubic(dockProgress);
  const dockOpacity = easeOutCubic(dockProgress);
  const activeAgent = activeIndex >= 0 ? AGENTS[activeIndex] : null;
  const activeLayerColor = activeAgent ? LAYER_COLORS[activeAgent.layer] : "#ff6200";
  
  return (
    <div 
      className="flex flex-col items-center justify-center min-h-screen px-6 bg-black"
      style={{
        opacity: dockOpacity,
        transform: `translateY(${lerp(40, 0, dockScale)}px)`,
      }}
    >
      {/* Mac Dock style icon bar - no border, more spacing */}
      <div className="flex justify-center items-end gap-6 md:gap-10 py-8 px-8">
        {AGENTS.map((agent, index) => {
          const isActive = activeIndex === index;
          const layerColor = LAYER_COLORS[agent.layer];
          const distance = Math.abs(index - activeIndex);
          
          // Mac dock magnification effect - more dramatic
          const baseSize = 56;
          const activeSize = 100;
          const nearSize = 68;
          const size = isActive ? activeSize : distance === 1 ? nearSize : baseSize;
          const translateY = isActive ? -24 : distance === 1 ? -8 : 0;
          const opacity = isActive ? 1 : distance === 1 ? 0.55 : 0.25;
          
          return (
            <button
              key={agent.id}
              onClick={() => onSelect(index)}
              className="flex flex-col items-center transition-all duration-300 ease-out relative"
              style={{
                transform: `translateY(${translateY}px)`,
                zIndex: isActive ? 10 : 5 - distance,
              }}
            >
              {/* Avatar container with strong glow effect */}
              <div 
                className="relative transition-all duration-300"
                style={{
                  width: size,
                  height: size,
                  opacity,
                  filter: isActive 
                    ? `drop-shadow(0 0 24px ${layerColor}) drop-shadow(0 0 48px ${layerColor}60)` 
                    : 'none',
                }}
              >
                <PixelAvatar agentId={agent.id} size={size} />
                {/* Status indicator dot - always blinking for run status */}
                <div
                  className="absolute -top-1 -right-1 w-3 h-3 transition-all duration-300"
                  style={{
                    backgroundColor: layerColor,
                    opacity: isActive ? 1 : 0.6,
                    boxShadow: `0 0 ${isActive ? 12 : 6}px ${layerColor}`,
                    animation: agent.status === 'run' ? 'blink 1.2s step-end infinite' : 'none',
                  }}
                />
              </div>
              {/* Name label */}
              <span 
                className="font-mono text-sm mt-3 transition-all duration-300"
                style={{
                  color: isActive ? layerColor : 'rgba(255,255,255,0.3)',
                  fontWeight: isActive ? 700 : 400,
                  textShadow: isActive ? `0 0 16px ${layerColor}` : 'none',
                  fontSize: isActive ? '0.95rem' : '0.75rem',
                }}
              >
                {agent.id}
              </span>
            </button>
          );
        })}
      </div>
      
      {/* Active agent detail panel */}
      {activeAgent && (
        <div 
          className="mt-12 text-center max-w-2xl mx-auto transition-all duration-500"
          style={{
            opacity: dockOpacity,
            transform: `translateY(${lerp(20, 0, dockProgress)}px)`,
          }}
        >
          {/* Role title */}
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            {activeAgent.role}
          </h2>
          
          {/* Agent name and layer */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <span 
              className="font-mono text-lg"
              style={{ color: activeLayerColor }}
            >
              {activeAgent.id}
            </span>
            <span className="text-white/30">·</span>
            <span className="text-white/50 text-sm">{activeAgent.layer}</span>
          </div>
          
          {/* Description */}
          <p className="text-white/50 text-base leading-relaxed mb-10">
            {activeAgent.desc}
          </p>
          
          {/* Token usage */}
          <div className="inline-flex flex-col items-center px-8 py-4 border border-white/10 rounded-lg bg-white/[0.02] mb-8">
            <span 
              className="text-2xl font-bold"
              style={{ color: activeLayerColor }}
            >
              {activeAgent.tokPct}%
            </span>
            <span className="text-white/40 text-sm mt-1">Token 占用</span>
          </div>
          
          {/* Permissions */}
          <div className="mt-6">
            <p className="text-white/30 text-xs tracking-widest mb-4">PERMISSIONS</p>
            <div className="flex flex-wrap justify-center gap-3">
              {activeAgent.perms.map((perm, i) => {
                const isHighlight = i === 1;
                return (
                  <span
                    key={perm}
                    className="px-4 py-2 text-sm font-mono border rounded transition-all duration-300"
                    style={{
                      borderColor: isHighlight ? `${activeLayerColor}60` : 'rgba(255,255,255,0.1)',
                      color: isHighlight ? activeLayerColor : 'rgba(255,255,255,0.5)',
                      backgroundColor: isHighlight ? `${activeLayerColor}10` : 'transparent',
                    }}
                  >
                    {perm}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function AgentShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const overallProgress = useSectionProgress(sectionRef);
  const smoothOverallProgress = useRafValue(overallProgress, 0.14);

  const externalWorldPortion = 0.42;
  const agentPortion = 1 - externalWorldPortion;
  const eachAgentPortion = agentPortion / AGENTS.length;

  const externalProgress = clamp(smoothOverallProgress / externalWorldPortion);

  const activeAgentIndex = useMemo(() => {
    if (smoothOverallProgress < externalWorldPortion) return -1;
    const relative = smoothOverallProgress - externalWorldPortion;
    return clamp(Math.floor(relative / eachAgentPortion), 0, AGENTS.length - 1);
  }, [smoothOverallProgress, externalWorldPortion, eachAgentPortion]);

  const currentStep = useMemo(() => {
    if (smoothOverallProgress < externalWorldPortion) {
      return Math.min(4, Math.floor(externalProgress * 5));
    }
    return 5 + Math.max(0, activeAgentIndex);
  }, [smoothOverallProgress, externalWorldPortion, externalProgress, activeAgentIndex]);

  const getAgentProgress = (index: number) => {
    const start = externalWorldPortion + eachAgentPortion * index;
    const end = start + eachAgentPortion;
    return easeInOutCubic(mapRange(smoothOverallProgress, start, end));
  };

  const firstAgentProgress = getAgentProgress(0);
  // More aggressive fade out - external world fully gone before dock appears
  const externalFade = 1 - easeOutCubic(mapRange(smoothOverallProgress, externalWorldPortion * 0.85, externalWorldPortion));
  const dockFade = easeOutCubic(mapRange(smoothOverallProgress, externalWorldPortion, externalWorldPortion + 0.05));

  // Steps for external world + agents
  const totalSteps = 5 + AGENTS.length;

  return (
    <section ref={sectionRef} className="relative" style={{ height: `calc(${totalSteps} * 80vh)` }}>
      <div className="sticky top-0 min-h-screen overflow-hidden bg-black">
        {/* External World Section - fades out completely */}
        <div
          className="absolute inset-0"
          style={{
            zIndex: externalFade > 0.01 ? 20 : 5,
            opacity: externalFade,
            pointerEvents: externalFade > 0.5 ? "auto" : "none",
            transition: "opacity 150ms ease-out",
            visibility: externalFade > 0.01 ? 'visible' : 'hidden',
          }}
        >
          <ExternalWorldSection progress={externalProgress} />
        </div>

        {/* Agent Dock - fades in after external world is gone */}
        <div
          className="absolute inset-0"
          style={{
            zIndex: dockFade > 0.01 ? 25 : 5,
            opacity: dockFade,
            pointerEvents: dockFade > 0.5 ? "auto" : "none",
            transition: "opacity 150ms ease-out",
            visibility: dockFade > 0.01 ? 'visible' : 'hidden',
          }}
        >
          <AgentDock 
            activeIndex={activeAgentIndex}
            dockProgress={dockFade}
            onSelect={(index) => {
              if (!sectionRef.current) return;
              const top = sectionRef.current.offsetTop;
              const target =
                top +
                (externalWorldPortion + eachAgentPortion * index) * (sectionRef.current.offsetHeight - window.innerHeight);
              window.scrollTo({ top: target, behavior: "smooth" });
            }}
          />
        </div>

        <div className="fixed right-8 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 z-30">
          <button
            onClick={() => {
              if (!sectionRef.current) return;
              sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="w-2 rounded-full transition-all duration-300 mb-2"
            style={{
              height: smoothOverallProgress < externalWorldPortion ? "20px" : "6px",
              backgroundColor:
                smoothOverallProgress < externalWorldPortion ? "#5a8a9a" : "rgba(255,255,255,0.15)",
            }}
          />
          <div className="w-full h-px bg-white/10 mb-2" />
          {AGENTS.map((agent, index) => {
            const color = LAYER_COLORS[agent.layer];
            const isActive = activeAgentIndex === index;
            return (
              <button
                key={`agent-${agent.id}`}
                onClick={() => {
                  if (!sectionRef.current) return;
                  const top = sectionRef.current.offsetTop;
                  const target =
                    top +
                    (externalWorldPortion + eachAgentPortion * index) * (sectionRef.current.offsetHeight - window.innerHeight);
                  window.scrollTo({ top: target, behavior: "smooth" });
                }}
                className="w-2 rounded-full transition-all duration-300"
                style={{
                  height: isActive ? "20px" : "6px",
                  backgroundColor: isActive ? color : "rgba(255,255,255,0.15)",
                }}
              />
            );
          })}
        </div>


      </div>
    </section>
  );
}
