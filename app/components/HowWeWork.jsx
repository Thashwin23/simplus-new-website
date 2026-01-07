"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, ShieldCheck, BrainCircuit } from "lucide-react";

// --- Data Pillars ---
const pillars = [
  {
    id: "01",
    tag: "Time & Discipline",
    title: "Disciplined Compounding",
    description: "Start early, invest regularly. We leverage time to let compounding generate wealth, ignoring short-term noise.",
    icon: TrendingUp,
    colSpan: "lg:col-span-5",
    bgGradient: "from-blue-50/50 to-white"
  },
  {
    id: "02",
    tag: "Focus & Clarity",
    title: "Strategic Simplicity",
    description: "We resist the urge to tinker. Avoiding complex, fashionable products minimizes errors and maximizes clarity.",
    icon: ShieldCheck,
    colSpan: "lg:col-span-7",
    bgGradient: "from-indigo-50/50 to-white"
  },
  {
    id: "03",
    tag: "Mindset Guardrails",
    title: "Behavioral Management",
    description: "Our primary goal is ensuring emotional impulses don't make you your own worst enemy during market volatility.",
    icon: BrainCircuit,
    colSpan: "lg:col-span-12", // Full width at bottom for emphasis
    bgGradient: "from-violet-50/50 to-white"
  }
];

// --- Animation Variants ---
const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

// Spring animation for a "pop" effect
const bentoItemVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

export default function HowWeWorkBento() {
  return (
    <section className="relative py-24 md:py-32 bg-[#F8F9FB] overflow-hidden font-sans px-6 md:px-12">
      
      {/* --- Ambient Background --- */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#324CEA]/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#324CEA]/10 via-transparent to-transparent pointer-events-none" />


      <div className="max-w-[1200px] mx-auto relative z-10">
        
        <motion.div 
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-[minmax(180px,_auto)]"
        >

          {/* --- BENTO ITEM 1: Header Title Block (Top Left) --- */}
          <motion.div 
            variants={bentoItemVariants}
            className="lg:col-span-7 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm flex flex-col justify-end relative overflow-hidden"
          >
              <div className="absolute top-6 left-8">
                <span className="inline-block px-4 py-1.5 rounded-full bg-[#324CEA]/10 text-[#324CEA] text-[10px] font-bold uppercase tracking-[0.3em] border border-[#324CEA]/20">
                    Our Process
                </span>
              </div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-[#111B22] leading-[0.95] mt-12">
                How we <br />
                <span className="text-[#324CEA] bg-clip-text bg-gradient-to-r from-[#324CEA] to-indigo-500 text-transparent">work</span>.
              </h2>
          </motion.div>

          {/* --- BENTO ITEM 2: The Quote Anchor (High Contrast) --- */}
          <motion.div 
            variants={bentoItemVariants}
            className="lg:col-span-5 bg-[#324CEA] p-10 rounded-[2.5rem] shadow-xl shadow-[#324CEA]/20 flex items-center relative overflow-hidden group"
          >
            {/* Decorative Pattern overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNGRkZGRkYiLz48L3N2Zz4=')] pattern-bg group-hover:scale-110 transition-transform duration-700" />
            
            <p className="text-white text-xl md:text-2xl leading-relaxed font-medium italic relative z-10 font-serif">
              "We help you manage your own behaviour, so that you do not become your own worst enemy in financial matters."
            </p>
          </motion.div>

          {/* --- BENTO CARDS: The 3 Pillars --- */}
          {pillars.map((item) => (
            <BentoCard key={item.id} item={item} />
          ))}

        </motion.div>
      </div>
    </section>
  );
}

// --- Sub-Component: Individual Bento Card ---
function BentoCard({ item }) {
  const Icon = item.icon;
  return (
    <motion.div 
      variants={bentoItemVariants}
      whileHover={{ scale: 1.02, y: -5 }}
      className={`${item.colSpan} group relative bg-white rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-[#324CEA]/10 transition-all duration-500 overflow-hidden border border-gray-100 flex flex-col justify-between`}
    >
      {/* Hover Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

      {/* Background Big Number */}
      <div className="absolute -bottom-10 -right-6 text-[150px] font-black leading-none text-[#111B22]/[0.02] group-hover:text-[#324CEA]/[0.05] transition-colors duration-500 select-none z-0">
        {item.id}
      </div>

      {/* Top Section: Tag & Icon */}
      <div className="relative z-10 flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
            <div className="w-8 h-[2px] bg-[#324CEA]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#324CEA]">
            {item.tag}
            </span>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-[#324CEA]/10 text-[#324CEA] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#324CEA] group-hover:text-white transition-all duration-300">
            <Icon className="w-6 h-6" />
        </div>
      </div>

      {/* Bottom Section: Content */}
      <div className="relative z-10 mt-auto">
        <h3 className="text-2xl font-bold text-[#111B22] mb-3 group-hover:text-[#324CEA] transition-colors duration-300">
            {item.title}
        </h3>
        <p className="text-[#111B22]/70 text-lg leading-relaxed font-medium max-w-xl">
            {item.description}
        </p>
      </div>
    </motion.div>
  );
}