"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  AlertOctagon,
  CheckCircle2,
  Sparkles,
  Zap,
  TrendingUp,
  ShieldCheck,
  Handshake,
} from "lucide-react";

// --- Animation Config ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 60, damping: 20 },
  },
};

export default function HowWeDo() {
  return (
    <div className="w-full bg-[#F0F2F5] py-24 px-4 md:px-8 flex justify-center relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#324CEA_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-[1300px] w-full relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-12 pl-6 border-l-[6px] border-[#324CEA]"
        >
          <h2 className="text-4xl md:text-6xl font-black text-[#111B22] tracking-tighter mb-2 leading-tight">
            The Problem & <br />{" "}
            <span className="text-[#324CEA]">Our Solution</span>.
          </h2>
          <p className="text-lg text-gray-500 font-medium max-w-xl">
            Navigating complexity to secure your financial future.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col gap-6"
        >
          {/* ========================================================
              UNIFIED TRANSFORMATION CARD
             ======================================================== */}
          <motion.div
            variants={itemVariants}
            className="w-full rounded-[2.5rem] shadow-xl overflow-hidden flex flex-col relative group border border-gray-200"
          >
            {/* --- TOP: THE PROBLEM (Dark Theme) --- */}
            <div className="w-full bg-[#111B22] p-8 md:p-12 text-white relative">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px] pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-500/30 flex items-center justify-center text-red-500">
                    <AlertOctagon className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl font-bold tracking-tight">
                    The Problem
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                  {/* Column 1 */}
                  <div>
                    <h4 className="text-xs font-bold text-red-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                      <span className="w-6 h-[2px] bg-red-500"></span>
                      Industry Plagues
                    </h4>
                    <p className="text-white/60 mb-4 text-sm leading-relaxed">
                      In much of the world, the personal financial services
                      industry is plagued by:
                    </p>
                    <div className="space-y-3">
                      {[
                        "Frightening complexity",
                        "Conflicts of interest and questionable ethics",
                        "High-pressure selling",
                        "A poor understanding of investors’ real interests",
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="flex gap-3 items-start group/line"
                        >
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
                          <span className="text-white/90 text-base font-light leading-snug">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 2 */}
                  <div>
                    <h4 className="text-xs font-bold text-orange-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                      <span className="w-6 h-[2px] bg-orange-500"></span>
                      Human Behavior
                    </h4>
                    <p className="text-white/60 mb-4 text-sm leading-relaxed">
                      On top of this, human financial behaviour presents its own
                      challenges:
                    </p>
                    <div className="space-y-3">
                      {[
                        "Unlimited wants & excessive greed/fear",
                        "Lack of common sense and patience",
                        "Poor decision-making under stress",
                        "Insufficient self-discipline",
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="flex gap-3 items-start group/line"
                        >
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-500" />
                          <span className="text-white/90 text-base font-light leading-snug">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* --- MIDDLE: THE BRIDGE --- */}
            <div className="relative bg-[#111B22] pb-6 px-6">
              <div className="max-w-3xl mx-auto relative">
                <div className="relative bg-[#1A2630] border border-white/10 rounded-xl p-6 text-center shadow-lg">
                  <p className="text-base md:text-lg font-serif italic text-white/90 leading-relaxed">
                    "The real challenge is to safeguard people’s life savings
                    not only from markets and mis-selling, but also from their
                    own behavioural biases."
                  </p>
                </div>
              </div>
              {/* Curved SVG to transition to white */}
              <div className="absolute bottom-0 left-0 w-full h-6 bg-white rounded-t-[2rem]" />
            </div>

            {/* --- BOTTOM: THE SOLUTION (Reduced Space) --- */}
            <div className="w-full bg-white p-8 md:p-10 relative">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#324CEA]/10 border border-[#324CEA]/20 flex items-center justify-center text-[#324CEA]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="text-3xl font-bold text-[#111B22]">
                    Our Solution
                  </h3>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 lg:items-center">
                  <div className="lg:w-1/2">
                    <p className="text-gray-500 text-lg font-medium leading-relaxed">
                      We believe that ordinary investors need an ethical,
                      high-quality investment philosophy that is:
                    </p>
                  </div>

                  <div className="lg:w-2/3">
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Simple",
                        "Effective",
                        "Easy to understand",
                        "Easy to remember",
                        "Practical to implement",
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="group/tag flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F8F9FB] border border-gray-100 shadow-sm hover:border-[#324CEA] hover:bg-white transition-all duration-300 cursor-default"
                        >
                          <CheckCircle2 className="w-4 h-4 text-gray-300 group-hover/tag:text-[#324CEA] transition-colors" />
                          <span className="text-base font-bold text-[#111B22] group-hover/tag:text-[#324CEA] transition-colors">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6">
                      <p className="text-lg font-bold text-[#324CEA]">
                        — That is what we seek to provide.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* --- 3. MINIMAL CARDS (Matching Screenshot Design) --- */}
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

            <MinimalCard title="Return" subtitle="What we aim for" icon="📈" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// --- REDESIGNED: Matches Screenshot Layout ---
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
        <span className="text-xs text-[#324CEA] uppercase tracking-widest font-bold">
          {subtitle}
        </span>
      </div>
    </motion.div>
  );
}
