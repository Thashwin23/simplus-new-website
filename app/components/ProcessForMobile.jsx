"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

// --- Data Configuration (Synced with Desktop) ---
const steps = [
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
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.3) {
      setActiveStep(1);
    } else if (latest < 0.7) {
      setActiveStep(2);
    } else {
      setActiveStep(3);
    }
  });

  return (
    <div className="lg:hidden w-full bg-[#111B22] relative py-20 px-6">
      <div ref={ref} className="relative">
        {/* Continuous Vertical Line */}
        <div className="absolute left-[18px] top-0 bottom-0 w-[1px] bg-white/10" />

        <div className="flex flex-col gap-24">
          {steps.map((step) => (
            <div key={step.id} className="relative pl-12">
              {/* Number Indicator (Timeline Bullet) */}
              <div
                className={`absolute left-0 top-0 w-10 h-10 flex items-center justify-center rounded-full border bg-[#111B22] transition-colors duration-500 z-10 ${
                  activeStep === step.id
                    ? "border-[#324CEA] text-[#324CEA]"
                    : "border-white/10 text-white/20"
                }`}
              >
                <span className="text-sm font-bold">{step.number}</span>
              </div>

              {/* Text Content */}
              <div
                className={`transition-opacity duration-500 ${
                  activeStep === step.id ? "opacity-100" : "opacity-40"
                }`}
              >
                {/* Green Tag */}
                <div className="text-[#00CE67] font-black text-[10px] tracking-[0.3em] uppercase mb-4 pt-2">
                  {step.tag}
                </div>

                {/* Title */}
                <h3 className="text-3xl font-bold text-white mb-6 leading-tight">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-white/40 text-base mb-8 leading-relaxed font-light">
                  {step.desc}
                </p>

                {/* Image Component */}
                <ImageRender
                  url={step.image}
                  isActive={activeStep === step.id}
                />

                {/* Footer / Button */}
                <div className="mt-8">
                  {step.hasButton ? (
                    <div>
                      <p className="text-white text-sm capitalize mb-4 font-medium">
                        {step.footer}
                      </p>
                      <button className="w-full py-4 bg-gradient-to-r from-[#3A41C8] via-[#8E2DE2] to-[#42F5B0] text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-lg">
                        Go to App
                      </button>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-3 text-white/80 text-[10px] font-bold tracking-wider uppercase bg-white/5 px-4 py-3 rounded-full border border-white/5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#324CEA]" />
                      {step.footer}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- Styled Image Component for Mobile ---
const ImageRender = ({ url, isActive }) => {
  return (
    <div className="relative group w-full aspect-[4/5] sm:aspect-video rounded-2xl p-[1px] bg-gradient-to-br from-[#3A41C8] via-[#8E2DE2] to-[#42F5B0] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#3A41C8] via-[#8E2DE2] to-[#42F5B0] opacity-20 blur-xl"></div>

      {/* Image Container */}
      <div className="relative w-full h-full bg-[#111B22] rounded-2xl overflow-hidden">
        <img
          src={url}
          alt="Feature Preview"
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
            isActive ? "scale-100 grayscale-0" : "scale-110 grayscale"
          }`}
        />
        {/* Overlay to darken slightly for text contrast if needed */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111B22]/40 to-transparent"></div>
      </div>
    </div>
  );
};
