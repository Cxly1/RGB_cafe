"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

const ASCII_FRAMES = [
  `
 ██████╗  ██████╗ ██████╗
 ██╔══██╗██╔════╝ ██╔══██╗
 ██████╔╝██║  ███╗██████╔╝
 ██╔══██╗██║   ██║██╔══██╗
 ██║  ██║╚██████╔╝██████╔╝
 ╚═╝  ╚═╝ ╚═════╝ ╚═════╝ `,
  `
 ██████╗ █████╗ ███████╗███████╗
██╔════╝██╔══██╗██╔════╝██╔════╝
██║     ███████║█████╗  █████╗
██║     ██╔══██║██╔══╝  ██╔══╝
╚██████╗██║  ██║██║     ███████╗
 ╚═════╝╚═╝  ╚═╝╚═╝     ╚══════╝`,
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement[]>([]);
  const counterRef = useRef<HTMLDivElement>(null);
  const asciiRef = useRef<HTMLPreElement>(null);
  const [count, setCount] = useState(0);
  const [asciiFrame, setAsciiFrame] = useState(0);

  const PANEL_COUNT = 10;

  useEffect(() => {
    panelsRef.current = panelsRef.current.slice(0, PANEL_COUNT);

    // Animate ASCII frames
    const asciiInterval = setInterval(() => {
      setAsciiFrame((f) => (f + 1) % ASCII_FRAMES.length);
    }, 200);

    // Count up animation
    let startCount = 0;
    const countInterval = setInterval(() => {
      startCount += Math.floor(Math.random() * 5) + 1;
      if (startCount >= 100) {
        startCount = 100;
        clearInterval(countInterval);
      }
      setCount(startCount);
    }, 30);

    // Main GSAP timeline
    const tl = gsap.timeline({
      delay: 0.5,
      onComplete: () => {
        clearInterval(asciiInterval);
        onComplete();
      },
    });

    // Wait for count
    tl.to({}, { duration: 3.2 });

    // Stagger panels upward (stairs effect)
    tl.to(
      panelsRef.current,
      {
        yPercent: -100,
        duration: 0.8,
        stagger: {
          amount: 0.6,
          from: "start",
        },
        ease: "power4.inOut",
      },
      "-=0.2"
    );

    // Fade out container
    tl.to(
      containerRef.current,
      {
        opacity: 0,
        duration: 0.3,
        pointerEvents: "none",
      },
      "-=0.2"
    );

    return () => {
      clearInterval(asciiInterval);
      clearInterval(countInterval);
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Panels */}
      {Array.from({ length: PANEL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => { if (el) panelsRef.current[i] = el; }}
          className="preloader-panel"
          style={{
            left: `${(i / PANEL_COUNT) * 100}%`,
            width: `${100 / PANEL_COUNT + 0.5}%`,
            background: i % 2 === 0 ? "var(--bg)" : "var(--surface)",
            borderRight: i < PANEL_COUNT - 1 ? "1px solid rgba(0,255,255,0.08)" : "none",
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center select-none">
        {/* ASCII art */}
        <pre
          ref={asciiRef}
          className="text-xs leading-tight mb-8 transition-all duration-100"
          style={{
            color: "var(--neon-cyan)",
            textShadow: "0 0 10px var(--neon-cyan)",
            fontFamily: "monospace",
            fontSize: "clamp(6px, 1.2vw, 12px)",
          }}
        >
          {ASCII_FRAMES[asciiFrame]}
        </pre>

        {/* Glitch label */}
        <div
          className="font-orbitron text-sm tracking-[0.5em] mb-6 uppercase"
          style={{
            color: "var(--text-dim)",
            letterSpacing: "0.5em",
          }}
        >
          CYBERPUNK GAMER LOUNGE
        </div>

        {/* Counter */}
        <div
          ref={counterRef}
          className="font-orbitron text-6xl font-black"
          style={{
            color: count >= 100 ? "var(--neon-green)" : "var(--neon-cyan)",
            textShadow: `0 0 30px ${count >= 100 ? "var(--neon-green)" : "var(--neon-cyan)"}`,
            transition: "color 0.3s, text-shadow 0.3s",
          }}
        >
          {count.toString().padStart(3, "0")}
        </div>

        <div
          className="font-mono-cyber text-xs mt-3 tracking-widest"
          style={{ color: "var(--text-dim)" }}
        >
          INITIALIZING SYSTEM...
        </div>

        {/* Progress bar */}
        <div
          className="w-64 h-px mt-6 mx-auto relative overflow-hidden"
          style={{ background: "rgba(0,255,255,0.15)" }}
        >
          <div
            className="absolute top-0 left-0 h-full transition-all duration-100"
            style={{
              width: `${count}%`,
              background: "linear-gradient(90deg, var(--neon-cyan), var(--neon-pink))",
              boxShadow: "0 0 10px var(--neon-cyan)",
            }}
          />
        </div>

        {/* Decorative corners */}
        <div
          className="absolute -top-8 -left-8 w-6 h-6 border-t border-l"
          style={{ borderColor: "var(--neon-cyan)" }}
        />
        <div
          className="absolute -top-8 -right-8 w-6 h-6 border-t border-r"
          style={{ borderColor: "var(--neon-cyan)" }}
        />
        <div
          className="absolute -bottom-8 -left-8 w-6 h-6 border-b border-l"
          style={{ borderColor: "var(--neon-pink)" }}
        />
        <div
          className="absolute -bottom-8 -right-8 w-6 h-6 border-b border-r"
          style={{ borderColor: "var(--neon-pink)" }}
        />
      </div>

      {/* Scanlines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.12) 2px, rgba(0,0,0,0.12) 4px)",
        }}
      />
    </div>
  );
}
