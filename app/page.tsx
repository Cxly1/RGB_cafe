"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Preloader from "@/components/Preloader";
import CursorTrail from "@/components/CursorTrail";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TextMarquee from "@/components/TextMarquee";
import Scroll3D from "@/components/Scroll3D";
import DrinkMenu from "@/components/DrinkMenu";
import GamingZone from "@/components/GamingZone";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      {/* Cursor trail (always on) */}
      <CursorTrail />

      {/* Preloader */}
      <Preloader onComplete={handlePreloaderComplete} />

      {/* Main content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="min-h-screen"
        style={{ background: "var(--bg)" }}
      >
        <Navbar />

        {/* Hero */}
        <Hero />

        {/* Marquee 1 */}
        <TextMarquee accent="cyan" />

        {/* 3D Scroll / Featured drops */}
        <Scroll3D />

        {/* Marquee 2 */}
        <TextMarquee reverse accent="pink" />

        {/* About blurb */}
        <section
          id="about"
          className="relative py-40 px-4 overflow-hidden"
          style={{ background: "var(--bg)" }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,255,255,0.04) 0%, transparent 70%)",
            }}
          />
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <ScrollReveal>
              <span
                className="font-mono-cyber text-xs tracking-[0.5em] uppercase"
                style={{ color: "var(--neon-cyan)" }}
              >
                &gt; ABOUT // WHO WE ARE
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.12} blur>
              <h2
                className="font-orbitron text-3xl md:text-5xl font-black mt-6 mb-8 leading-tight"
                style={{ color: "var(--text-primary)" }}
              >
                WHERE THE{" "}
                <span
                  style={{
                    WebkitTextStroke: "1px var(--neon-pink)",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  GAME
                </span>{" "}
                NEVER ENDS
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.22} blur>
              <p
                className="font-mono-cyber text-sm md:text-base leading-relaxed"
                style={{ color: "var(--text-dim)", lineHeight: "2" }}
              >
                RGB Cafe is not just a place — it&apos;s a state of mind. Engineered for
                those who live between the frames. Every drink, every station,
                every pixel has been crafted to push you beyond your limits.
                <br />
                <br />
                <span style={{ color: "var(--neon-cyan)" }}>
                  We don&apos;t do ordinary.
                </span>
              </p>
            </ScrollReveal>

            {/* Decorative line */}
            <ScrollReveal delay={0.3}>
              <div className="flex items-center gap-4 justify-center mt-12">
                <div
                  className="h-px flex-1 max-w-xs"
                  style={{ background: "linear-gradient(90deg, transparent, var(--neon-cyan))" }}
                />
                <span
                  className="font-mono-cyber text-xs"
                  style={{ color: "var(--neon-cyan)" }}
                >
                  ◈
                </span>
                <div
                  className="h-px flex-1 max-w-xs"
                  style={{ background: "linear-gradient(-90deg, transparent, var(--neon-pink))" }}
                />
              </div>
            </ScrollReveal>

            {/* Pillars */}
            <ScrollReveal delay={0.35}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">
                {[
                  { icon: "◈", label: "PREMIUM GEAR", desc: "RTX 4090 · 240Hz · Zero Lag" },
                  { icon: "⚡", label: "CRAFT DRINKS", desc: "Hand-crafted. RGB-infused." },
                  { icon: "◉", label: "OPEN 24/7", desc: "The grind never stops." },
                ].map((pillar) => (
                  <div key={pillar.label} className="text-center group">
                    <div
                      className="text-3xl mb-3 transition-all duration-300 group-hover:scale-110"
                      style={{
                        color: "var(--neon-cyan)",
                        textShadow: "0 0 15px var(--neon-cyan)",
                      }}
                    >
                      {pillar.icon}
                    </div>
                    <h4
                      className="font-orbitron text-sm font-bold tracking-wider mb-2"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {pillar.label}
                    </h4>
                    <p
                      className="font-mono-cyber text-xs"
                      style={{ color: "var(--text-dim)" }}
                    >
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Full drink menu */}
        <DrinkMenu />

        {/* Marquee 3 */}
        <TextMarquee accent="purple" />

        {/* Gaming zone */}
        <GamingZone />

        {/* Footer */}
        <Footer />
      </motion.main>
    </>
  );
}
