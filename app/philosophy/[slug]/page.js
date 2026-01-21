"use client";

import React from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, Quote } from "lucide-react";

// Make sure this path matches your file structure exactly
import { philosophyData } from "../../lib/phlosophy-content";

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 50, damping: 20 },
  },
};

export default function PhilosophyDetailPage() {
  const { slug } = useParams();
  const philosophy = philosophyData[slug];

  // If the slug doesn't match any data, show a 404 page
  if (!philosophy) {
    notFound();
  }

  const { title, Component } = philosophy;

  return (
    // LIGHT THEME BACKGROUND: bg-[#F0F2F5]
    <div className="min-h-screen bg-[#F0F2F5] relative font-sans overflow-hidden pt-28 pb-16 px-5 md:py-32 md:px-8">
      {/* --- Background Ambience --- */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#324CEA]/5 rounded-full blur-[80px] md:blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#00CE67]/5 rounded-full blur-[80px] md:blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* --- Navigation Header (Top Back Button) --- */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 md:mb-10"
        >
          <Link
            href="/philosophy"
            className="group inline-flex items-center gap-3 px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-white border border-gray-200 hover:border-[#324CEA]/30 hover:bg-white hover:shadow-md transition-all duration-300"
          >
            <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-[#324CEA] group-hover:text-white transition-colors text-gray-500">
              <ArrowLeft className="w-3 h-3 transition-transform group-hover:-translate-x-0.5" />
            </div>
            <span className="text-xs md:text-sm font-bold text-gray-600 group-hover:text-[#111B22] tracking-wide">
              Back to Philosophy
            </span>
          </Link>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* --- Title Section --- */}
          <motion.div
            variants={itemVariants}
            className="mb-8 md:mb-12 border-l-[4px] md:border-l-[6px] border-[#324CEA] pl-5 md:pl-8"
          >
            <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
              <BookOpen className="w-4 h-4 md:w-5 md:h-5 text-[#324CEA]" />
              <span className="text-[#324CEA] font-bold tracking-[0.2em] text-[10px] md:text-xs uppercase">
                Core Principle
              </span>
            </div>
            {/* Dark Title for Light Background */}
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-[#111B22] leading-tight">
              {title}
            </h1>
          </motion.div>

          {/* --- Main Content Card --- */}
          <motion.div
            variants={itemVariants}
            // Light Card: bg-white with shadow
            className="relative bg-white border border-gray-100 p-6 md:p-12 rounded-[1.5rem] md:rounded-[2.5rem] shadow-sm"
          >
            {/* Decorative Quote Icon (Darker Gray) */}
            <div className="absolute top-6 right-6 md:top-8 md:right-8 opacity-10 pointer-events-none">
              <Quote className="w-12 h-12 md:w-20 md:h-20 text-[#111B22] fill-[#111B22] rotate-180" />
            </div>

            {/* Content Wrapper */}
            <div
              className="
              relative z-10
              space-y-6 
              text-base md:text-lg
              leading-relaxed
              
              /* Override Headings */
              [&_h3]:!text-[#324CEA] [&_h3]:!text-xl md:[&_h3]:!text-2xl [&_h3]:!font-bold [&_h3]:!mb-4 [&_h3]:!mt-2
              [&_h4]:!text-[#111B22] [&_h4]:!text-lg md:[&_h4]:!text-xl [&_h4]:!font-bold [&_h4]:!mt-6 [&_h4]:!mb-3
              [&_h5]:!text-blue-600 [&_h5]:!text-base md:[&_h5]:!text-lg [&_h5]:!font-semibold [&_h5]:!mt-5
              
              /* Override Paragraphs */
              [&_p]:!text-gray-600 [&_p]:!leading-7 md:[&_p]:!leading-8
              [&_strong]:!text-[#111B22] [&_strong]:!font-bold
              
              /* Override Lists */
              [&_ul]:!list-disc [&_ul]:!pl-5 [&_ul]:!text-gray-600 [&_ul]:!space-y-2
              [&_li]:!marker:text-[#324CEA]
              
              /* Override Links */
              [&_a]:!text-[#324CEA] [&_a]:!underline [&_a]:!underline-offset-4 hover:[&_a]:!text-[#111B22]
            "
            >
              <Component />
            </div>
          </motion.div>

          {/* --- Bottom Footer Area --- */}
          <motion.div
            variants={itemVariants}
            className="mt-12 md:mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <p className="text-gray-500 text-xs md:text-sm order-2 md:order-1">
              Simplus Wealth Private Limited • Philosophy Archive
            </p>

            {/* --- ANIMATED BACK BUTTON (Light Theme) --- */}
            <Link href="/philosophy" className="order-1 md:order-2">
              <button className="group relative px-8 py-3 md:px-10 md:py-4 bg-transparent border border-[#111B22] text-[#111B22] rounded-full font-bold transition-all   hover:border-[#324CEA] hover:-translate-y-1 overflow-hidden text-sm md:text-base">
                {/* Glossy Sheen Effect (Passing through) */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#324CEA]/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />

                <span className="relative z-10 flex items-center gap-2 group-hover:text-[#324CEA] transition-colors duration-300">
                  Back to Philosophy
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
