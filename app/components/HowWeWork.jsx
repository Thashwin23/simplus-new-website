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
} from "lucide-react";

// --- Data ---
const principles = [
  {
    id: "01",
    title: "Invest early",
    description: "Start as soon as you reasonably can.",
    icon: Clock,
    colSpan: "md:col-span-6 lg:col-span-4",
    // Icon Logic: Grey initially -> Color on Group Hover
    hoverClass: "group-hover:bg-blue-600 group-hover:text-white",
    textAccent: "group-hover:text-blue-600",
    shadowColor: "hover:shadow-blue-500/20",
  },
  {
    id: "02",
    title: "Invest regularly",
    description: "Make disciplined, periodic investments.",
    icon: RefreshCcw,
    colSpan: "md:col-span-6 lg:col-span-4",
    hoverClass: "group-hover:bg-indigo-600 group-hover:text-white",
    textAccent: "group-hover:text-indigo-600",
    shadowColor: "hover:shadow-indigo-500/20",
  },
  {
    id: "03",
    title: "Invest long term",
    description: "Give compounding time to work.",
    icon: TrendingUp,
    colSpan: "md:col-span-6 lg:col-span-4",
    hoverClass: "group-hover:bg-violet-600 group-hover:text-white",
    textAccent: "group-hover:text-violet-600",
    shadowColor: "hover:shadow-violet-500/20",
  },
  {
    id: "04",
    title: "Keep it simple",
    description: "Avoid unnecessary complexity.",
    icon: Minimize2,
    colSpan: "md:col-span-6 lg:col-span-4",
    hoverClass: "group-hover:bg-emerald-600 group-hover:text-white",
    textAccent: "group-hover:text-emerald-600",
    shadowColor: "hover:shadow-emerald-500/20",
  },
  {
    id: "05",
    title: "Do less",
    description: "Resist the urge to trade frequently.",
    icon: PauseCircle,
    colSpan: "md:col-span-6 lg:col-span-4",
    hoverClass: "group-hover:bg-amber-600 group-hover:text-white",
    textAccent: "group-hover:text-amber-600",
    shadowColor: "hover:shadow-amber-500/20",
  },
  {
    id: "06",
    title: "Manage behaviour",
    description: "Work against emotional impulses.",
    icon: BrainCircuit,
    colSpan: "md:col-span-6 lg:col-span-4",
    hoverClass: "group-hover:bg-rose-600 group-hover:text-white",
    textAccent: "group-hover:text-rose-600",
    shadowColor: "hover:shadow-rose-500/20",
  },
];

// --- Animation Config ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 18 },
  },
};

export default function HowWeWorkCreative() {
  return (
    <section className="relative py-24 px-4 md:px-8 bg-[#F8F9FB] overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#324CEA_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.02] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-5"
        >
          {/* --- HEADER BLOCK (Top Left) --- */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-7 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col justify-center relative overflow-hidden min-h-[220px]"
          >
            <div className="mb-6">
              <span className="px-4 py-2 rounded-full bg-[#324CEA]/10 text-[#324CEA] text-xs font-extrabold uppercase tracking-[0.25em] border border-[#324CEA]/20">
                Our Philosophy
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-[#111B22] leading-[0.9]">
              How we <br />
              <span className="text-[#324CEA]">work</span>.
            </h2>
          </motion.div>

          {/* --- QUOTE BLOCK (Top Right) --- */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-5 bg-[#324CEA] p-8 rounded-[2.5rem] shadow-xl shadow-[#324CEA]/30 flex flex-col justify-center relative overflow-hidden group min-h-[220px]"
          >
            <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNGRkZGRkYiLz48L3N2Zz4=')] pattern-bg group-hover:scale-110 transition-transform duration-700" />

            <Quote className="absolute top-6 right-6 text-white/20 w-16 h-16 rotate-180 pointer-events-none" />

            <p className="text-white text-xl md:text-2xl leading-relaxed font-bold relative z-10 font-serif">
              "In other words, we try to help you manage your own behaviour."
            </p>
          </motion.div>

          {/* --- PRINCIPLE CARDS (Grid) --- */}
          {principles.map((item) => (
            <PrincipleCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// --- Component: Creative Card ---
function PrincipleCard({ item }) {
  const Icon = item.icon;

  return (
    <motion.div
      variants={itemVariants}
      // Reduced padding (p-6) and min-height (200px) for tighter layout
      className={`${item.colSpan} group relative bg-white rounded-[2.5rem] p-6 border border-gray-100 shadow-sm ${item.shadowColor} transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[200px] hover:-translate-y-2`}
    >
      {/* Texture Number */}
      <div className="absolute -bottom-8 -right-4 text-[120px] font-black leading-none text-gray-50 group-hover:text-gray-100/80 transition-colors duration-500 select-none pointer-events-none z-0 tracking-tighter">
        {item.id}
      </div>

      {/* Header: Icon */}
      <div className="relative z-10 mb-4">
        {/* ICON CONTAINER: 
            Initial: bg-gray-50 text-gray-400 (Light Grey)
            Hover: Specific Color Background & White Text
        */}
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm bg-gray-50 text-gray-400 ${item.hoverClass}`}
        >
          <Icon className="w-7 h-7" strokeWidth={3} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h4
          className={`text-2xl font-black text-[#111B22] mb-2 leading-tight tracking-tight transition-colors duration-300 ${item.textAccent}`}
        >
          {item.title}
        </h4>
        <p className="text-gray-500 text-sm leading-relaxed font-medium max-w-[95%]">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}
