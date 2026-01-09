"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "iconsax-react";

// --- Configuration ---

const TEXT_SEGMENTS = [
  {
    text: "The human mind is a wonderful servant, but a dangerous master.",
    isHighlight: false,
    addDoubleBreak: true,
  },
  {
    text: "We understand how hard you work to earn and save money, and the many sacrifices that go into building your life savings. Those savings represent years of effort, discipline and deferred gratification. They deserve to be treated with respect, clarity and integrity.",
    isHighlight: false,
    addDoubleBreak: true,
  },
  {
    text: "We respect your life savings and handle them with great care and a strong sense of responsibility.",
    isHighlight: false,
    addDoubleBreak: false,
  },
  {
    text: " We work only with clients who are willing to understand and accept our investment philosophy. We take on new clients only when they are comfortable with this approach.",
    isHighlight: true, // Triggers Bold + Green
    addDoubleBreak: false,
  },
];

const LOGO_DURATION_MS = 2000;
const READ_DELAY_MS = 4000;

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08, // Typing speed
      delayChildren: 0.5,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.5 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 5, filter: "blur(2px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: "easeOut" },
  },
};

export default function IntroSplash() {
  const router = useRouter();
  const [stage, setStage] = useState("logo");

  const allWords = useMemo(() => {
    let flatList = [];
    TEXT_SEGMENTS.forEach((segment) => {
      const words = segment.text.split(" ");
      words.forEach((word, index) => {
        flatList.push({
          text: word,
          isHighlight: segment.isHighlight,
          isExampleEnd: segment.addDoubleBreak && index === words.length - 1,
        });
      });
    });
    return flatList;
  }, []);

  // 1. Handle Logo Timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setStage("text");
    }, LOGO_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  // 2. Handle Auto-Redirection
  const handleTypingComplete = () => {
    setTimeout(() => {
      router.push("/home");
    }, READ_DELAY_MS);
  };

  // 3. Manual Skip Handler
  const handleSkip = () => {
    router.push("/home");
  };

  return (
    <div className="min-h-screen bg-[#111B22] relative flex items-center justify-center p-6 overflow-hidden">
      {/* --- SKIP BUTTON --- */}
      <button
        onClick={handleSkip}
        className="absolute bottom-8 right-8 z-50 flex items-center gap-3 px-6 py-2 rounded-full border border-[#00CE67]/30 text-[#00CE67] hover:bg-[#00CE67] hover:text-[#111B22] transition-all duration-300 group shadow-[0_0_20px_rgba(0,206,103,0.1)]"
      >
        <span className="text-xs font-bold tracking-[0.2em] uppercase">
          Skip Intro
        </span>
        <ArrowRight
          size={18}
          variant="Bold"
          className="group-hover:translate-x-1 transition-transform"
        />
      </button>

      {/* Decorative Glow */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#324CEA]/5 to-transparent pointer-events-none" />

      <div className="max-w-4xl w-full flex flex-col items-center justify-center relative z-10">
        <AnimatePresence mode="wait">
          {/* --- STAGE 1: ANIMATED LOGO --- */}
          {stage === "logo" && (
            <motion.div
              key="logo-stage"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center"
            >
              <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-tr from-[#324CEA] to-[#1c2a35] rounded-full border border-[#324CEA]/30 flex items-center justify-center shadow-[0_0_50px_rgba(50,76,234,0.3)] relative">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full border border-[#324CEA]"
                />
                <span className="text-4xl">🚀</span>
              </div>
            </motion.div>
          )}

          {/* --- STAGE 2: TYPING TEXT --- */}
          {stage === "text" && (
            <motion.div
              key="text-stage"
              className="w-full text-center"
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Heading appears first */}
              <motion.div variants={headingVariants} className="mb-10">
                <span className="text-[#324CEA] text-sm font-bold tracking-[0.3em] uppercase block mb-2">
                  Welcome to
                </span>
                <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
                  Our Philosophy
                </h1>
                <div className="w-20 h-1 bg-[#324CEA] mx-auto mt-6 rounded-full" />
              </motion.div>

              {/* Typing Paragraph Content */}
              <motion.div
                variants={containerVariants}
                onAnimationComplete={handleTypingComplete}
                className="text-base md:text-xl lg:text-2xl leading-relaxed md:leading-[2] text-gray-300 font-light max-w-4xl mx-auto"
              >
                {allWords.map((item, index) => (
                  <span key={index}>
                    <motion.span
                      variants={wordVariants}
                      className={`inline-block mr-[0.3em] ${
                        item.isHighlight ? "text-[#00CE67] font-medium" : ""
                      }`}
                    >
                      {item.text}
                    </motion.span>

                    {/* Creative Paragraph Spacing */}
                    {item.isExampleEnd && (
                      <span className="block w-full h-10 md:h-14 content-['']" />
                    )}
                  </span>
                ))}

                {/* Blinking Cursor */}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.7,
                    repeatType: "reverse",
                  }}
                  className="inline-block w-[3px] h-[1.2em] bg-[#00CE67] align-middle ml-2"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
