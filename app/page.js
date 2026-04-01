"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Book } from "iconsax-react";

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
    isHighlight: true,
    addDoubleBreak: false,
  },
];

const READ_DELAY_MS = 6000; // 6 seconds before auto-redirect

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      // FIX 1: Increased stagger to 0.4s to make the words appear much slower
      staggerChildren: 0.4,
      delayChildren: 0.5,
    },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 5, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      // FIX 2: Increased duration to 1.5s for a slower, more elegant fade-in
      duration: 1.5,
      ease: "easeOut",
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const bottomControlsVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.5, ease: "easeOut" },
  },
};

export default function IntroSplash() {
  const router = useRouter();

  // FIX 3: Removed all Lottie, stage states, and useEffects

  const allWords = useMemo(() => {
    let flatList = [];
    TEXT_SEGMENTS.forEach((segment) => {
      const words = segment.text.split(" ");
      words.forEach((word, index) => {
        if (word.trim() === "" && words.length > 1) return;
        flatList.push({
          text: word,
          isHighlight: segment.isHighlight,
          isExampleEnd: segment.addDoubleBreak && index === words.length - 1,
        });
      });
    });
    return flatList;
  }, []);

  const handleTypingComplete = () => {
    // Start Auto-Redirect Timer
    setTimeout(() => {
      router.push("/home");
    }, READ_DELAY_MS);
  };

  const handleSkipToHome = () => router.push("/home");
  const handleGoToPhilosophy = () => router.push("/philosophy");

  return (
    <div className="h-dvh w-full bg-[#111B22] relative flex flex-col items-center justify-center p-4 overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#324CEA]/5 to-transparent pointer-events-none" />

      <div className="w-full max-w-[1200px] flex flex-col items-center justify-center relative z-10 h-full">
        {/* === TEXT & BUTTONS (Directly rendering without Logo stage) === */}
        <motion.div
          key="text-stage"
          className="flex flex-col h-full justify-center w-full max-h-screen relative"
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div
            variants={headingVariants}
            className="text-center mb-4 md:mb-8 shrink-0 mt-6"
          >
            <span className="text-[#324CEA] text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase block mb-2">
              Welcome to
            </span>
            <h1 className="text-2xl md:text-4xl font-bold text-white tracking-tight">
              Our Philosophy
            </h1>
            <div className="w-12 h-1 bg-[#324CEA] mx-auto mt-3 rounded-full" />
          </motion.div>

          {/* Text Container */}
          <div className="grow flex items-center justify-center overflow-hidden px-2 md:px-0 pb-20">
            <motion.div
              variants={containerVariants}
              onAnimationComplete={handleTypingComplete}
              className="text-sm sm:text-md md:text-2xl lg:text-2xl leading-relaxed md:leading-loose text-gray-300 font-medium text-center max-w-4xl mx-auto"
            >
              {allWords.map((item, index) => (
                <span key={index}>
                  <motion.span
                    variants={wordVariants}
                    className={`inline-block mr-[0.25em] ${
                      item.isHighlight ? "text-[#00CE67] font-semibold" : ""
                    }`}
                  >
                    {item.text}
                  </motion.span>

                  {item.isExampleEnd && (
                    <span className="block w-full h-2 md:h-4 content-['']" />
                  )}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Action Buttons - Fixed at Bottom */}
          <motion.div
            variants={bottomControlsVariants}
            className="absolute bottom-6 md:bottom-10 left-0 right-0 flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-6 w-full z-20"
          >
            <button
              onClick={handleGoToPhilosophy}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#324CEA] hover:bg-[#283bc0] text-white text-xs md:text-sm font-bold tracking-wide transition-all shadow-[0_0_20px_rgba(50,76,234,0.3)] hover:shadow-[0_0_30px_rgba(50,76,234,0.5)] flex items-center justify-center gap-2"
            >
              <Book size={16} variant="Bold" />
              Read Philosophy
            </button>

            <button
              onClick={handleSkipToHome}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full border border-[#00CE67]/30 text-[#00CE67] bg-[#111B22]/80 backdrop-blur-md hover:bg-[#00CE67] hover:text-[#111B22] text-xs md:text-sm font-bold tracking-wide transition-all flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(0,206,103,0.1)]"
            >
              Skip
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
