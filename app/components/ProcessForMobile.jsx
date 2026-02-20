"use client";

import React, { useRef, useState, useEffect } from "react"; // Added useEffect
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { createPortal } from "react-dom"; // Added for professional layering
import { X } from "lucide-react"; // Added for the close button

// --- Data Configuration ---
const steps = [
  // ... steps 01 and 02 remain the same
  {
    id: 1,
    number: "01",
    tag: "INVESTOR VERIFICATION",
    title: "Set Up Your Investor Profile",
    desc: "Provide your essential personal, tax, and financial details to create your investor profile.",
    footer:
      "This allows Simplus to verify your account and ensure every investment aligns with regulatory requirements",
    image: "/assets/investments/investor-profile.png",
  },
  {
    id: 2,
    number: "02",
    tag: "SECURE BANK LINKING",
    title: "Link Your Bank Account",
    desc: "Connect your bank account securely to enable seamless deposits, withdrawals, and SIP payments.",
    footer:
      "Your information is protected using industry-grade encryption and verification standards.",
    image: "/assets/investments/link-bank-account.png",
  },
  {
    id: 3,
    number: "03",
    tag: "START INVESTING",
    title: "Make Your First Investment",
    desc: "Choose a plan or fund that fits your goals, review the details, and confirm your investment.",
    footer: "Once completed, your portfolio is live and ready to grow.",
    image: "/assets/investments/new-investment.png",
    hasButton: true,
  },
];

export default function ProcessForMobile() {
  const [activeStep, setActiveStep] = useState(1);
  const [isLoginPortalPending, setIsLoginPortalPending] = useState(false); // New State
  const [mounted, setMounted] = useState(false); // New state for Portal hydration
  const ref = useRef(null);

  // Handle mounting for Portals in Next.js
  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.3) setActiveStep(1);
    else if (latest < 0.7) setActiveStep(2);
    else setActiveStep(3);
  });

  // --- Modal Component ---
  const renderComingSoonModal = () => (
    <AnimatePresence>
      {isLoginPortalPending && (
        <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0a0f14]/40 backdrop-blur-[2px]"
            onClick={() => setIsLoginPortalPending(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="relative w-full max-w-xs bg-white rounded-xl shadow-2xl z-[1000000] p-12 text-center"
          >
            <button
              onClick={() => setIsLoginPortalPending(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 transition-colors"
            >
              <X size={18} />
            </button>
            <p className="text-[#111B22] font-bold text-lg">
              Will be updated soon
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="lg:hidden w-full bg-[#111B22] relative py-20 px-6">
      <div ref={ref} className="relative">
        <div className="absolute left-[18px] top-0 bottom-0 w-[1px] bg-white/10" />

        <div className="flex flex-col gap-24">
          {steps.map((step) => (
            <div key={step.id} className="relative pl-12">
              <div
                className={`absolute left-0 top-0 w-10 h-10 flex items-center justify-center rounded-full border bg-[#111B22] transition-colors duration-500 z-10 ${activeStep === step.id ? "border-[#324CEA] text-[#324CEA]" : "border-white/10 text-white/20"}`}
              >
                <span className="text-sm font-bold">{step.number}</span>
              </div>

              <div
                className={`transition-opacity duration-500 ${activeStep === step.id ? "opacity-100" : "opacity-40"}`}
              >
                <div className="text-[#00CE67] font-black text-[10px] tracking-[0.3em] uppercase mb-4 pt-2">
                  {step.tag}
                </div>
                <h3 className="text-3xl font-bold text-white mb-6 leading-tight">
                  {step.title}
                </h3>
                <p className="text-white/40 text-base mb-8 leading-relaxed font-light">
                  {step.desc}
                </p>

                <ImageRender
                  url={step.image}
                  isActive={activeStep === step.id}
                />

                <div className="mt-8">
                  {step.hasButton && (
                    <button
                      onClick={() => setIsLoginPortalPending(true)} // Added Click Event
                      className="group relative px-8 py-4 bg-transparent border border-[#324CEA] text-white w-full rounded-full text-xs font-bold uppercase tracking-widest overflow-hidden transition-all hover:border-[#00CE67] hover:shadow-[0_0_20px_rgba(0,206,103,0.3)]"
                    >
                      <span className="relative z-10 group-hover:text-[#111B22] transition-colors duration-300">
                        Go to App
                      </span>
                      <div className="absolute inset-0 bg-[#00CE67] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Portal to Body */}
      {mounted && createPortal(renderComingSoonModal(), document.body)}
    </div>
  );
}

const ImageRender = ({ url, isActive }) => {
  return (
    <div className="relative group w-full aspect-[4/5] sm:aspect-video rounded-2xl p-[1px] bg-gradient-to-br from-[#3A41C8] via-[#8E2DE2] to-[#42F5B0] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#3A41C8] via-[#8E2DE2] to-[#42F5B0] opacity-20 blur-xl"></div>
      <div className="relative w-full h-full bg-[#111B22] rounded-2xl overflow-hidden">
        <img
          src={url}
          alt="Feature Preview"
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${isActive ? "scale-100 grayscale-0" : "scale-110 grayscale"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111B22]/40 to-transparent"></div>
      </div>
    </div>
  );
};
