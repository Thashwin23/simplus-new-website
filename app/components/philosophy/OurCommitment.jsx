"use client";

import React from "react";
import Link from "next/link";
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

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function OurCommitment() {
  const router = useRouter(); // 2. Initialize Router

  // 3. Smart Back Function
  const handleBackToHome = () => {
    if (typeof window === "undefined") return;

    const referrer = document.referrer; // Previous page URL
    const currentOrigin = window.location.origin;

    // Check if user came from /home of same site
    const cameFromHome =
      referrer.startsWith(currentOrigin) && referrer.includes("/home");

    if (cameFromHome) {
      window.history.back(); // Go back (keeps scroll & state)
    } else {
      router.push("/home#how-we-do"); // Go directly
    }
  };

  return (
    <section className="bg-white py-16 md:py-32 overflow-hidden relative font-sans">
      {/* Decorative Background Gradients */}
      <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-gradient-to-b from-blue-50/50 to-transparent rounded-full blur-[60px] md:blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-gradient-to-t from-slate-50 to-transparent rounded-full blur-[60px] md:blur-[80px] pointer-events-none translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* --- SECTION 1: AGENDA --- */}
        <div className="mb-20 md:mb-40">
          <div className="mb-10 md:mb-16 border-b border-gray-100 pb-8 md:pb-10">
            <div className="pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                {/* UPDATED: Increased from text-[10px] to text-sm (14px) */}
                <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-sm uppercase mb-3 md:mb-4">
                  The Objective
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-[#111B22] leading-[1] md:leading-[0.9] tracking-tighter">
                  Our Single <br /> Agenda.
                </h1>
              </motion.div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 md:gap-12 lg:gap-20">
            <div className="lg:col-span-5 flex flex-col justify-center">
              {/* Checked: text-lg (18px) -> Safe */}
              <p className="text-lg md:text-2xl text-gray-500 font-light leading-relaxed mb-8 md:mb-10">
                Our overarching objective is simple: to help our investors move
                towards a{" "}
                <span className="text-[#111B22] font-semibold bg-gradient-to-r from-[#324CEA]/20 to-transparent px-1 rounded">
                  secure financial life.
                </span>
              </p>

              <div className="relative p-6 md:p-8 rounded-2xl md:rounded-3xl bg-[#111B22] text-white shadow-xl shadow-blue-900/10">
                <QuoteDown
                  size={32}
                  variant="Bulk"
                  className="text-[#324CEA] mb-3 md:mb-4 opacity-50"
                />
                {/* Checked: text-base (16px) -> Safe */}
                <p className="text-base md:text-lg font-medium italic leading-relaxed text-gray-300">
                  "We cannot guarantee a stress-free life, but we provide a
                  clear, disciplined framework to move in that direction."
                </p>
              </div>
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
                  text: "Reduce and eliminate unhealthy debt.",
                  icon: Gps,
                  color: "#ef4444",
                  bgGradient: "from-red-50 to-white",
                  border: "hover:border-red-200",
                },
                {
                  text: "Moderate risk & volatility to livable levels.",
                  icon: ShieldTick,
                  color: "#324CEA",
                  bgGradient: "from-blue-50 to-white",
                  border: "hover:border-blue-200",
                },
                {
                  text: "Work towards a less stressful financial life.",
                  icon: Happyemoji,
                  color: "#059669",
                  bgGradient: "from-emerald-50 to-white",
                  border: "hover:border-emerald-200",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className={`group flex items-center gap-4 md:gap-6 p-4 md:p-6 rounded-xl md:rounded-2xl bg-gradient-to-r ${item.bgGradient} border border-white shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] ${item.border} transition-all duration-300 cursor-default relative overflow-hidden`}
                >
                  <div className="relative z-10 w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <item.icon
                      variant="Bulk"
                      color={item.color}
                      className="w-5 h-5 md:w-7 md:h-7"
                    />
                  </div>
                  {/* UPDATED: Increased from text-sm to text-base (16px) */}
                  <span className="relative z-10 text-base md:text-xl font-medium text-[#111B22] group-hover:text-slate-900 transition-colors">
                    {item.text}
                  </span>
                  <div className="absolute inset-0 bg-white/40 skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* --- SECTION 2: FOUNDATION --- */}
        <div>
          <div className="mb-10 md:mb-16 border-b border-gray-100 pb-8 md:pb-10">
            <div className="pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                {/* UPDATED: Increased from text-[10px] to text-sm (14px) */}
                <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-sm uppercase mb-3 md:mb-4">
                  The Foundation
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-[#111B22] leading-[1] md:leading-[0.9] tracking-tighter">
                  Research & <br /> Influences.
                </h1>
              </motion.div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5 md:gap-8">
            {[
              {
                title: "Data Driven",
                desc: "Long-term data on equity and debt markets in India and globally.",
                icon: ChartSquare,
                color: "#324CEA",
                gradient: "from-[#324CEA]/5 to-transparent",
              },
              {
                title: "Behavioural Finance",
                desc: "The study of how real people act with money, not just spreadsheets.",
                icon: Profile2User,
                color: "#8b5cf6",
                gradient: "from-purple-500/5 to-transparent",
              },
              {
                title: "Timeless Wisdom",
                desc: "Simple, time-tested ideas from respected investors and thinkers.",
                icon: LampOn,
                color: "#f59e0b",
                gradient: "from-amber-500/5 to-transparent",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group relative h-full bg-white p-5 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-[0_30px_60px_-15px_rgba(50,76,234,0.15)] hover:border-[#324CEA]/30 transition-all duration-500 overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                <div className="relative z-10">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-xl md:rounded-2xl shadow-sm border border-gray-50 flex items-center justify-center mb-5 md:mb-8 group-hover:-translate-y-2 group-hover:shadow-md transition-all duration-300">
                    <item.icon
                      variant="Bulk"
                      color={item.color}
                      className="w-6 h-6 md:w-8 md:h-8"
                    />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-[#111B22] mb-3 md:mb-4 group-hover:text-[#324CEA] transition-colors duration-300">
                    {item.title}
                  </h3>
                  {/* UPDATED: Increased from text-sm to text-base (16px) */}
                  <p className="text-gray-500 leading-relaxed font-light text-base md:text-lg">
                    {item.desc}
                  </p>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-[#324CEA] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 md:mt-16 text-center"
          >
            {/* Checked: text-base (16px) -> Safe */}
            <p className="text-base md:text-xl text-[#111B22] font-medium px-4">
              We prefer clear thinking and sound principles over{" "}
              <span className="text-gray-400 line-through decoration-gray-400">
                complicated forecasts.
              </span>
            </p>
          </motion.div>
        </div>

        {/* --- BOTTOM CTA --- */}
        <div className="mt-16 md:mt-24 flex justify-center">
          <button
            onClick={handleBackToHome}
            className="group relative px-8 py-3 md:px-10 md:py-4 bg-transparent border border-[#111B22] text-[#111B22] rounded-full font-bold transition-all shadow-[0_0_20px_rgba(0,0,0,0.05)] hover:shadow-[0_0_30px_rgba(50,76,234,0.2)] hover:-translate-y-1 overflow-hidden text-base"
          >
            {/* Glossy Sheen Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#324CEA]/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />

            <span className="relative z-10 flex items-center gap-2 group-hover:text-[#324CEA] transition-colors duration-300">
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
