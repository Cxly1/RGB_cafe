"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const DRINKS = [
  {
    id: 1,
    name: "NEON FLUSH",
    type: "COCKTAIL",
    color: "#00ffff",
    price: "$9",
    ingredients: ["Pineapple Juice", "Blue Curacao", "Lemon Zest", "LED Glow Ice"],
    description: "A radiant blend that hits like a headshot. Crystal clarity meets electric depth.",
    intensity: 85,
    tag: "BESTSELLER",
  },
  {
    id: 2,
    name: "KILL STREAK",
    type: "ENERGY SHOT",
    color: "#ff0077",
    price: "$8",
    ingredients: ["Double Espresso", "Cola Zero", "Dark Syrup", "Adrenaline Extract"],
    description: "Don't stop. Don't sleep. This is the drink that fuels legends.",
    intensity: 100,
    tag: "HIGH VOLTAGE",
  },
  {
    id: 3,
    name: "MATRIX DROP",
    type: "SPECIALTY",
    color: "#00ff41",
    price: "$10",
    ingredients: ["Ceremonial Matcha", "Coconut Cream", "Green Glitter Dust", "Mint"],
    description: "The green pill. Reality optional. Clarity guaranteed.",
    intensity: 60,
    tag: "VEGAN",
  },
  {
    id: 4,
    name: "SYSTEM ERROR",
    type: "SLUSHIE",
    color: "#ff4400",
    price: "$9",
    ingredients: ["Strawberry Crush", "Error-Red Syrup", "Static Foam", "Chili Rim"],
    description: "The system crashed. But the taste? Critical hit.",
    intensity: 70,
    tag: "SPICY",
  },
  {
    id: 5,
    name: "VOID PROTOCOL",
    type: "RARE DROP",
    color: "#7000ff",
    price: "$12",
    ingredients: ["Blackberry Juice", "Activated Charcoal", "Lavender", "Purple Smoke"],
    description: "Summoned from the void. Reserved for those who dare.",
    intensity: 90,
    tag: "LIMITED",
  },
  {
    id: 6,
    name: "RESPAWN",
    type: "RECOVERY",
    color: "#ffaa00",
    price: "$8",
    ingredients: ["Citrus Blend", "Electrolyte Burst", "Turmeric", "Orange Neon Zest"],
    description: "You died. Come back stronger. Full HP restoration.",
    intensity: 40,
    tag: "RECOVERY",
  },
];

function IntensityBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono-cyber text-xs" style={{ color: "var(--text-dim)", minWidth: "60px" }}>
        POWER
      </span>
      <div
        className="flex-1 h-1 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.08)" }}
      >
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          style={{
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: `0 0 8px ${color}`,
          }}
        />
      </div>
      <span className="font-mono-cyber text-xs" style={{ color }}>
        {value}
      </span>
    </div>
  );
}

export default function DrinkMenu() {
  const [selected, setSelected] = useState<number | null>(null);
  const [orderFeedback, setOrderFeedback] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const selectedDrink = DRINKS.find((d) => d.id === selected);

  const handleSelect = (id: number) => {
    clearTimeout(timerRef.current);
    setOrderFeedback(false);
    setSelected(id);
  };

  const handleOrder = () => {
    setOrderFeedback(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setOrderFeedback(false);
      setSelected(null);
    }, 1500);
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <section
      id="menu"
      className="relative py-32 px-4 overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Background */}
      <div className="absolute inset-0 cyber-grid opacity-50" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(112,0,255,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <ScrollReveal>
            <span
              className="font-mono-cyber text-xs tracking-[0.5em] uppercase"
              style={{ color: "var(--neon-purple)" }}
            >
              &gt; DRINK PROTOCOL v2.4
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-orbitron text-4xl md:text-6xl font-black mt-4 tracking-tight"
              style={{ color: "var(--text-primary)" }}
            >
              LOAD YOUR{" "}
              <span className="text-gradient-rgb">WEAPON</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p
              className="font-mono-cyber text-sm mt-4 max-w-lg mx-auto"
              style={{ color: "var(--text-dim)" }}
            >
              Each drink crafted with precision. Select your loadout.
            </p>
          </ScrollReveal>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DRINKS.map((drink, i) => (
            <ScrollReveal key={drink.id} delay={i * 0.08} direction="up">
              <motion.div
                layoutId={`drink-card-${drink.id}`}
                onClick={() => handleSelect(drink.id)}
                className="relative group cursor-pointer overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{
                  background: "rgba(10,10,15,0.8)",
                  border: `1px solid ${drink.color}22`,
                }}
              >
                <div className="p-6 h-56 flex flex-col justify-between relative">
                  {/* Animated blob background */}
                  <motion.div
                    className="absolute -right-12 -top-12 w-40 h-40 blob-bg pointer-events-none"
                    style={{ background: drink.color, opacity: 0.06 }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  />

                  {/* Tag */}
                  <div className="flex justify-between items-start">
                    <span
                      className="font-mono-cyber text-xs px-2 py-0.5 border"
                      style={{ color: drink.color, borderColor: `${drink.color}44`, background: `${drink.color}11` }}
                    >
                      {drink.tag}
                    </span>
                    <span
                      className="font-orbitron text-xl font-black"
                      style={{ color: drink.color, textShadow: `0 0 10px ${drink.color}` }}
                    >
                      {drink.price}
                    </span>
                  </div>

                  {/* Name */}
                  <div>
                    <p
                      className="font-mono-cyber text-xs tracking-widest mb-1"
                      style={{ color: `${drink.color}77` }}
                    >
                      {drink.type}
                    </p>
                    <h3
                      className="font-orbitron text-xl font-bold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {drink.name}
                    </h3>
                    <p
                      className="font-mono-cyber text-xs mt-2"
                      style={{ color: "var(--text-dim)" }}
                    >
                      {drink.ingredients.slice(0, 2).join(" · ")}
                    </p>
                  </div>

                  {/* Hover glow */}
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{ border: `1px solid ${drink.color}` }}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />

                  {/* View prompt */}
                  <div
                    className="absolute bottom-4 right-4 font-mono-cyber text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ color: drink.color }}
                  >
                    VIEW →
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Modal expand */}
      <AnimatePresence>
        {selected && selectedDrink && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40"
              style={{ background: "rgba(3,3,6,0.85)", backdropFilter: "blur(20px)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            />

            {/* Expanded card */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                layoutId={`drink-card-${selected}`}
                className="relative w-full max-w-lg pointer-events-auto overflow-hidden"
                style={{
                  background: "rgba(10,10,15,0.98)",
                  border: `1px solid ${selectedDrink.color}55`,
                  boxShadow: `0 0 60px ${selectedDrink.color}33`,
                }}
              >
                <div className="p-8">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <p
                        className="font-mono-cyber text-xs tracking-widest mb-2"
                        style={{ color: `${selectedDrink.color}88` }}
                      >
                        {selectedDrink.type}
                      </p>
                      <h2
                        className="font-orbitron text-3xl font-black"
                        style={{
                          color: selectedDrink.color,
                          textShadow: `0 0 20px ${selectedDrink.color}`,
                        }}
                      >
                        {selectedDrink.name}
                      </h2>
                    </div>
                    <div>
                      <span
                        className="font-orbitron text-4xl font-black"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {selectedDrink.price}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    className="font-mono-cyber text-sm mb-8 leading-relaxed"
                    style={{ color: "var(--text-dim)" }}
                  >
                    {selectedDrink.description}
                  </p>

                  {/* Ingredients */}
                  <div className="mb-6">
                    <p
                      className="font-mono-cyber text-xs tracking-widest mb-3"
                      style={{ color: "var(--text-dim)" }}
                    >
                      INGREDIENTS
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedDrink.ingredients.map((ing, i) => (
                        <motion.span
                          key={ing}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.07 }}
                          className="font-mono-cyber text-xs px-3 py-1"
                          style={{
                            color: selectedDrink.color,
                            border: `1px solid ${selectedDrink.color}33`,
                            background: `${selectedDrink.color}0a`,
                          }}
                        >
                          {ing}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Power bar */}
                  <div className="mb-8">
                    <IntensityBar value={selectedDrink.intensity} color={selectedDrink.color} />
                  </div>

                  {/* CTA */}
                  <div className="flex gap-3">
                    <button
                      className="flex-1 font-orbitron text-sm tracking-widest py-3 transition-all duration-300"
                      style={{
                        background: orderFeedback ? "#00ff41" : selectedDrink.color,
                        color: "#000",
                        fontWeight: 700,
                      }}
                      onClick={handleOrder}
                    >
                      {orderFeedback ? "ORDER PLACED ✓" : "ADD TO ORDER"}
                    </button>
                    <button
                      className="px-6 font-orbitron text-xs border"
                      style={{
                        borderColor: `${selectedDrink.color}44`,
                        color: "var(--text-dim)",
                      }}
                      onClick={() => setSelected(null)}
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* Blob decoration */}
                <div
                  className="absolute -bottom-20 -right-20 w-64 h-64 blob-bg opacity-10 pointer-events-none"
                  style={{ background: selectedDrink.color }}
                />

                {/* Corner glyphs */}
                <div className="absolute top-0 left-0 w-5 h-5 border-t border-l" style={{ borderColor: selectedDrink.color }} />
                <div className="absolute top-0 right-0 w-5 h-5 border-t border-r" style={{ borderColor: selectedDrink.color }} />
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l" style={{ borderColor: selectedDrink.color }} />
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r" style={{ borderColor: selectedDrink.color }} />
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
