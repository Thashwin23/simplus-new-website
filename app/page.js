// InvestorPledge.jsx

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useAnimation } from 'framer-motion';

// --- Theme Colors for Reference ---
// @theme inline {
//   --color-themeBlue: #1494e3;
//   --color-themeGreen: #00ce67;
// }
const themeBlue = '#1494e3'; // For the button border/outline
const themeGreen = '#00ce67'; // For the progress bar and text highlight

const contentParagraphs = [
  "We completely understand how hard you work to earn & save money by sacrificing a lot of things in your life.",
  "But how serious are you when it comes investing your hard earned life savings towards your family’s future financial needs???",
  "We respect your hard earned life savings and handle it with utmost care & responsibility."
];

// Time settings
const TIME_PER_PARAGRAPH_MS = 4000; // 4 seconds to read each paragraph
const TOTAL_DURATION_MS = contentParagraphs.length * TIME_PER_PARAGRAPH_MS; // 12 seconds total

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const buttonVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: 0.5 } }
}

export default function InvestorPledge() {
  const router = useRouter();
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState(0);
  const controls = useAnimation();
  const [hasAgreed, setHasAgreed] = useState(false);

  // Function to navigate to the home page
  const navigateToHome = () => {
    if (hasAgreed) return; // Prevent double navigation
    setHasAgreed(true);
    controls.stop(); // Stop any ongoing progress animation
    router.push('/home');
  };

  // Effect to handle the sequencing of paragraphs
  useEffect(() => {
    // 1. Sequentially reveal paragraphs
    if (currentParagraphIndex < contentParagraphs.length - 1) {
      const timer = setTimeout(() => {
        setCurrentParagraphIndex(prev => prev + 1);
      }, TIME_PER_PARAGRAPH_MS);
      return () => clearTimeout(timer);
    }
    
    // 2. Start the progress bar animation when all text is visible
    if (currentParagraphIndex === contentParagraphs.length - 1) {
      controls.start({
        width: "100%",
        transition: { duration: TIME_PER_PARAGRAPH_MS / 1000, ease: "linear" }
      }).then(() => {
        // 3. Auto-navigate after progress bar completes
        if (!hasAgreed) {
            navigateToHome();
        }
      });
    }

  }, [currentParagraphIndex, controls, hasAgreed]);

  // Handle the button click
  const handleAgreeClick = () => {
    navigateToHome();
  };

  const isLastParagraph = currentParagraphIndex === contentParagraphs.length - 1;

  return (
    <div className="min-h-screen bg-[#111B22] flex flex-col justify-center items-center p-4">
      <div className="max-w-4xl w-full">
        {contentParagraphs.map((paragraph, index) => (
          <motion.p
            key={index}
            variants={textVariants}
            initial="hidden"
            // Use 'visible' only if the index is less than or equal to the current index
            animate={index <= currentParagraphIndex ? "visible" : "hidden"}
            className={`text-2xl sm:text-3xl font-light leading-relaxed mb-8 ${index === 1 ? 'text-center' : 'text-left'} ${index === 2 ? 'font-medium' : ''}`}
            // Highlight key parts of the second paragraph
          >
            {paragraph.split('???').map((part, pIndex) => (
                <span key={pIndex}>
                    {pIndex === 0 ? part : null}
                    {pIndex === 1 ? (
                        <>
                         <span className='font-semibold text-white'>{'???'}</span>
                         <span className='text-white font-semibold block mt-1'>
                             {part.split('your family’s future financial needs').map((sub, subIndex) => (
                                 <span key={subIndex}>
                                     {sub}
                                     {subIndex === 0 && (
                                         <span style={{ color: themeGreen }} className="font-extrabold italic">
                                             your family’s future financial needs
                                         </span>
                                     )}
                                 </span>
                             ))}
                         </span>
                        </>
                    ) : (
                        // Render the first and last paragraph normally with white text
                        <span className='text-white'>{part}</span>
                    )}
                </span>
            ))}
            
            {/* The second paragraph is special. Let's make it stand out */}
            {index === 1 && (
                <span className='text-white'>
                    {paragraph.split('???')[0]}
                    <span className='font-extrabold text-white'>{'???'}</span>
                    <span className='block mt-1'>
                        {/* Highlight the key part */}
                        {paragraph.split('???')[1].split('your family’s future financial needs')[0]}
                        <span style={{ color: themeGreen }} className="font-extrabold italic">
                            your family’s future financial needs
                        </span>
                        {paragraph.split('???')[1].split('your family’s future financial needs')[1]}
                    </span>
                </span>
            )}

            {/* Default rendering for paragraphs 1 and 3 */}
            {index !== 1 && (
                 <span className='text-white'>
                    {paragraph}
                 </span>
            )}
          </motion.p>
        ))}

        {/* --- Button and Progress Bar --- */}
        <motion.div
            className="mt-12"
            variants={buttonVariants}
            initial="hidden"
            animate={isLastParagraph ? "visible" : "hidden"}
        >
            <motion.button
                onClick={handleAgreeClick}
                disabled={hasAgreed}
                style={{ borderColor: themeBlue }}
                className="w-full relative h-14 text-lg font-bold text-white border-2 rounded-lg overflow-hidden transition-all duration-300 hover:bg-opacity-90 disabled:opacity-70"
            >
                {/* Progress Bar */}
                <motion.div
                    animate={controls}
                    initial={{ width: "0%" }}
                    style={{ backgroundColor: themeGreen }}
                    className="absolute top-0 left-0 h-full bg-opacity-70"
                ></motion.div>
                
                <span className="relative z-10">
                    {hasAgreed ? 'Continuing...' : 'I agree, Continue'}
                </span>
            </motion.button>
        </motion.div>

      </div>
    </div>
  );
}

// NOTE: The rendering of the text with color highlighting in the second paragraph
// is complex. The simple split/join in the text rendering above is an attempt to 
// target the specific part 'your family’s future financial needs'.
// For the simplest implementation, you could just apply 'text-white' to all.
/*
  // Simpler text rendering:
  {contentParagraphs.map((paragraph, index) => (
    <motion.p
      key={index}
      variants={textVariants}
      initial="hidden"
      animate={index <= currentParagraphIndex ? "visible" : "hidden"}
      className={`text-2xl sm:text-3xl font-light leading-relaxed mb-8 text-white ${index === 1 ? 'text-center' : 'text-left'} ${index === 2 ? 'font-medium' : ''}`}
    >
      {paragraph}
    </motion.p>
  ))}
*/