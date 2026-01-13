"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Share2, Bookmark, Clock } from "lucide-react";

// --- MOCK DATA ---
const allResources = [
  {
    id: 1,
    date: { day: "24", month: "OCT", year: "2024" },
    title: "Green Infrastructure in Emerging Markets",
    subtitle: "Why 2025 marks a pivotal shift for institutional capital.",
    category: "EMERGING MARKETS",
    author: "Elena Rostova",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1920&auto=format&fit=crop",
    content: (
      <>
        <p className="mb-6 text-lg leading-relaxed text-gray-600 first-letter:text-5xl first-letter:font-bold first-letter:text-[#111B22] first-letter:mr-3 first-letter:float-left">
          The global energy transition is no longer just a policy goal; it is
          becoming one of the most significant capital allocation shifts of the
          21st century. While developed markets have seen the bulk of early
          investment, the risk-reward profile is rapidly shifting toward
          emerging economies, particularly in Southeast Asia.
        </p>
        <h3 className="text-2xl font-bold text-[#111B22] mt-10 mb-4">
          The Capital Efficiency of Late Adopters
        </h3>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          In this analysis, we explore why smart money is moving long on
          infrastructure projects that bridge the gap between rapid urbanization
          and decarbonization targets. Contrary to the 'first-mover advantage'
          often cited in tech, infrastructure investing benefits from late-mover
          efficiency.
        </p>
        <blockquote className="border-l-4 border-[#324CEA] pl-6 py-4 my-8 italic text-xl text-gray-700 bg-gray-50 rounded-r-lg">
          "The most asymmetric opportunities today aren't in AI chips, but in
          the copper and grids required to power them."
        </blockquote>
      </>
    ),
  },
];

export default function ResourceDetailPage({ params }) {
  // Safe mock ID retrieval
  const id = params?.id;
  const post = allResources.find((p) => p.id == id) || allResources[0];

  return (
    <div className="bg-[#F0F2F5] min-h-screen pb-20 pt-18">
      {/* === 1. HERO SECTION === */}
      <div className="relative w-full h-[60vh] min-h-[500px]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111B22] via-[#111B22]/50 to-transparent" />

        {/* Navigation & Title */}
        <div className="absolute inset-0 max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col justify-between py-12">
          {/* Back Button */}
          <div>
            <Link
              href="/philosophy?section=resources"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all font-medium text-sm border border-white/20"
            >
              <ChevronLeft size={16} /> Back to Insights
            </Link>
          </div>

          {/* Title Area */}
          <div className="max-w-4xl">
            <span className="inline-block px-3 py-1 bg-[#324CEA] rounded-lg text-xs font-bold text-white uppercase tracking-widest mb-6">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
              {post.title}
            </h1>
            <p className="text-gray-200 text-lg md:text-2xl font-light max-w-2xl leading-relaxed">
              {post.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* === 2. CONTENT & SIDEBAR GRID === */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 -mt-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT COLUMN: Main Article */}
          <div className="flex-1 bg-white rounded-t-3xl md:rounded-[2.5rem] p-8 md:p-12 shadow-xl">
            {/* Meta Header */}
            <div className="flex flex-wrap items-center justify-between border-b border-gray-100 pb-8 mb-10 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden relative">
                  <Image
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
                    fill
                    alt="Author"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-[#111B22] font-bold text-sm">
                    {post.author}
                  </h4>
                  <div className="flex items-center gap-2 text-gray-500 text-xs mt-1">
                    <span>
                      {post.date.month} {post.date.day}, {post.date.year}
                    </span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 text-gray-500 transition-colors">
                  <Bookmark size={18} />
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 text-gray-500 transition-colors">
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {/* Article Body */}
            <div className="prose prose-lg max-w-none text-gray-600">
              {post.content}
            </div>
          </div>

          {/* RIGHT COLUMN: Sidebar (Related) */}
          <div className="w-full lg:w-[400px] flex flex-col gap-6 pt-12 lg:pt-0">
            {/* Related Posts Container - Expanded Size */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 h-full">
              <h3 className="text-[#111B22] font-bold text-base uppercase tracking-widest mb-8 pb-4 border-b border-gray-100">
                Related Analysis
              </h3>

              <div className="flex flex-col gap-8">
                {/* Mock Related Item 1 */}
                <div className="group cursor-pointer flex flex-col sm:flex-row gap-5 items-start">
                  {/* Larger Image Container (32x24) */}
                  <div className="w-full sm:w-32 h-24 rounded-xl overflow-hidden relative flex-shrink-0">
                    <Image
                      src="https://images.unsplash.com/photo-1555664424-778a1e5e1b48?q=80&w=400"
                      fill
                      alt="thumb"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-[#324CEA] bg-[#324CEA]/10 px-2 py-0.5 rounded-md mb-2 inline-block">
                      TECH
                    </span>
                    <h4 className="text-[#111B22] font-bold leading-tight text-base mb-2 group-hover:text-[#324CEA] transition-colors">
                      Semiconductor Supercycle: Top In?
                    </h4>
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <Clock size={12} /> 5 min read
                    </div>
                  </div>
                </div>

                {/* Mock Related Item 2 */}
                <div className="group cursor-pointer flex flex-col sm:flex-row gap-5 items-start">
                  {/* Larger Image Container (32x24) */}
                  <div className="w-full sm:w-32 h-24 rounded-xl overflow-hidden relative flex-shrink-0">
                    <Image
                      // Swapped to a working URL
                      src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=400"
                      fill
                      alt="thumb"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-[#324CEA] bg-[#324CEA]/10 px-2 py-0.5 rounded-md mb-2 inline-block">
                      BONDS
                    </span>
                    <h4 className="text-[#111B22] font-bold leading-tight text-base mb-2 group-hover:text-[#324CEA] transition-colors">
                      High-Yield Strategic Allocation
                    </h4>
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <Clock size={12} /> 6 min read
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
