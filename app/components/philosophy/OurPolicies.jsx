"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  Philosophy1,
  Philosophy2,
  Philosophy3,
} from "@/app/lib/phlosophy-content";

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function OurPhilosophyPage() {
  const policies = [
    {
      id: "01",
      slug: "objective-oriented-investing",
      title: "Objective-Oriented Investing",
      Component: Philosophy1,
    },
    {
      id: "02",
      slug: "guide-to-mutual-fund-investment",
      title: "Guide to Mutual Fund Investment",
      Component: Philosophy2,
    },
    {
      id: "03",
      slug: "recommendations-and-disclosures",
      title: "Recommendations & Disclosures",
      Component: Philosophy3,
    },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-24 px-6 md:px-8 relative overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px] opacity-40 pointer-events-none" />

      <div className="max-w-[1300px] mx-auto relative z-10">
        {/* --- Header --- */}
        <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA] mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-xs uppercase mb-3 md:mb-4">
              Core Principles
            </span>

            {/* UPDATED: Larger Heading on Mobile (text-5xl) */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#111B22] leading-[1] md:leading-[0.9] tracking-tighter">
              Our <br /> Policies.
            </h1>
          </motion.div>
        </div>

        {/* --- Typographic Grid --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16 border-t border-gray-100 pt-12 md:pt-16"
        >
          {policies.map((policy) => (
            <motion.div
              key={policy.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group relative flex flex-col h-full transition-transform duration-500 border-b border-gray-100 pb-12 mb-2 lg:border-none lg:pb-0 lg:mb-0 last:border-none last:pb-0 last:mb-0"
            >
              {/* Large Watermark Number */}
              <span className="text-7xl md:text-8xl font-black text-gray-50 opacity-50 absolute -top-10 -left-4 md:-top-12 md:-left-6 -z-10 group-hover:text-[#324CEA]/5 group-hover:-translate-y-2 transition-all duration-500 select-none">
                {policy.id}
              </span>

              {/* UPDATED: Title Size (text-2xl mobile -> text-3xl desktop) */}
              <h3 className="text-2xl md:text-3xl font-bold text-[#111B22] mb-4 md:mb-6 group-hover:text-[#324CEA] transition-colors duration-300">
                {policy.title}
              </h3>

              {/* Text Area */}
              <div className="relative flex-grow mb-6 md:mb-8">
                {/* UPDATED: Text Size (text-base mobile -> text-lg desktop) */}
                <div className="h-[120px] md:h-[140px] overflow-hidden text-gray-500 text-base md:text-lg font-medium leading-relaxed">
                  <div className="prose prose-base prose-gray max-w-none [&_h3]:hidden [&_h4]:hidden [&_h5]:hidden">
                    <policy.Component />
                  </div>
                </div>
                {/* The Fade Out Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
              </div>

              {/* Button */}
              <div className="mt-auto">
                <Link
                  href={`/philosophy/${policy.slug}`}
                  className="inline-flex items-center gap-3 group/btn"
                >
                  {/* UPDATED: Button Text Size (text-sm mobile -> text-base desktop) */}
                  <span className="text-sm md:text-base font-bold text-[#111B22] uppercase tracking-widest group-hover/btn:text-[#324CEA] transition-colors duration-300">
                    Read Policy
                  </span>

                  <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-gray-200 bg-white group-hover/btn:border-[#324CEA] group-hover/btn:bg-[#324CEA] transition-all duration-300 shadow-sm" />
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-gray-400 relative z-10 group-hover/btn:text-white group-hover/btn:translate-x-1 transition-all duration-300" />
                  </div>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
