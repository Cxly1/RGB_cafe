"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { scrollTo } from "@/lib/scroll";

const LINKS = ["MENU", "GAMING", "ABOUT", "BOOK"];

const LINK_TARGETS: Record<string, string> = {
  MENU: "menu",
  GAMING: "gaming",
  ABOUT: "about",
  BOOK: "gaming",
};

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLSpanElement[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Stagger-in on load
    const tl = gsap.timeline({ delay: 4.2 });
    tl.from(navRef.current, { y: -60, opacity: 0, duration: 0.8, ease: "power3.out" });
    tl.from(
      linksRef.current,
      { y: -20, opacity: 0, stagger: 0.08, duration: 0.5, ease: "power2.out" },
      "-=0.4"
    );
    tl.from(logoRef.current, { x: -20, opacity: 0, duration: 0.5, ease: "power2.out" }, "<");

    // Scroll listener
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => {
      tl.kill();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 px-8 py-4 flex items-center justify-between transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(3, 3, 6, 0.9)"
            : "rgba(3, 3, 6, 0.4)",
          backdropFilter: "blur(20px)",
          borderBottom: scrolled ? "1px solid rgba(0,255,255,0.15)" : "1px solid transparent",
        }}
      >
        {/* Logo */}
        <div ref={logoRef} className="flex items-center gap-3">
          <div className="relative">
            <span
              className="font-orbitron text-2xl font-black tracking-wider"
              style={{
                background: "linear-gradient(90deg, #00ffff, #ff0077, #7000ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              RGB
            </span>
            <div
              className="absolute -inset-1 opacity-30 rounded"
              style={{
                background: "linear-gradient(90deg, #00ffff22, #ff007722, #7000ff22)",
                filter: "blur(6px)",
              }}
            />
          </div>
          <span
            className="font-mono-cyber text-xs tracking-[0.3em] hidden sm:block"
            style={{ color: "var(--text-dim)" }}
          >
            CAFE
          </span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {LINKS.map((link, i) => (
            <li key={link}>
              <span
                ref={(el) => { if (el) linksRef.current[i] = el; }}
                className="font-orbitron text-xs tracking-widest relative group cursor-pointer"
                style={{ color: "var(--text-dim)" }}
                onClick={() => scrollTo(LINK_TARGETS[link])}
              >
                <span className="group-hover:text-white transition-colors duration-300">
                  {link}
                </span>
                {/* Neon underline */}
                <span
                  className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
                  style={{
                    background: "linear-gradient(90deg, var(--neon-cyan), var(--neon-pink))",
                    boxShadow: "0 0 8px var(--neon-cyan)",
                  }}
                />
              </span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div
          className="hidden md:flex items-center gap-2 px-5 py-2 font-orbitron text-xs tracking-wider cursor-pointer rgb-border transition-all duration-300 hover:scale-105"
          style={{
            color: "var(--neon-cyan)",
            background: "rgba(0,255,255,0.05)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--neon-green)", boxShadow: "0 0 6px var(--neon-green)", animation: "blink 1s step-end infinite" }}
          />
          ONLINE
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-6 h-px transition-all duration-300"
              style={{
                background: menuOpen
                  ? i === 1 ? "transparent" : "var(--neon-cyan)"
                  : "var(--neon-cyan)",
                transform: menuOpen
                  ? i === 0 ? "rotate(45deg) translateY(6px)" : i === 2 ? "rotate(-45deg) translateY(-6px)" : ""
                  : "",
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center"
          style={{ background: "rgba(3,3,6,0.97)", backdropFilter: "blur(20px)" }}
        >
          {LINKS.map((link) => (
            <button
              key={link}
              className="font-orbitron text-3xl font-bold tracking-widest mb-8 relative group"
              style={{ color: "var(--text-dim)" }}
              onClick={() => { setMenuOpen(false); scrollTo(LINK_TARGETS[link]); }}
            >
              <span className="group-hover:text-gradient-rgb transition-colors duration-300">
                {link}
              </span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
