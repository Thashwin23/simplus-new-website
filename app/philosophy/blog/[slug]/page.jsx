import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Clock, Mail, ArrowRight } from "lucide-react";
import { client, urlFor } from "@/app/lib/sanity";
import { PortableText } from "@portabletext/react";
// 1. IMPORT DM SANS
import { DM_Sans } from "next/font/google";

// 2. CONFIGURE THE FONT
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"], // Load necessary weights
  variable: "--font-dm-sans",
});

// Date Formatter
const formatDate = (dateString) => {
  if (!dateString) return { day: "", month: "", year: "" };
  const date = new Date(dateString);
  return {
    day: date.getDate().toString(),
    month: date.toLocaleString("default", { month: "short" }).toUpperCase(),
    year: date.getFullYear().toString(),
  };
};

// --- Custom Components for Rich Text ---
const myPortableTextComponents = {
  block: {
    h3: ({ children }) => (
      <h3 className="text-2xl font-bold text-[#111B22] mb-4 mt-8">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-xl font-bold text-[#111B22] mt-8 mb-3">{children}</h4>
    ),
    normal: ({ children }) => (
      <p className="mb-6 text-lg leading-relaxed text-gray-600">{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-[#324CEA] pl-6 py-4 my-8 italic text-xl text-gray-700 bg-gray-50 rounded-r-lg">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-[#111B22]">{children}</strong>
    ),
  },
};

export default async function BlogPage({ params }) {
  const { slug } = await params;

  // Sanity Query
  const query = `
    {
      "post": *[_type == "post" && slug.current == $slug][0] {
        title, subtitle, author, readTime, publishedAt, mainImage, category, body
      },
      "related": *[_type == "post" && slug.current != $slug] | order(publishedAt desc) [0...3] {
         title, category, readTime, "slug": slug.current, mainImage
      }
    }
  `;

  const data = await client.fetch(query, { slug });

  if (!data?.post) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center text-xl ${dmSans.className}`}
      >
        Post not found.
      </div>
    );
  }

  const { post, related } = data;
  const dateObj = formatDate(post.publishedAt);

  return (
    // 3. APPLY FONT CLASS TO MAIN WRAPPER
    <div
      className={`bg-[#F0F2F5] min-h-screen pb-20 pt-18 ${dmSans.className}`}
    >
      {/* === 1. HERO SECTION === */}
      <div className="relative w-full h-[60vh] min-h-[500px]">
        {post.mainImage && (
          <Image
            src={urlFor(post.mainImage).width(1200).url()}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111B22] via-[#111B22]/50 to-transparent" />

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
          <div className="max-w-5xl">
            <span className="inline-block px-3 py-1 bg-[#324CEA] rounded-lg text-xs font-bold text-white uppercase tracking-widest mb-6">
              {post.category || "BLOG"}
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
                  <div className="w-full h-full bg-[#324CEA] flex items-center justify-center text-white font-bold text-xl">
                    {post.author ? post.author[0] : "A"}
                  </div>
                </div>
                <div>
                  <h4 className="text-[#111B22] font-bold text-sm">
                    {post.author}
                  </h4>
                  <div className="flex items-center gap-2 text-gray-500 text-xs mt-1">
                    <span>
                      {dateObj.month} {dateObj.day}, {dateObj.year}
                    </span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Article Body (Dynamic) */}
            <div className="prose prose-lg max-w-none">
              <PortableText
                value={post.body}
                components={myPortableTextComponents}
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Sidebar (Subscribe + Related) */}
          <div className="w-full lg:w-[400px] flex flex-col gap-6 pt-12 pb-12 lg:pt-0">
            {/* --- SUBSCRIBE BOX --- */}
            <div className="bg-[#111B22] rounded-3xl p-8 pb-26 shadow-xl border border-gray-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#324CEA]/20 rounded-full blur-[40px] pointer-events-none" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                  <Mail className="text-white w-6 h-6" />
                </div>
                <h3 className="text-white font-bold text-xl mb-3">
                  Join our Newsletter
                </h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  Get the latest financial philosophy, market insights, and
                  updates delivered directly to your inbox.
                </p>
                <div className="flex flex-col gap-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#324CEA] transition-colors"
                  />
                  <button className="w-full group relative px-6 py-3.5 bg-[#324CEA] text-white rounded-xl font-bold transition-all shadow-lg hover:bg-[#2639b0] overflow-hidden">
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Subscribe Now
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* --- Related Posts Container (Dynamic) --- */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 ">
              <h3 className="text-[#111B22] font-bold text-base uppercase tracking-widest mb-8 pb-4 border-b border-gray-100">
                Related Analysis
              </h3>

              <div className="flex flex-col gap-6">
                {related.map((relatedPost) => (
                  <Link
                    key={relatedPost.slug}
                    href={`/philosophy/blog/${relatedPost.slug}`}
                    className="group flex flex-col sm:flex-row gap-4 items-start p-3 rounded-2xl transition-all duration-300 hover:bg-gray-50 border border-transparent"
                  >
                    <div className="w-full sm:w-28 h-20 rounded-xl overflow-hidden relative flex-shrink-0 border border-gray-100">
                      {relatedPost.mainImage && (
                        <Image
                          src={urlFor(relatedPost.mainImage).width(300).url()}
                          fill
                          alt={relatedPost.title}
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold text-[#324CEA] uppercase tracking-wider mb-1 block">
                        {relatedPost.category || "BLOG"}
                      </span>
                      <h4 className="font-bold leading-tight text-sm mb-2 line-clamp-2 text-[#111B22] group-hover:text-[#324CEA]">
                        {relatedPost.title}
                      </h4>
                      <div className="text-xs text-gray-500 flex items-center gap-2">
                        <Clock size={12} /> {relatedPost.readTime}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
