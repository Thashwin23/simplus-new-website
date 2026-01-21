"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "iconsax-react";
import dynamic from "next/dynamic";
import Link from "next/link"; // Added Link import

// --- 1. Dynamic Import for Lottie ---
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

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
  // --- Split the final paragraph to isolate the link ---
  {
    text: " We work only with clients who are willing to understand and accept our",
    isHighlight: true,
    addDoubleBreak: false,
  },
  {
    text: "investment philosophy.", // The Link Text
    isHighlight: true,
    addDoubleBreak: false,
    href: "/philosophy", // Destination
  },
  {
    text: "We take on new clients only when they are comfortable with this approach.",
    isHighlight: true,
    addDoubleBreak: false,
  },
];

const READ_DELAY_MS = 6000;

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12, // UPDATED: Slowed down from 0.04 to 0.12 for readability
      delayChildren: 0.7,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.7 },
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
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch("/lottie/logo.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => setAnimationData(data))
      .catch((error) => console.error("Failed to load Lottie:", error));
  }, []);

  const allWords = useMemo(() => {
    let flatList = [];
    TEXT_SEGMENTS.forEach((segment) => {
      const words = segment.text.split(" ");
      words.forEach((word, index) => {
        // Skip empty strings that might result from splitting spaces
        if (word.trim() === "" && words.length > 1) return;

        flatList.push({
          text: word,
          isHighlight: segment.isHighlight,
          isExampleEnd: segment.addDoubleBreak && index === words.length - 1,
          href: segment.href, // Pass the link property down to the word
        });
      });
    });
    return flatList;
  }, []);

  const handleLogoComplete = () => {
    setTimeout(() => {
      setStage("text");
    }, 500);
  };

  const handleTypingComplete = () => {
    setTimeout(() => {
      router.push("/home");
    }, READ_DELAY_MS);
  };

  const handleSkip = () => {
    router.push("/home");
  };

  return (
    <div className="min-h-[100dvh] bg-[#111B22] relative flex flex-col items-center justify-center p-6 overflow-hidden font-sans">
      <button
        onClick={handleSkip}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 py-2 px-2 md:px-6 md:py-2 rounded-full border border-[#00CE67]/30 text-[#00CE67] bg-[#111B22]/80 backdrop-blur-md hover:bg-[#00CE67] hover:text-[#111B22] transition-all duration-300 group shadow-[0_0_20px_rgba(0,206,103,0.1)]"
      >
        <span className="text-[12px] md:text-xs font-bold tracking-[0.2em] uppercase">
          Skip
        </span>
      </button>

      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#324CEA]/5 to-transparent pointer-events-none" />

      <div className="w-full max-w-5xl flex flex-col items-center justify-center relative z-10 h-full">
        <AnimatePresence mode="wait">
          {stage === "logo" && (
            <motion.div
              key="logo-stage"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center justify-center w-full h-full"
            >
              <div className="w-full max-w-[500px] h-64 md:h-96 relative flex items-center justify-center">
                {animationData && (
                  <Lottie
                    animationData={animationData}
                    loop={false}
                    autoplay={true}
                    onComplete={handleLogoComplete}
                    style={{ width: "100%", height: "100%" }}
                    rendererSettings={{
                      preserveAspectRatio: "xMidYMid meet",
                    }}
                  />
                )}
              </div>
            </motion.div>
          )}

          {stage === "text" && (
            <motion.div
              key="text-stage"
              className="w-full text-center mt-4 md:mt-8 pb-20 md:pb-0"
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.div variants={headingVariants} className="mb-6 md:mb-10">
                <span className="text-[#324CEA] text-[10px] md:text-sm font-bold tracking-[0.3em] uppercase block mb-2">
                  Welcome to
                </span>
                <h1 className="text-3xl md:text-6xl font-bold text-white tracking-tight">
                  Our Philosophy
                </h1>
                <div className="w-16 md:w-20 h-1 bg-[#324CEA] mx-auto mt-4 md:mt-6 rounded-full" />
              </motion.div>

              <motion.div
                variants={containerVariants}
                onAnimationComplete={handleTypingComplete}
                // UPDATED STYLING:
                // 1. font-medium instead of font-light
                // 2. Larger text sizes (md:text-2xl, lg:text-3xl)
                // 3. text-gray-200 for better contrast
                className="text-base sm:text-lg md:text-2xl lg:text-3xl leading-relaxed md:leading-[1.8] text-gray-200 font-medium max-w-5xl mx-auto px-2"
              >
                {allWords.map((item, index) => {
                  // The Motion Span component to render
                  const WordSpan = (
                    <motion.span
                      variants={wordVariants}
                      className={`inline-block mr-[0.25em] ${
                        // Added specific styling for the link text to make it stand out
                        item.href
                          ? "text-[#324CEA] underline underline-offset-4 decoration-[#324CEA]/50 hover:text-white transition-colors cursor-pointer"
                          : item.isHighlight
                            ? "text-[#00CE67]"
                            : ""
                      }`}
                    >
                      {item.text}
                    </motion.span>
                  );

                  return (
                    <span key={index}>
                      {/* Conditional Link Wrapping */}
                      {item.href ? (
                        <Link href={item.href} className="inline-block">
                          {WordSpan}
                        </Link>
                      ) : (
                        WordSpan
                      )}

                      {item.isExampleEnd && (
                        <span className="block w-full h-4 md:h-10 content-['']" />
                      )}
                    </span>
                  );
                })}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
