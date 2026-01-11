"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Compass, Clock } from "lucide-react";

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Stagger effect for cards
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: -30 }, // Slide in from left
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 60, damping: 20 },
  },
};

const imageFloatVariants = {
  hidden: { opacity: 0, scale: 0.9, x: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
  float: {
    y: [-10, 10, -10],
    rotate: [0, 1, -1, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function WhoAreWe() {
  return (
    <section className="w-full min-h-screen bg-white py-24 px-6 md:px-12 relative overflow-hidden font-sans flex flex-col justify-center">
      {/* --- Background Ambience --- */}
      {/* Dynamic Gradient Mesh */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b from-[#324CEA]/5 via-[#00CE67]/5 to-transparent blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-t from-[#324CEA]/5 to-transparent blur-[100px] pointer-events-none" />

      {/* Subtle Grid Pattern for texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />

      <div className="max-w-[1400px] mx-auto w-full relative z-10">
        {/* --- HEADER --- */}
        <div className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10 border-b border-gray-100 pb-10">
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
                Who are we?
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-[#111B22] leading-[1.1] tracking-tight">
                We Simplify <br /> The Way You Pay.
              </h1>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl"
          >
            <p className="text-xl text-gray-500 leading-relaxed font-light">
              Our platform offers fast, secure, and convenient payment solutions
              designed for the modern digital world.
            </p>
          </motion.div>
        </div>

        {/* --- MAIN CONTENT GRID --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center" // items-center aligns image to cards vertically
        >
          {/* LEFT COLUMN: Feature Cards */}
          <div className="col-span-12 lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-col gap-5">
              <FeatureItem
                icon={Target}
                text="Empower you to understand, identify and plan to fulfill your financial goals. It's your money and you should take an active interest in managing it."
              />

              <FeatureItem
                icon={Compass}
                text="Guide you based on your needs and not ratings or short-lived market trends. We know that one size doesn't fit all solutions."
              />

              <FeatureItem
                icon={Clock}
                text="Plan for the long-term. We do not undertake short-term speculative investments, margin trading, or intra-day trading."
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Image */}
          <div className="col-span-12 lg:col-span-5 relative flex justify-center items-center">
            <motion.div
              variants={imageFloatVariants}
              animate="float"
              className="relative w-full max-w-[500px]"
            >
              {/* Glow Behind Image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#324CEA]/30 to-purple-500/30 rounded-full blur-[80px] opacity-60 transform scale-90" />

              {/* Image with Glassy Border */}
              <div className="relative rounded-[2.5rem] overflow-hidden border border-white/60 bg-white/20 backdrop-blur-sm shadow-2xl z-20">
                <Image
                  src="/assets/about/whoAreWe/img2.png"
                  alt="Payment app interface"
                  width={600}
                  height={700}
                  className="object-cover w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// --- Helper: Gradient Feature Card (Wider & Shorter) ---
function FeatureItem({ icon: Icon, text }) {
  return (
    <motion.div
      variants={cardVariants}
      // Layout: w-full to stretch width. reduced py-5 for "less height"
      // Style: Gradient bg from very light gray to white. Hover changes to light blue tint.
      className="group relative w-full flex items-center gap-6 px-8 py-5 rounded-2xl border border-gray-100 
                 bg-gradient-to-r from-[#F5F7FA] to-white 
                 hover:from-white hover:to-[#324CEA]/5 
                 hover:border-[#324CEA]/30 hover:shadow-lg transition-all duration-300 cursor-default"
    >
      {/* Icon Container */}
      <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 bg-white shadow-sm text-[#324CEA] group-hover:bg-[#324CEA] group-hover:text-white border border-gray-100">
        <Icon className="w-6 h-6" strokeWidth={2} />
      </div>

      {/* Text Content */}
      <p className="text-gray-600 text-base md:text-lg leading-snug font-medium group-hover:text-[#111B22] transition-colors">
        {text}
      </p>

      {/* Hover Line Indicator */}
      {/* <div className="absolute left-0 top-1/2 -translate-y-1/2 h-0 w-1 bg-[#324CEA] group-hover:h-1/2 rounded-r-full transition-all duration-300 opacity-0 group-hover:opacity-100" /> */}
    </motion.div>
  );
}
