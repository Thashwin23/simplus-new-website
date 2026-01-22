// components/WhoAreWe.js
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
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const imageStaticVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function WhoAreWe() {
  return (
    <section className="w-full min-h-screen bg-white py-12 md:py-24 px-4 md:px-12 relative overflow-hidden font-sans flex flex-col justify-center">
      {/* --- Background Ambience --- */}
      <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-gradient-to-b from-[#324CEA]/5 via-[#00CE67]/5 to-transparent blur-[80px] md:blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-gradient-to-t from-[#324CEA]/5 to-transparent blur-[80px] md:blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />

      <div className="max-w-[1400px] mx-auto w-full relative z-10">
        {/* --- HEADER --- */}
        <div className=" px-4 md:px-12 mb-10 md:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 border-b border-gray-100 pb-8 md:pb-10">
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-xs uppercase mb-3 md:mb-4">
                Who are we?
              </span>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#111B22] leading-[1.1] tracking-tight">
                Wealth Management, <br /> Built Around You.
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
            <p className="text-base md:text-xl text-gray-500 leading-relaxed font-light">
              Personalized Financial Guidance. Our recommendations are driven by
              your goals, not market noise.
            </p>
          </motion.div>
        </div>

        {/* --- MAIN CONTENT GRID --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center w-full"
        >
          {/* LEFT COLUMN: Feature Cards */}
          <div className="col-span-12 lg:col-span-7 flex flex-col justify-center order-1 lg:order-1 w-full">
            <div className="flex flex-col gap-6 md:gap-5 w-full">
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
          <div className="col-span-12 lg:col-span-5 relative flex justify-center items-center order-2 lg:order-2 mt-4 lg:mt-0 w-full">
            <motion.div
              variants={imageStaticVariants}
              // FIX: Changed width to w-[85%] to exactly match the cards below
              // Removed fixed max-width on mobile to allow it to fill the 85% area
              className="relative w-[90%] sm:w-full sm:max-w-[500px] mx-auto group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Glow Behind Image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#324CEA]/30 to-purple-500/30 rounded-full blur-[60px] md:blur-[80px] opacity-60 group-hover:opacity-80 transition-opacity duration-500 transform scale-90" />

              {/* Image Container */}
              <div className="relative rounded-3xl md:rounded-[2.5rem] overflow-hidden border border-white/60 bg-white/20 backdrop-blur-sm shadow-xl group-hover:shadow-2xl transition-all duration-300 z-20">
                <Image
                  src="/assets/about/whoAreWe/img2.png"
                  alt="Financial planning dashboard"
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

// --- Helper: Gradient Feature Card ---
function FeatureItem({ icon: Icon, text }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      // MATCHED: This has w-[85%]
      className="group relative flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6 
                 w-[90%] sm:w-full mx-auto sm:mx-0 shadow-lg
                 p-6 md:px-8 md:py-6
                 rounded-xl md:rounded-2xl border border-gray-100 
                 bg-gradient-to-r from-[#F5F7FA] to-white 
                 hover:from-white hover:to-[#324CEA]/5 
                 hover:border-[#324CEA]/30 hover:shadow-lg transition-all duration-300 cursor-default"
    >
      <div className="shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center bg-white shadow-sm text-[#324CEA] group-hover:bg-[#324CEA] group-hover:text-white border border-gray-100 transition-colors duration-300">
        <Icon className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-gray-700 md:text-gray-600 text-base md:text-lg leading-relaxed font-medium group-hover:text-[#111B22] transition-colors break-words">
          {text}
        </p>
      </div>
    </motion.div>
  );
}
