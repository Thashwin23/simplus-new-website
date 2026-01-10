"use client";

import React from "react";
import { motion } from "framer-motion";
// CHANGED: Replaced 'Target' with 'Gps' (Crosshair symbol)
import {
  Gps,
  ShieldTick,
  Happyemoji,
  ChartSquare,
  Profile2User,
  LampOn,
  QuoteDown,
} from "iconsax-react";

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
  return (
    <section className="bg-white py-24 md:py-32 overflow-hidden relative">
      {/* Decorative Background Gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b from-blue-50/50 to-transparent rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-t from-slate-50 to-transparent rounded-full blur-[80px] pointer-events-none translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* =========================================================
            SECTION 1: OUR SINGLE AGENDA
           ========================================================= */}
        <div className="mb-40">
          {/* Header */}
          <div className="mb-16 border-b border-gray-100 pb-10">
            <div className="pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
                  The Objective
                </span>
                <h1 className="text-5xl md:text-7xl font-bold text-[#111B22] leading-[0.9] tracking-tighter">
                  Our Single <br /> Agenda.
                </h1>
              </motion.div>
            </div>
          </div>

          {/* Content */}
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Left: Text & Quote */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-2xl text-gray-500 font-light leading-relaxed mb-10">
                Our overarching objective is simple: to help our investors move
                towards a{" "}
                <span className="text-[#111B22] font-semibold bg-gradient-to-r from-[#324CEA]/20 to-transparent px-1 rounded">
                  secure financial life.
                </span>
              </p>

              {/* Stylized Note */}
              <div className="relative p-8 rounded-3xl bg-[#111B22] text-white shadow-xl shadow-blue-900/10">
                <QuoteDown
                  size={40}
                  variant="Bulk"
                  className="text-[#324CEA] mb-4 opacity-50"
                />
                <p className="text-lg font-medium italic leading-relaxed text-gray-300">
                  "We cannot guarantee a stress-free life, but we provide a
                  clear, disciplined framework to move in that direction."
                </p>
              </div>
            </div>

            {/* Right: Premium List Cards */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-5"
            >
              {[
                {
                  text: "Reduce and eliminate unhealthy debt.",
                  icon: Gps, // CHANGED: Used Gps (Target Crosshair)
                  color: "#ef4444", // Red
                  bgGradient: "from-red-50 to-white",
                  border: "hover:border-red-200",
                },
                {
                  text: "Moderate risk & volatility to livable levels.",
                  icon: ShieldTick,
                  color: "#324CEA", // Brand Blue
                  bgGradient: "from-blue-50 to-white",
                  border: "hover:border-blue-200",
                },
                {
                  text: "Work towards a less stressful financial life.",
                  icon: Happyemoji,
                  color: "#059669", // Emerald
                  bgGradient: "from-emerald-50 to-white",
                  border: "hover:border-emerald-200",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className={`group flex items-center gap-6 p-6 rounded-2xl bg-gradient-to-r ${item.bgGradient} border border-white shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] ${item.border} transition-all duration-300 cursor-default relative overflow-hidden`}
                >
                  {/* Icon Box */}
                  <div className="relative z-10 w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <item.icon variant="Bulk" color={item.color} size={28} />
                  </div>

                  {/* Text */}
                  <span className="relative z-10 text-lg md:text-xl font-medium text-[#111B22] group-hover:text-slate-900 transition-colors">
                    {item.text}
                  </span>

                  {/* Hover Shine Effect */}
                  <div className="absolute inset-0 bg-white/40 skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* =========================================================
            SECTION 2: RESEARCH & INFLUENCES
           ========================================================= */}
        <div>
          {/* Header */}
          <div className="mb-16 border-b border-gray-100 pb-10">
            <div className="pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
                  The Foundation
                </span>
                <h1 className="text-5xl md:text-7xl font-bold text-[#111B22] leading-[0.9] tracking-tighter">
                  Research & <br /> Influences.
                </h1>
              </motion.div>
            </div>
          </div>

          {/* Premium 3-Column Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Data Driven",
                desc: "Long-term data on equity and debt markets in India and globally.",
                icon: ChartSquare,
                color: "#324CEA", // Blue
                gradient: "from-[#324CEA]/5 to-transparent",
              },
              {
                title: "Behavioural Finance",
                desc: "The study of how real people act with money, not just spreadsheets.",
                icon: Profile2User,
                color: "#8b5cf6", // Purple
                gradient: "from-purple-500/5 to-transparent",
              },
              {
                title: "Timeless Wisdom",
                desc: "Simple, time-tested ideas from respected investors and thinkers.",
                icon: LampOn,
                color: "#f59e0b", // Amber
                gradient: "from-amber-500/5 to-transparent",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group relative h-full bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-[0_30px_60px_-15px_rgba(50,76,234,0.15)] hover:border-[#324CEA]/30 transition-all duration-500 overflow-hidden"
              >
                {/* Subtle Gradient Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  {/* Floating Icon */}
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-gray-50 flex items-center justify-center mb-8 group-hover:-translate-y-2 group-hover:shadow-md transition-all duration-300">
                    <item.icon variant="Bulk" color={item.color} size={32} />
                  </div>

                  <h3 className="text-2xl font-bold text-[#111B22] mb-4 group-hover:text-[#324CEA] transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 leading-relaxed font-light text-lg">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom Line Animation */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-[#324CEA] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.div>
            ))}
          </div>

          {/* Footer Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <p className="text-xl text-[#111B22] font-medium">
              We prefer clear thinking and sound principles over{" "}
              <span className="text-gray-400 line-through decoration-gray-400">
                complicated forecasts.
              </span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
