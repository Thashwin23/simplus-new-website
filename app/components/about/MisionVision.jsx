"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function ProfessionalMissionVision() {
  return (
    <section className="w-full py-24 px-6 md:px-12 bg-gray-100/80 flex items-center justify-center overflow-hidden font-sans">
      {/* Subtle Background Element for Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50 pointer-events-none"></div>

      <div className="max-w-[1300px] mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="group relative bg-white rounded-[3rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-50"
        >
          <div className="flex flex-col lg:flex-row items-stretch">
            {/* --- IMAGE SECTION (Left - 40% Width) --- */}
            <div className="relative w-full lg:w-2/5 min-h-[400px] lg:min-h-full overflow-hidden">
              <img
                // A more timeless, solid architectural image to match the "conservative" theme
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop"
                alt="Timeless Stability"
                className="absolute inset-0 w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111B22]/20 to-transparent mix-blend-multiply"></div>
            </div>

            {/* --- CONTENT SECTION (Right - 60% Width) --- */}
            <div className="relative w-full lg:w-3/5 p-10 md:p-16 flex flex-col bg-white">
              {/* Header */}
              <div className="mb-10">
                <span className="inline-block py-1.5 px-4 rounded-full bg-[#324CEA]/10 text-[#324CEA] text-xs font-bold uppercase tracking-widest mb-4">
                  Our Foundation
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#111B22] tracking-tight leading-tight mb-3">
                  Guiding Philosophy
                </h2>
                <p className="text-gray-500 font-medium text-lg">
                  We attempt to model our company on the following passage from
                  Benjamin Graham’s ‘The Intelligent Investor’:
                </p>
              </div>

              {/* Main Quote Block with decorative elements */}
              <div className="relative space-y-8">
                <Quote className="absolute -top-4 -left-2 w-16 h-16 text-[#324CEA]/5 pointer-events-none transform -scale-x-100" />

                <div className="relative pl-8 border-l-[3px] border-[#324CEA]/30 space-y-6">
                  <p className="text-[#111B22]/90 text-lg leading-relaxed">
                    “The truly professional investment advisers are quite modest
                    in their promises and pretensions. For the most part they
                    place their clients’ funds in standard interest and
                    dividend-paying securities and they rely mainly on normal
                    investment experience for their overall results.
                  </p>

                  <p className="text-[#111B22]/90 text-lg leading-relaxed">
                    In the typical case, it is doubtful whether more than 10% of
                    the total fund is ever invested in securities other than
                    those of leading companies plus government bonds, nor do
                    they make a serious effort to take advantage of swings in
                    the general market.
                  </p>

                  <p className="text-[#111B22]/90 text-lg leading-relaxed">
                    The leading investment-counsel firms make no claim to be
                    brilliant. They do pride themselves on being{" "}
                    <span className="text-[#324CEA] font-bold">
                      careful, conservative and competent
                    </span>
                    . Their primary aim is to conserve the principal value over
                    the years and produce a conservatively acceptable rate of
                    income. Any accomplishment beyond that they regard in the
                    nature of extra service rendered. Perhaps their chief value
                    to their clients, lies in shielding them from costly
                    mistakes.”
                  </p>
                </div>
              </div>

              {/* Zweig Commentary - High Contrast Box */}
              <div className="mt-14 relative">
                <div className="bg-[#324CEA] rounded-2xl p-8 md:p-10 shadow-xl shadow-[#324CEA]/20 relative overflow-hidden group/box">
                  {/* Subtle pattern overlay for the blue box */}
                  <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNGRkZGRkYiLz48L3N2Zz4=')] pattern-bg group-hover/box:scale-110 transition-transform duration-700"></div>

                  <span className="relative z-10 inline-block text-white/80 text-xs font-bold uppercase tracking-widest mb-3">
                    Jason Zweig's Commentary
                  </span>
                  <p className="relative z-10 text-white text-xl font-medium leading-relaxed italic">
                    “What Graham modestly omits to mention is that good advisers
                    keep safety high and returns expectations low, and generally
                    deliver results far higher than they or their clients would
                    have envisaged.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
