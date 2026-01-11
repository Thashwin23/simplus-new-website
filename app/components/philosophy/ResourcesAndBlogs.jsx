"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

// --- Mock Data ---
const resources = [
  {
    id: 1,
    date: { day: "18", month: "NOV", year: "2019" },
    title: "Rental Yields Vs Dividend Yields",
    excerpt:
      "Both growth avenues of investment, real estate and direct equity portfolios generate income in the form of rental yields and dividends respectively...",
    comments: 0,
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    date: { day: "20", month: "FEB", year: "2019" },
    title: "The gig economy is here. What does it mean for you?",
    excerpt:
      "I'm a baby boomer. In my generation, you bought a home as quickly as you could, for stability,” said Laurie Goodman. And you didn't...",
    comments: 1,
    image:
      "https://images.unsplash.com/photo-1664575602276-acd073f104c1?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    date: { day: "05", month: "FEB", year: "2019" },
    title: "Why pay for expert advice in the day of easy access?",
    excerpt:
      "When was the last time you consulted a travel agent on your upcoming holiday? Chances are, years ago. Because the need to do so does not exist anymore...",
    comments: 1,
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop",
  },
];

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 50, damping: 20 },
  },
};

export default function ResourcesAndBlogs() {
  return (
    // DARK THEME BACKGROUND
    // Updated Padding: py-16 on mobile, py-24 on desktop
    <div className="w-full bg-[#111B22] py-16 md:py-24 px-6 md:px-8 relative overflow-hidden font-sans">
      {/* Background Decor: Subtle Mesh */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:32px_32px] opacity-50 pointer-events-none" />

      {/* Ambient Glow */}
      <div className="absolute top-[-10%] right-[-5%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#324CEA]/10 rounded-full blur-[100px] md:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#00CE67]/5 rounded-full blur-[80px] md:blur-[100px] pointer-events-none" />

      <div className="max-w-[1300px] mx-auto relative z-10">
        {/* --- Header --- */}
        <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA] mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-[10px] md:text-xs uppercase mb-3 md:mb-4">
              Latest Insights
            </span>
            {/* UPDATED: text-4xl mobile -> text-7xl desktop */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1] md:leading-[0.9] tracking-tighter">
              Resources & <br /> Blogs.
            </h1>
          </motion.div>
        </div>

        {/* --- Grid Layout --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {resources.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// --- Component: Glossy Dark Blog Card ---
function BlogCard({ post }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -10 }}
      // GLOSSY CARD STYLING:
      className="group relative bg-white/5 backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-white/10 flex flex-col h-full cursor-pointer hover:border-[#324CEA]/50 hover:shadow-[0_20px_50px_-12px_rgba(50,76,234,0.15)] transition-all duration-500"
    >
      {/* 1. Image Container */}
      <div className="relative h-56 md:h-64 w-full overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />

        {/* Overlay: Gradient to seamless blend image into dark body */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111B22] via-[#111B22]/60 to-transparent" />

        {/* Date Badge (Glassy) */}
        <div className="absolute top-4 left-4 md:top-5 md:left-5 bg-black/40 backdrop-blur-md px-3 py-2 md:px-4 md:py-3 rounded-2xl border border-white/10 shadow-lg group-hover:bg-[#324CEA] group-hover:border-[#324CEA] transition-colors duration-300">
          <span className="block text-xl md:text-2xl font-black text-white leading-none mb-1">
            {post.date.day}
          </span>
          <span className="block text-[10px] font-bold text-gray-300 uppercase tracking-widest group-hover:text-white/90">
            {post.date.month}
          </span>
        </div>
      </div>

      {/* 2. Content Container */}
      {/* Updated Padding: p-6 mobile, p-8 desktop */}
      <div className="p-6 md:p-8 pt-2 flex flex-col flex-grow relative z-10">
        {/* Top Glow Line */}
        <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Meta Info */}
        <div className="flex items-center gap-4 text-gray-400 text-[10px] md:text-xs font-medium mb-4 md:mb-5">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#324CEA] shadow-[0_0_8px_#324CEA]" />
            <span className="tracking-wide">Blog</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5 text-gray-500" />
            <span className="tracking-wide">{post.comments} Comments</span>
          </div>
        </div>

        {/* Title: text-xl mobile -> text-2xl desktop */}
        <h3 className="text-xl md:text-2xl font-bold text-white leading-tight mb-3 md:mb-4 group-hover:text-[#324CEA] transition-colors duration-300">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-400 text-sm leading-relaxed mb-6 md:mb-8 line-clamp-3 font-light">
          {post.excerpt}
        </p>

        {/* Footer / Read More */}
        <div className="mt-auto pt-5 md:pt-6 border-t border-white/5 flex items-center justify-between">
          <span className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest group-hover:text-white transition-colors duration-300">
            Read Article
          </span>

          {/* Animated Button */}
          <div className="relative w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center overflow-hidden group-hover:border-[#324CEA] transition-all duration-300">
            {/* Hover Fill Background */}
            <div className="absolute inset-0 bg-[#324CEA] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />

            <ArrowRight className="relative z-10 w-3 h-3 md:w-4 md:h-4 text-gray-400 group-hover:text-white transition-colors duration-300 -rotate-45 group-hover:rotate-0 transform transition-transform" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
