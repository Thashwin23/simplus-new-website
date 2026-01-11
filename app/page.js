"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "iconsax-react";
import dynamic from "next/dynamic";

// --- 1. Dynamic Import for Lottie (Fixes SSR/White Screen issues) ---
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

// --- 2. Correct Import Path (Based on your folder structure) ---
import logoAnimation from "@/public/lottie/logo.json";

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

const READ_DELAY_MS = 4000;

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04, // Faster typing for better UX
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

  // 1. Handle Lottie Completion
  const handleLogoComplete = () => {
    setTimeout(() => {
      setStage("text");
    }, 500);
  };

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
    // Updated: min-h-[100dvh] ensures it fits mobile screens perfectly including browser bars
    <div className="min-h-[100dvh] bg-[#111B22] relative flex flex-col items-center justify-center p-6 overflow-hidden font-sans">
      {/* --- SKIP BUTTON (Fixed to bottom-right) --- */}
      <button
        onClick={handleSkip}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-2 md:px-6 md:py-2 rounded-full border border-[#00CE67]/30 text-[#00CE67] bg-[#111B22]/80 backdrop-blur-md hover:bg-[#00CE67] hover:text-[#111B22] transition-all duration-300 group shadow-[0_0_20px_rgba(0,206,103,0.1)]"
      >
        <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase">
          Skip Intro
        </span>
        <ArrowRight
          size={16}
          variant="Bold"
          className="group-hover:translate-x-1 transition-transform"
        />
      </button>

      {/* Decorative Glow */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#324CEA]/5 to-transparent pointer-events-none" />

      {/* Main Content Wrapper */}
      <div className="w-full max-w-5xl flex flex-col items-center justify-center relative z-10 h-full">
        <AnimatePresence mode="wait">
          {/* --- STAGE 1: LOTTIE ANIMATION --- */}
          {stage === "logo" && (
            <motion.div
              key="logo-stage"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center justify-center w-full"
            >
              {/* Responsive Container for Lottie */}
              <div className="w-full max-w-[300px] md:max-w-[600px] aspect-video relative flex items-center justify-center">
                <Lottie
                  animationData={logoAnimation}
                  loop={false}
                  autoplay={true}
                  onComplete={handleLogoComplete}
                  className="w-full h-auto"
                  rendererSettings={{
                    preserveAspectRatio: "xMidYMid slice",
                  }}
                />
              </div>
            </motion.div>
          )}

          {/* --- STAGE 2: TYPING TEXT --- */}
          {stage === "text" && (
            <motion.div
              key="text-stage"
              className="w-full text-center mt-4 md:mt-8 pb-20 md:pb-0" // Added pb-20 to prevent overlap with button on small screens
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Heading */}
              <motion.div variants={headingVariants} className="mb-6 md:mb-10">
                <span className="text-[#324CEA] text-[10px] md:text-sm font-bold tracking-[0.3em] uppercase block mb-2">
                  Welcome to
                </span>
                {/* Scaled down heading for mobile (text-3xl) */}
                <h1 className="text-3xl md:text-6xl font-bold text-white tracking-tight">
                  Our Philosophy
                </h1>
                <div className="w-16 md:w-20 h-1 bg-[#324CEA] mx-auto mt-4 md:mt-6 rounded-full" />
              </motion.div>

              {/* Typing Content */}
              <motion.div
                variants={containerVariants}
                onAnimationComplete={handleTypingComplete}
                // Scaled down text for mobile (text-sm/base)
                className="text-sm sm:text-base md:text-xl lg:text-2xl leading-relaxed md:leading-[2] text-gray-300 font-light max-w-4xl mx-auto px-2"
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
                      <span className="block w-full h-4 md:h-10 content-['']" />
                    )}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
