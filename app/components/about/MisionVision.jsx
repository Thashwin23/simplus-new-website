"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ProfessionalMissionVision() {
  return (
    <section className="w-full py-20 px-6 md:px-12 bg-gray-200 flex items-center justify-center overflow-hidden">
      
      <div className="max-w-[1400px] mx-auto w-full relative z-10">
        
        {/* --- PROFESSIONAL CARD --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="group relative bg-[#F8F9FA] rounded-[2rem] overflow-hidden border border-gray-100 shadow-[0_20px_40px_rgba(0,0,0,0.04)]"
        >
          
          <div className="flex flex-col lg:flex-row items-stretch">
            
            {/* --- IMAGE SECTION (Left) --- */}
            <div className="relative w-full lg:w-5/12 min-h-[400px] lg:min-h-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                alt="Strategic Vision" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              {/* Professional Overlay: Dark gradient for text legibility if needed */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111B22]/80 via-transparent to-transparent opacity-60"></div>
              
              {/* Quote Badge */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/95 backdrop-blur-sm border-l-4 border-[#324CEA] p-6 shadow-lg">
                  <p className="text-[#111B22] text-sm font-medium italic leading-relaxed">
                    "Innovation distinguishes between a leader and a follower."
                  </p>
                </div>
              </div>
            </div>

            {/* --- CONTENT SECTION (Right) --- */}
            <div className="relative w-full lg:w-7/12 p-10 md:p-16 flex flex-col justify-center">
              
              {/* Header Title - Matches Team Component Style */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mb-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-[2px] w-10 bg-[#324CEA]"></div>
                  <span className="text-[#324CEA] font-bold tracking-[0.2em] uppercase text-xs">
                    Our Core Purpose
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-[#111B22] tracking-tight">
                  Vision & Mission
                </h2>
              </motion.div>

              {/* Combined Paragraph */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-light mb-8">
                  Our journey is defined by a relentless pursuit of excellence. 
                  <strong className="text-[#111B22] font-semibold"> We exist to simplify the complex</strong>, providing intuitive solutions that empower businesses to thrive. 
                </p>
                <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-light">
                  Simultaneously, we look forward to <strong className="text-[#111B22] font-semibold">building a sustainable digital future</strong>, where technology and humanity converge to create lasting value for generations to come.
                </p>
              </motion.div>

              {/* Subtle Footer Divider */}
              <div className="mt-12 w-full h-[1px] bg-gray-200"></div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}