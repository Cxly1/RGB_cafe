"use client";

const ITEMS = [
  "RGB CAFE",
  "FUEL YOUR GAME",
  "EST. 2024",
  "CYBERPUNK LOUNGE",
  "24/7 ONLINE",
  "RGB CAFE",
  "FUEL YOUR GAME",
  "EST. 2024",
  "CYBERPUNK LOUNGE",
  "24/7 ONLINE",
];

interface TextMarqueeProps {
  reverse?: boolean;
  accent?: "cyan" | "pink" | "purple";
}

export default function TextMarquee({ reverse = false, accent = "cyan" }: TextMarqueeProps) {
  const accentColors = {
    cyan: "var(--neon-cyan)",
    pink: "var(--neon-pink)",
    purple: "var(--neon-purple)",
  };

  const color = accentColors[accent];

  const content = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative overflow-hidden py-4 border-y"
      style={{ borderColor: `${color}22` }}
    >
      {/* Fade edges */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: `linear-gradient(90deg, var(--bg), transparent)` }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: `linear-gradient(-90deg, var(--bg), transparent)` }}
      />

      <div
        className="flex items-center whitespace-nowrap"
        style={{
          animation: `marquee 25s linear infinite${reverse ? " reverse" : ""}`,
          willChange: "transform",
        }}
      >
        {content.map((item, i) => (
          <span key={i} className="flex items-center gap-6 mx-6">
            <span
              className="font-orbitron text-sm font-bold tracking-[0.3em]"
              style={{ color: i % 2 === 0 ? color : "var(--text-dim)" }}
            >
              {item}
            </span>
            <span
              className="w-1 h-1 rounded-full flex-shrink-0"
              style={{ background: color, boxShadow: `0 0 6px ${color}` }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
