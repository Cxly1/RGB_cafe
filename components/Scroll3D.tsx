"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollReveal from "./ScrollReveal";
import { scrollTo } from "@/lib/scroll";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CARDS = [
  {
    id: 1,
    title: "NEON FLUSH",
    sub: "SIGNATURE DRINK",
    color: "#00ffff",
    glyph: "◈",
    desc: "Pineapple · Blue Curacao · LED Ice",
    price: "$9",
    delay: 0,
  },
  {
    id: 2,
    title: "KILL STREAK",
    sub: "ENERGY BOOST",
    color: "#ff0077",
    glyph: "⚡",
    desc: "Espresso · Cola · Dark Energy",
    price: "$8",
    delay: 0.1,
  },
  {
    id: 3,
    title: "VOID PROTOCOL",
    sub: "RARE DROP",
    color: "#7000ff",
    glyph: "◉",
    desc: "Blackberry · Charcoal · Purple Smoke",
    price: "$12",
    delay: 0.2,
  },
  {
    id: 4,
    title: "MATRIX DROP",
    sub: "DAILY SPECIAL",
    color: "#00ff41",
    glyph: "▣",
    desc: "Matcha · Coconut · Green Glitter",
    price: "$10",
    delay: 0.3,
  },
  {
    id: 5,
    title: "SYSTEM ERROR",
    sub: "LIMITED EDITION",
    color: "#ff4400",
    glyph: "⊗",
    desc: "Strawberry · Error Syrup · Static Foam",
    price: "$9",
    delay: 0.4,
  },
];

export default function Scroll3D() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;

    // 3D scroll animation for each card
    cardRefs.current.forEach((card, i) => {
      if (!card) return;

      gsap.fromTo(
        card,
        {
          rotateX: 25,
          rotateY: i % 2 === 0 ? -15 : 15,
          z: -200,
          opacity: 0,
          scale: 0.85,
        },
        {
          rotateX: 0,
          rotateY: 0,
          z: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "top 30%",
            scrub: 1,
          },
        }
      );

      // Subtle float on scroll past
      gsap.to(card, {
        y: i % 2 === 0 ? -30 : -20,
        rotateZ: i % 2 === 0 ? -1 : 1,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top top",
          end: "bottom top",
          scrub: 2,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="featured"
      ref={sectionRef}
      className="relative py-32 overflow-hidden cyber-grid-pink"
      style={{ background: "var(--surface)" }}
    >
      {/* Section header */}
      <div className="text-center mb-20 px-4">
        <ScrollReveal>
          <span
            className="font-mono-cyber text-xs tracking-[0.5em] uppercase"
            style={{ color: "var(--neon-pink)" }}
          >
            &gt; FEATURED MENU
          </span>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2
            className="font-orbitron text-4xl md:text-6xl font-black mt-4 tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            SIGNATURE{" "}
            <span
              style={{
                WebkitTextStroke: "1px var(--neon-cyan)",
                WebkitTextFillColor: "transparent",
              }}
            >
              DROPS
            </span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p
            className="font-mono-cyber text-sm mt-4 max-w-md mx-auto"
            style={{ color: "var(--text-dim)" }}
          >
            Every drink is engineered for peak performance. Scroll to explore.
          </p>
        </ScrollReveal>
      </div>

      {/* 3D Cards grid */}
      <div
        ref={containerRef}
        className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
      >
        {CARDS.map((card, i) => (
          <div
            key={card.id}
            ref={(el) => { if (el) cardRefs.current[i] = el; }}
            className="relative group cursor-pointer"
            style={{
              transformStyle: "preserve-3d",
              animationDelay: `${card.delay}s`,
            }}
          >
            <div
              className="relative p-8 h-72 flex flex-col justify-between overflow-hidden glass"
              style={{
                border: `1px solid ${card.color}33`,
                transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.boxShadow = `0 0 30px ${card.color}44, 0 0 60px ${card.color}22`;
                el.style.borderColor = `${card.color}88`;
                el.style.transform = "translateZ(30px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.boxShadow = "none";
                el.style.borderColor = `${card.color}33`;
                el.style.transform = "translateZ(0)";
              }}
            >
              {/* Glyph */}
              <div
                className="text-5xl font-bold"
                style={{
                  color: card.color,
                  textShadow: `0 0 20px ${card.color}`,
                  filter: "drop-shadow(0 0 10px currentColor)",
                }}
              >
                {card.glyph}
              </div>

              {/* Content */}
              <div>
                <div
                  className="font-mono-cyber text-xs tracking-widest mb-2"
                  style={{ color: `${card.color}88` }}
                >
                  {card.sub}
                </div>
                <h3
                  className="font-orbitron text-xl font-bold tracking-wider mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {card.title}
                </h3>
                <p
                  className="font-mono-cyber text-xs"
                  style={{ color: "var(--text-dim)" }}
                >
                  {card.desc}
                </p>
              </div>

              {/* Price tag */}
              <div
                className="absolute top-6 right-6 font-orbitron text-2xl font-black"
                style={{ color: card.color, textShadow: `0 0 15px ${card.color}` }}
              >
                {card.price}
              </div>

              {/* Blob bg */}
              <div
                className="absolute -right-16 -bottom-16 w-48 h-48 opacity-10 blob-bg"
                style={{ background: card.color }}
              />

              {/* Corner decoration */}
              <div
                className="absolute top-0 left-0 w-4 h-4 border-t border-l"
                style={{ borderColor: card.color }}
              />
              <div
                className="absolute bottom-0 right-0 w-4 h-4 border-b border-r"
                style={{ borderColor: card.color }}
              />

              {/* Scanline */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                style={{
                  background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
                  pointerEvents: "none",
                }}
              />
            </div>
          </div>
        ))}

        {/* Spanning CTA card */}
        <div
          className="md:col-span-2 lg:col-span-1"
          ref={(el) => { if (el) cardRefs.current[5] = el; }}
        >
          <div
            className="relative p-8 h-72 flex flex-col justify-center items-center text-center overflow-hidden group cursor-pointer"
            style={{
              border: "1px dashed rgba(0,255,255,0.2)",
              background: "rgba(0,255,255,0.02)",
              transition: "all 0.4s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(0,255,255,0.05)";
              e.currentTarget.style.borderColor = "rgba(0,255,255,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(0,255,255,0.02)";
              e.currentTarget.style.borderColor = "rgba(0,255,255,0.2)";
            }}
            onClick={() => scrollTo("menu")}
          >
            <span
              className="font-orbitron text-4xl font-black mb-2"
              style={{ color: "var(--neon-cyan)", textShadow: "0 0 20px var(--neon-cyan)" }}
            >
              +
            </span>
            <p
              className="font-mono-cyber text-sm"
              style={{ color: "var(--text-dim)" }}
            >
              VIEW FULL MENU
            </p>
            <p
              className="font-mono-cyber text-xs mt-2"
              style={{ color: "var(--text-dim)" }}
            >
              20+ items available
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
