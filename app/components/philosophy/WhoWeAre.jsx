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
    <section className="bg-[#111B22] py-24 md:py-32 overflow-hidden relative">
      {/* Optional: Subtle Background Glow for depth */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#324CEA]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* --- 1. CONSTANT HEADER THEME (Dark Mode Version) --- */}
        <div className="mb-24 flex flex-col lg:flex-row lg:items-end justify-between gap-10 border-b border-white/10 pb-10">
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
                Our Identity
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-[0.9] tracking-tighter">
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
            <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed">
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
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
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] mb-8 bg-white/5 border border-white/5">
                {/* Overlay: Gradient fades into the Dark Background (#111B22) */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111B22] via-transparent to-transparent opacity-80 z-10 group-hover:opacity-60 transition-opacity duration-500" />

                {/* Badge (Glassmorphism on Dark) */}
                <div className="absolute top-6 left-6 z-20 bg-black/40 backdrop-blur-md border border-white/10 text-white px-4 py-2 rounded-full flex items-center gap-2">
                  <XCircle size={16} className="text-[#EF4444]" />{" "}
                  {/* Red X for 'Not' */}
                  <span className="text-xs font-bold tracking-widest uppercase text-white/90">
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
              <div className="pr-4">
                <div className="flex items-center gap-3 mb-4">
                  <item.icon
                    className="text-[#324CEA]"
                    size={24}
                    strokeWidth={1.5}
                  />
                  <span className="text-[#324CEA] font-bold tracking-widest text-xs uppercase">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight group-hover:text-[#324CEA] transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-relaxed font-light text-lg border-l-2 border-white/5 pl-4 group-hover:border-[#324CEA] transition-colors duration-300">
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
