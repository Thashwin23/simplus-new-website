"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ProfessionalMissionVision() {
  return (
    <section className="w-full py-24 px-4 md:px-8 bg-white flex flex-col items-center justify-center font-sans relative">
      <div className="max-w-[1274px] mx-auto w-full relative z-10">
        {/* --- 1. HEADER SECTION --- */}
        {/* Layout: Left Title | Right Intro Text */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-16 px-4">
          {/* Left: Vision & Mission Title (Replacing Image 10) */}
          <div className="relative pl-6 border-l-[6px] border-[#5A71FF]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
                Our Foundation
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-black text-[#111B22] leading-[0.9] tracking-tighter">
                Vision & <br /> Mission.
              </h1>
            </motion.div>
          </div>

          {/* Right: Intro Description */}
          {/* CSS Ref: width: 483px; font-weight: 500; size: 22px; */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-[483px]"
          >
            <p className="text-xl md:text-2xl text-gray-500 font-light leading-relaxed">
              We model our company philosophy on this timeless passage from{" "}
              <span className="text-[#111B22] font-medium">
                Benjamin Graham’s{" "}
              </span>{" "}
              <br />{" "}
              <span className="text-[#5A71FF] font-medium">
                ‘The Intelligent Investor’
              </span>
            </p>
          </motion.div>
        </div>

        {/* --- 2. MAIN CONTENT CARD --- */}
        {/* CSS Ref: Frame 1597881089, Shadow, Radius 27px */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-white rounded-[27px] overflow-hidden flex flex-col lg:flex-row"
          style={{
            boxShadow: "0px 1px 39.3px 2px rgba(0, 0, 0, 0.25)", // Exact shadow from CSS
          }}
        >
          {/* LEFT: IMAGE SECTION */}
          {/* CSS Ref: width: 285px; height: 392px; */}
          <div className="relative w-full lg:w-[320px] h-[300px] lg:h-auto shrink-0">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop"
              alt="Benjamin Graham Philosophy"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          </div>

          {/* RIGHT: CONTENT SECTION */}
          <div className="relative p-8 md:p-10 lg:pl-12 lg:pr-16 flex flex-col justify-center flex-grow bg-white">
            {/* MAIN TEXT: Benjamin Graham Quote */}
            {/* CSS Ref: Font Italic, Medium, 14px (adjusted slightly for web readability to 15px), Color Black */}
            <div className="space-y-4 text-gray-700 italic text-base md:text-lg leading-relaxed mb-8">
              <p>
                “The truly professional investment advisers are quite modest in
                their promises and pretensions. For the most part they place
                their clients’ funds in standard interest and dividend-paying
                securities and they rely mainly on normal investment experience
                for their overall results.
              </p>
              <p>
                In the typical case, it is doubtful whether more than 10% of the
                total fund is ever invested in securities other than those of
                leading companies plus government bonds, nor do they make a
                serious effort to take advantage of swings in the general
                market.
              </p>
              <p>
                The leading investment-counsel firms make no claim to be
                brilliant. They do pride themselves on being careful,
                conservative and competent. Their primary aim is to conserve the
                principal value over the years and produce a conservatively
                acceptable rate of income.”
              </p>
            </div>

            {/* BOTTOM BOX: Jason Zweig */}
            {/* CSS Ref: Gradient Background, Border Left 7px #5A71FF */}
            <div
              className="w-full p-6 md:px-[25px] md:py-[20px] border-l-[7px] border-[#5A71FF] flex flex-col justify-center gap-2"
              style={{
                background:
                  "linear-gradient(90deg, rgba(90, 113, 255, 0.13) 0%, rgba(255, 255, 255, 0.13) 100%)",
              }}
            >
              <h3 className="text-[#5A71FF] font-bold text-lg tracking-wider uppercase mb-1">
                Jason Zweig's Commentary:
              </h3>
              <p className="text-black font-medium text-base md:text-lg leading-relaxed">
                “What Graham modestly omits to mention is that good advisers
                keep safety high and returns expectations low, and generally
                deliver results far higher than they or their clients would have
                envisaged.”
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
