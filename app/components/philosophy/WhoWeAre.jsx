"use client";
import React from "react";
import { motion } from "framer-motion";
import { Dices, Wand2, Sparkles } from "lucide-react"; // Install lucide-react if needed

const Card = ({ icon: Icon, title, children, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:border-violet-100 transition-all duration-300"
  >
    <div className="w-12 h-12 bg-violet-50 rounded-full flex items-center justify-center mb-6 text-violet-600">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-slate-800 mb-4">{title}</h3>
    <div className="text-slate-600 leading-relaxed space-y-4 text-sm md:text-base">
      {children}
    </div>
  </motion.div>
);

export default function WhoWeAre() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-6"
          >
            Who We Are <span className="text-violet-600">&</span> Who We Are Not
          </motion.h2>
          <p className="text-slate-600 text-lg">
            We are very clear about our role, and equally clear about what we
            will not do with your hard-earned money.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Casino Card */}
          <Card icon={Dices} title="We are not a Casino" delay={0.1}>
            <p>
              We do not “play” with your money. We do not treat investing as
              entertainment, nor do we take speculative bets that depend purely
              on luck.
            </p>
            <p>
              Speculation may be exciting, but it is an expensive and dangerous
              way to handle life savings. We focus on sensible, evidence-based
              investing.
            </p>
          </Card>

          {/* Magician Card */}
          <Card icon={Wand2} title="We are not Magicians" delay={0.2}>
            <p>
              We cannot make anyone rich overnight. There are no shortcuts,
              secret formulas, or guaranteed paths to quick wealth.
            </p>
            <p>
              Our focus is to help you reduce avoidable risk, manage volatility,
              and keep costs low, giving you a better chance of achieving
              sensible long-term returns.
            </p>
          </Card>

          {/* Astrologer Card */}
          <Card icon={Sparkles} title="We are not Astrologers" delay={0.3}>
            <p>
              We do not claim to predict short-term movements of the stock
              market. No one can reliably forecast markets over days or weeks.
            </p>
            <p>
              Instead, we rely on history, data, and experience. Our philosophy
              is built around asset allocation and long-term investing, not
              short-term forecasting.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
