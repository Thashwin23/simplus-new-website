"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowRight, XCircle } from "lucide-react";

// Updated Data with your Asset Links
const items = [
  {
    id: 1,
    title: "We are not a Casino",
    subtitle: "Investing vs. Gambling",
    desc: "We do not 'play' with your money. We do not treat investing as entertainment, nor do we take speculative bets that depend purely on luck. Speculation is an expensive way to handle life savings.",
    image: "/assets/introCard/img1.png",
  },
  {
    id: 2,
    title: "We are not Magicians",
    subtitle: "Reality vs. Illusion",
    desc: "We cannot make anyone rich overnight. There are no secret formulas or guaranteed paths to quick wealth. We focus on reducing risk and managing volatility for sensible long-term returns.",
    image: "/assets/introCard/img2.png",
  },
  {
    id: 3,
    title: "We are not Astrologers",
    subtitle: "Data vs. Prediction",
    desc: "We do not claim to predict short-term stock market movements. No one can reliably forecast markets over days. Instead, we rely on history, data, and asset allocation.",
    image: "/assets/introCard/img3.png",
  },
];

export default function WhoWeAre() {
  const router = useRouter(); // 2. Initialize Router

  const handleBackToHome = () => {
    if (typeof window === "undefined") return;

    const referrer = document.referrer; // Previous page URL
    const currentOrigin = window.location.origin;

    // Check if user came from /home of same site
    const cameFromHome =
      referrer.startsWith(currentOrigin) && referrer.includes("/home");

    if (cameFromHome) {
      window.history.back(); // Go back (keeps scroll & state)
    } else {
      router.push("/home#intro"); // Go directly
    }
  };

  return (
    // DARK THEME BACKGROUND
    <section className="bg-[#111B22] py-16 md:py-32 overflow-hidden relative font-sans">
      {/* Optional: Subtle Background Glow for depth */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#324CEA]/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* --- 1. HEADER --- */}
        <div className="mb-12 md:mb-24 flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 border-b border-white/10 pb-8 md:pb-10">
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-[10px] md:text-xs uppercase mb-3 md:mb-4">
                Our Identity
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1] md:leading-[0.9] tracking-tighter">
                Who We <br /> Are.
              </h1>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl"
          >
            <p className="text-base md:text-2xl text-gray-400 font-light leading-relaxed">
              We are clear about our role, and equally clear about what we
              <span className="text-white font-medium border-b-2 border-[#324CEA]">
                {" "}
                will not do
              </span>{" "}
              with your hard-earned money.
            </p>
          </motion.div>
        </div>

        {/* --- 2. ILLUSTRATION LAYOUT --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group flex flex-col h-full"
            >
              {/* Illustration Container */}
              <div className="relative h-[250px] md:h-[300px] w-full mb-8 flex items-center justify-center bg-white/5 border border-white/5 rounded-[2rem] p-6 overflow-hidden group-hover:border-[#324CEA]/30 transition-all duration-500">
                {/* Background Glow inside card */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#111B22]/80 z-0" />

                {/* Illustration Image */}
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="relative z-10 w-auto h-full max-h-[220px] object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                />
              </div>

              {/* Text Content */}
              <div className="flex flex-col flex-grow px-2">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight group-hover:text-[#324CEA] transition-colors duration-300">
                  {item.title}
                </h3>

                <div className="border-l-2 border-white/10 pl-5 group-hover:border-[#324CEA] transition-colors duration-300">
                  <p className="text-gray-400 leading-relaxed font-light text-base md:text-lg">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- BOTTOM CTA (GLOW EFFECT + SHEEN) --- */}
        <div className="mt-20 md:mt-28 flex justify-center">
          <button
            onClick={handleBackToHome}
            className="group relative px-8 py-3 md:px-10 md:py-4 bg-transparent border border-[#324CEA] text-white rounded-full font-bold transition-all shadow-[0_0_20px_rgba(50,76,234,0.1)] hover:shadow-[0_0_40px_rgba(50,76,234,0.6)] hover:-translate-y-1 overflow-hidden text-sm md:text-base"
          >
            {/* Glossy Sheen Effect (Passing through) */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />

            <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors duration-300">
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
