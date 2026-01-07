"use client";

import { ArrowRight } from "iconsax-react";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroCard() {
  const [activeData, setActiveData] = useState(0);

  const Data = [
    {
      keyword: "Casino",
      description:
        "We do NOT want to provide you with costly entertainment & excitement but we NEVER take risk to your capital investment.",
      imglink: "/assets/introCard/img1.png",
    },
    {
      keyword: "Magician",
      description:
        "We can NOT make you rich over a night, but our focus is to earn Optimum Return (above average return with below average risk).",
      imglink: "/assets/introCard/img2.png",
    },
    {
      keyword: "Astrologer",
      description:
        "We can NOT predict stock market movements in the short term (in fact, nobody can!) but stock market always going up in the long term is an open secret.",
      imglink: "/assets/introCard/img3.png",
    },
  ];

  // Auto-rotate logic
  useEffect(() => {
    // CHANGED: Increased to 12000ms (12 seconds) so user has time to read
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
      transition: { 
        duration: 1.2, // CHANGED: Slower text appearance
        ease: "easeOut" 
      }, 
    },
    exit: { 
      opacity: 0, 
      y: -20, 
      transition: { duration: 0.8 } // CHANGED: Slower exit
    },
  };

  const imageVariants = {
    initial: { opacity: 0, scale: 0.9, rotate: -25 },
    animate: {
      opacity: 1,
      scale: 1,
      rotate: -20,
      transition: { 
        duration: 1.5, // CHANGED: Very slow, smooth image float-in
        ease: "backOut" 
      },
    },
    exit: { 
      opacity: 0, 
      scale: 0.9, 
      rotate: -15, 
      transition: { duration: 0.8 } 
    },
  };

  return (
    <div className="w-full min-h-screen bg-[#111B22] relative overflow-hidden flex flex-col justify-center py-20">
      
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#324CEA]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 relative z-10 h-full flex flex-col justify-center">
        
        {/* Top Tagline */}
        <div className="flex items-center gap-4 mt-6 mb-8 lg:mb-0">
            <div className="h-12 w-1 bg-[#00CE67]"></div>
            <span className="text-[#00CE67] font-medium tracking-widest uppercase text-md md:text-xl">
            We are clear what not to do
            </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* --- LEFT: Text Content --- */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeData}
                className="w-full"
              >
                {/* Title Section */}
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tighter mb-8">
                  We are not a <br />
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

                {/* Description Section */}
                <motion.p
                  variants={textVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ delay: 0.2, duration: 1.2 }} // Added delay and duration
                  className="text-gray-400 text-lg md:text-2xl font-light leading-relaxed max-w-2xl mb-12"
                >
                  {Data[activeData].description}
                </motion.p>
              </motion.div>
            </AnimatePresence>

            {/* Buttons */}
            <div className="flex flex-wrap gap-12 items-center">
              <button className="bg-[#00CE67] hover:bg-[#00b058] transition-colors text-[#111B22] text-lg font-bold rounded-full px-8 py-4 shadow-[0_0_20px_rgba(0,206,103,0.3)]">
                Sign Up
              </button>
              <button className="group flex items-center gap-3 text-white text-lg font-medium hover:text-[#324CEA] transition-colors">
                <span>Know More</span>
                <ArrowRight 
                  size={24} 
                  color="white"
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </button>
            </div>
          </div>

          {/* --- RIGHT: Image Content --- */}
          <div className="relative h-[400px] md:h-[600px] flex items-center justify-center order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.img
                key={Data[activeData].imglink}
                src={Data[activeData].imglink}
                alt={Data[activeData].keyword}
                variants={imageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="relative z-10 w-full max-w-[600px] object-contain drop-shadow-2xl"
              />
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-10 left-0 w-full flex justify-center gap-4 z-20">
        {Data.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveData(index)}
            className={`transition-all duration-700 rounded-full ${
              activeData === index 
                ? "w-10 h-3 bg-[#00CE67]" 
                : "w-3 h-3 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>

    </div>
  );
}