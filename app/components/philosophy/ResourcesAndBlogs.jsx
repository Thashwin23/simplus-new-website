"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

// --- Mock Data with Matched Unsplash Images ---
const resources = [
  {
    id: 1,
    date: { day: "18", month: "NOV", year: "2019" },
    title: "Rental Yields Vs Dividend Yields",
    excerpt:
      "Both growth avenues of investment, real estate and direct equity portfolios generate income in the form of rental yields and dividends respectively...",
    comments: 0,
    // Real Estate / Investment Theme
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop",
    category: "Investment",
  },
  {
    id: 2,
    date: { day: "20", month: "FEB", year: "2019" },
    title: "The gig economy is here. What does it mean for you?",
    excerpt:
      "I'm a baby boomer. In my generation, you bought a home as quickly as you could, for stability,” said Laurie Goodman. And you didn't...",
    comments: 1,
    // Freelancer / Laptop Theme
    image:
      "https://images.unsplash.com/photo-1664575602276-acd073f104c1?q=80&w=1000&auto=format&fit=crop",
    category: "Lifestyle",
  },
  {
    id: 3,
    date: { day: "05", month: "FEB", year: "2019" },
    title: "Why pay for expert advice in the day of easy access?",
    excerpt:
      "When was the last time you consulted a travel agent on your upcoming holiday? Chances are, years ago. Because the need to do so does not exist anymore...",
    comments: 1,
    // Meeting / Consultation Theme
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop",
    category: "Advisory",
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
    <div className="w-full bg-[#F8F9FB] py-24 px-4 md:px-8 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(#324CEA_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none" />
      <div className="absolute top-20 left-[-10%] w-[500px] h-[500px] bg-[#324CEA]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1300px] mx-auto relative z-10">
        {/* --- Header --- */}
        <div className="relative pl-6 md:pl-8 border-l-4 border-[#324CEA] mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
              Latest Insights
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-[#111B22] leading-[0.9] tracking-tighter">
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {resources.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// --- Component: Glossy Blog Card ---
function BlogCard({ post }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -10 }}
      className="group bg-white rounded-[2rem] overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl hover:shadow-[#324CEA]/10 transition-all duration-500 flex flex-col h-full cursor-pointer"
    >
      {/* 1. Image Container */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />

        {/* Date Badge (Floating) */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-2 rounded-xl text-center shadow-lg border border-white/20">
          <span className="block text-xl font-black text-[#111B22] leading-none">
            {post.date.day}
          </span>
          <span className="block text-[10px] font-bold text-[#324CEA] uppercase tracking-wider">
            {post.date.month}
          </span>
          <span className="block text-[10px] font-medium text-gray-400">
            {post.date.year}
          </span>
        </div>

        {/* Category Tag */}
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#111B22]/80 backdrop-blur-md border border-white/10">
          <span className="text-[10px] font-bold text-white uppercase tracking-wider">
            {post.category}
          </span>
        </div>
      </div>

      {/* 2. Content Container */}
      <div className="p-8 flex flex-col flex-grow relative">
        {/* Meta Info */}
        <div className="flex items-center gap-4 text-gray-400 text-xs font-medium mb-4">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#324CEA]" />
            <span>Blog</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageCircle className="w-3 h-3" />
            <span>{post.comments} Comments</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-[#111B22] leading-tight mb-4 group-hover:text-[#324CEA] transition-colors duration-300">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Footer / Read More */}
        <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest group-hover:text-[#111B22] transition-colors">
            Read Article
          </span>
          <div className="w-10 h-10 rounded-full bg-[#F8F9FB] flex items-center justify-center group-hover:bg-[#324CEA] transition-colors duration-300">
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors duration-300 -rotate-45 group-hover:rotate-0 transform transition-transform" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
