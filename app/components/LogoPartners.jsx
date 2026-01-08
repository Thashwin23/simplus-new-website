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
  Hexagon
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
  // We duplicate the list to create the seamless infinite loop
  const sliderContent = [...partners, ...partners];

  return (
    <section className="w-full bg-white py-20 overflow-hidden relative font-sans border-b border-gray-100">
      
      {/* --- Section Header --- */}
      <div className="text-center mb-12 px-4">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#324CEA]/5 text-[#324CEA] text-[10px] font-bold uppercase tracking-[0.2em] border border-[#324CEA]/10 mb-4">
          Trusted Partners
        </span>
        <p className="text-[#111B22]/60 text-sm font-medium tracking-wide uppercase">
          Powering the next generation of finance
        </p>
      </div>

      {/* --- Gradient Masks (Fade to White) --- */}
      {/* These blur the edges so logos don't disappear abruptly */}
      <div className="absolute top-0 left-0 w-32 md:w-48 h-full bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 md:w-48 h-full bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

      {/* --- Infinite Slider Track --- */}
      <div className="flex relative z-0">
        <motion.div
          className="flex items-center gap-12 md:gap-20 pr-12 md:pr-20"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 40, // Adjust speed (higher = slower, smoother)
            ease: "linear",
            repeat: Infinity,
          }}
          // Optional: Pause animation when user hovers over the track
          whileHover={{ animationPlayState: "paused" }} 
        >
          {sliderContent.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <LogoItem key={index} Icon={Icon} name={partner.name} />
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// --- Individual Logo Component with Hover Animation ---
function LogoItem({ Icon, name }) {
  return (
    <motion.div 
      className="group flex items-center gap-3 cursor-pointer select-none grayscale hover:grayscale-0 transition-all duration-500"
      whileHover={{ scale: 1.1 }} // Framer Motion spring scale
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Icon Wrapper */}
      <div className="p-3 rounded-xl bg-gray-50 text-gray-400 group-hover:bg-[#324CEA]/10 group-hover:text-[#324CEA] transition-colors duration-300">
        <Icon className="w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
      </div>
      
      {/* Text Name */}
      <span className="text-xl md:text-2xl font-bold text-gray-300 group-hover:text-[#111B22] transition-colors duration-300">
        {name}
      </span>
    </motion.div>
  );
}