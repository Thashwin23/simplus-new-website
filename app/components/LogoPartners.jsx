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
    // Reduced py-24 to py-16 for mobile
    <section className="w-full bg-white py-16 md:py-24 overflow-hidden relative font-sans border-b border-gray-100">
      <div className="container mx-auto px-6 md:px-8 relative z-10">
        {/* --- HEADER --- */}
        <div className="mb-12 md:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 md:gap-10 border-b border-gray-100 pb-8 md:pb-10">
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-[10px] md:text-xs uppercase mb-3 md:mb-4">
                Our Ecosystem
              </span>
              {/* Scaled Heading: text-3xl mobile -> text-7xl desktop */}
              <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold text-[#111B22] leading-[1.1] md:leading-[0.9] tracking-tighter">
                Our <br /> Partners.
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
            {/* Scaled Text: text-base mobile -> text-2xl desktop */}
            <p className="text-base md:text-2xl text-gray-500 font-light leading-relaxed">
              Collaborating with industry giants.{" "}
              <span className="text-[#111B22] font-medium">
                A network of innovation
              </span>{" "}
              building the infrastructure of tomorrow.
            </p>
          </motion.div>
        </div>
        {/* --- END HEADING --- */}

        {/* --- Slider Container --- */}
        <div className="relative w-full">
          {/* Gradient Masks - Smaller on mobile (w-12) to show more content */}
          <div className="absolute top-0 left-0 w-12 md:w-40 h-full bg-gradient-to-r from-white via-white/90 to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 right-0 w-12 md:w-40 h-full bg-gradient-to-l from-white via-white/90 to-transparent z-20 pointer-events-none" />

          {/* Infinite Track */}
          <div className="flex overflow-hidden py-4">
            <motion.div
              className="flex items-center gap-4 md:gap-8"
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
        </div>
      </div>
    </section>
  );
}

// --- Individual Logo Component ---
function LogoItem({ Icon, name }) {
  return (
    <motion.div
      className="group relative flex items-center gap-3 md:gap-4 px-5 py-4 md:px-6 md:py-5 rounded-xl cursor-pointer bg-white border border-gray-200 transition-all duration-300 min-w-[180px] md:min-w-[220px] hover:border-[#324CEA] hover:shadow-xl hover:bg-gradient-to-br hover:from-[#324CEA] hover:to-[#6074F9]"
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Icon Wrapper */}
      <div className="p-2 md:p-3 rounded-lg bg-gray-100 text-gray-600 group-hover:bg-white/20 group-hover:text-white transition-colors duration-300">
        <Icon className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2} />
      </div>

      {/* Text Name */}
      <span className="text-base md:text-lg font-bold text-gray-600 group-hover:text-white transition-colors duration-300">
        {name}
      </span>
    </motion.div>
  );
}
