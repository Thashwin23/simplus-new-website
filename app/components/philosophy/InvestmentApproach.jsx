"use client";
import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, TrendingUp } from "lucide-react";

export default function InvestmentApproach() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6 space-y-20">
        {/* Suitability Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">
                1
              </span>
              Suitability
            </h3>
            <p className="text-slate-600 mb-4">
              Our approach is specifically designed for investors who:
            </p>
            <ul className="space-y-4">
              {[
                "Prioritize prudence and capital protection over chasing the highest returns.",
                "Prefer reasonable, long-term returns over promises of fast gains.",
                "Want to build long-term financial security with moderate risk.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <p className="text-sm text-slate-500 italic">
              Note: All investments we distribute are subject to market risk,
              and capital loss is possible. We encourage investing only the
              portion of savings intended for long-term growth.
            </p>
          </div>
        </div>

        {/* Risk Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-2 h-full bg-violet-500" />
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-sm">
                2
              </span>
              Risk: How we think about it
            </h3>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  We take risk very seriously. We focus on avoiding unnecessary
                  or uncompensated risk. If a risk cannot be reasonably
                  understood, quantified, or managed, it should be avoided.
                </p>
                <div className="flex items-start gap-3 text-amber-600 bg-amber-50 p-4 rounded-lg">
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="text-sm font-medium">
                    In practice, this does not mean losses are impossible. All
                    market-linked investments can experience periods of loss.
                  </p>
                </div>
              </div>

              {/* Buffett Quote */}
              <div className="bg-slate-50 p-8 rounded-xl flex flex-col justify-center border-l-4 border-slate-300">
                <p className="text-lg font-serif italic text-slate-700 mb-4">
                  "Never lose your capital. <br />
                  Never forget rule number one."
                </p>
                <p className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  — Warren E. Buffett
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Return Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm">
              3
            </span>
            Return: What we aim for
          </h3>
          <div className="bg-emerald-50/50 p-8 rounded-2xl border border-emerald-100">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Minimize Risk",
                  desc: "Focus on avoiding avoidable risk first.",
                },
                {
                  title: "Reduce Volatility",
                  desc: "Smoother journeys help you stay invested longer.",
                },
                {
                  title: "Low Costs",
                  desc: "Keeping costs low helps pursue better net returns.",
                },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <TrendingUp className="w-8 h-8 text-emerald-600 mx-auto mb-3 opacity-50" />
                  <h4 className="font-bold text-slate-900">{item.title}</h4>
                  <p className="text-sm text-slate-600 mt-2">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-slate-600 mt-8 pt-6 border-t border-emerald-200">
              We do not promise the “highest” return. We aim for{" "}
              <strong>appropriate returns</strong>, achieved through discipline
              and patience.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
