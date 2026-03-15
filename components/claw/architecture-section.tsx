"use client";

import { useRef, useEffect, useState } from "react";
import { PixelAvatar } from "./pixel-avatar";
import { AGENTS, LAYER_COLORS } from "@/lib/claw-data";

const ARCH_STAGES = [
  { id: "world", label: "外部世界", delay: 0 },
  { id: "fetch", label: "获取与核查层", delay: 1 },
  { id: "db", label: "事件状态库", delay: 2 },
  { id: "analysis", label: "分析与推理层", delay: 3 },
  { id: "decision", label: "决策与综合层", delay: 4 },
  { id: "output", label: "最终输出", delay: 5 },
];

export function ArchitectureSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleStage, setVisibleStage] = useState(-1);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;
    
    // Auto-reveal stages with staggered delay
    const timer = setInterval(() => {
      setVisibleStage(prev => {
        if (prev < ARCH_STAGES.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 400);

    return () => clearInterval(timer);
  }, [isInView]);

  const isVisible = (stage: number) => visibleStage >= stage;

  return (
    <section ref={sectionRef} className="relative py-20 overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px"
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-white/30 tracking-widest">02</span>
            <span className="font-mono text-sm text-white/50 tracking-wider">系统架构</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            协同控制流程
          </h2>
          <p className="mt-4 text-white/50 max-w-2xl">
            不是一张已经画好的图，而是系统在眼前逐步搭建的过程
          </p>
        </div>

        {/* Architecture diagram */}
        <div className="relative space-y-4">
          {/* World */}
          <div 
            className={`transition-all duration-700 ${isVisible(0) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="flex justify-center">
              <div className="px-8 py-4 bg-[#2a8cff]/10 border border-[#2a8cff]/30 text-center">
                <div className="text-2xl mb-1">🌐</div>
                <div className="font-mono text-sm text-[#2a8cff]">外部世界</div>
                <div className="font-mono text-xs text-white/30 mt-1">推文 / 新闻 / 数据 / 官网</div>
              </div>
            </div>
            
            {/* Arrow down */}
            <div className="flex justify-center py-3">
              <div className="flex flex-col items-center">
                <span className="font-mono text-xs text-white/30">抓取原始内容流</span>
                <span className="text-white/30">↓</span>
              </div>
            </div>
          </div>

          {/* Fetch layer */}
          <div 
            className={`transition-all duration-700 delay-100 ${isVisible(1) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="p-6 bg-white/[0.02] border border-white/5">
              <div className="font-mono text-xs text-white/30 tracking-widest mb-4">// 获取与核查层</div>
              <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                {AGENTS.filter(a => a.layer === "获取层").map(agent => (
                  <div key={agent.id} className="flex items-center gap-4 p-4 bg-black/30 border border-[#ff6200]/20">
                    <div className="p-1 border border-white/10">
                      <PixelAvatar agentId={agent.id} size={32} />
                    </div>
                    <div>
                      <div className="font-mono text-sm text-[#ff6200]">{agent.id} · {agent.role}</div>
                      <div className="font-mono text-xs text-white/40 mt-1 line-clamp-1">{agent.desc.slice(0, 30)}...</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Arrow down */}
            <div className="flex justify-center py-3">
              <div className="flex flex-col items-center">
                <span className="font-mono text-xs text-white/30">流转高置信度事实</span>
                <span className="text-white/30">↓</span>
              </div>
            </div>
          </div>

          {/* Database */}
          <div 
            className={`transition-all duration-700 delay-200 ${isVisible(2) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="flex justify-center">
              <div className="px-8 py-4 bg-[#9060d8]/10 border border-[#9060d8]/30 border-dashed text-center">
                <div className="text-xl mb-1">🗄️</div>
                <div className="font-mono text-sm text-[#9060d8]">事件状态库 · 记忆中枢</div>
                <div className="font-mono text-xs text-white/30 mt-1">活跃事件状态 | 子问题追踪 | 版本历史</div>
              </div>
            </div>
            
            {/* Arrow down */}
            <div className="flex justify-center py-3">
              <span className="text-white/30">↓</span>
            </div>
          </div>

          {/* Analysis layer */}
          <div 
            className={`transition-all duration-700 delay-300 ${isVisible(3) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="p-6 bg-white/[0.02] border border-white/5">
              <div className="font-mono text-xs text-white/30 tracking-widest mb-4">// 分析与推理层</div>
              <div className="grid md:grid-cols-3 gap-4">
                {AGENTS.filter(a => a.layer === "分析层").map(agent => (
                  <div key={agent.id} className="flex flex-col items-center gap-3 p-4 bg-black/30 border border-[#2a8cff]/20 text-center">
                    <div className="p-1 border border-white/10">
                      <PixelAvatar agentId={agent.id} size={32} />
                    </div>
                    <div>
                      <div className="font-mono text-sm text-[#2a8cff]">{agent.id}</div>
                      <div className="font-mono text-xs text-white/50">{agent.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Arrows down */}
            <div className="flex justify-center gap-16 py-3">
              {["事件背景文档", "相似事件响应图", "三级情景地图"].map(label => (
                <div key={label} className="flex flex-col items-center">
                  <span className="font-mono text-xs text-white/30">{label}</span>
                  <span className="text-white/30">↓</span>
                </div>
              ))}
            </div>
          </div>

          {/* Decision layer */}
          <div 
            className={`transition-all duration-700 delay-400 ${isVisible(4) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="p-6 bg-white/[0.02] border border-white/5">
              <div className="font-mono text-xs text-white/30 tracking-widest mb-4">// 决策与综合层</div>
              <div className="flex justify-center">
                {AGENTS.filter(a => a.layer === "决策层").map(agent => (
                  <div key={agent.id} className="flex items-center gap-4 p-6 bg-black/30 border border-[#d94040]/30">
                    <div className="p-2 border border-white/10">
                      <PixelAvatar agentId={agent.id} size={48} />
                    </div>
                    <div>
                      <div className="font-mono text-lg text-[#d94040]">{agent.id} · {agent.role}</div>
                      <div className="font-mono text-xs text-white/30 mt-1">[ROOT] 全链路整合 · 协调系统调度</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Output */}
          <div 
            className={`transition-all duration-700 delay-500 ${isVisible(5) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="flex justify-center py-3">
              <span className="text-white/30">↓</span>
            </div>
            <div className="flex justify-center">
              <div className="px-8 py-4 bg-[#ff6200]/10 border border-[#ff6200]/30 text-center">
                <div className="text-xl mb-1">📑</div>
                <div className="font-mono text-sm text-[#ff6200]">最终输出</div>
                <div className="font-mono text-xs text-white/30 mt-1">完整情报报告 & 决策参考</div>
              </div>
            </div>
          </div>

          {/* Feedback loop info */}
          <div 
            className={`mt-8 p-6 bg-white/[0.02] border border-white/5 transition-all duration-700 delay-500 ${isVisible(5) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="font-mono text-xs text-white/30 tracking-widest mb-4">// 逆向反馈流</div>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { from: "Carter", to: "Jack", label: "P1/P2/P3 优先级研究议程", strong: true },
                { from: "Carter", to: "Summer", label: "指导认知骨架与缺口更新", strong: true },
                { from: "Claire", to: "Jack", label: "退回低信度信息", strong: false },
                { from: "Summer", to: "Jack", label: "下发知识缺口补采", strong: false },
              ].map((fb, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-3 font-mono text-xs p-3 bg-black/20"
                >
                  <span className={fb.strong ? "text-[#d94040]" : "text-white/40"}>{fb.from}</span>
                  <span className="text-white/20">{fb.strong ? "⟹" : "→"}</span>
                  <span className={fb.strong ? "text-[#ff6200]" : "text-white/40"}>{fb.to}</span>
                  <span className="text-white/30 flex-1 text-right">{fb.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
