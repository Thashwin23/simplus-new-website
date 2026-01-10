"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  ShieldCheck,
  Quote,
  ArrowRight,
} from "lucide-react";

export default function InvestmentApproach() {
  return (
    <section className="bg-[#111B22] py-24 md:py-32 relative overflow-hidden">
      {/* --- Background Ambient Glow --- */}
      <div className="absolute top-20 left-0 w-[500px] h-[500px] bg-[#324CEA]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#00CE67]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* --- HEADER (Consistent Theme) --- */}
        <div className="mb-24 border-b border-white/10 pb-10">
          <div className="pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
                Our Philosophy
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-[0.9] tracking-tighter">
                Investment <br /> Approach.
              </h1>
            </motion.div>
          </div>
        </div>

        <div className="space-y-24">
          {/* --- SECTION 1: SUITABILITY (Checklist Layout) --- */}
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#324CEA]/20 text-[#324CEA] border border-[#324CEA]/30 text-sm">
                  01
                </span>
                Suitability
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                We are not for everyone. Our approach is specifically engineered
                for investors who value stability over speculation.
              </p>

              {/* Note Box */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <p className="text-sm text-gray-500 italic">
                  <span className="text-[#324CEA] font-bold not-italic">
                    Note:
                  </span>{" "}
                  All investments are subject to market risk. We encourage
                  investing only the portion of savings intended for long-term
                  growth.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {[
                "Prioritize prudence and capital protection over chasing the highest returns.",
                "Prefer reasonable, long-term returns over promises of fast gains.",
                "Want to build long-term financial security with moderate risk.",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex items-center gap-6 p-6 rounded-2xl bg-[#1A2630] border border-white/5 hover:border-[#324CEA]/50 hover:bg-[#324CEA]/10 transition-all duration-300 cursor-default"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  </div>
                  <span className="text-gray-300 font-medium text-lg group-hover:text-white transition-colors">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* --- SECTION 2: RISK (Split Card with Quote) --- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-1"
          >
            {/* Top Gloss Highlight */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="grid md:grid-cols-2 bg-[#111B22]/80 backdrop-blur-xl rounded-[2.4rem] overflow-hidden">
              {/* Left: Content */}
              <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-white/10">
                <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-500/20 text-amber-500 border border-amber-500/30 text-sm">
                    02
                  </span>
                  Risk Management
                </h3>
                <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                  If a risk cannot be reasonably understood, quantified, or
                  managed,{" "}
                  <span className="text-white font-semibold">
                    it should be avoided.
                  </span>{" "}
                  We focus on avoiding unnecessary or uncompensated risk.
                </p>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
                  <p className="text-sm text-amber-200/80 font-medium">
                    In practice, this does not mean losses are impossible. All
                    market-linked investments can experience periods of loss.
                  </p>
                </div>
              </div>

              {/* Right: Quote */}
              <div className="relative p-8 md:p-12 flex flex-col justify-center bg-white/5">
                <Quote className="absolute top-8 right-8 text-white/5 w-24 h-24 rotate-180" />
                <blockquote className="relative z-10">
                  <p className="text-2xl md:text-3xl font-serif italic text-gray-300 mb-6 leading-normal">
                    "Never lose your capital. <br />
                    Never forget rule number one."
                  </p>
                  <footer className="flex items-center gap-4">
                    <div className="w-10 h-[2px] bg-[#324CEA]"></div>
                    <span className="text-white font-bold uppercase tracking-widest text-sm">
                      Warren E. Buffett
                    </span>
                  </footer>
                </blockquote>
              </div>
            </div>
          </motion.div>

          {/* --- SECTION 3: RETURN (Grid Layout) --- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 text-sm">
                03
              </span>
              Return Objectives
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Minimize Risk",
                  desc: "Focus on avoiding avoidable risk first.",
                  icon: ShieldCheck,
                  color: "text-blue-400",
                  bg: "bg-blue-400/10",
                  border: "group-hover:border-blue-400/50",
                },
                {
                  title: "Reduce Volatility",
                  desc: "Smoother journeys help you stay invested longer.",
                  icon: TrendingUp,
                  color: "text-purple-400",
                  bg: "bg-purple-400/10",
                  border: "group-hover:border-purple-400/50",
                },
                {
                  title: "Low Costs",
                  desc: "Keeping costs low helps pursue better net returns.",
                  icon: CheckCircle2,
                  color: "text-emerald-400",
                  bg: "bg-emerald-400/10",
                  border: "group-hover:border-emerald-400/50",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`group p-8 rounded-[2rem] bg-[#1A2630] border border-white/5 transition-all duration-300 hover:-translate-y-2 ${item.border}`}
                >
                  <div
                    className={`w-14 h-14 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center mb-6`}
                  >
                    <item.icon size={28} />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">
                    {item.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                We do not promise the “highest” return. We aim for{" "}
                <span className="text-white font-bold border-b border-[#324CEA]">
                  appropriate returns
                </span>
                , achieved through discipline and patience.
              </p>
            </div>
          </motion.div>
        </div>

        {/* --- BOTTOM CTA --- */}
        <div className="mt-24 flex justify-center">
          <Link href="/home">
            <button className="group relative px-10 py-5 bg-transparent border border-[#324CEA] text-white rounded-full text-sm font-bold uppercase tracking-widest overflow-hidden transition-all hover:border-[#00CE67] hover:shadow-[0_0_30px_rgba(50,76,234,0.3)]">
              <span className="relative z-10 flex items-center gap-2 group-hover:text-[#111B22] transition-colors duration-300">
                Back to Home <ArrowRight size={18} />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#324CEA] to-[#00CE67] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
