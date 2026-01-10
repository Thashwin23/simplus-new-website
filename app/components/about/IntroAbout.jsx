"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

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
    // 1. BACKGROUND: Removed grid.
    // 2. GRADIENT: Adjusted to be lighter (Violet-200 -> Blue-50) so text is visible.
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden font-sans pt-20 pb-10 bg-gradient-to-t from-violet-200 via-blue-50 to-white">
      {/* --- SOFT BLOBS (Optional decoration, kept subtle) --- */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-300/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[0%] left-[-10%] w-[600px] h-[600px] bg-violet-400/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center justify-center h-full">
        {/* Main Title */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.1] md:leading-[1.1] font-medium text-[#111B22] mb-8">
          <BlurText
            text="Simplifying personal"
            delayOffset={0.3}
            textClassName="font-medium"
          />
          <br className="hidden md:block" />
          <BlurText
            text="financial management"
            delayOffset={0.6}
            textClassName="font-medium"
          />
        </h1>

        {/* Description - Made text darker (slate-800) for better contrast */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-lg md:text-xl text-slate-800 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        >
          We empower you to define your financial goals and achieve them through
          careful, conservative, and competent management strategies designed
          for real life.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            href="/philosophy"
            className="px-8 py-4 rounded-full bg-[#111B22] text-white font-bold text-lg hover:bg-[#324CEA] transition-all duration-300 shadow-xl shadow-indigo-900/10 hover:shadow-indigo-600/20 hover:-translate-y-1 flex items-center gap-2 group"
          >
            Our Philosophy
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href="#team"
            onClick={handleScrollToTeam}
            className="px-8 py-4 rounded-full bg-white/60 backdrop-blur-md text-[#111B22] font-bold text-lg border border-white/50 hover:border-violet-500 hover:text-violet-700 transition-all duration-300 shadow-sm"
          >
            Meet the Team
          </a>
        </motion.div>
      </div>
    </section>
  );
}
