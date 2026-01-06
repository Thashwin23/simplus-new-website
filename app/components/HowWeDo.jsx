"use client";

import React from "react";
import { motion } from "framer-motion";

// --- 1. Animation Configuration ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25, // Staggers the entrance of each card
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 60,            // Starts lower
    scale: 0.98,      // Slightly smaller
    filter: "blur(10px)" // Starts blurry (Glassy reveal effect)
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    filter: "blur(0px)",
    transition: { 
      type: "spring", 
      stiffness: 40,   // Soft spring
      damping: 15,     // Smooth stop
      duration: 1.2
    }
  },
};

// --- 2. Data Structure ---
const cardData = [
  // --- CARD 0: Problem & Solution (Split Design) ---
  {
    id: 0,
    title: "The Problem & Solution",
    rawContent: (
      <div className="flex flex-col md:flex-row h-full">
        {/* Left Side: PROBLEM (Dark/Black Glossy Theme) */}
        <div className="flex-1 p-8 md:p-12 bg-gradient-to-br from-[#111B22] to-[#1c2a35] text-white relative overflow-hidden group">
          {/* Subtle moving sheen effect on hover */}
          <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 transition-all duration-1000 group-hover:left-[100%]" />
          
          <h4 className="flex items-center gap-4 text-3xl font-bold mb-8 text-white tracking-tight">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-red-500/20 text-red-400 text-lg shadow-[0_0_15px_rgba(248,113,113,0.3)]">✕</span>
            The Problem
          </h4>
          <p className="text-white/70 text-lg mb-6 font-medium">
            The financial industry is often plagued by:
          </p>
          <ul className="space-y-4 text-white/90 text-lg ml-1">
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span> Frightening complexity
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span> Conflicts of interest & ethics
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span> High-pressure selling
            </li>
          </ul>
          
          <div className="mt-10 p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md shadow-inner">
            <p className="text-base text-white/80 font-medium leading-relaxed">
              <strong className="text-white block mb-2 text-lg">The behavioral challenge:</strong> 
              People struggle to protect savings from unlimited wants, greed, fear, and poor decision-making under stress.
            </p>
          </div>
        </div>

        {/* Right Side: SOLUTION (White Glossy Theme) */}
        <div className="flex-1 p-8 md:p-12 bg-white text-[#111B22] relative">
          <h4 className="flex items-center gap-4 text-3xl font-bold text-[#00CE67] mb-8 tracking-tight">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#00CE67]/10 text-lg shadow-[0_0_15px_rgba(0,206,103,0.2)]">✓</span>
            Our Solution
          </h4>
          <p className="text-gray-600 text-lg mb-8 font-medium">
            We provide an ethical investment philosophy that is:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {["Simple", "Effective", "Easy to understand", "Practical"].map((item, i) => (
                <div key={i} className="group flex items-center gap-3 text-lg text-[#111B22] font-semibold bg-[#F8F9FB] border border-gray-100 p-4 rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                    <svg className="w-6 h-6 text-[#00CE67] shrink-0 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    {item}
                </div>
            ))}
          </div>
          <p className="mt-10 text-[#324CEA] font-extrabold text-2xl tracking-tight">
            That is what we seek to provide.
          </p>
        </div>
      </div>
    ),
  },
  // --- BOTTOM CARDS (White Glossy Theme) ---
  {
    id: 1,
    title: "Suitability",
    subtitle: "Who we are right for",
    rawContent: (
      <div className="text-base h-full flex flex-col justify-center">
        <ul className="space-y-6">
          <li className="flex gap-5 text-gray-600">
            <div className="shrink-0 mt-1 w-8 h-8 rounded-full bg-[#324CEA]/10 flex items-center justify-center text-[#324CEA] text-sm font-bold shadow-sm">1</div>
            <span className="leading-relaxed text-lg">Priority on <strong className="text-[#111B22] font-bold">prudence and capital protection</strong> over highest possible returns.</span>
          </li>
          <li className="flex gap-5 text-gray-600">
             <div className="shrink-0 mt-1 w-8 h-8 rounded-full bg-[#324CEA]/10 flex items-center justify-center text-[#324CEA] text-sm font-bold shadow-sm">2</div>
            <span className="leading-relaxed text-lg">Comfortable with <strong className="text-[#111B22] font-bold">reasonable, long-term returns</strong> rather than fast gains.</span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 2,
    title: "Risk",
    subtitle: "How we think about it",
    rawContent: (
      <div className="text-base h-full flex flex-col justify-center">
        <div className="p-6 bg-red-50 rounded-2xl border border-red-100 mb-6 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/60 to-transparent pointer-events-none" />
          <p className="text-[#111B22] text-xl font-serif italic leading-relaxed relative z-10 group-hover:text-red-900 transition-colors">
            "Never lose your capital. Never forget rule number one."
          </p>
          <span className="font-bold text-red-400 text-xs uppercase mt-4 block tracking-wider relative z-10">- Warren Buffett Inspiration</span>
        </div>
        <p className="text-gray-600 leading-relaxed font-medium text-lg">
          Losses aren't impossible, but we avoid <strong className="text-[#111B22] decoration-red-200 underline underline-offset-4 decoration-2">uncompensated risk</strong>. If it depends on chance, we avoid it.
        </p>
      </div>
    ),
  },
  {
    id: 3,
    title: "Return",
    subtitle: "What we aim for",
    rawContent: (
      <div className="text-base h-full flex flex-col justify-center">
        <div className="flex flex-wrap gap-3 mb-8">
            {["Minimise Risk", "Reduce Volatility", "Low Costs"].map((tag, i) => (
                <span key={i} className="px-4 py-2 rounded-xl bg-[#F0F2F5] text-gray-700 text-xs font-bold uppercase tracking-wider shadow-sm border border-white hover:bg-[#e4e7eb] transition-colors cursor-default">{tag}</span>
            ))}
        </div>
        <p className="text-gray-600 leading-relaxed font-medium text-lg">
          We aim for <strong className="text-[#00CE67] text-2xl tracking-tight block mt-2">appropriate returns</strong> achieved through discipline and patience.
        </p>
      </div>
    ),
  },
];

/**
 * Reusable Card Component with Glossy Finish
 */
function Card({ card, className = "", isSplit = false }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.12)" }}
      className={`
        rounded-[2.5rem]
        overflow-hidden
        transition-all duration-500 ease-out
        ${isSplit ? 'shadow-[0_20px_50px_-20px_rgba(0,0,0,0.15)] ring-1 ring-gray-950/5' : 'bg-white border border-gray-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)]'}
        ${className} 
      `}
    >
      {/* Header (Only for non-split cards) */}
      {!isSplit && (
        <div className="px-10 py-8 border-b border-gray-50 bg-white/50 backdrop-blur-sm relative z-10">
          {/* Subtle Gloss Gradient on Header */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white to-transparent opacity-60 pointer-events-none" />
          
          <div className="flex flex-col gap-2 relative z-20">
             <h3 className="font-extrabold text-[#111B22] tracking-tight text-3xl">
               {card.title}
             </h3>
             {card.subtitle && (
               <div className="flex">
                 <span className="text-xs font-bold text-[#324CEA] uppercase tracking-widest bg-[#324CEA]/5 px-3 py-1.5 rounded-lg border border-[#324CEA]/10">
                   {card.subtitle}
                 </span>
               </div>
             )}
          </div>
        </div>
      )}

      {/* Content */}
      <div className={isSplit ? "" : "p-10 flex-grow relative z-10"}>
        {card.rawContent}
      </div>
    </motion.div>
  );
}

export default function HowWeDo() {
  return (
    <div className="w-full bg-[#F8F9FB] py-32 px-4 md:px-8 flex justify-center relative overflow-hidden">
      
      {/* Glossy Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-white to-transparent pointer-events-none" />
      <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-[#324CEA]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#00CE67]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1350px] w-full relative z-10">
        
        {/* Section Title with Slide-in Animation */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mb-20 pl-8 border-l-8 border-[#324CEA]"
        >
            <h2 className="text-5xl md:text-6xl font-extrabold text-[#111B22] tracking-tighter mb-4">How we do it</h2>
            <p className="text-xl text-gray-500 font-medium">Our philosophy, approach, and commitment to your future.</p>
        </motion.div>

        {/* --- MAIN CONTENT WITH STAGGERED ENTRANCE --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }} // Triggers when 100px into view
          className="flex flex-col gap-8"
        >
          
          {/* ROW 1: The Big Split Card (Problem & Solution) */}
          <Card 
            card={cardData[0]} 
            isSplit={true}
          />

          {/* ROW 2: Three Cards Horizontally */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            <Card card={cardData[1]} className="h-full" /> {/* Suitability */}
            <Card card={cardData[2]} className="h-full" /> {/* Risk */}
            <Card card={cardData[3]} className="h-full" /> {/* Return */}
          </div>

        </motion.div>
      </div>
    </div>
  );
}