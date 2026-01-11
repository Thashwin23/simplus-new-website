"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const contentVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function OurPhilosophy() {
  return (
    // Updated: Reduced py-24 to py-16 for mobile
    <div className="w-full bg-[#F3F4F6] py-16 md:py-24 px-6 md:px-12 overflow-hidden relative z-10 font-sans">
      {/* --- Ambient Background Elements --- */}
      <div className="absolute top-[-10%] right-[-5%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#324CEA]/5 rounded-full blur-[80px] md:blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#00CE67]/5 rounded-full blur-[80px] md:blur-[100px] pointer-events-none" />

      <div className="max-w-[1300px] mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          // Changed gap-12 to gap-10 for mobile
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-stretch"
        >
          {/* --- LEFT COLUMN: HEADING & IMAGE --- */}
          <div className="flex flex-col h-full">
            {/* 1. Header (Updated Mobile Sizes) */}
            <motion.div
              variants={contentVariants}
              className="pl-6 border-l-[6px] border-[#324CEA] mb-8 md:mb-10 shrink-0"
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-xs md:text-sm uppercase mb-3 md:mb-4">
                Our Business Philosophy
              </span>

              {/* UPDATED: text-3xl mobile -> text-6xl desktop */}
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-[#111B22] leading-[1.1] tracking-tight">
                We Simplify The <br /> Way You Pay.
              </h2>
            </motion.div>

            {/* 2. Image Container */}
            <motion.div
              variants={imageVariants}
              // Updated: min-h-[300px] for mobile, min-h-[400px] for desktop
              className="relative flex-grow w-full min-h-[300px] md:min-h-[400px] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl shadow-[#324CEA]/10 border border-white/50 bg-white group pl-4"
            >
              {/* Image Backdrop Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#324CEA]/20 to-transparent mix-blend-overlay" />

              {/* Gloss Shine Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-white/0 to-white/0 z-10 pointer-events-none" />

              <img
                src="https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Our philosophy abstract art"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          </div>

          {/* --- RIGHT COLUMN: CONTENT & BUTTONS --- */}
          <div className="flex flex-col justify-center lg:pt-8 h-full">
            {/* Paragraphs */}
            <motion.div
              variants={contentVariants}
              className="space-y-6 md:space-y-8 text-gray-600 text-base md:text-lg leading-relaxed"
            >
              {/* Subheading: text-xl mobile -> text-3xl desktop */}
              <h3 className="text-xl md:text-3xl text-gray-500 font-light leading-snug">
                Our Platform Offers Fast, Secure, And Convenient Payment
                Solutions.
              </h3>

              <p className="font-serif italic text-lg md:text-xl text-[#111B22] pl-6 py-2 bg-white/50 rounded-r-lg border-l-2 border-[#00CE67]/50">
                "The human mind is a wonderful servant, but a dangerous master."
              </p>

              <div className="space-y-6">
                <p>
                  We understand how hard you work to earn and save money, and
                  the many sacrifices that go into building your life savings.
                  Those savings represent years of effort, discipline and
                  deferred gratification. They deserve to be treated with
                  respect, clarity and integrity.
                </p>

                <p>
                  We respect your life savings and handle them with great care
                  and a strong sense of responsibility. We work only with
                  clients who are willing to understand and accept our
                  investment philosophy. We take on new clients only when they
                  are comfortable with this approach.
                </p>
              </div>
            </motion.div>

            {/* Buttons */}
            <motion.div
              variants={contentVariants}
              className="mt-8 md:mt-12 flex flex-wrap items-center gap-6 md:gap-8 pt-8 border-t border-gray-200"
            >
              {/* "Learn More" Button */}
              <button className="group relative px-8 py-3 md:px-10 md:py-4 bg-[#111B22] text-white rounded-full font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 overflow-hidden text-sm md:text-base">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <span className="relative z-10 flex items-center gap-2">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              {/* "Reading List" Link */}
              <a
                href="#"
                className="group flex items-center gap-3 text-[#111B22] font-bold text-base md:text-lg hover:text-[#324CEA] transition-colors"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center group-hover:bg-[#324CEA] group-hover:border-[#324CEA] transition-all duration-300 shadow-sm">
                  <BookOpen className="w-4 h-4 md:w-5 md:h-5 text-gray-600 group-hover:text-white transition-colors" />
                </div>
                <span>Reading List</span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
