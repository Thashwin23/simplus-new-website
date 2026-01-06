"use client";

import React from "react";
import { motion } from "framer-motion";

export default function GlossyMissionVision() {
  return (
    <section className="relative w-full py-24 px-4 overflow-hidden bg-[#f0f2f5] flex items-center justify-center min-h-[700px]">
      
      {/* --- BACKGROUND BLOBS (To show off the glass effect) --- */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-96 h-96 bg-[#324CEA] rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-[#00CE67] rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="max-w-5xl mx-auto w-full relative z-10">
        
        {/* --- GLASS CARD --- */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="group relative backdrop-blur-xl bg-white/60 border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] rounded-[2.5rem] overflow-hidden p-2"
        >
          
          {/* Hover Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out z-20 pointer-events-none"></div>

          <div className="flex flex-col md:flex-row items-stretch rounded-[2rem] overflow-hidden bg-white/40">
            
            {/* --- IMAGE SECTION --- */}
            <div className="relative w-full md:w-2/5 min-h-[300px] md:min-h-full">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
                alt="Strategic Vision" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Image Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111B22]/60 to-transparent mix-blend-multiply"></div>
              
              {/* Floating Badge on Image */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="backdrop-blur-md bg-white/10 border border-white/20 p-4 rounded-xl shadow-lg">
                  <p className="text-white text-sm font-light tracking-wide">
                    "Innovation distinguishes between a leader and a follower."
                  </p>
                </div>
              </div>
            </div>

            {/* --- CONTENT SECTION --- */}
            <div className="relative w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
              
              {/* Header */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#324CEA] to-[#00CE67] mb-6">
                  Vision & Mission
                </h2>
              </motion.div>

              {/* Combined Paragraph */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-light">
                  Our journey is defined by a relentless pursuit of excellence. 
                  <strong className="text-gray-800 font-medium"> We exist to simplify the complex</strong>, providing intuitive solutions that empower businesses to thrive. 
                  Simultaneously, we look forward to <strong className="text-gray-800 font-medium">building a sustainable digital future</strong>, where technology and humanity converge to create lasting value for generations to come.
                </p>
              </motion.div>

              {/* Decorative Element */}
              <div className="mt-8 flex items-center gap-2">
                <div className="h-1 w-12 rounded-full bg-[#324CEA]"></div>
                <div className="h-1 w-12 rounded-full bg-[#00CE67]"></div>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}