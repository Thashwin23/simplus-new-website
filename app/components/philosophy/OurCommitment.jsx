"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  Gps,
  ShieldTick,
  Happyemoji,
  ChartSquare,
  Profile2User,
  LampOn,
  QuoteDown,
} from "iconsax-react";
import { useRouter } from "next/navigation";

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Increased stagger for dramatic effect
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 50, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 100, damping: 12 }, // Bouncy entrance
  },
};

// Hover Physics for Cards
const hoverSpring = {
  scale: 1.02,
  y: -5,
  transition: { type: "spring", stiffness: 300, damping: 20 },
};

export default function OurCommitment() {
  const router = useRouter();

  const handleBackToHome = () => {
    if (typeof window === "undefined") return;
    const referrer = document.referrer;
    const currentOrigin = window.location.origin;
    const cameFromHome =
      referrer.startsWith(currentOrigin) && referrer.includes("/home");

    if (cameFromHome) {
      window.history.back();
    } else {
      router.push("/home#how-we-do");
    }
  };

  return (
    <section className="bg-white py-16 md:py-32 overflow-hidden relative font-sans">
      {/* Decorative Background Gradients (Pulsing) */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.3, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-gradient-to-b from-blue-50/80 to-transparent rounded-full blur-[80px] md:blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/3"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* =========================================================
            SECTION 1: AGENDA 
           ========================================================= */}
        <div className="mb-24 md:mb-40">
          <div className="mb-10 md:mb-16 border-b border-gray-100 pb-8 md:pb-10">
            <div className="pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "circOut" }}
              >
                <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-sm uppercase mb-3 md:mb-4">
                  The Objective
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-[#111B22] leading-none md:leading-[0.9] tracking-tighter">
                  Our Single <br /> Agenda.
                </h1>
              </motion.div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 md:gap-12 lg:gap-20">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-lg md:text-2xl text-gray-500 font-light leading-relaxed mb-8 md:mb-10">
                Our overarching objective is to help our investors:
              </p>

              {/* DARK CARD 1: With Spotlight Hover */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="relative p-6 md:p-8 rounded-2xl md:rounded-3xl bg-[#111B22] text-white shadow-xl shadow-blue-900/10 overflow-hidden group"
              >
                {/* Subtle Moving Glow on Hover */}
                <div className="absolute top-0 left-0 w-[120%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out pointer-events-none" />

                <QuoteDown
                  size={32}
                  variant="Bulk"
                  className="text-[#324CEA] mb-3 md:mb-4 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
                />
                <p className="relative z-10 text-base md:text-lg font-medium italic leading-relaxed text-gray-300 group-hover:text-white transition-colors duration-300">
                  "We cannot guarantee a stress-free life, but we provide a
                  clear, disciplined framework to move in that direction."
                </p>
              </motion.div>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-3 md:space-y-5"
            >
              {[
                {
                  text: "Reduce and, where appropriate, gradually eliminate unhealthy debt.",
                  icon: Gps,
                  color: "#ef4444",
                  bgGradient: "from-red-50 to-white",
                  border: "border-red-100",
                  shadow: "shadow-red-100/50",
                },
                {
                  text: "Moderate risk and volatility in their portfolios to levels they can live with.",
                  icon: ShieldTick,
                  color: "#324CEA",
                  bgGradient: "from-blue-50 to-white",
                  border: "border-blue-100",
                  shadow: "shadow-blue-100/50",
                },
                {
                  text: "Work towards a more secure, less stressful financial life over time.",
                  icon: Happyemoji,
                  color: "#059669",
                  bgGradient: "from-emerald-50 to-white",
                  border: "border-emerald-100",
                  shadow: "shadow-emerald-100/50",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={hoverSpring}
                  className={`group relative flex items-center gap-4 md:gap-6 p-4 md:p-6 rounded-xl md:rounded-2xl bg-gradient-to-r ${item.bgGradient} border border-white hover:${item.border} shadow-sm hover:shadow-xl ${item.shadow} cursor-default overflow-hidden`}
                >
                  {/* Dynamic Icon Wrapper */}
                  <div className="relative z-10 w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 group-hover:rotate-[15deg] group-hover:scale-110 transition-transform duration-500 ease-out">
                    <item.icon
                      variant="Bulk"
                      color={item.color}
                      className="w-5 h-5 md:w-7 md:h-7"
                    />
                  </div>

                  <span className="relative z-10 text-base md:text-xl font-medium text-[#111B22] group-hover:text-black transition-colors">
                    {item.text}
                  </span>

                  {/* Glass Shimmer on Hover */}
                  <div className="absolute inset-0 bg-white/60 skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-in-out" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* =========================================================
            SECTION 2: RESEARCH & INFLUENCES
           ========================================================= */}
        <div>
          <div className="mb-10 md:mb-16 border-b border-gray-100 pb-8 md:pb-10">
            <div className="pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-sm uppercase mb-3 md:mb-4">
                  The Foundation
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-[#111B22] leading-none md:leading-[0.9] tracking-tighter">
                  Research & <br /> Influences.
                </h1>
              </motion.div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 md:gap-12 lg:gap-20">
            {/* --- LEFT: Introduction & Philosophy Statement --- */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-lg md:text-2xl text-gray-500 font-light leading-relaxed mb-8 md:mb-10">
                Our approach draws upon:
              </p>

              {/* DARK CARD 2: Matched Style with Agenda Card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="relative p-6 md:p-8 rounded-2xl md:rounded-3xl bg-[#111B22] text-white shadow-xl shadow-purple-900/10 overflow-hidden group"
              >
                {/* Glow Effect */}
                <div className="absolute top-0 left-0 w-[120%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out pointer-events-none" />

                <div className="w-10 h-1 bg-[#324CEA] mb-6 rounded-full group-hover:w-16 transition-all duration-300"></div>
                <p className="relative z-10 text-lg md:text-xl font-bold text-gray-100 leading-relaxed">
                  "We prefer clear thinking and sound principles over{" "}
                  <span className="text-gray-500 line-through decoration-2 decoration-red-400/50 group-hover:text-red-300/70 group-hover:decoration-red-400 transition-all duration-300">
                    complicated forecasts
                  </span>{" "}
                  and{" "}
                  <span className="text-gray-500 line-through decoration-2 decoration-red-400/50 group-hover:text-red-300/70 group-hover:decoration-red-400 transition-all duration-300">
                    fashionable products
                  </span>
                  ."
                </p>
              </motion.div>
            </div>

            {/* --- RIGHT: List Items --- */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-3 md:space-y-5"
            >
              {[
                {
                  title: "Long-term Data",
                  desc: "On equity and debt markets in India and globally.",
                  icon: ChartSquare,
                  color: "#7c3aed", // Violet
                  bgGradient: "from-violet-50 to-white",
                  border: "border-violet-100",
                  shadow: "shadow-violet-100/50",
                },
                {
                  title: "Behavioural Finance",
                  desc: "The study of how real people actually behave with money.",
                  icon: Profile2User,
                  color: "#db2777", // Pink
                  bgGradient: "from-pink-50 to-white",
                  border: "border-pink-100",
                  shadow: "shadow-pink-100/50",
                },
                {
                  title: "Timeless Wisdom",
                  desc: "Simple, time-tested ideas from respected investors around the world.",
                  icon: LampOn,
                  color: "#d97706", // Amber
                  bgGradient: "from-amber-50 to-white",
                  border: "border-amber-100",
                  shadow: "shadow-amber-100/50",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={hoverSpring}
                  className={`group flex items-start md:items-center gap-4 md:gap-6 p-5 md:p-6 rounded-xl md:rounded-2xl bg-gradient-to-r ${item.bgGradient} border border-white hover:${item.border} shadow-sm hover:shadow-xl ${item.shadow} cursor-default relative overflow-hidden`}
                >
                  <div className="relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-lg md:rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 group-hover:rotate-[15deg] group-hover:scale-110 transition-transform duration-500 ease-out">
                    <item.icon
                      variant="Bulk"
                      color={item.color}
                      className="w-6 h-6 md:w-8 md:h-8"
                    />
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-lg md:text-xl font-bold text-[#111B22] group-hover:text-[#324CEA] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-base text-gray-500 font-medium mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Glass Shimmer on Hover */}
                  <div className="absolute inset-0 bg-white/60 skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-in-out" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* --- BOTTOM CTA --- */}
        <div className="mt-16 md:mt-24 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBackToHome}
            className="group relative px-8 py-3 md:px-10 md:py-4 bg-transparent border border-[#111B22] text-[#111B22] rounded-full font-bold transition-all shadow-[0_0_20px_rgba(0,0,0,0.05)] hover:shadow-[0_0_30px_rgba(50,76,234,0.2)] overflow-hidden text-base"
          >
            {/* Glossy Sheen Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#324CEA]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />

            <span className="relative z-10 flex items-center gap-2 group-hover:text-[#324CEA] transition-colors duration-300">
              Back to Home
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
