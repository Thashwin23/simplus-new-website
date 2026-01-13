"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, PhoneOff, TrendingUp, Ban } from "lucide-react";

// --- ANIMATION VARIANTS ---

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Hover effect for the cards (Dark Theme adjusted)
const cardHoverVariants = {
  rest: {
    y: 0,
    borderColor: "rgba(255,255,255,0.05)",
    backgroundColor: "rgba(255,255,255,0.03)",
  },
  hover: {
    y: -5,
    borderColor: "rgba(50,76,234,0.5)", // Blue border on hover
    backgroundColor: "rgba(50,76,234,0.05)", // Slight blue tint
    boxShadow: "0 20px 40px -10px rgba(0,0,0,0.5)",
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

export default function CustomerSatisfactionPolicy() {
  const policyPillars = [
    {
      icon: <PhoneOff className="w-6 h-6 text-[#324CEA]" />,
      title: "No Sales Team",
      desc: "We do not solicit business. No pesky calls, no begging for business.",
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-[#324CEA]" />,
      title: "No Speculation",
      desc: "We strictly avoid day trading, margin trading, derivatives, and commodities.",
    },
    {
      icon: <Ban className="w-6 h-6 text-[#324CEA]" />,
      title: "No Hidden Agendas",
      desc: "No churning, no IPOs, no NFOs, and no flat transaction fees.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#00CE67]" />, // Green for trust
      title: "Client First",
      desc: "For us, the interest of the client comes first and last.",
    },
  ];

  return (
    // Reduced padding for mobile: py-16 px-6 -> md:py-24
    <section className="w-full py-16 md:py-24 px-6 md:px-12 bg-[#111B22] relative overflow-hidden font-sans">
      {/* --- Background Ambience --- */}
      <div className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#324CEA]/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#00CE67]/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />

      <div className="max-w-[1300px] mx-auto relative z-10">
        {/* --- SECTION HEADER (LEFT BORDER STYLE) --- */}
        <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA] mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* UPDATED: Increased from text-[10px] to text-sm (14px) */}
            <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-sm uppercase mb-3 md:mb-4">
              Our Ethos
            </span>
            {/* UPDATED: text-4xl on mobile -> text-7xl on desktop */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1] md:leading-[0.9] tracking-tighter">
              Customer <br /> Satisfaction.
            </h1>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-20 items-start">
          {/* --- LEFT COLUMN: THE MANIFESTO --- */}
          <motion.div
            className="lg:col-span-7 prose prose-lg max-w-none text-gray-400 font-normal leading-relaxed space-y-6 md:space-y-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Checked: text-base (16px) on mobile -> Safe */}
            <motion.p variants={itemVariants} className="text-base md:text-lg">
              <strong className="text-white font-bold text-lg md:text-xl block mb-2">
                We have no sales team.
              </strong>
              We have never had one. We will never have one. We do not solicit
              business. There never have been and never will be pesky calls from
              our office to anyone, much less unknown individuals, begging for
              business.
            </motion.p>

            <motion.p variants={itemVariants} className="text-base md:text-lg">
              We get references from our existing clients. We will not hesitate
              to terminate a business relationship with a client if the need
              arises.
            </motion.p>

            {/* Highlighted Quote Box (Dark Glass) */}
            <motion.div
              variants={itemVariants}
              className="bg-white/5 backdrop-blur-sm p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-white/10 relative overflow-hidden group hover:border-[#324CEA]/30 transition-colors duration-500"
            >
              {/* Quote Icon Background */}
              <div className="absolute top-2 right-4 md:top-4 md:right-6 text-7xl md:text-9xl font-serif text-white/5 pointer-events-none select-none">
                "
              </div>

              {/* Checked: text-base (16px) on mobile -> Safe */}
              <p className="italic text-gray-200 font-medium m-0 relative z-10 text-base md:text-lg leading-relaxed">
                We do not do day trading, margin trading, derivatives and
                commodities. We do not entertain speculators. We have never done
                mutual fund New Fund Offers (NFO) even when the mutual fund NFO
                racket was at its height.
              </p>
            </motion.div>

            <motion.p variants={itemVariants} className="text-base md:text-lg">
              We do not do equity Initial Public Offers (IPO) too. We do not
              churn mutual fund and equity portfolios. We do not charge for
              guidance. We welcomed the abolition of mutual fund entry loads. We
              do not collect flat mutual fund transaction fees.
            </motion.p>

            {/* The Closing Question & Answer */}
            <motion.div
              variants={itemVariants}
              className="pt-6 md:pt-8 border-t border-white/10"
            >
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4">
                Can a firm like ours exist without customer satisfaction?
              </h3>
              {/* Checked: text-base (16px) on mobile -> Safe */}
              <p className="text-base md:text-lg text-gray-400">
                Our service standards are very simple and have been consistent
                in the past. For us,{" "}
                <span className="text-[#324CEA] font-bold bg-[#324CEA]/10 px-3 py-1 rounded inline-block mt-2 md:mt-0">
                  the interest of the client comes first and last.
                </span>
              </p>
            </motion.div>
          </motion.div>

          {/* --- RIGHT COLUMN: PILLAR CARDS (STICKY) --- */}
          <div className="lg:col-span-5">
            <motion.div
              className="grid grid-cols-1 gap-4 md:gap-5 sticky top-24"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {policyPillars.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                >
                  <motion.div
                    variants={cardHoverVariants}
                    className="p-5 md:p-6 rounded-2xl border flex items-start gap-4 md:gap-5 cursor-default backdrop-blur-md"
                  >
                    {/* Icon Container with animation */}
                    <motion.div
                      className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white/10 rounded-xl shrink-0 border border-white/5"
                      variants={{
                        rest: { rotate: 0, scale: 1 },
                        hover: {
                          rotate: [0, -10, 10, 0],
                          scale: 1.1,
                          backgroundColor: "rgba(255,255,255,0.2)",
                          transition: { duration: 0.4 },
                        },
                      }}
                    >
                      {item.icon}
                    </motion.div>

                    <div>
                      {/* Checked: text-base (16px) on mobile -> Safe */}
                      <h4 className="text-base md:text-lg font-bold text-white mb-1">
                        {item.title}
                      </h4>
                      {/* UPDATED: text-sm (14px) - Minimum size */}
                      <p className="text-sm text-gray-400 leading-relaxed font-medium">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
