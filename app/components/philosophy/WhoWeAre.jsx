"use client";

import React from "react";
import { motion } from "framer-motion";
import { Dices, Wand2, Sparkles, XCircle } from "lucide-react";

const items = [
  {
    id: 1,
    title: "We are not a Casino",
    subtitle: "Investing vs. Gambling",
    desc: "We do not 'play' with your money. We do not treat investing as entertainment, nor do we take speculative bets that depend purely on luck. Speculation is an expensive way to handle life savings.",
    icon: Dices,
    image:
      "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "We are not Magicians",
    subtitle: "Reality vs. Illusion",
    desc: "We cannot make anyone rich overnight. There are no secret formulas or guaranteed paths to quick wealth. We focus on reducing risk and managing volatility for sensible long-term returns.",
    icon: Wand2,
    image:
      "https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "We are not Astrologers",
    subtitle: "Data vs. Prediction",
    desc: "We do not claim to predict short-term stock market movements. No one can reliably forecast markets over days. Instead, we rely on history, data, and asset allocation.",
    icon: Sparkles,
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop",
  },
];

export default function WhoWeAre() {
  return (
    // DARK THEME BACKGROUND
    // Updated padding: py-16 mobile -> py-32 desktop
    <section className="bg-[#111B22] py-16 md:py-32 overflow-hidden relative font-sans">
      {/* Optional: Subtle Background Glow for depth */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#324CEA]/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* --- 1. CONSTANT HEADER THEME (Dark Mode Version) --- */}
        <div className="mb-12 md:mb-24 flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 border-b border-white/10 pb-8 md:pb-10">
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-[10px] md:text-xs uppercase mb-3 md:mb-4">
                Our Identity
              </span>

              {/* UPDATED: text-4xl mobile -> text-7xl desktop */}
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1] md:leading-[0.9] tracking-tighter">
                Who We <br /> Are.
              </h1>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl"
          >
            {/* UPDATED: text-base mobile -> text-2xl desktop */}
            <p className="text-base md:text-2xl text-gray-400 font-light leading-relaxed">
              We are clear about our role, and equally clear about what we
              <span className="text-white font-medium border-b-2 border-[#324CEA]">
                {" "}
                will not do
              </span>{" "}
              with your hard-earned money.
            </p>
          </motion.div>
        </div>

        {/* --- 2. IMAGE LAYOUT (Dark Mode) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] md:rounded-[2rem] mb-6 md:mb-8 bg-white/5 border border-white/5">
                {/* Overlay: Gradient fades into the Dark Background (#111B22) */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111B22] via-transparent to-transparent opacity-80 z-10 group-hover:opacity-60 transition-opacity duration-500" />

                {/* Badge (Glassmorphism on Dark) */}
                <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20 bg-black/40 backdrop-blur-md border border-white/10 text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full flex items-center gap-2">
                  <XCircle size={14} className="text-[#EF4444]" />{" "}
                  {/* Red X for 'Not' */}
                  <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-white/90">
                    Not {item.title.split(" ").pop()}
                  </span>
                </div>

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
              </div>

              {/* Text Content */}
              <div className="pr-2 md:pr-4">
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                  <item.icon
                    className="text-[#324CEA]"
                    size={20}
                    strokeWidth={1.5}
                  />
                  <span className="text-[#324CEA] font-bold tracking-widest text-[10px] md:text-xs uppercase">
                    {item.subtitle}
                  </span>
                </div>

                {/* Card Heading: text-2xl mobile -> text-3xl desktop */}
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4 leading-tight group-hover:text-[#324CEA] transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Card Desc: text-base mobile -> text-lg desktop */}
                <p className="text-gray-400 leading-relaxed font-light text-base md:text-lg border-l-2 border-white/5 pl-4 group-hover:border-[#324CEA] transition-colors duration-300">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
