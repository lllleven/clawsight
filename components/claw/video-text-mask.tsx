"use client";

import { useRef, useEffect } from "react";

interface VideoTextMaskProps {
  text: string;
  videoSrc: string;
  className?: string;
  fontSize?: string;
}

export function VideoTextMask({ text, videoSrc, className = "", fontSize = "7xl" }: VideoTextMaskProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    
    if (!video || !canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const updateCanvas = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    const render = () => {
      if (!video.paused && !video.ended) {
        const rect = container.getBoundingClientRect();
        
        // Clear canvas
        ctx.clearRect(0, 0, rect.width, rect.height);
        
        // Set text properties
        ctx.font = `bold ${rect.height * 0.7}px "Space Grotesk", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        
        // Save context
        ctx.save();
        
        // Create text path for clipping
        ctx.beginPath();
        ctx.fillStyle = "#000";
        ctx.fillText(text, rect.width / 2, rect.height / 2);
        
        // Use globalCompositeOperation to mask video with text
        ctx.globalCompositeOperation = "source-in";
        
        // Draw video
        const videoAspect = video.videoWidth / video.videoHeight;
        const canvasAspect = rect.width / rect.height;
        
        let drawWidth, drawHeight, drawX, drawY;
        
        if (videoAspect > canvasAspect) {
          drawHeight = rect.height;
          drawWidth = drawHeight * videoAspect;
          drawX = (rect.width - drawWidth) / 2;
          drawY = 0;
        } else {
          drawWidth = rect.width;
          drawHeight = drawWidth / videoAspect;
          drawX = 0;
          drawY = (rect.height - drawHeight) / 2;
        }
        
        ctx.drawImage(video, drawX, drawY, drawWidth, drawHeight);
        
        ctx.restore();
      }
      
      requestAnimationFrame(render);
    };

    updateCanvas();
    window.addEventListener("resize", updateCanvas);
    
    video.addEventListener("loadeddata", () => {
      video.play();
      render();
    });

    return () => {
      window.removeEventListener("resize", updateCanvas);
    };
  }, [text]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Hidden video element */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute opacity-0 pointer-events-none"
        style={{ width: 1, height: 1 }}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      
      {/* Canvas for rendering */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
      />
      
      {/* Fallback gradient text */}
      <h2
        className={`text-4xl md:text-6xl lg:${fontSize} font-bold opacity-0`}
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          lineHeight: 1.15,
        }}
      >
        {text}
      </h2>
    </div>
  );
}
