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
    <section className="relative py-24 bg-white overflow-hidden font-sans">
      {/* ================= HEADER ================= */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 mb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 border-b border-gray-100 pb-10">
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
                Our Philosophy
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-[#111B22] leading-[0.9] tracking-tighter">
                How we <br /> work.
              </h1>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <div className="relative pl-8 border-l-2 border-[#324CEA]/30 mb-8">
              <Quote className="w-8 h-8 text-[#324CEA]/50 mb-4" />
              <p className="text-xl md:text-2xl text-gray-500 font-medium leading-tight">
                "In other words, we try to help you manage your own behaviour."
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#111B22] text-white font-bold hover:bg-[#324CEA] transition-all duration-300"
            >
              Contact us <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* ================= MARQUEE ================= */}
      <div className="relative w-full">
        <div className="flex w-max animate-marquee py-4">
          {[...principles, ...principles].map((item, i) => (
            <div
              key={i}
              className="w-[380px] mx-4 flex-shrink-0 group relative p-8 rounded-[2.5rem] bg-gray-50 border border-gray-200 hover:border-[#324CEA]/40 transition-all duration-500 overflow-hidden"
            >
              {/* INNER GRADIENT LAYER */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#6D28FF]/15 via-[#324CEA]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-14 h-14 mb-6 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-[#111B22] group-hover:bg-[#324CEA] group-hover:text-white transition-all duration-500">
                  <item.icon strokeWidth={1.5} size={28} />
                </div>

                <h3 className="text-2xl font-bold text-[#111B22] mb-3 group-hover:text-[#324CEA] transition-colors">
                  {item.title}
                </h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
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
      `}</style>
    </section>
  );
}
