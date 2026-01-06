"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// --- Configuration ---
const FULL_TEXT = `We completely understand how hard you work to earn & save money by sacrificing a lot of things in your life. But how serious are you when it comes investing your hard earned life savings towards your family’s future financial needs? We respect your hard earned life savings and handle it with utmost care & responsibility.`;

const LOGO_DURATION_MS = 2000; // How long the logo stays visible
const READ_DELAY_MS = 2500;    // How long to wait after typing finishes before redirect

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05, // Adjust speed of typing here
      delayChildren: 0.2,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.5 }
  }
};

const wordVariants = {
  hidden: { opacity: 0, y: 10, filter: "blur(5px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

export default function IntroSplash() {
  const router = useRouter();
  const [stage, setStage] = useState("logo"); // 'logo' | 'text' | 'complete'

  // Split text into words
  const words = FULL_TEXT.split(" ");

  // 1. Handle Logo Timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setStage("text");
    }, LOGO_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  // 2. Handle Redirection (triggered by onAnimationComplete below)
  const handleTypingComplete = () => {
    setTimeout(() => {
      router.push("/home");
    }, READ_DELAY_MS);
  };

  return (
    <div className="min-h-screen bg-[#111B22] flex items-center justify-center p-6 overflow-hidden">
      <div className="max-w-4xl w-full flex flex-col items-center justify-center">
        
        <AnimatePresence mode="wait">
          
          {/* --- STAGE 1: ANIMATED LOGO --- */}
          {stage === "logo" && (
            <motion.div
              key="logo-stage"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center"
            >
              {/* Replace with your actual Logo/SVG */}
              <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-tr from-[#324CEA] to-[#1c2a35] rounded-full border border-[#324CEA]/30 flex items-center justify-center shadow-[0_0_50px_rgba(50,76,234,0.3)] relative">
                 {/* Inner Pulse Circle */}
                 <motion.div 
                   animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                   transition={{ duration: 2, repeat: Infinity }}
                   className="absolute inset-0 rounded-full border border-[#324CEA]"
                 />
                 {/* Mock Icon */}
                 <span className="text-4xl">🚀</span>
              </div>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 text-[#324CEA] tracking-[0.3em] uppercase text-sm font-medium"
              >
                Loading Experience
              </motion.p>
            </motion.div>
          )}

          {/* --- STAGE 2: TYPING TEXT --- */}
          {stage === "text" && (
            <motion.div
              key="text-stage"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onAnimationComplete={handleTypingComplete}
              className="text-center"
            >
              <h1 className="text-lg md:text-2xl lg:text-3xl leading-relaxed md:leading-[1.6] text-gray-300 font-light max-w-3xl mx-auto">
                {words.map((word, index) => {
                  // Check for keywords to highlight
                  const isHighlight = ["family", "future", "money", "savings", "life", "care"].some(k => 
                    word.toLowerCase().includes(k)
                  );

                  return (
                    <motion.span
                      key={index}
                      variants={wordVariants}
                      className={`inline-block mr-[0.25em] ${isHighlight ? "text-[#324CEA] font-normal" : ""}`}
                    >
                      {word}
                    </motion.span>
                  );
                })}
                
                {/* Blinking Cursor at the end */}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ repeat: Infinity, duration: 0.7, repeatType: "reverse" }}
                  className="inline-block w-[3px] h-[1em] bg-[#324CEA] align-middle ml-1 rounded-full"
                />
              </h1>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}