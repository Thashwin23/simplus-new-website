"use client";

import React from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Quote } from "lucide-react";

// Make sure this path matches your file structure exactly
// You had a typo in your snippet ("phlosophy"), verify if it is "philosophy" or "phlosophy"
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
    <div className="min-h-screen bg-[#111B22] relative font-sans overflow-hidden py-32 px-4 md:px-8">
      {/* --- Background Ambience (Consistent Dark Theme) --- */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#324CEA]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-[#00CE67]/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* --- Navigation Header --- */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          {/* Attractive Back Button */}
          <Link
            href="/philosophy"
            className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#324CEA]/50 hover:bg-[#324CEA]/10 transition-all duration-300 backdrop-blur-sm"
          >
            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#324CEA] group-hover:text-white transition-colors">
              <ArrowLeft className="w-3 h-3 transition-transform group-hover:-translate-x-0.5" />
            </div>
            <span className="text-sm font-bold text-gray-300 group-hover:text-white tracking-wide">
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
            className="mb-12 border-l-[6px] border-[#324CEA] pl-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-5 h-5 text-[#324CEA]" />
              <span className="text-[#324CEA] font-bold tracking-[0.2em] text-xs uppercase">
                Core Principle
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
              {title}
            </h1>
          </motion.div>

          {/* --- Main Content Card --- */}
          <motion.div
            variants={itemVariants}
            className="relative bg-[#1A202C]/80 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-2xl"
          >
            {/* Decorative Quote Icon */}
            <div className="absolute top-8 right-8 opacity-10 pointer-events-none">
              <Quote className="w-20 h-20 text-white fill-white rotate-180" />
            </div>

            {/* CONTENT WRAPPER WITH CSS OVERRIDES 
               This section forces the dark text from your imported component to become light.
            */}
            <div
              className="
              relative z-10
              space-y-6 
              text-lg 
              leading-relaxed
              /* Override Headings */
              [&_h3]:!text-[#324CEA] [&_h3]:!text-2xl [&_h3]:!font-bold [&_h3]:!mb-6 [&_h3]:!mt-2
              [&_h4]:!text-white [&_h4]:!text-xl [&_h4]:!font-bold [&_h4]:!mt-8 [&_h4]:!mb-4
              [&_h5]:!text-blue-200 [&_h5]:!text-lg [&_h5]:!font-semibold [&_h5]:!mt-6
              
              /* Override Paragraphs & Lists */
              [&_p]:!text-gray-300 [&_p]:!leading-8
              [&_strong]:!text-white [&_strong]:!font-bold
              [&_ul]:!list-disc [&_ul]:!pl-6 [&_ul]:!text-gray-300 [&_ul]:!space-y-3
              [&_li]:!marker:text-[#324CEA]
              
              /* Override Links */
              [&_a]:!text-[#324CEA] [&_a]:!underline [&_a]:!underline-offset-4 hover:[&_a]:!text-white
            "
            >
              <Component />
            </div>
          </motion.div>

          {/* --- Footer --- */}
          <motion.div
            variants={itemVariants}
            className="mt-16 pt-8 border-t border-white/10 text-center md:text-left"
          >
            <p className="text-gray-500 text-sm">
              Simplus Wealth Private Limited • Philosophy Archive
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
