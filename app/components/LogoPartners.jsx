"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  Globe2,
  Layers,
  PieChart,
  ShieldCheck,
  Smartphone,
  Zap,
  CloudLightning,
  Hexagon,
} from "lucide-react";

// --- Logo Data ---
const partners = [
  { name: "Acme Corp", icon: Building2 },
  { name: "GlobalBank", icon: Globe2 },
  { name: "TechFlow", icon: Zap },
  { name: "TrustShield", icon: ShieldCheck },
  { name: "SmartScale", icon: Layers },
  { name: "NextGen", icon: Smartphone },
  { name: "FinEdge", icon: PieChart },
  { name: "Venture", icon: Briefcase },
  { name: "SkyNet", icon: CloudLightning },
  { name: "HexaLab", icon: Hexagon },
];

export default function PartnerSlider() {
  const sliderContent = [...partners, ...partners];

  return (
    <section className="w-full bg-white py-20 overflow-hidden relative font-sans border-b border-gray-100">
      {/* --- Section Header --- */}
      <div className="text-center mb-14 px-4">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#324CEA]/5 text-[#324CEA] text-[10px] font-bold uppercase tracking-[0.2em] border border-[#324CEA]/10 mb-4">
          Trusted Partners
        </span>
      </div>

      {/* --- Gradient Masks (Fade to White) --- */}
      <div className="absolute top-0 left-0 w-32 md:w-48 h-full bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 md:w-48 h-full bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

      {/* --- Infinite Slider Track --- */}
      <div className="flex relative z-0">
        <motion.div
          className="flex items-center gap-8 pr-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Infinity,
          }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {sliderContent.map((partner, index) => {
            const Icon = partner.icon;
            return <LogoItem key={index} Icon={Icon} name={partner.name} />;
          })}
        </motion.div>
      </div>
    </section>
  );
}

// --- Individual Logo Component (Updated Styling) ---
function LogoItem({ Icon, name }) {
  return (
    <motion.div
      className="group flex items-center gap-4 px-6 py-4 rounded-2xl cursor-pointer transition-all duration-300 border border-transparent hover:border-gray-100 hover:shadow-lg bg-white"
      whileHover={{ scale: 1.05, y: -2 }} // Pop up effect
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      {/* Icon Wrapper 
          - Initial: Dark Grey Bg, Dark Icon
          - Hover: Blue Bg, White Icon 
      */}
      <div className="p-3 rounded-xl bg-slate-100 text-slate-600 group-hover:bg-[#324CEA] group-hover:text-white transition-colors duration-300">
        <Icon className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2} />
      </div>

      {/* Text Name 
          - Initial: Dark Grey
          - Hover: Black
      */}
      <span className="text-lg md:text-xl font-bold text-slate-600 group-hover:text-[#111B22] transition-colors duration-300">
        {name}
      </span>
    </motion.div>
  );
}
