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
      <div className="absolute inset-0 bg-white z-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#CFD8DC] via-[#F1F5F9] to-white z-0 opacity-80" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none z-0 mix-blend-multiply" />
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
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter leading-[1.1] md:leading-[1.15] font-semibold text-[#111B22] mb-8">
          <BlurText
            text="Simplifying personal"
            delayOffset={0.3}
            textClassName=""
          />
          <br className="hidden md:block" />
          {/* Added 'pb-2' to prevent clipping of descenders like 'g' */}
          <BlurText
            text="financial management."
            delayOffset={0.6}
            textClassName="text-transparent bg-clip-text bg-gradient-to-br from-[#111B22] via-[#111B22] to-[#324CEA] mb-3 pb-2"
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

        {/* Buttons (Standardized Animation) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-5"
        >
          {/* Primary Button: Dark Theme (White Text) */}
          <Link href="/philosophy">
            <button className="group relative px-8 py-3 md:px-10 md:py-4 bg-[#111B22] text-white rounded-full font-bold transition-all shadow-[0_0_20px_rgba(17,27,34,0.1)] hover:shadow-[0_0_30px_rgba(50,76,234,0.3)] hover:-translate-y-1 overflow-hidden text-sm md:text-base">
              {/* Glossy Sheen */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />

              <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors duration-300">
                Our Philosophy
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </Link>

          {/* Secondary Button: Light Theme (Dark Text) */}
          <a href="#team" onClick={handleScrollToTeam}>
            <button className="group relative px-8 py-3 md:px-10 md:py-4 bg-transparent border border-[#111B22] text-[#111B22] rounded-full font-bold transition-all shadow-[0_0_20px_rgba(0,0,0,0.05)] hover:shadow-[0_0_30px_rgba(50,76,234,0.2)] hover:-translate-y-1 overflow-hidden text-sm md:text-base">
              {/* Glossy Sheen (Blue tint for light background) */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#324CEA]/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />

              <span className="relative z-10 flex items-center gap-2 group-hover:text-[#324CEA] transition-colors duration-300">
                Meet the Team
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
