"use client";

import { AVATARS } from "@/lib/claw-data";

interface PixelAvatarProps {
  agentId: keyof typeof AVATARS;
  size?: number;
  className?: string;
  glowing?: boolean;
}

export function PixelAvatar({ agentId, size = 40, className = "", glowing = false }: PixelAvatarProps) {
  const colors = AVATARS[agentId];
  const cell = size / 8;
  
  return (
    <div className={`relative ${className}`}>
      {glowing && (
        <div 
          className="absolute inset-0 blur-xl opacity-50"
          style={{ 
            background: colors[10] || "#ff6200",
            animation: "pulse-glow 2s ease-in-out infinite"
          }}
        />
      )}
      <svg 
        width={size} 
        height={size} 
        viewBox={`0 0 ${size} ${size}`} 
        style={{ imageRendering: "pixelated", display: "block", position: "relative" }}
      >
        {colors.map((c, i) =>
          c ? (
            <rect
              key={i}
              x={(i % 8) * cell}
              y={Math.floor(i / 8) * cell}
              width={cell}
              height={cell}
              fill={c}
            />
          ) : null
        )}
      </svg>
    </div>
  );
}
