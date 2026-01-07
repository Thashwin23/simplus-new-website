"use client";

import React from "react";
import { motion } from "framer-motion";

const processes = [
  {
    step: "01",
    title: "Discovery & Audit",
    description: "We begin with a clinical audit of your existing assets, identifying hidden risks, overlapping correlations, and unnecessary fee layers.",
    tag: "Diagnosis"
  },
  {
    step: "02",
    title: "Structural Design",
    description: "Instead of chasing trends, we build a robust architecture tailored to your liquidity needs and long-term capital preservation goals.",
    tag: "Architecture"
  },
  {
    step: "03",
    title: "Disciplined Deployment",
    description: "Execution is staggered to minimize timing risk. We deploy capital into vetted instruments with a focus on net-of-tax efficiency.",
    tag: "Execution"
  },
  {
    step: "04",
    title: "Ongoing Vigilance",
    description: "Market conditions change, but your strategy shouldn't. We monitor and rebalance strictly to maintain your target risk profile.",
    tag: "Management"
  }
];

export default function HowWeWork() {
  return (
    <section className="relative py-24 md:py-48 bg-white overflow-hidden">
      
      {/* --- Glossy Background Utils --- */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#324CEA]/5 to-transparent pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#324CEA]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* --- LEFT COLUMN: STICKY HEADER --- */}
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="inline-block px-4 py-1.5 rounded-full bg-[#111B22] text-white text-[9px] font-bold uppercase tracking-[0.4em] mb-10 shadow-lg">
                  The Operating Model
                </span>
                
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-[#111B22] leading-[0.9] mb-12">
                  How we <br />
                  <span className="italic font-light text-[#111B22]/20 font-serif">work</span> <br />
                  for you.
                </h2>
                
                <p className="text-[#111B22]/50 text-xl font-medium leading-relaxed max-w-sm">
                  A systematic approach designed to eliminate guesswork and replace it with mathematical discipline.
                </p>
              </motion.div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: GRID STEPS --- */}
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            {processes.map((p, idx) => (
              <StepCard key={idx} data={p} index={idx} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

// --- Sub-Component: Step Card ---
function StepCard({ data, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="group relative cursor-default"
    >
      {/* Number and Tag Header */}
      <div className="relative mb-10">
        {/* Large Background Number */}
        <div className="text-[120px] font-bold text-[#111B22]/[0.03] leading-none absolute -top-16 -left-8 pointer-events-none group-hover:text-[#324CEA]/10 transition-colors duration-700 select-none">
          {data.step}
        </div>
        
        {/* Animated Line & Tag */}
        <div className="relative flex items-center gap-4">
          <div className="w-10 h-[1px] bg-[#111B22]/10 group-hover:w-16 group-hover:bg-[#324CEA] transition-all duration-700" />
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#324CEA]">
            {data.tag}
          </span>
        </div>
      </div>

      {/* Title with Slide Effect */}
      <h3 className="text-3xl font-bold text-[#111B22] mb-6 tracking-tight group-hover:translate-x-2 transition-transform duration-500">
        {data.title}
      </h3>

      {/* Description */}
      <p className="text-[#111B22]/60 text-lg leading-relaxed font-light">
        {data.description}
      </p>

      {/* Bottom Animated Border */}
      <div className="mt-10 h-[2px] w-full bg-[#111B22]/5 relative overflow-hidden rounded-full">
        <div className="absolute inset-0 bg-[#324CEA] -translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out" />
      </div>
    </motion.div>
  );
}