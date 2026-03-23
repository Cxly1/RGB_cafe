"use client";

import { motion } from "framer-motion";
import { scrollTo } from "@/lib/scroll";

const LINK_TARGETS: Record<string, string | "top"> = {
  Home: "top",
  Menu: "menu",
  Gaming: "gaming",
  About: "about",
  "Book Station": "gaming",
  Cocktails: "menu",
  Energy: "menu",
  Specials: "menu",
  Custom: "menu",
  Tournaments: "gaming",
  Leagues: "gaming",
  Lounge: "gaming",
};

const ASCII_LOGO = `
██████╗  ██████╗ ██████╗
██╔══██╗██╔════╝ ██╔══██╗
██████╔╝██║  ███╗██████╔╝
██╔══██╗██║   ██║██╔══██╗
██║  ██║╚██████╔╝██████╔╝
╚═╝  ╚═╝ ╚═════╝ ╚═════╝
`;

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden py-20 px-4"
      style={{
        background: "var(--bg)",
        borderTop: "1px solid rgba(0,255,255,0.15)",
        boxShadow: "0 -1px 30px rgba(0,255,255,0.05)",
      }}
    >
      {/* Top neon line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, var(--neon-cyan), var(--neon-pink), var(--neon-purple), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* ASCII logo */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <pre
            className="inline-block text-left"
            style={{
              color: "var(--neon-cyan)",
              textShadow: "0 0 10px var(--neon-cyan)",
              fontFamily: "monospace",
              fontSize: "clamp(5px, 1vw, 10px)",
              lineHeight: 1.2,
            }}
          >
            {ASCII_LOGO}
          </pre>
        </motion.div>

        {/* Divider */}
        <div
          className="h-px mb-12"
          style={{ background: "rgba(0,255,255,0.08)" }}
        />

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {[
            {
              heading: "NAVIGATE",
              links: ["Home", "Menu", "Gaming", "About"],
            },
            {
              heading: "DRINKS",
              links: ["Cocktails", "Energy", "Specials", "Custom"],
            },
            {
              heading: "GAMING",
              links: ["Book Station", "Tournaments", "Leagues", "Lounge"],
            },
            {
              heading: "CONNECT",
              links: ["Discord", "Instagram", "Twitch", "Twitter"],
            },
          ].map((col, i) => (
            <motion.div
              key={col.heading}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            >
              <h4
                className="font-orbitron text-xs font-bold tracking-widest mb-4"
                style={{ color: "var(--neon-cyan)" }}
              >
                {col.heading}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <span
                      className="font-mono-cyber text-sm cursor-pointer transition-colors duration-200 hover:text-white"
                      style={{ color: "var(--text-dim)" }}
                      onClick={() => LINK_TARGETS[link] && scrollTo(LINK_TARGETS[link])}
                    >
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <div className="flex items-center gap-3">
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: "var(--neon-green)",
                boxShadow: "0 0 8px var(--neon-green)",
                animation: "blink 2s step-end infinite",
              }}
            />
            <span
              className="font-mono-cyber text-xs"
              style={{ color: "var(--neon-green)" }}
            >
              SYSTEM ONLINE
            </span>
            <span
              className="font-mono-cyber text-xs"
              style={{ color: "var(--text-dim)" }}
            >
              {`// ALL STATIONS ACTIVE`}
            </span>
          </div>

          <span
            className="font-mono-cyber text-xs"
            style={{ color: "var(--text-dim)" }}
          >
            © 2024 RGB CAFE. ALL RIGHTS RESERVED.
          </span>

          <div className="flex items-center gap-4">
            {["PRIVACY", "TERMS", "COOKIES"].map((item) => (
              <span
                key={item}
                className="font-mono-cyber text-xs cursor-pointer hover:text-white transition-colors duration-200"
                style={{ color: "var(--text-dim)" }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative corner elements */}
      <div
        className="absolute bottom-0 left-0 w-32 h-32 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 0% 100%, rgba(0,255,255,0.06) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-32 h-32 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 100% 100%, rgba(112,0,255,0.06) 0%, transparent 70%)",
        }}
      />
    </footer>
  );
}
