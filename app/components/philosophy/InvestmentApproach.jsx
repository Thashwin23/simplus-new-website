"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  ShieldCheck,
  Quote,
  ArrowRight,
  Minimize2,
} from "lucide-react";

export default function InvestmentApproach() {
  const router = useRouter();

  // Smart Back Function
  const handleBackToHome = () => {
    if (typeof window === "undefined") return;
    const referrer = document.referrer;
    const currentOrigin = window.location.origin;
    const cameFromHome =
      referrer.startsWith(currentOrigin) && referrer.includes("/home");

    if (cameFromHome) {
      window.history.back();
    } else {
      router.push("/home#how-we-do");
    }
  };

  return (
    <section
      id="investment-approach"
      className="bg-[#111B22] py-16 md:py-32 relative overflow-hidden font-sans"
    >
      {/* --- Background Ambient Glow --- */}
      <div className="absolute top-20 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#324CEA]/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#00CE67]/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* --- HEADER --- */}
        <div className="mb-16 md:mb-24 border-b border-white/10 pb-8 md:pb-10">
          <div className="pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-sm md:text-xs uppercase mb-3 md:mb-4">
                Our Philosophy
              </span>
              {/* UPDATED FONT SIZE TO MATCH REFERENCE */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1] md:leading-[0.9] tracking-tighter">
                Investment <br /> Approach.
              </h1>
            </motion.div>
          </div>
        </div>

        <div className="space-y-16 md:space-y-24">
          {/* --- SECTION 1: SUITABILITY --- */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start lg:items-center">
            {/* Left Content */}
            <div className="lg:col-span-5">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#324CEA]/20 text-[#324CEA] border border-[#324CEA]/30 text-xs md:text-sm">
                  01
                </span>
                Suitability
              </h3>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6">
                Who we are right for. Our approach is suitable if:
              </p>

              {/* Note Box */}
              <div className="p-5 md:p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <p className="text-base text-gray-400 italic font-medium leading-relaxed">
                  "You may choose to invest only that portion of your life
                  savings with us for which you wish to keep risk moderate and
                  focus on long-term financial security. All investments we
                  distribute are subject to market risk, and capital loss is
                  possible."
                </p>
              </div>
            </div>

            {/* Right Checklist */}
            <div className="lg:col-span-7 space-y-4 md:space-y-5">
              {[
                "You place a higher priority on prudence and capital protection than on chasing the highest possible returns.",
                "You are comfortable with reasonable, long-term, market-linked returns rather than promises of fast or guaranteed gains.",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex items-start gap-4 md:gap-6 p-6 md:p-8 rounded-2xl bg-[#1A2630] border border-white/5 hover:border-[#324CEA]/50 hover:bg-[#324CEA]/10 transition-all duration-300 cursor-default"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform mt-1">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-emerald-500" />
                  </div>
                  <span className="text-gray-300 font-medium text-base md:text-lg group-hover:text-white transition-colors leading-relaxed">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* --- SECTION 2: RISK --- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-1"
          >
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="grid grid-cols-1 md:grid-cols-2 bg-[#111B22]/80 backdrop-blur-xl rounded-[1.9rem] md:rounded-[2.4rem] overflow-hidden">
              <div className="p-6 md:p-12 border-b md:border-b-0 md:border-r border-white/10">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6 flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-amber-500/20 text-amber-500 border border-amber-500/30 text-xs md:text-sm">
                    02
                  </span>
                  Risk Management
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed text-base md:text-lg">
                  We take risk very seriously. Risk that cannot be reasonably
                  understood, quantified or managed{" "}
                  <span className="text-white font-semibold">
                    should be avoided
                  </span>
                  , because it depends mainly on chance – which is under
                  nobody’s control.
                </p>
                <div className="flex items-start gap-3 md:gap-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-base text-amber-200/80 font-medium leading-relaxed">
                    In practice, this does not mean that losses are impossible.
                    All market-linked investments can experience periods of
                    loss. What it does mean is that we are strongly focused on
                    avoiding unnecessary or uncompensated risk.
                  </p>
                </div>
              </div>

              <div className="relative p-8 md:p-12 flex flex-col justify-center bg-white/5">
                <Quote className="absolute top-6 right-6 md:top-8 md:right-8 text-white/5 w-16 h-16 md:w-24 md:h-24 rotate-180" />
                <div className="relative z-10">
                  <p className="text-gray-400 text-sm md:text-base mb-8 font-medium leading-relaxed">
                    We draw inspiration from the well-known advice often
                    attributed to Warren E. Buffett:
                  </p>
                  <ul className="space-y-6">
                    <li className="flex gap-4 items-start">
                      <span className="text-[#324CEA] font-sans text-lg md:text-xl font-bold mt-1">
                        1.
                      </span>
                      <p className="text-xl md:text-3xl font-serif italic text-white leading-tight">
                        "Never lose your capital."
                      </p>
                    </li>
                    <li className="flex gap-4 items-start">
                      <span className="text-[#324CEA] font-sans text-lg md:text-xl font-bold mt-1">
                        2.
                      </span>
                      <p className="text-xl md:text-3xl font-serif italic text-white leading-tight">
                        "Never forget rule number one."
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* --- SECTION 3: RETURN --- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-1"
          >
            {/* Top Border Gradient */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="grid grid-cols-1 lg:grid-cols-2 bg-[#111B22]/80 backdrop-blur-xl rounded-[1.9rem] md:rounded-[2.4rem] overflow-hidden">
              {/* Left Side: Content */}
              <div className="p-6 md:p-12 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6 flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 text-xs md:text-sm">
                    03
                  </span>
                  Return Objectives
                </h3>
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our objective is to help you pursue sensible, long-term
                  returns aligned with your investment horizon and goals.
                </p>

                <div className="p-5 md:p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
                  <p className="text-base text-gray-300 font-medium leading-relaxed">
                    "We do not promise the “highest” return. We aim instead for{" "}
                    <span className="text-emerald-400 font-bold border-b border-emerald-500/30">
                      appropriate returns
                    </span>
                    , achieved through discipline and patience, not prediction
                    and speculation."
                  </p>
                </div>
              </div>

              {/* Right Side: Feature Stack */}
              <div className="p-6 md:p-12 bg-white/5 flex flex-col justify-center gap-4">
                {[
                  {
                    title: "Minimise Risk",
                    desc: "Minimise avoidable risk.",
                    icon: ShieldCheck,
                    color: "text-blue-400",
                    bg: "bg-blue-400/10",
                    border: "border-blue-400/20",
                  },
                  {
                    title: "Reduce Volatility",
                    desc: "Reduce unnecessary volatility.",
                    icon: TrendingUp,
                    color: "text-purple-400",
                    bg: "bg-purple-400/10",
                    border: "border-purple-400/20",
                  },
                  {
                    title: "Keep Costs Low",
                    desc: "Keep costs as low as reasonably possible.",
                    icon: Minimize2,
                    color: "text-emerald-400",
                    bg: "bg-emerald-400/10",
                    border: "border-emerald-400/20",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-4 p-4 rounded-xl bg-[#1A2630]/50 border ${item.border} hover:bg-[#1A2630] transition-colors`}
                  >
                    <div
                      className={`w-10 h-10 md:w-12 md:h-12 rounded-full ${item.bg} ${item.color} flex items-center justify-center shrink-0`}
                    >
                      <item.icon className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <h4 className="text-base md:text-lg font-bold text-white">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* --- BOTTOM CTA (Back to Home) --- */}
        <div className="mt-20 md:mt-28 flex justify-center">
          <button
            onClick={handleBackToHome}
            className="group relative px-8 py-3 md:px-10 md:py-4 bg-transparent border border-[#324CEA] text-white rounded-full font-bold transition-all shadow-[0_0_20px_rgba(50,76,234,0.1)] hover:shadow-[0_0_40px_rgba(50,76,234,0.6)] hover:-translate-y-1 overflow-hidden text-sm md:text-base cursor-pointer"
          >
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
