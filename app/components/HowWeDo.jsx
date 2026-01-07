"use client";

import React from "react";
import { motion } from "framer-motion";

// --- 1. Animation Configuration ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 40, damping: 15 }
  },
};

export default function HowWeDo() {
  return (
    <div className="w-full bg-[#F8F9FB] py-32 px-4 md:px-8 flex justify-center relative overflow-hidden font-sans">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white via-[#F8F9FB] to-[#F0F2F5] pointer-events-none" />
      
      <div className="max-w-[1350px] w-full relative z-10">
        
        {/* Section Title */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-12 pl-8 border-l-8 border-[#324CEA]"
        >
            <h2 className="text-5xl md:text-6xl font-extrabold text-[#111B22] tracking-tighter mb-4">
              The Problem & Our Solution
            </h2>
            <p className="text-xl text-gray-500 font-medium">
              Understanding the challenges to safeguard your future.
            </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-6"
        >
          
          {/* --- 1. THE PROBLEM --- */}
          <motion.div variants={itemVariants} className="w-full bg-[#111B22] rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
            {/* Subtle sheen background */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#324CEA]/10 rounded-full blur-[120px] pointer-events-none" />

            <h3 className="text-3xl md:text-4xl font-bold mb-10 flex items-center gap-4">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-white/10 text-white text-xl border border-white/20">✕</span>
              The Problem
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
              {/* Col 1: Industry Issues (THEME BLUE) */}
              <div>
                <h4 className="text-xl font-bold text-[#324CEA] mb-6 uppercase tracking-widest text-sm border-b border-white/10 pb-2">The Industry</h4>
                <p className="text-white/70 mb-6 text-lg">In much of the world, the personal financial services industry is plagued by:</p>
                <ul className="space-y-4">
                  {[
                    "Frightening complexity",
                    "Conflicts of interest and questionable ethics",
                    "High-pressure selling",
                    "Disregard for investors’ real interests"
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4 items-start text-lg text-white/90">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#324CEA] shrink-0 shadow-[0_0_10px_#324CEA]" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Col 2: Human Behavior (VIOLET) */}
              <div>
                <h4 className="text-xl font-bold text-violet-400 mb-6 uppercase tracking-widest text-sm border-b border-white/10 pb-2">Human Behavior</h4>
                <p className="text-white/70 mb-6 text-lg">People often struggle to protect their own savings from:</p>
                <ul className="space-y-4">
                  {[
                    "Unlimited wants & Excessive greed/fear",
                    "Lack of common sense and patience",
                    "Poor decision-making under stress",
                    "Insufficient self-discipline"
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4 items-start text-lg text-white/90">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0 shadow-[0_0_10px_violet]" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* --- 2. THE SOLUTION --- */}
          <motion.div 
            variants={itemVariants} 
            className="w-full bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100 relative overflow-hidden flex flex-col md:flex-row items-center gap-10"
          >
             {/* Left: Header */}
             <div className="shrink-0 flex items-center gap-4 md:border-r md:border-gray-100 md:pr-10">
                <span className="flex items-center justify-center w-12 h-12 rounded-full bg-[#00CE67]/10 text-[#00CE67] text-xl border border-[#00CE67]/20">✓</span>
                <h3 className="text-3xl font-bold text-[#111B22]">Our Solution</h3>
             </div>

             {/* Right: Content (Compact) */}
             <div className="flex-grow">
                <p className="text-lg text-gray-600 mb-4">
                  We seek to provide an investment philosophy that is:
                </p>
                
                <div className="flex flex-wrap gap-3 items-center">
                  {["Simple", "Effective", "Easy to understand", "Practical"].map((tag, i) => (
                    <span key={i} className="px-4 py-2 bg-[#F8F9FB] rounded-full text-[#111B22] font-semibold text-sm border border-gray-200">
                      {tag}
                    </span>
                  ))}
                  <span className="hidden xl:inline-block ml-4 text-[#324CEA] font-bold">
                    — That is what we seek to provide.
                  </span>
                </div>
             </div>
          </motion.div>

          {/* --- 3. THREE MINIMAL CARDS (Light Mode) --- */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <MinimalCard 
              title="Suitability" 
              subtitle="Who we are right for"
              icon="🤝"
            />

            <MinimalCard 
              title="Risk" 
              subtitle="How we think about it"
              icon="🛡️"
            />

            <MinimalCard 
              title="Return" 
              subtitle="What we aim for"
              icon="📈"
            />

          </div>

        </motion.div>
      </div>
    </div>
  );
}

// --- Helper Component for Minimal Cards (UPDATED TO LIGHT MODE) ---
function MinimalCard({ title, subtitle, icon }) {
  return (
    <motion.div 
      variants={itemVariants}
      whileHover={{ y: -5 }}
      // Changed background to white, border to gray-100, text to dark
      className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl flex items-center gap-5 relative overflow-hidden group"
    >
       {/* Subtle hover gradient using theme color */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#324CEA]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      {/* Icon container using theme color tints */}
      <div className="w-14 h-14 rounded-2xl bg-[#324CEA]/10 flex items-center justify-center text-2xl shrink-0 border border-[#324CEA]/20 text-[#324CEA]">
        {icon}
      </div>
      <div>
        <h4 className="text-2xl font-bold text-[#111B22] mb-1">{title}</h4>
        <span className="text-xs text-[#324CEA] uppercase tracking-widest font-bold">{subtitle}</span>
      </div>
    </motion.div>
  );
}