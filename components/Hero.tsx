"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { scrollTo } from "@/lib/scroll";

const TAGLINE_WORDS = ["FUEL", "YOUR", "GAME.", "CHARGE", "YOUR", "SOUL."];

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollArrowRef = useRef<HTMLDivElement>(null);

  // Floating particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const COLORS = ["#00ffff", "#ff0077", "#7000ff", "#00ff41"];
    const orbs = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      offset: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.005 + 0.002,
      amp: Math.random() * 30 + 10,
    }));

    let frame = 0;
    let raf: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      orbs.forEach((orb) => {
        const y = orb.y + Math.sin(frame * orb.speed + orb.offset) * orb.amp * 0.01;
        const x = orb.x + Math.cos(frame * orb.speed * 0.7 + orb.offset) * orb.amp * 0.01;

        orb.x += orb.vx;
        orb.y += orb.vy;

        if (orb.x < 0) orb.x = canvas.width;
        if (orb.x > canvas.width) orb.x = 0;
        if (orb.y < 0) orb.y = canvas.height;
        if (orb.y > canvas.height) orb.y = 0;

        ctx.beginPath();
        ctx.arc(x, y, orb.r, 0, Math.PI * 2);
        ctx.fillStyle = orb.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = orb.color;
        ctx.globalAlpha = 0.7;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // GSAP intro
  useEffect(() => {
    const tl = gsap.timeline({ delay: 4.0 });

    // Title reveal
    tl.from(titleRef.current, {
      opacity: 0,
      scale: 0.85,
      filter: "blur(20px)",
      duration: 1.2,
      ease: "power3.out",
    });

    // Tagline words horizontal reveal
    const words = taglineRef.current?.querySelectorAll(".word-wrap");
    if (words) {
      tl.from(
        words,
        {
          x: -80,
          opacity: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.6"
      );
    }

    // Scroll arrow
    tl.from(scrollArrowRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
    }, "-=0.2");

    return () => { tl.kill(); };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden cyber-grid scanlines"
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Radial glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,255,255,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, var(--neon-cyan), transparent)",
          boxShadow: "0 0 20px var(--neon-cyan)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center px-4">
        {/* Subtitle above title */}
        <div
          className="font-mono-cyber text-xs tracking-[0.5em] mb-6 uppercase"
          style={{ color: "var(--text-dim)" }}
        >
          &gt; EST. 2024 // SYSTEM ACTIVE
        </div>

        {/* Glitch Title */}
        <h1
          ref={titleRef}
          className="glitch-text font-orbitron font-black uppercase select-none"
          data-text="RGB CAFE"
          style={{
            fontSize: "clamp(4rem, 14vw, 14rem)",
            lineHeight: 1,
            color: "var(--text-primary)",
            textShadow: "0 0 80px rgba(0,255,255,0.2)",
            letterSpacing: "-0.02em",
          }}
        >
          RGB CAFE
        </h1>

        {/* Tagline */}
        <div
          ref={taglineRef}
          className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-8 mb-12"
        >
          {TAGLINE_WORDS.map((word, i) => (
            <div key={i} className="clip-hidden">
              <span
                className="word-wrap font-orbitron text-lg md:text-2xl font-light tracking-[0.2em] inline-block"
                style={{
                  color: i === 2 || i === 5
                    ? "var(--neon-cyan)"
                    : "var(--text-primary)",
                  textShadow: i === 2 || i === 5
                    ? "0 0 20px var(--neon-cyan)"
                    : "none",
                }}
              >
                {word}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            className="font-orbitron text-sm tracking-widest px-8 py-3 rgb-border relative overflow-hidden group"
            style={{
              background: "rgba(0,255,255,0.05)",
              color: "var(--neon-cyan)",
            }}
            onClick={() => scrollTo("menu")}
          >
            <span className="relative z-10">EXPLORE MENU</span>
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "rgba(0,255,255,0.08)" }}
            />
          </button>
          <button
            className="font-orbitron text-sm tracking-widest px-8 py-3 border relative overflow-hidden group"
            style={{
              borderColor: "rgba(255,0,119,0.4)",
              color: "var(--text-dim)",
            }}
            onClick={() => scrollTo("gaming")}
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">
              BOOK A STATION
            </span>
          </button>
        </div>

        {/* Tags */}
        <div className="flex gap-4 justify-center mt-8 flex-wrap">
          {["#CYBERPUNK", "#GAMING", "#RGB", "#LOUNGE"].map((tag) => (
            <span
              key={tag}
              className="font-mono-cyber text-xs"
              style={{ color: "var(--text-dim)" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Perspective grid floor */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none overflow-hidden"
        style={{ perspective: "500px" }}
      >
        <div
          className="absolute bottom-0 left-0 right-0 h-96"
          style={{
            transform: "rotateX(75deg)",
            transformOrigin: "bottom center",
            backgroundImage:
              "linear-gradient(rgba(0,255,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.25) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-20"
          style={{
            background: "linear-gradient(to top, var(--bg), transparent)",
          }}
        />
      </div>

      {/* Scroll arrow */}
      <div
        ref={scrollArrowRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "var(--neon-cyan)" }}
      >
        <span className="font-mono-cyber text-xs tracking-widest" style={{ color: "var(--text-dim)" }}>
          SCROLL
        </span>
        <div
          className="w-px h-12 relative overflow-hidden"
          style={{ background: "rgba(0,255,255,0.2)" }}
        >
          <div
            className="absolute top-0 left-0 w-full h-4"
            style={{
              background: "linear-gradient(to bottom, transparent, var(--neon-cyan))",
              animation: "scanline 1.5s linear infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}
