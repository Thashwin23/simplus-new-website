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

const textVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95, x: -30 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function OurPhilosophy() {
  return (
    <div className="w-full bg-white py-24 px-6 md:px-12 overflow-hidden relative z-10 font-sans">
      {/* --- Ambient Background Elements (Glossy Feel) --- */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#324CEA]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-[#00CE67]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1300px] mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
        >
          {/* --- LEFT COLUMN: IMAGE (Glossy Container) --- */}
          <motion.div
            variants={imageVariants}
            className="col-span-12 lg:col-span-5 relative"
          >
            {/* Image Backdrop Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#324CEA]/20 to-transparent rounded-[2rem] blur-xl transform translate-y-4 translate-x-4" />

            {/* Main Image Container */}
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-[#324CEA]/10 border border-gray-100 group">
              {/* Gloss Shine Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-white/0 to-white/0 z-10 pointer-events-none" />

              <img
                src="https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Our philosophy abstract art"
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

          {/* --- RIGHT COLUMN: DETAILS --- */}
          <div className="col-span-12 lg:col-span-7 flex flex-col justify-center">
            {/* Tagline */}
            <motion.div
              variants={textVariants}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-[3px] w-12 bg-[#324CEA]" />
              <span className="text-[#324CEA] font-bold uppercase tracking-[0.2em] text-sm">
                Our Business Philosophy
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              variants={textVariants}
              className="text-3xl md:text-5xl font-black text-[#111B22] leading-[1.2] mb-8 tracking-tight"
            >
              We Simplify The Way You Pay. <br className="hidden md:block" />
              <span className="font-light text-gray-400">
                Our Platform Offers Fast, Secure, And Convenient Payment
                Solutions, Allowing.
              </span>
            </motion.h2>

            {/* Paragraphs */}
            <motion.div
              variants={textVariants}
              className="space-y-6 text-gray-600 text-lg leading-relaxed"
            >
              <p className="font-serif italic text-xl text-[#111B22] border-l-4 border-gray-200 pl-4">
                "The human mind is a wonderful servant, but a dangerous master."
              </p>

              <p>
                We understand how hard you work to earn and save money, and the
                many sacrifices that go into building your life savings. Those
                savings represent years of effort, discipline and deferred
                gratification. They deserve to be treated with respect, clarity
                and integrity.
              </p>

              <p>
                We respect your life savings and handle them with great care and
                a strong sense of responsibility. We work only with clients who
                are willing to understand and accept our investment philosophy.
                We take on new clients only when they are comfortable with this
                approach.
              </p>
            </motion.div>

            {/* Buttons */}
            <motion.div
              variants={textVariants}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              {/* "Learn More" Button - Glossy Dark */}
              <button className="group relative px-8 py-4 bg-[#111B22] text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <span className="relative z-10">Learn More</span>
              </button>

              {/* "Reading List" Link */}
              <a
                href="#"
                className="group flex items-center gap-3 text-[#111B22] font-bold text-lg hover:text-[#324CEA] transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-[#324CEA]/10 transition-colors">
                  <BookOpen className="w-5 h-5 text-gray-600 group-hover:text-[#324CEA]" />
                </div>
                <span>Reading List</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
