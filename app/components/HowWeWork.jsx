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
    desc: "Avoid unnecessary complexity.",
    icon: Minimize2,
  },
  {
    id: "05",
    title: "Do less",
    desc: "Resist the urge to trade frequently.",
    icon: PauseCircle,
  },
  {
    id: "06",
    title: "Manage behaviour",
    desc: "Work against emotional impulses.",
    icon: BrainCircuit,
  },
];

export default function HowWeWorkMarquee() {
  return (
    <section className="relative py-20 md:py-32 bg-white overflow-hidden font-sans border-t border-gray-100">
      {/* ================= HEADER ================= */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 mb-16 md:mb-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 md:gap-16 border-b border-gray-100 pb-10">
          {/* Left Column: Title */}
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* UPDATED: text-sm (14px) Min on Mobile */}
              <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-sm md:text-base uppercase mb-4">
                Our Philosophy
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-[#111B22] leading-[1] md:leading-[0.9] tracking-tighter">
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
              {/* text-lg (18px) on mobile - Comfortable reading size */}
              <p className="text-lg md:text-2xl text-gray-500 font-medium leading-snug">
                "In other words, we try to help you manage your own behaviour."
              </p>
            </div>

            {/* UPDATED: text-base (16px) for button text */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#111B22] text-white text-base font-bold hover:bg-[#324CEA] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Contact us <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* ================= MARQUEE ================= */}
      <div className="relative w-full">
        {/* Gradient Masks */}
        <div className="absolute top-0 left-0 w-12 md:w-32 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-12 md:w-32 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-marquee py-4">
          {[...principles, ...principles].map((item, i) => (
            <div
              key={i}
              // Card Sizing
              className="w-[300px] md:w-[400px] mx-4 md:mx-6 flex-shrink-0 group relative p-6 md:p-10 rounded-[2rem] bg-gray-50 border border-gray-200 hover:border-[#324CEA]/40 transition-all duration-500 overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-[#324CEA]/5"
            >
              {/* INNER GRADIENT LAYER */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#6D28FF]/5 via-[#324CEA]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full items-start text-left">
                {/* Icon Box */}
                <div className="w-12 h-12 md:w-16 md:h-16 mb-5 md:mb-8 rounded-xl md:rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-[#111B22] group-hover:bg-[#324CEA] group-hover:text-white transition-all duration-500 shadow-sm group-hover:rotate-6">
                  <item.icon
                    strokeWidth={1.5}
                    className="w-6 h-6 md:w-8 md:h-8"
                  />
                </div>

                {/* Text Content */}
                {/* UPDATED: text-2xl mobile -> text-3xl desktop */}
                <h3 className="text-2xl md:text-3xl font-bold text-[#111B22] mb-3 md:mb-4 group-hover:text-[#324CEA] transition-colors tracking-tight">
                  {item.title}
                </h3>

                {/* UPDATED: text-base (16px) mobile -> text-lg (18px) desktop */}
                <p className="text-base md:text-lg text-gray-500 font-medium leading-relaxed group-hover:text-gray-700 transition-colors">
                  {item.desc}
                </p>

                {/* Decorative Number */}
                <span className="absolute bottom-6 right-8 text-5xl md:text-7xl font-bold text-[#324CEA]/5 group-hover:text-[#324CEA]/10 transition-colors pointer-events-none tracking-tighter">
                  {item.id}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= MARQUEE ANIMATION ================= */}
      <style jsx global>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        @media (max-width: 768px) {
          .animate-marquee {
            animation: marquee 25s linear infinite; /* Faster on mobile */
          }
        }
      `}</style>
    </section>
  );
}
