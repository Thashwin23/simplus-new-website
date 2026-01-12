"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  AlertOctagon,
  Target,
  X,
  Fingerprint,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
  Quote,
  Flag,
} from "lucide-react";
import { ChartSquare, Lovely, ShieldTick } from "iconsax-react";
import Link from "next/link"; // Import Link

// --- Animation Config ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 50, damping: 15 },
  },
};

export default function HowWeDo() {
  return (
    // Reduced py-32 to py-16 for mobile, kept py-32 for md+
    <div className="w-full bg-[#F0F2F5] py-16 md:py-32 px-4 md:px-8 flex justify-center relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#324CEA_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl w-full relative z-10">
        {/* --- 1. HEADER --- */}
        <div className="mb-12 md:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 border-b border-gray-100 pb-10">
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-[10px] md:text-xs uppercase mb-3 md:mb-4">
                Financial Reality
              </span>
              {/* Scaled heading: text-3xl on mobile -> text-7xl on desktop */}
              <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold text-[#111B22] leading-[1.1] md:leading-[0.9] tracking-tighter">
                The Problem & <br />{" "}
                <span className="text-[#324CEA]">Our Solution</span>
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
            {/* Scaled paragraph text */}
            <p className="text-lg md:text-2xl text-gray-500 font-light leading-relaxed pb-2 md:pb-10">
              Navigating complexity to secure your financial future.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12 md:space-y-20"
        >
          {/* ========================================================
              2. GLOSSY PROBLEM CARD 
             ======================================================== */}
          <motion.div
            variants={itemVariants}
            className="relative group rounded-[2rem] md:rounded-[3rem] shadow-2xl overflow-hidden bg-[#0B0F19] ring-1 ring-white/10"
          >
            {/* Background Glows */}
            <div className="absolute top-[-20%] left-[-10%] w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-[#324CEA]/20 rounded-full blur-[120px] pointer-events-none opacity-50 animate-pulse"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>

            {/* Adjusted padding for mobile */}
            <div className="relative p-6 md:p-16">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8 mb-10 md:mb-16 border-b border-white/5 pb-8">
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl md:rounded-3xl bg-gradient-to-br from-rose-500/20 to-rose-600/5 border border-rose-500/20 flex items-center justify-center shadow-[0_0_40px_rgba(244,63,94,0.2)] backdrop-blur-md shrink-0">
                    <AlertOctagon className="w-8 h-8 md:w-10 md:h-10 text-rose-500" />
                  </div>
                  <div>
                    {/* Scaled heading */}
                    <h2 className="text-2xl md:text-5xl font-black text-white tracking-tight drop-shadow-lg">
                      The Problem
                    </h2>
                    <p className="text-rose-400 font-bold tracking-widest mt-2 text-[10px] md:text-xs uppercase flex items-center gap-2">
                      <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-rose-500 animate-ping" />
                      Critical System Failures
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 pb-6">
                {/* Card 1: External */}
                <div className="relative group/card h-full">
                  <div className="absolute -inset-[1px] bg-gradient-to-b from-rose-500/30 to-transparent rounded-[2.2rem] opacity-50 group-hover/card:opacity-100 transition duration-500 blur-sm"></div>
                  <div className="relative h-full bg-white/5 backdrop-blur-xl rounded-[2rem] border-t border-l border-white/10 p-6 md:p-10 flex flex-col shadow-2xl">
                    <div className="relative z-10">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 md:mb-8 gap-4">
                        <div className="flex items-center gap-3 md:gap-4">
                          <div className="p-2.5 md:p-3.5 bg-white/5 rounded-xl md:rounded-2xl border border-white/10 shadow-inner">
                            <Target className="w-5 h-5 md:w-6 md:h-6 text-rose-300" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-white">
                            Industry Plagues
                          </h3>
                        </div>
                        <span className="text-[10px] font-bold text-white/40 border border-white/10 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-sm w-fit">
                          EXTERNAL
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm md:text-base mb-6 md:mb-8 leading-relaxed font-medium">
                        The financial services industry is riddled with
                        structural issues that work against you:
                      </p>
                      <ul className="space-y-3 md:space-y-5 mt-auto">
                        {[
                          "Frightening complexity",
                          "Conflicts of interest",
                          "High-pressure selling",
                          "Misaligned incentives",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-3 md:gap-4 text-sm font-medium text-slate-200 group/item"
                          >
                            <div className="shrink-0 w-6 h-6 md:w-7 md:h-7 rounded-full bg-rose-500/10 flex items-center justify-center border border-rose-500/20 group-hover/item:bg-rose-500/20 transition-colors">
                              <X className="w-3 h-3 md:w-4 md:h-4 text-rose-300" />
                            </div>
                            <span className="group-hover/item:text-white transition-colors tracking-wide">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Card 2: Internal */}
                <div className="relative group/card h-full">
                  <div className="absolute -inset-[1px] bg-gradient-to-b from-amber-500/30 to-transparent rounded-[2.2rem] opacity-50 group-hover/card:opacity-100 transition duration-500 blur-sm"></div>
                  <div className="relative h-full bg-white/5 backdrop-blur-xl rounded-[2rem] border-t border-l border-white/10 p-6 md:p-10 flex flex-col shadow-2xl">
                    <div className="relative z-10">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 md:mb-8 gap-4">
                        <div className="flex items-center gap-3 md:gap-4">
                          <div className="p-2.5 md:p-3.5 bg-white/5 rounded-xl md:rounded-2xl border border-white/10 shadow-inner">
                            <Fingerprint className="w-5 h-5 md:w-6 md:h-6 text-amber-300" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-white">
                            Human Behavior
                          </h3>
                        </div>
                        <span className="text-[10px] font-bold text-white/40 border border-white/10 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-sm w-fit">
                          INTERNAL
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm md:text-base mb-6 md:mb-8 leading-relaxed font-medium">
                        Your own psychology presents obstacles that are just as
                        dangerous:
                      </p>
                      <ul className="space-y-3 md:space-y-5 mt-auto">
                        {[
                          "Unlimited wants & greed",
                          "Lack of patience",
                          "Stress-based decisions",
                          "Insufficient discipline",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-3 md:gap-4 text-sm font-medium text-slate-200 group/item"
                          >
                            <div className="shrink-0 w-6 h-6 md:w-7 md:h-7 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20 group-hover/item:bg-amber-500/20 transition-colors">
                              <AlertTriangle className="w-3 h-3 md:w-4 md:h-4 text-amber-300" />
                            </div>
                            <span className="group-hover/item:text-white transition-colors tracking-wide">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* === LIGHT SECTION (Solution) === */}
            <div className="relative bg-white p-6 md:p-16 border-t border-slate-100">
              <div className="absolute top-0 left-0 right-0 -translate-y-1/2 z-20 flex justify-center px-4 w-full">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white border border-slate-100 p-6 md:p-8 rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] max-w-4xl flex flex-col sm:flex-row gap-4 md:gap-8 items-center w-full"
                >
                  <div className="shrink-0 bg-[#324CEA]/10 p-3 md:p-4 rounded-2xl border border-[#324CEA]/20">
                    <Quote className="w-6 h-6 md:w-8 md:h-8 text-[#324CEA] fill-[#324CEA]/20" />
                  </div>
                  {/* Reduced quote size for mobile */}
                  <p className="text-[#111B22] text-sm md:text-xl font-medium leading-relaxed text-center sm:text-left italic">
                    "The real challenge is to safeguard people’s life savings
                    not only from markets and mis-selling, but also from their
                    own behavioural biases."
                  </p>
                </motion.div>
              </div>

              <div className="relative z-10 flex flex-col lg:flex-row gap-8 md:gap-12 lg:items-center mt-12 md:mt-20 pt-8 md:pt-0">
                <div className="lg:w-5/12 space-y-6 md:space-y-8">
                  <div className="flex items-center gap-4 md:gap-6">
                    <div className="h-12 w-12 md:h-16 md:w-16 rounded-2xl md:rounded-3xl bg-blue-50 border border-blue-100 flex items-center justify-center shadow-sm shrink-0">
                      <Lightbulb className="w-6 h-6 md:w-8 md:h-8 text-[#324CEA] fill-[#324CEA]/10" />
                    </div>
                    <div>
                      {/* Scaled Heading */}
                      <h2 className="text-2xl md:text-5xl font-black text-[#111B22] tracking-tight">
                        Our Solution
                      </h2>
                      <div className="h-1.5 w-16 md:w-24 bg-[#324CEA] mt-2 md:mt-3 rounded-full"></div>
                    </div>
                  </div>
                  <p className="text-slate-600 text-base md:text-xl leading-relaxed font-medium">
                    We believe that ordinary investors need an ethical,
                    high-quality investment philosophy that is designed for the
                    long term.
                  </p>
                </div>

                <div className="hidden lg:flex w-12 justify-center items-center opacity-30">
                  <ArrowRight className="w-10 h-10 text-slate-300" />
                </div>

                <div className="lg:w-6/12">
                  <div className="flex flex-wrap gap-3 md:gap-4">
                    {[
                      "Simple",
                      "Effective",
                      "Easy to understand",
                      "Easy to remember",
                      "Practical to implement",
                    ].map((tag, i) => (
                      <motion.span
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        className="relative inline-flex items-center gap-2 md:gap-3 px-4 py-2 md:px-6 md:py-3 rounded-xl md:rounded-2xl bg-slate-50 border border-slate-200 shadow-sm text-xs md:text-sm font-bold text-slate-600 hover:bg-white hover:border-[#324CEA] hover:text-[#324CEA] hover:shadow-lg transition-all duration-300 cursor-default select-none"
                      >
                        <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-blue-300 group-hover:text-[#324CEA]" />
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  <div className="mt-8 md:mt-10 flex items-center gap-3 md:gap-4 text-[#324CEA] font-bold group cursor-pointer w-fit">
                    <span className="w-8 h-1 md:w-10 md:h-1 bg-[#324CEA] rounded-full transition-all duration-300 group-hover:w-16"></span>
                    <span className="text-base md:text-xl tracking-tight">
                      That is what we seek to provide
                    </span>
                    <ArrowRight className="w-5 h-5 md:w-6 md:h-6 transform group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ========================================================
    3. SMALLER CARDS (UPDATED WITH LINKS)
   ======================================================== */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {[
              {
                title: "Suitability",
                subtitle: "Who we are right for",
                icon: Lovely,
                iconBg: "bg-orange-50",
                hexColor: "#ea580c",
                hoverBorder: "group-hover:border-orange-200",
                bgGradientColor: "orange",
                link: "/philosophy?section=investment-approach", // LINK 1
              },
              {
                title: "Risk",
                subtitle: "How we think about it",
                icon: ShieldTick,
                iconBg: "bg-blue-50",
                hexColor: "#2563eb",
                hoverBorder: "group-hover:border-blue-200",
                bgGradientColor: "blue",
                link: "/philosophy?section=investment-approach", // LINK 2
              },
              {
                title: "Return",
                subtitle: "What we aim for",
                icon: ChartSquare,
                iconBg: "bg-indigo-50",
                hexColor: "#4f46e5",
                hoverBorder: "group-hover:border-indigo-200",
                bgGradientColor: "indigo",
                link: "/philosophy?section=investment-approach", // LINK 3
              },
              {
                title: "Our agenda",
                subtitle: "What is our end goal",
                icon: Flag,
                iconBg: "bg-emerald-50",
                hexColor: "#059669",
                hoverBorder: "group-hover:border-emerald-200",
                bgGradientColor: "emerald",
                link: "/philosophy?section=our-commitment", // LINK 4
              },
            ].map((item, index) => (
              <Link href={item.link} key={index} className="block">
                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`group relative bg-white p-5 md:p-8 rounded-2xl md:rounded-[2rem] border border-gray-100 shadow-sm transition-all duration-300 cursor-pointer flex items-center justify-between hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] ${item.hoverBorder} overflow-hidden h-full`}
                >
                  {/* Background tint */}
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-transparent to-${item.bgGradientColor}-50/30`}
                  ></div>

                  <div className="relative z-10 flex items-center gap-4 md:gap-6">
                    {/* ICON BOX */}
                    <div
                      className={`w-14 h-14 md:w-20 md:h-20 rounded-xl md:rounded-2xl ${item.iconBg} flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-md shrink-0`}
                    >
                      <item.icon
                        variant="Bulk"
                        color={item.hexColor}
                        className="w-6 h-6 md:w-9 md:h-9 transition-transform duration-300"
                      />
                    </div>

                    {/* TEXT CONTENT */}
                    <div>
                      <h3 className="text-lg md:text-3xl font-bold text-[#111B22] mb-0.5 md:mb-1 group-hover:text-[#324CEA] transition-colors duration-300 tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-lg font-medium text-slate-600 group-hover:text-slate-800 transition-colors duration-300">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* ARROW BUTTON */}
                  <div className="hidden sm:flex w-10 h-10 md:w-12 md:h-12 rounded-full border border-gray-100 bg-white items-center justify-center group-hover:bg-[#324CEA] group-hover:border-[#324CEA] transition-all duration-300 shadow-sm z-10 shrink-0">
                    <ArrowRight
                      size={18}
                      variant="Linear"
                      className="text-gray-400 group-hover:text-white transform group-hover:-rotate-45 transition-transform duration-300"
                    />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
