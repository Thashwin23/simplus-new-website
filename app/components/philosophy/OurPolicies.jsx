"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Scale, FileText } from "lucide-react";
import TruncatedContent from "../TuncatedConent";
import { philosophyData, philosophySlugs } from "@/app/lib/phlosophy-content";

// --- Icons Map ---
const icons = [ShieldCheck, Scale, FileText];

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

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 60, damping: 20 },
  },
};

export default function OurPhilosophyPage() {
  // Get Data
  const card1Slug = philosophySlugs[0];
  const card2Slug = philosophySlugs[1];
  const card3Slug = philosophySlugs[2];

  const card1Data = card1Slug ? philosophyData[card1Slug] : null;
  const card2Data = card2Slug ? philosophyData[card2Slug] : null;
  const card3Data = card3Slug ? philosophyData[card3Slug] : null;

  if (!card1Data || !card2Data || !card3Data) return null;

  return (
    <section className="w-full bg-[#F0F2F5] py-24 px-4 md:px-8 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#324CEA_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.04] pointer-events-none" />

      <div className="max-w-[1250px] mx-auto relative z-10">
        {/* --- Header --- */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-12 pl-6 border-l-[6px] border-[#324CEA]"
        >
          <h2 className="text-4xl md:text-5xl font-black text-[#111B22] tracking-tighter mb-2">
            Our Policies
          </h2>
          <p className="text-gray-500 font-medium text-lg">
            Guiding principles for a secure future.
          </p>
        </motion.div>

        {/* --- Bento Grid Layout --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          // Added gap-8 for better separation between left/right blocks
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-auto lg:h-[550px]"
        >
          {/* === LEFT: CARD 1 (Full Height, More Data) === */}
          <div className="h-full">
            <PolicyCard
              slug={card1Slug}
              title={card1Data.title}
              Component={card1Data.Component}
              icon={icons[0]}
              variant="large"
              fillHeight={true}
            />
          </div>

          {/* === RIGHT: CARD 2 & 3 (Stacked) === */}
          <div className="flex flex-col gap-8 h-full">
            {/* Card 2 */}
            <div className="flex-1">
              <PolicyCard
                slug={card2Slug}
                title={card2Data.title}
                Component={card2Data.Component}
                icon={icons[1]}
                variant="compact"
                fillHeight={true}
              />
            </div>

            {/* Card 3 */}
            <div className="flex-1">
              <PolicyCard
                slug={card3Slug}
                title={card3Data.title}
                Component={card3Data.Component}
                icon={icons[2]}
                variant="compact"
                fillHeight={true}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// --- Component: Stylish Bento Card ---
function PolicyCard({
  slug,
  title,
  Component,
  icon: Icon,
  variant,
  fillHeight,
}) {
  const isLarge = variant === "large";

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6 }}
      className={`
        group relative w-full rounded-[2.5rem] border border-gray-200 
        bg-gradient-to-br from-white via-white to-[#F8F9FB]
        shadow-sm hover:shadow-2xl hover:shadow-[#324CEA]/10 hover:border-[#324CEA]/30 
        transition-all duration-500 overflow-hidden flex flex-col justify-between
        ${fillHeight ? "h-full" : ""}
        ${isLarge ? "p-10" : "p-8"}
      `}
    >
      {/* Decorative Hover Glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#324CEA]/5 to-transparent rounded-full blur-3xl pointer-events-none group-hover:from-[#324CEA]/10 transition-colors duration-500" />

      {/* Header (Icon + Arrow) */}
      <div className="relative z-10 flex items-start justify-between mb-6">
        {/* Icon */}
        <div
          className={`
          rounded-2xl flex items-center justify-center transition-all duration-300
          ${
            isLarge
              ? "w-16 h-16 bg-[#324CEA] text-white shadow-lg shadow-[#324CEA]/20"
              : "w-14 h-14 bg-[#324CEA]/5 text-[#324CEA] group-hover:bg-[#324CEA] group-hover:text-white"
          }
        `}
        >
          <Icon
            className={`${isLarge ? "w-8 h-8" : "w-7 h-7"}`}
            strokeWidth={2}
          />
        </div>

        {/* Read More Arrow */}
        <Link
          href={`/philosophy/${slug}`}
          className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-[#324CEA] group-hover:border-[#324CEA] bg-white transition-all duration-300 shadow-sm"
        >
          <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
        </Link>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-grow flex flex-col">
        <h3
          className={`font-bold text-[#111B22] mb-4 leading-tight group-hover:text-[#324CEA] transition-colors duration-300 ${
            isLarge ? "text-3xl" : "text-xl"
          }`}
        >
          {title}
        </h3>

        {/* Text Area */}
        <div
          className={`text-gray-500 font-medium leading-relaxed ${
            isLarge ? "text-lg line-clamp-[10]" : "text-sm line-clamp-3"
          }`}
        >
          <TruncatedContent
            // Large card gets much more height allowance to show ~10-12 lines
            clampedHeight={isLarge ? "max-h-[350px]" : "max-h-20"}
            href={`/philosophy/${slug}`}
            hideReadMore={true}
          >
            <Component />
          </TruncatedContent>
        </div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1.5 bg-gradient-to-r from-[#324CEA] to-[#00CE67] w-0 group-hover:w-full transition-all duration-700 ease-out" />
    </motion.div>
  );
}
