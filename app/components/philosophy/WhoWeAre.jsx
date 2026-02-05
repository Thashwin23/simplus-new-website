"use client";

import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

// --- DATA WITH FULL CONTENT ---
const items = [
  {
    id: 1,
    title: "We are not a Casino",
    image: "/assets/introCard/img1.png",
    content: [
      "We do not “play” with your money. We do not treat investing as entertainment, nor do we take speculative bets that depend purely on luck. Speculation may be exciting, but it is also an expensive and dangerous way to handle life savings.",
      "We focus on sensible, evidence-based investing. Wherever we use market-linked products such as mutual funds, we do so with a clear understanding of the risks involved and an appropriate investment horizon.",
      "We aim to avoid unnecessary risk to your capital. Our priority is prudence first, returns next. However, all market-linked investments involve risk, and the value of your investments can fall as well as rise.",
    ],
  },
  {
    id: 2,
    title: "We are not Magicians",
    image: "/assets/introCard/img2.png",
    content: [
      "We cannot make anyone rich overnight, and we do not pretend otherwise. There are no shortcuts, secret formulas or guaranteed paths to quick wealth.",
      "Our focus is to help you reduce avoidable risk, manage volatility and keep costs low, so that you have a better chance of achieving sensible long-term returns that are appropriate for your goals and your time horizon.",
    ],
  },
  {
    id: 3,
    title: "We are not Astrologers",
    image: "/assets/introCard/img3.png",
    content: [
      "We do not claim to predict short-term movements of the stock market. No one can reliably and consistently forecast markets over days, weeks or months.",
      "What we do rely on is history, data and experience: over long periods, well-diversified equity markets have tended to rise in value, at a rate higher than inflation. Our philosophy is built around asset allocation and long-term investing, not short-term forecasting.",
    ],
  },
];

export default function WhoWeAre() {
  const router = useRouter();

  const handleBackToHome = () => {
    if (typeof window === "undefined") return;
    const referrer = document.referrer;
    const currentOrigin = window.location.origin;
    const cameFromHome =
      referrer.startsWith(currentOrigin) && referrer.includes("/home");

    if (cameFromHome) {
      window.history.back();
    } else {
      router.push("/home#intro");
    }
  };

  return (
    <section className="bg-[#111B22] py-16 md:py-32 overflow-hidden relative font-sans">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#324CEA]/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* --- 1. HEADER --- */}
        <div className="mb-16 md:mb-28 flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 border-b border-white/10 pb-8 md:pb-10">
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
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-none md:leading-[0.9] tracking-tighter">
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

        {/* --- 2. ROWS LAYOUT --- */}
        <div className="space-y-20 md:space-y-32">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="flex flex-col lg:flex-row gap-10 md:gap-16 lg:items-center"
            >
              {/* IMAGE COLUMN (Left) */}
              <div className="w-full lg:w-5/12 flex-shrink-0">
                <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square max-h-[400px] flex items-center justify-center bg-white/5 border border-white/5 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 overflow-hidden group hover:border-[#324CEA]/30 transition-all duration-500">
                  {/* Internal Glow */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#111B22]/80 z-0" />

                  {/* Decorative Circle */}
                  <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#324CEA]/10 rounded-full blur-2xl pointer-events-none" />

                  <motion.img
                    src={item.image}
                    alt={item.title}
                    className="relative z-10 w-full h-full object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                  />
                </div>
              </div>

              {/* TEXT COLUMN (Right) */}
              <div className="w-full lg:w-7/12">
                <div className="flex items-center gap-4 mb-6 md:mb-8">
                  <span className="text-[#324CEA] font-bold text-6xl md:text-8xl leading-none opacity-20 select-none">
                    0{item.id}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                    {item.title}
                  </h2>
                </div>

                <div className="space-y-6 md:space-y-8 pl-2 md:pl-4 border-l-2 border-white/10">
                  {item.content.map((paragraph, i) => (
                    // UPDATED: Added text-justify class here
                    <p
                      key={i}
                      className="text-gray-300 text-lg md:text-xl leading-relaxed font-light "
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- BOTTOM CTA --- */}
        <div className="mt-20 md:mt-32 flex justify-center">
          <button
            onClick={handleBackToHome}
            className="group relative px-10 py-4 bg-transparent border border-[#324CEA] text-white rounded-full font-bold transition-all shadow-[0_0_20px_rgba(50,76,234,0.1)] hover:shadow-[0_0_40px_rgba(50,76,234,0.6)] hover:-translate-y-1 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
            <span className="relative z-10 flex items-center gap-2 text-lg">
              Back to Home
              <ArrowRight className="w-5 h-5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
