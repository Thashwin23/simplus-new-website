"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

// --- Internal BlurText Component ---
const BlurText = ({ text, delayOffset = 0, textClassName = "" }) => {
  const words = text.split(" ");
  return (
    <span className="inline-block">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ filter: "blur(10px)", opacity: 0, y: 10 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: delayOffset + i * 0.1,
            ease: "easeOut",
          }}
          className={`inline-block mr-[0.25em] ${textClassName}`}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

export default function IntroAbout() {
  const handleScrollToTeam = (e) => {
    e.preventDefault();
    const teamSection = document.getElementById("team");
    if (teamSection) {
      teamSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden font-sans pt-20 pb-10">
      {/* --- BACKGROUND LAYER --- */}

      {/* 1. Base: White */}
      <div className="absolute inset-0 bg-white z-0" />

      {/* 2. Dark Gradient from Bottom (Grounding Effect) */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#CFD8DC] via-[#F1F5F9] to-white z-0 opacity-80" />

      {/* 3. Subtle Grain Texture (Premium Feel) */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none z-0 mix-blend-multiply" />

      {/* 4. Brand Color Orbs (Subtle tint) */}
      <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-[#324CEA]/5 rounded-full blur-[100px] pointer-events-none z-0 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-[#00CE67]/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center flex flex-col items-center justify-center h-full">
        {/* Tiny Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <span className="px-4 py-1.5 rounded-full border border-[#111B22]/10 bg-white/50 backdrop-blur-md text-[#111B22] text-xs font-bold uppercase tracking-widest shadow-sm">
            About Us
          </span>
        </motion.div>

        {/* Main Title */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter leading-[1.1] md:leading-[1.05] font-semibold text-[#111B22] mb-8">
          <BlurText
            text="Simplifying personal"
            delayOffset={0.3}
            textClassName="" // Inherits font-semibold
          />
          <br className="hidden md:block" />
          <BlurText
            text="financial management."
            delayOffset={0.6}
            textClassName="text-transparent bg-clip-text bg-gradient-to-br from-[#111B22] via-[#111B22] to-[#324CEA]" // Adds a subtle gradient to the text itself
          />
        </h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-lg md:text-2xl text-slate-600 max-w-3xl mx-auto mb-12 leading-relaxed font-normal"
        >
          We empower you to define your financial goals and achieve them through{" "}
          <span className="text-[#111B22] font-semibold underline decoration-[#00CE67]/40 decoration-2 underline-offset-4">
            conservative strategies
          </span>{" "}
          designed for real life.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-5"
        >
          {/* Primary Button: Dark */}
          <Link
            href="/philosophy"
            className="group px-8 py-4 rounded-full bg-[#111B22] text-white font-medium text-lg hover:bg-[#324CEA] transition-all duration-300 shadow-[0_10px_20px_rgba(17,27,34,0.2)] hover:shadow-[0_15px_30px_rgba(50,76,234,0.3)] hover:-translate-y-1 flex items-center gap-2"
          >
            Our Philosophy
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Secondary Button: White/Glass */}
          <a
            href="#team"
            onClick={handleScrollToTeam}
            className="group px-8 py-4 rounded-full bg-white text-[#111B22] font-medium text-lg border border-gray-200 hover:border-[#324CEA] hover:text-[#324CEA] transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-2"
          >
            Meet the Team
            <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform opacity-50" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
