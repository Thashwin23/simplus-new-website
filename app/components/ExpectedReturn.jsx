"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ExpectedReturns() {
  return (
    <div className="w-full min-h-screen bg-[#F6F7F8] py-20 overflow-hidden relative z-10">
      
      {/* Background Glows (Subtle Gloss Effect) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#324CEA]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#00CE67]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        
        {/* Section Tag */}
        <div className="pl-6 border-l-4 border-[#324CEA] mb-8">
          <h3 className="text-xl font-bold text-[#111B22]">Expected Returns</h3>
        </div>

        <p className="text-gray-500 text-lg max-w-2xl mb-20 font-medium">
          How much returns are we assuring to our clients? A visual representation of our historical performance.
        </p>

        {/* --- MAIN CONTENT GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Text Content */}
          <div className="flex flex-col relative z-20">
            <h2 className="text-5xl md:text-6xl font-extrabold text-[#111B22] leading-[1.1] tracking-tight">
              We don't just <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#324CEA] to-[#6a85ff]">
                Promise returns
              </span>
              <br />
              we follow a <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00CE67] to-[#4ade80]">
                Proven Process.
              </span>
            </h2>
            
            <p className="mt-8 text-lg text-gray-600 max-w-md font-medium leading-relaxed">
              That doesn't mean we don't deliver results—we do. Our disciplined approach consistently aims for optimum growth.
            </p>

            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(50, 76, 234, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="mt-12 px-10 py-5 bg-gradient-to-r from-[#111B22] to-[#2b353e] text-white rounded-full text-lg font-bold tracking-wide shadow-xl hover:shadow-2xl transition-all self-start"
            >
              Our Philosophy
            </motion.button>
          </div>

          {/* Right Column: Glossy Bar Chart */}
          <div className="relative h-[450px] w-full flex items-end justify-center gap-8 md:gap-16 pb-12">
            
            {/* X-Axis Line */}
            <div className="absolute bottom-12 left-0 right-0 h-[2px] bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 rounded-full" />

            {/* --- BAR 1: Market Average (Violet) --- */}
            <div className="relative flex flex-col items-center justify-end h-full w-28 md:w-36 group">
              {/* Floating Percentage Bubble */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mb-4 px-4 py-2 bg-white rounded-xl shadow-lg border border-[#324CEA]/20 text-[#324CEA] font-bold text-xl"
              >
                12%
              </motion.div>

              {/* The Bar */}
              <motion.div
                className="w-full rounded-t-3xl relative overflow-hidden shadow-[0_20px_50px_-10px_rgba(50,76,234,0.3)]"
                initial={{ height: "0%" }}
                whileInView={{ height: "60%" }} // 60% Height
                transition={{ duration: 1.5, type: "spring", bounce: 0.2 }}
                viewport={{ once: false }}
              >
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#324CEA] to-[#1e2a8a]" />
                
                {/* Glossy Reflection Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/10 to-transparent opacity-80" />
                
                {/* Inner Shine */}
                <div className="absolute top-2 left-2 right-2 h-4 bg-white/30 rounded-full blur-[2px]" />
              </motion.div>

              {/* Label */}
              <p className="mt-6 text-gray-500 font-bold text-sm uppercase tracking-wider text-center">Market Average</p>
            </div>


            {/* --- BAR 2: Simplus (Green) --- */}
            <div className="relative flex flex-col items-center justify-end h-full w-28 md:w-36 group">
               {/* Floating Percentage Bubble */}
               <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="mb-4 px-4 py-2 bg-white rounded-xl shadow-lg border border-[#00CE67]/20 text-[#00CE67] font-bold text-2xl scale-110"
              >
                18%
              </motion.div>

              {/* The Bar */}
              <motion.div
                className="w-full rounded-t-3xl relative overflow-hidden shadow-[0_20px_50px_-10px_rgba(0,206,103,0.3)]"
                initial={{ height: "0%" }}
                whileInView={{ height: "85%" }} // Higher than bar 1
                transition={{ duration: 1.5, type: "spring", bounce: 0.2, delay: 0.2 }}
                viewport={{ once: false }}
              >
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#00CE67] to-[#006834]" />
                
                {/* Glossy Reflection Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/10 to-transparent opacity-80" />
                
                {/* Inner Shine */}
                <div className="absolute top-2 left-2 right-2 h-4 bg-white/30 rounded-full blur-[2px]" />
              </motion.div>

               {/* Label */}
               <p className="mt-6 text-[#111B22] font-extrabold text-base uppercase tracking-wider text-center">Simplus Wealth</p>
            </div>

            {/* Bottom Caption */}
             <div className="absolute -bottom-6 w-full text-center">
                <p className="text-gray-400 text-xs font-medium">
                  *Illustrative representation of historical performance comparison
                </p>
             </div>

          </div>
        </div>
      </div>
    </div>
  );
}