"use client";

import React from "react";
import { motion } from "framer-motion";

export default function UnifiedManifesto() {
  return (
    <section className="w-full bg-gray-50 py-24 px-4 flex items-center justify-center">
      <div className="max-w-4xl mx-auto w-full">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-white rounded-[2.5rem] shadow-2xl overflow-hidden p-8 md:p-16 text-center border border-gray-100"
        >
          
          {/* Subtle Background Gradients */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#324CEA] to-[#00CE67]" />
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-60 pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-60 pointer-events-none" />

          {/* Content */}
          <div className="relative z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-gray-100 text-gray-500 text-xs font-bold tracking-widest uppercase mb-8">
              Our Core Purpose
            </span>

            {/* THE UNIFIED PARAGRAPH */}
            <h2 className="text-3xl md:text-5xl leading-[1.4] md:leading-[1.3] font-medium text-[#111B22]">
              <span className="opacity-40 text-2xl md:text-4xl align-top">“</span>
              We are dedicated to{' '}
              {/* Mission Part (Blue highlight) */}
              <span className="font-bold text-[#324CEA] relative inline-block">
                simplifying complexity
                <span className="absolute bottom-1 left-0 w-full h-[2px] bg-[#324CEA]/20 rounded-full"></span>
              </span>{' '}
              through intuitive design and resilient technology, establishing a standard of excellence that{' '}
              {/* Vision Part (Green highlight) */}
              <span className="font-bold text-[#00CE67] relative inline-block">
                empowers future generations
                <span className="absolute bottom-1 left-0 w-full h-[2px] bg-[#00CE67]/20 rounded-full"></span>
              </span>{' '}
              to build without boundaries.
              <span className="opacity-40 text-2xl md:text-4xl align-top">”</span>
            </h2>

            {/* Footer / Sign-off */}
            <div className="mt-12 flex items-center justify-center gap-4 opacity-60">
               <div className="h-[1px] w-12 bg-gray-300"></div>
               <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
                 Since 2024
               </p>
               <div className="h-[1px] w-12 bg-gray-300"></div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}