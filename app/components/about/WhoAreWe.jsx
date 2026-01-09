"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Compass, Clock, CheckCircle2 } from "lucide-react";

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 50, damping: 20 },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9, rotate: -2 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function WhoAreWe() {
  return (
    <section className="w-full min-h-screen bg-white py-24 px-6 md:px-12 relative overflow-hidden font-sans flex items-center">
      {/* --- Background Ambience --- */}
      <div className="absolute top-0 right-0 w-[40%] h-[60%] bg-gradient-to-b from-[#324CEA]/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-gradient-to-t from-[#324CEA]/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-[1300px] mx-auto w-full relative z-10">
        {/* --- Header Tag --- */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-8 pl-6 border-l-[4px] border-[#324CEA]"
        >
          <span className="text-[#324CEA] text-sm font-bold uppercase tracking-[0.2em]">
            Who are we?
          </span>
        </motion.div>

        {/* --- Main Grid Layout --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
        >
          {/* LEFT COLUMN: Content */}
          <div className="col-span-12 lg:col-span-7 flex flex-col">
            {/* Title */}
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-5xl font-bold text-[#111B22] leading-[1.2] mb-10 tracking-tight"
            >
              We Simplify The Way You Pay. <br />
              <span className="text-gray-400 font-normal">
                Our Platform Offers Fast, Secure, And Convenient Payment
                Solutions.
              </span>
            </motion.h2>

            {/* Feature List (Unified Blue Theme) */}
            <div className="space-y-4">
              <FeatureItem
                icon={Target}
                text="Empower you to understand, identify and plan to fulfill your financial goals. It's your money and you should take an active interest in managing it; we merely guide you in the right direction."
              />

              <FeatureItem
                icon={Compass}
                text="Guide you based on your needs and not ratings, short-lived market trends, etc. We know that one size doesn't fit all. Our primary objective is to help you define your own financial needs and plan according to them."
              />

              <FeatureItem
                icon={Clock}
                text="Plan for the long-term. We do not undertake short-term speculative investments, margin trading, intra-day trading, etc. We do not support clients with such requirements."
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Image (Glossy & Animated) */}
          <div className="col-span-12 lg:col-span-5 relative flex justify-center lg:justify-end">
            <motion.div
              variants={imageVariants}
              className="relative w-full max-w-[500px]"
            >
              {/* Glossy Backdrop Blob */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-[#324CEA]/20 to-blue-200/20 rounded-full blur-[60px] animate-pulse" />

              {/* Image Container with Glass Effect */}
              <div className="relative rounded-[2.5rem] overflow-hidden border border-gray-100 bg-white/50 backdrop-blur-sm shadow-2xl shadow-[#324CEA]/10 group">
                {/* Gloss Sweep Animation */}
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{
                    transform: "skewX(-20deg) translateX(-150%)",
                    animation: "shine 2s infinite",
                  }}
                />

                <Image
                  src="/assets/about/whoAreWe/img1.png"
                  alt="Payment app interface"
                  width={600}
                  height={720}
                  className="object-contain relative z-10 transition-transform duration-700 group-hover:scale-105"
                />

                {/* Subtle Gradient Overlay at bottom */}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white via-white/80 to-transparent z-20 pointer-events-none" />
              </div>

              {/* Floating Badge Decor */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 z-30"
              >
                <div className="w-10 h-10 rounded-full bg-[#324CEA]/10 flex items-center justify-center text-[#324CEA]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                    Status
                  </p>
                  <p className="text-sm font-bold text-[#111B22]">
                    100% Secure
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// --- Helper: Feature Item Component (Fixed Blue Theme) ---
function FeatureItem({ icon: Icon, text }) {
  return (
    <motion.div
      variants={itemVariants}
      className="group flex gap-5 p-6 rounded-3xl border border-transparent hover:border-gray-100 hover:bg-white hover:shadow-xl hover:shadow-[#324CEA]/5 transition-all duration-300"
    >
      {/* Icon Container: Fixed to Brand Blue */}
      <div className="shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 bg-[#324CEA]/10 text-[#324CEA] group-hover:bg-[#324CEA] group-hover:text-white">
        <Icon className="w-7 h-7" strokeWidth={2} />
      </div>

      {/* Text Content */}
      <p className="text-gray-600 text-lg leading-relaxed font-medium group-hover:text-[#111B22] transition-colors">
        {text}
      </p>
    </motion.div>
  );
}
