"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { scrollTo } from "@/lib/scroll";

const GAMES = [
  { name: "CS2", genre: "FPS · TACTICAL", color: "#ff8c00", stations: 16, status: "LIVE" },
  { name: "VALORANT", genre: "FPS · HERO", color: "#ff4655", stations: 12, status: "LIVE" },
  { name: "APEX LEGENDS", genre: "BATTLE ROYALE", color: "#da3b2a", stations: 8, status: "2 LEFT" },
  { name: "STREET FIGHTER 6", genre: "FIGHTING", color: "#00aaff", stations: 4, status: "OPEN" },
  { name: "LEAGUE OF LEGENDS", genre: "MOBA", color: "#c89b3c", stations: 20, status: "LIVE" },
  { name: "ELDEN RING", genre: "ACTION RPG", color: "#d4af37", stations: 6, status: "OPEN" },
];

const ROLLING_WORDS = ["PLAY", "WIN", "REPEAT", "GRIND", "RANK UP", "DOMINATE"];

export default function GamingZone() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rollingIndex, setRollingIndex] = useState(0);
  const [isChanging, setIsChanging] = useState(false);

  // Particle network canvas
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
    const nodes = Array.from({ length: 100 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 2.5 + 1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    let mouse = { x: -9999, y: -9999 };
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", () => { mouse = { x: -9999, y: -9999 }; });

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update nodes
      nodes.forEach((node) => {
        // Mouse repulsion
        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const force = (120 - dist) / 120;
          node.vx += (dx / dist) * force * 0.5;
          node.vy += (dy / dist) * force * 0.5;
        }

        // Dampen velocity
        node.vx *= 0.98;
        node.vy *= 0.98;
        node.x += node.vx;
        node.y += node.vy;

        // Bounce edges
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
        node.x = Math.max(0, Math.min(canvas.width, node.x));
        node.y = Math.max(0, Math.min(canvas.height, node.y));
      });

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(0,255,255,${(1 - dist / 120) * 0.3})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = node.color;
        ctx.globalAlpha = 0.8;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  // Rolling text
  useEffect(() => {
    const interval = setInterval(() => {
      setIsChanging(true);
      setTimeout(() => {
        setRollingIndex((i) => (i + 1) % ROLLING_WORDS.length);
        setIsChanging(false);
      }, 300);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="gaming"
      className="relative py-32 overflow-hidden scanlines"
      style={{ background: "var(--surface)" }}
    >
      {/* Canvas particle network (full bg) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.5 }}
      />

      {/* Neon grid overlay */}
      <div className="absolute inset-0 cyber-grid-pink opacity-30" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Header with rolling text */}
        <div className="text-center mb-20">
          <ScrollReveal>
            <span
              className="font-mono-cyber text-xs tracking-[0.5em] uppercase"
              style={{ color: "var(--neon-green)" }}
            >
              &gt; GAMING ZONE // STATIONS ACTIVE
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
              <h2
                className="font-orbitron text-4xl md:text-6xl font-black"
                style={{ color: "var(--text-primary)" }}
              >
                READY TO
              </h2>
              <div className="relative h-[1.2em] flex items-center">
                <motion.span
                  key={rollingIndex}
                  className="font-orbitron text-4xl md:text-6xl font-black block"
                  style={{
                    color: "var(--neon-cyan)",
                    textShadow: "0 0 20px var(--neon-cyan)",
                  }}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{
                    y: isChanging ? -60 : 0,
                    opacity: isChanging ? 0 : 1,
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  {ROLLING_WORDS[rollingIndex]}?
                </motion.span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p
              className="font-mono-cyber text-sm mt-4 max-w-md mx-auto"
              style={{ color: "var(--text-dim)" }}
            >
              Premium gaming stations. Zero lag. Maximum immersion.
            </p>
          </ScrollReveal>
        </div>

        {/* Stats row */}
        <ScrollReveal delay={0.15}>
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-px mb-20"
            style={{ background: "rgba(0,255,255,0.1)" }}
          >
            {[
              { label: "STATIONS", value: "66+", color: "var(--neon-cyan)" },
              { label: "SCREENS", value: "4K", color: "var(--neon-pink)" },
              { label: "FPS TARGET", value: "240", color: "var(--neon-green)" },
              { label: "PING", value: "<5ms", color: "var(--neon-purple)" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass text-center py-8"
              >
                <div
                  className="font-orbitron text-3xl md:text-4xl font-black mb-1"
                  style={{ color: stat.color, textShadow: `0 0 20px ${stat.color}` }}
                >
                  {stat.value}
                </div>
                <div
                  className="font-mono-cyber text-xs tracking-widest"
                  style={{ color: "var(--text-dim)" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Game list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GAMES.map((game, i) => (
            <ScrollReveal key={game.name} delay={i * 0.07} direction="up">
              <motion.div
                className="relative tilt-card glass p-6 group cursor-pointer overflow-hidden"
                style={{ border: `1px solid ${game.color}22` }}
                whileHover={{
                  borderColor: `${game.color}88`,
                  boxShadow: `0 0 30px ${game.color}22`,
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Status indicator */}
                <div className="flex justify-between items-start mb-6">
                  <span
                    className="font-mono-cyber text-xs tracking-widest"
                    style={{ color: "var(--text-dim)" }}
                  >
                    {game.genre}
                  </span>
                  <span
                    className="font-mono-cyber text-xs px-2 py-0.5 flex items-center gap-1.5"
                    style={{
                      color: game.status === "2 LEFT" ? "#ff4400" : game.color,
                      border: `1px solid ${game.status === "2 LEFT" ? "#ff4400" : game.color}44`,
                      background: `${game.status === "2 LEFT" ? "#ff4400" : game.color}11`,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        background: game.status === "2 LEFT" ? "#ff4400" : game.color,
                        animation: "blink 1s step-end infinite",
                      }}
                    />
                    {game.status}
                  </span>
                </div>

                <h3
                  className="font-orbitron text-lg font-bold mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {game.name}
                </h3>

                {/* Station count bar */}
                <div className="flex items-center gap-3">
                  <div
                    className="flex-1 h-px"
                    style={{ background: `${game.color}33` }}
                  >
                    <div
                      className="h-full"
                      style={{
                        width: `${(game.stations / 20) * 100}%`,
                        background: game.color,
                        boxShadow: `0 0 6px ${game.color}`,
                      }}
                    />
                  </div>
                  <span
                    className="font-mono-cyber text-xs"
                    style={{ color: game.color }}
                  >
                    {game.stations} stations
                  </span>
                </div>

                {/* Glow on hover */}
                <div
                  className="absolute -bottom-8 -right-8 w-32 h-32 blob-bg opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                  style={{ background: game.color }}
                />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Book CTA */}
        <ScrollReveal delay={0.3}>
          <div className="text-center mt-20">
            <motion.button
              className="font-orbitron text-sm tracking-widest px-12 py-4 relative overflow-hidden group"
              style={{
                background: "transparent",
                border: "1px solid var(--neon-cyan)",
                color: "var(--neon-cyan)",
                boxShadow: "0 0 20px rgba(0,255,255,0.1)",
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollTo("footer")}
            >
              <span className="relative z-10">BOOK A STATION</span>
              <motion.span
                className="absolute inset-0"
                style={{ background: "var(--neon-cyan)", originX: 0 }}
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
              <motion.span
                className="absolute inset-0 flex items-center justify-center font-orbitron text-sm tracking-widest"
                style={{ color: "#000", zIndex: 20 }}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                BOOK A STATION
              </motion.span>
            </motion.button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
