"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function IntroCard() {
  const [activeData, setActiveData] = useState(0);

  const Data = [
    {
      keyword: "a Casino",
      description:
        "We do not “play” with your money. We do not treat investing as entertainment, nor do we take speculative bets that depend purely on luck. Speculation may be exciting, but it is also an expensive and dangerous way to handle life savings.",
      imglink: "/assets/introCard/img1.png",
    },
    {
      keyword: "Magicians",
      description:
        "We cannot make anyone rich overnight, and we do not pretend otherwise. There are no shortcuts, secret formulas or guaranteed paths to quick wealth.",
      imglink: "/assets/introCard/img2.png",
    },
    {
      keyword: "Astrologers",
      description:
        "We do not claim to predict short-term movements of the stock market. No one can reliably and consistently forecast markets over days, weeks or months.",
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

  // --- UPDATED ANIMATION VARIANTS (Right to Left) ---
  const textVariants = {
    initial: { opacity: 0, x: 50 }, // Start slightly to the right
    animate: {
      opacity: 1,
      x: 0, // Move to center
      transition: { duration: 0.8, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      x: -30, // Fade out slightly to the left
      transition: { duration: 0.5 },
    },
  };

  const imageContainerVariants = {
    initial: { opacity: 0, scale: 0.9, rotate: -15 },
    animate: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 1.2, ease: "backOut" },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      rotate: 5,
      transition: { duration: 0.6 },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const imageChildVariants = {
    hover: {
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
    <div className="w-full h-screen bg-[#111B22] relative overflow-hidden flex flex-col justify-between">
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#324CEA]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 h-full flex flex-col pt-6 relative z-10">
        {/* --- MAIN CONTENT (Centered vertically) --- */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* LEFT: Text Content */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            {/* Fixed Height Container to prevent button jumping */}
            <div className="min-h-[300px] flex flex-col justify-center">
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

                  {/* Description with Right-to-Left Animation & Truncation */}
                  <motion.div
                    variants={textVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ delay: 0.1 }}
                  >
                    <p className="text-gray-400 text-base md:text-xl font-normal leading-relaxed max-w-lg line-clamp-3">
                      {Data[activeData].description}
                    </p>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-8 items-center pt-16">
              <button className="bg-[#00CE67] hover:bg-[#00b058] transition text-[#111B22] text-base md:text-lg font-bold rounded-full px-8 py-3 shadow-[0_0_20px_rgba(0,206,103,0.3)]">
                Sign Up
              </button>

              <Link href="/philosophy">
                <button className="group flex items-center gap-2 text-white text-base md:text-lg font-medium hover:text-[#324CEA] transition">
                  Know More
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:text-[#324CEA]" />
                </button>
              </Link>
            </div>
          </div>

          {/* RIGHT: Image Content */}
          <div className="h-full flex items-center justify-center order-1 lg:order-2 min-h-0 py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={Data[activeData].imglink}
                className="relative z-10 w-full flex justify-center cursor-pointer"
                variants={imageContainerVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                whileHover="hover"
              >
                <motion.img
                  src={Data[activeData].imglink}
                  alt={Data[activeData].keyword}
                  variants={imageChildVariants}
                  initial="rest"
                  animate="rest"
                  whileHover="hover"
                  className="w-full max-w-[900px] max-h-[60vh] lg:max-h-[70vh] object-contain rotate-8"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* --- BOTTOM SECTION: Intro Text & Dots --- */}
        <div className="shrink-0 flex flex-col items-center justify-center pb-14 z-20">
          {/* Moved Intro Text */}
          <p className="text-white text-base md:text-lg font-light text-center italic max-w-2xl mb-6 leading-relaxed">
            We are very clear about our role, and equally clear about what we
            will not do with your hard-earned money.
          </p>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3">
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
    </div>
  );
}
