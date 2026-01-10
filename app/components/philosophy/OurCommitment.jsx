"use client";
import React from "react";
import { motion } from "framer-motion";
import { Target, BookOpen } from "lucide-react";

export default function OurCommitment() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Agenda Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-6 h-6 text-violet-600" />
              <h2 className="text-2xl font-bold text-slate-900">
                Our Single Agenda
              </h2>
            </div>
            <p className="text-slate-600">
              Our overarching objective is to help our investors:
            </p>
            <ul className="space-y-3">
              {[
                "Reduce and, where appropriate, gradually eliminate unhealthy debt.",
                "Moderate risk and volatility in portfolios to livable levels.",
                "Work towards a more secure, less stressful financial life.",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-500 pt-4 border-t border-slate-100">
              We cannot guarantee a stress-free life, but we provide a clear,
              disciplined framework to move in that direction.
            </p>
          </motion.div>

          {/* Research Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <BookOpen className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-slate-900">
                Research & Influences
              </h2>
            </div>
            <p className="text-slate-600">Our approach draws upon:</p>
            <ul className="space-y-3">
              {[
                "Long-term data on equity and debt markets in India and globally.",
                "Behavioural finance – the study of how real people act with money.",
                "Simple, time-tested ideas from respected investors and thinkers.",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-slate-900 font-medium pt-4 border-t border-slate-100">
              We prefer clear thinking and sound principles over complicated
              forecasts and fashionable products.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
