"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Clock,
  RefreshCcw,
  TrendingUp,
  Minimize2,
  PauseCircle,
  BrainCircuit,
  Quote,
  ArrowRight,
} from "lucide-react";

// --- Data ---
const principles = [
  {
    id: "01",
    title: "Invest early",
    desc: "Start as soon as you reasonably can.",
    icon: Clock,
  },
  {
    id: "02",
    title: "Invest regularly",
    desc: "Make disciplined, periodic investments.",
    icon: RefreshCcw,
  },
  {
    id: "03",
    title: "Invest long term",
    desc: "Give compounding time to work.",
    icon: TrendingUp,
  },
  {
    id: "04",
    title: "Keep it simple",
    desc: "Avoid unnecessary complexity and fashionable products.",
    icon: Minimize2,
  },
  {
    id: "05",
    title: "Do less",
    desc: "Resist the urge to trade or tinker frequently.",
    icon: PauseCircle,
  },
  {
    id: "06",
    title: "Manage behaviour",
    desc: "Work against your own emotional, short-term impulses to protect your long-term interests.",
    icon: BrainCircuit,
  },
];

// --- Animations ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 50, damping: 15 },
  },
};

export default function HowWeWork() {
  return (
    <section className="relative py-20 md:py-32 bg-[#F8FAFC] overflow-hidden font-sans border-t border-gray-100">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#324CEA]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* ================= HEADER ================= */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 mb-8 md:mb-8">
        <div className="flex flex-col justify-between gap-10 pb-10 border-b border-gray-200 lg:flex-row lg:items-end md:gap-16">
          {/* Left Column: Title */}
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-sm md:text-base uppercase mb-4">
                Our Philosophy
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-[#111B22] leading-none md:leading-[0.9] tracking-tighter">
                How we <br /> work.
              </h1>
            </motion.div>
          </div>

          {/* Right Column: Quote & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl"
          >
            <div className="relative pl-6 md:pl-8 border-l-2 border-[#324CEA]/30 mb-8 md:mb-10">
              <Quote className="w-6 h-6 md:w-8 md:h-8 text-[#324CEA]/50 mb-3 md:mb-4" />
              <p className="text-lg font-medium leading-snug text-gray-500 md:text-2xl">
                "In other words, we try to help you manage your own behaviour."
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#111B22] text-white text-base font-bold hover:bg-[#324CEA] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 group"
            >
              Contact us
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* ================= CARD GRID ================= */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          // FIX 1: Added 'items-start' to prevent cards from stretching vertically to fill the row height
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-8 items-start"
        >
          {principles.map((item, i) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              // FIX 2: Removed 'h-full'. Now the card wraps content tightly.
              className={`group relative bg-white rounded-4xl p-6 md:p-6 border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-[#324CEA]/20 overflow-hidden transition-all duration-500 hover:-translate-y-2
               
              `}
            >
              {/* --- Background Gradient Reveal --- */}
              <div className="absolute inset-0 bg-linear-to-br from-[#324CEA]/5 via-[#6D28FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* --- Decorative Circle --- */}
              <div className="absolute -right-12 -top-12 w-40 h-40 bg-[#324CEA]/5 rounded-full group-hover:bg-[#324CEA]/10 transition-colors duration-500 blur-2xl pointer-events-none" />

              {/* FIX 3: Removed 'h-full' and 'justify-between'. Used 'gap-8' instead to keep Title and Line close. */}
              <div className="relative z-10 flex flex-col gap-8 md:gap-10">
                {/* Top Section */}
                <div>
                  <div className="flex items-start justify-between mb-2">
                    {/* Icon Box */}
                    <div className="w-12 h-12 md:w-10 md:h-10 rounded-2xl bg-[#F8FAFC] border border-gray-200 flex items-center justify-center text-[#111B22] group-hover:bg-[#324CEA] group-hover:text-white group-hover:border-[#324CEA] transition-all duration-500 shadow-sm group-hover:rotate-12 group-hover:scale-110">
                      <item.icon
                        strokeWidth={1.5}
                        className="w-6 h-6 md:w-7 md:h-7"
                      />
                    </div>

                    {/* Number */}
                    <span className="text-3xl md:text-4xl font-black text-gray-200 group-hover:text-[#324CEA]/20 transition-colors duration-500">
                      {item.id}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-3xl font-bold text-[#111B22] mb-0 group-hover:text-[#324CEA] transition-colors duration-300 leading-tight">
                    {item.title}
                  </h3>
                </div>

                {/* Bottom Section */}
                <div>
                  {/* Decorative Line */}
                  <div className="w-8 h-1 bg-gray-200 mb-4 group-hover:w-full group-hover:bg-[#324CEA]/30 transition-all duration-700 ease-in-out" />

                  <p className="text-base font-medium leading-relaxed text-gray-500 transition-colors md:text-lg group-hover:text-gray-700">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

//  ${i % 3 === 1 ? "lg:mt-8" : ""}
// ${i % 3 === 2 ? "lg:mt-18" : ""}
