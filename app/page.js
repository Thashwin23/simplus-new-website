// InvestorPledge.jsx

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, useAnimation, AnimatePresence } from "framer-motion";

// --- Theme Colors for Reference ---
const themeBlue = "#1494e3";
const themeGreen = "#00ce67";
const themeWhite = "#32323E";
const themeBgGray = "#cccccc";

const contentParagraphs = [
  "We completely understand how hard you work to earn & save money by sacrificing a lot of things in your life.",
  "But how serious are you when it comes investing your hard earned life savings towards your family’s future financial needs???",
  "We respect your hard earned life savings and handle it with utmost care & responsibility.",
];

// Time settings
const TIME_PER_STEP_MS = 6000;
const TOTAL_PARAGRAPHS = contentParagraphs.length;

// Variants for the text cross-fade animation
const textVariants = {
  enter: { opacity: 0, x: 50 },
  center: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  exit: { opacity: 0, x: -50, transition: { duration: 0.5 } },
};

const buttonVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, delay: 0.2 },
  },
};

export default function InvestorPledge() {
  const router = useRouter();
  // currentStepIndex: 0, 1, 2 are paragraphs. Navigation happens after 2.
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const controls = useAnimation();
  const [hasAgreed, setHasAgreed] = useState(false);

  // Function to navigate to the home page
  const navigateToHome = () => {
    if (hasAgreed) return;
    setHasAgreed(true);
    controls.stop();
    // router.push("/home");
  };

  // Effect to handle the sequencing and navigation
  useEffect(() => {
    // 1. Sequentially advance steps (paragraphs)
    if (currentStepIndex < TOTAL_PARAGRAPHS - 1) {
      // Stop incrementing after the second paragraph
      const timer = setTimeout(() => {
        setCurrentStepIndex((prev) => prev + 1);
      }, TIME_PER_STEP_MS);
      return () => clearTimeout(timer);
    }

    // 2. Start the progress bar animation concurrently with the 3rd paragraph
    if (currentStepIndex === TOTAL_PARAGRAPHS - 1) {
      controls
        .start({
          width: "100%",
          transition: { duration: TIME_PER_STEP_MS / 1000, ease: "linear" },
        })
        .then(() => {
          // 3. Auto-navigate after progress bar completes
          if (!hasAgreed) {
            navigateToHome();
          }
        });
    }
  }, [currentStepIndex, controls, hasAgreed]);

  const handleAgreeClick = () => {
    navigateToHome();
  };

  // The button and progress bar should be visible starting with the 3rd paragraph (index 2)
  const isButtonVisible = currentStepIndex >= TOTAL_PARAGRAPHS - 1;
  const currentParagraph = contentParagraphs[currentStepIndex];

  // Helper function to render text with the desired highlighting for the second paragraph
  const renderParagraph = (paragraph, index) => {
    if (index === 1) {
      return (
        <span className="text-white">
          {/* Part 1 */}
          {paragraph.split("your family’s future financial needs")[0]}

          {/* Highlighted Part */}
          <span>your family’s future financial needs</span>

          {/* Part 2 */}
          {paragraph.split("your family’s future financial needs")[1]}
        </span>
      );
    }
    // Default rendering for paragraphs 1 and 3
    return <span className="text-white">{paragraph}</span>;
  };

  return (
    // Set overflow-hidden on the main container to prevent any slight scrollbar flicker
    <div className="min-h-screen bg-[#111B22] flex flex-col justify-center items-center p-4 overflow-hidden">
      {/* Container for content - Max width and responsive centering */}
      <div className="max-w-xl md:max-w-3xl lg:max-w-4xl w-full flex flex-col items-center justify-end border- pt-30">
        {/* --- Text Container (Fixed Height to prevent layout shift/scrollbar flicker) --- */}
        <div className="relative h-48 sm:h-56 flex items-center justify-center w-full px-2 border-">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentStepIndex} // Key ensures remount and animation restart
              variants={textVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className={`absolute text-xl sm:text-2xl md:text-3xl font-light leading-relaxed text-center ${
                currentStepIndex === 2 ? "font-medium" : ""
              }`}
            >
              {renderParagraph(currentParagraph, currentStepIndex)}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* --- Dot Indicators (Smaller size) --- */}
        <div className="flex justify-center my-6 h-3">
          {contentParagraphs.map((_, index) => (
            <motion.span
              key={index}
              animate={{
                scale: index === currentStepIndex ? 1.4 : 1, // Slightly larger when active
                opacity: index === currentStepIndex ? 1 : 0.6,
                backgroundColor:
                  index === currentStepIndex ? themeGreen : themeWhite,
              }}
              transition={{ duration: 0.3 }}
              className="w-2.5 h-2.5 mx-2 rounded-full cursor-pointer" // Reduced size (w-2.5 h-2.5)
            />
          ))}
        </div>
      </div>
      {/* --- Button and Progress Bar --- */}
      <motion.div
        className="mt-12 max-md:w-80 w-100 max-w-sm sm:max-w-md" // Constrain the button width
        variants={buttonVariants}
        initial="hidden"
        animate={isButtonVisible ? "visible" : "hidden"}
      >
        <motion.button
          onClick={handleAgreeClick}
          disabled={hasAgreed}
          style={{ backgroundColor: themeBgGray }}
          className="w-full relative h-14 text-lg font-bold text-[#111b2266] border- rounded-lg bg-[#00ff80]s overflow-hidden transition-all duration-300 hover:bg-opacity-90 disabled:opacity-70 cursor-pointer"
        >
          {/* Progress Bar */}
          <motion.div
            animate={controls}
            initial={{ width: "0%" }}
            style={{ backgroundColor: themeGreen }}
            className="absolute top-0 left-0 h-full bg-opacity-70 overflow-hidden"
          >
            <div className="  max-md:w-80! w-100! flex justify-center items-center h-full text-black!">
              <span className="relative z-11">
                {hasAgreed ? "Continuing..." : "I agree, Continue"}
              </span>
            </div>
          </motion.div>

          <div className=" w-full">
            <span className="relative z-10">
              {hasAgreed ? "Continuing..." : "I agree, Continue"}
            </span>
          </div>
        </motion.button>
      </motion.div>
    </div>
  );
}
