"use client";

import { ArrowRight } from "iconsax-react";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function IntroCard() {
  const [activeData, setActiveData] = useState(0);

  const Data = [
    {
      keyword: "Casino",
      description: "We do not “play” with your money.",
      imglink: "/assets/introCard/img1.png",
    },
    {
      keyword: "Magicians",
      description:
        "We cannot make anyone rich overnight, and we do not pretend otherwise.",
      imglink: "/assets/introCard/img2.png",
    },
    {
      keyword: "Astrologers",
      description:
        "We do not claim to predict short-term movements of the stock market.",
      imglink: "/assets/introCard/img3.png",
    },
  ];

  // Auto-rotate logic
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveData((prev) => (prev === Data.length - 1 ? 0 : prev + 1));
    }, 12000);
    return () => clearInterval(interval);
  }, [Data.length]);

  // Animation Variants
  const textVariants = {
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.8 },
    },
  };

  // --- UPDATED IMAGE ANIMATIONS ---
  // 1. Container Variants handles enter/exit
  const imageContainerVariants = {
    initial: { opacity: 0, scale: 0.9, rotate: -15 },
    animate: {
      opacity: 1,
      scale: 1,
      rotate: 0, // Reset rotation for cleaner look
      transition: { duration: 1.2, ease: "backOut" },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      rotate: 5,
      transition: { duration: 0.6 },
    },
    // 2. Hover state for the glossy effect
    hover: {
      scale: 1.05,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  // 3. Child variants for the image itself to apply filters
  const imageChildVariants = {
    hover: {
      // Brightness/Contrast creates the "gloss" pop, colored shadow adds depth
      filter:
        "brightness(1.15) contrast(1.05) drop-shadow(0 25px 40px rgba(50, 76, 234, 0.3))",
      transition: { duration: 0.4 },
    },
    rest: {
      filter:
        "brightness(1) contrast(1) drop-shadow(0 10px 15px rgba(0,0,0,0.3))",
      transition: { duration: 0.4 },
    },
  };

  return (
    <div className="w-full h-screen bg-[#111B22] relative overflow-hidden flex flex-col">
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#324CEA]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 h-full flex flex-col relative z-10">
        {/* --- Top Section: Tagline & Intro --- */}
        <div className="pt-28 pb-4 shrink-0">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-10 w-1 bg-[#00CE67]"></div>
            <span className="text-[#00CE67] font-medium tracking-widest uppercase text-sm md:text-lg">
              What we are – and what we are not
            </span>
          </div>
          <p className="text-white/60 text-base md:text-lg font-light max-w-3xl leading-relaxed">
            We are very clear about our role, and equally clear about what we
            will not do with your hard-earned money.
          </p>
        </div>

        {/* --- Middle Section: Grid --- */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* LEFT: Text Content */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div key={activeData} className="w-full">
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tighter mb-6">
                  We are not <br />
                  <motion.span
                    variants={textVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="text-[#00CE67] inline-block"
                  >
                    {Data[activeData].keyword}
                  </motion.span>
                </h1>

                {/* Description */}
                <motion.p
                  variants={textVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ delay: 0.2, duration: 1.2 }}
                  className="text-gray-300 text-lg md:text-2xl font-normal leading-relaxed max-w-xl mb-10"
                >
                  {Data[activeData].description}
                </motion.p>
              </motion.div>
            </AnimatePresence>

            {/* Buttons */}
            <div className="flex flex-wrap gap-8 items-center">
              <button className="bg-[#00CE67] hover:bg-[#00b058] transition-colors text-[#111B22] text-base md:text-lg font-bold rounded-full px-8 py-3 shadow-[0_0_20px_rgba(0,206,103,0.3)]">
                Sign Up
              </button>

              <Link href="/philosophy">
                <button className="group flex items-center gap-2 text-white text-base md:text-lg font-medium transition-all duration-300 hover:text-[#324CEA]">
                  <span className="relative">
                    Know More
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#324CEA] transition-all duration-300 group-hover:w-full"></span>
                  </span>
                  <ArrowRight
                    size={20}
                    className="text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#324CEA]"
                  />
                </button>
              </Link>
            </div>
          </div>

          {/* RIGHT: Image Content (Responsive Height with Gloss Hover) */}
          <div className="h-full flex items-center justify-center order-1 lg:order-2 min-h-0 py-8">
            <AnimatePresence mode="wait">
              {/* WRAPPER DIV Handles Hover State and Entrance Animations */}
              <motion.div
                key={Data[activeData].imglink}
                className="relative z-10 w-full flex justify-center cursor-pointer"
                variants={imageContainerVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                whileHover="hover" // Activates hover state for children
              >
                {/* THE IMAGE applies filters based on parent hover state */}
                <motion.img
                  src={Data[activeData].imglink}
                  alt={Data[activeData].keyword}
                  variants={imageChildVariants}
                  initial="rest"
                  animate="rest" // Default state
                  whileHover="hover" // Framer motion prop to trigger variant on hover
                  className="w-full max-w-[500px] max-h-[40vh] lg:max-h-[50vh] object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* --- Bottom Section: Navigation Dots --- */}
        <div className="pb-10 pt-4 shrink-0 flex justify-center gap-3 z-20">
          {Data.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveData(index)}
              className={`transition-all duration-700 rounded-full ${
                activeData === index
                  ? "w-8 h-2 bg-[#00CE67]"
                  : "w-2 h-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
