"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

// --- Configuration ---
const FULL_TEXT = `We completely understand how hard you work to earn & save money by sacrificing a lot of things in your life. But how serious are you when it comes investing your hard earned life savings towards your family’s future financial needs? We respect your hard earned life savings and handle it with utmost care & responsibility.`;

// Time to wait after typing finishes before redirecting (in milliseconds)
const READ_DELAY_MS = 2500; 

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06, // Slightly faster since font is smaller
      delayChildren: 0.3,
    },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

export default function InvestorPledge() {
  const router = useRouter();
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  // Split text into an array of words
  const words = FULL_TEXT.split(" ");

  // Handle Redirection after typing is done
  useEffect(() => {
    if (isTypingComplete) {
      const timer = setTimeout(() => {
        router.push("/home");
      }, READ_DELAY_MS);

      return () => clearTimeout(timer);
    }
  }, [isTypingComplete, router]);

  return (
    <div className="min-h-screen bg-[#111B22] flex items-center justify-center p-6 md:p-12 overflow-hidden">
      {/* Container limited to max-w-6xl for better compactness */}
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        
        {/* --- Left Side: Logo Placeholder (Smaller now) --- */}
        <div className="flex items-center lg:justify-end">
          <div className="w-full max-w-[350px] aspect-square bg-[#1c2a35] rounded-3xl border border-[#324CEA]/20 flex items-center justify-center relative overflow-hidden shadow-2xl">
            <span className="text-gray-500 font-medium tracking-widest uppercase text-xs text-center px-4">
              Animated Logo Area
            </span>
            {/* Optional: Subtle pulse animation */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#324CEA]/5 to-transparent opacity-50" />
          </div>
        </div>

        {/* --- Right Side: Typewriter Text (Smaller font & Justified) --- */}
        <div className="flex flex-col justify-center max-w-xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            onAnimationComplete={() => setIsTypingComplete(true)}
            // Added text-justify here
            className="text-lg md:text-xl lg:text-2xl leading-relaxed text-white tracking-wide text-justify font-light"
          >
            {words.map((word, index) => (
              <motion.span
                key={index}
                variants={wordVariants}
                className="inline-block mr-[0.25em]"
              >
                {/* Highlight specific keywords */}
                {word.includes("family") || word.includes("future") ? (
                  <span className="text-[#324CEA] font-normal">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
            
            {/* Blinking Cursor */}
            {!isTypingComplete && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ repeat: Infinity, duration: 0.5, repeatType: "reverse" }}
                className="inline-block w-[2px] h-[1em] bg-[#324CEA] align-middle ml-1"
              />
            )}
          </motion.div>
        </div>

      </div>
    </div>
  );
}