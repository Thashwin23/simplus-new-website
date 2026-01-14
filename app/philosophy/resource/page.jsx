"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Clock, Mail, ArrowRight } from "lucide-react";

// --- DYNAMIC DATA: 3 ARTICLES ---
const allResources = [
  {
    id: 1,
    date: { day: "18", month: "NOV", year: "2019" },
    title: "Rental Yields Vs Dividend Yields",
    subtitle:
      "A comparative analysis of stability in Real Estate vs. Equity Portfolios.",
    category: "BLOG",
    author: "Gerard Colaco",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop",
    content: (
      <>
        <h3 className="text-2xl font-bold text-[#111B22] mb-4">
          Investor's Query
        </h3>
        <p className="mb-8 text-lg leading-relaxed text-gray-600">
          Both the growth avenues of investment, real estate (residential
          house/apartment/commercial space) & direct equity portfolio generate
          some income in the form of rental yields and dividends respectively.
          But don't you think rental yields are more stable than dividends.
          Example, residential house/apartment worth Rs. 1 crore can earn a
          rental yield of Rs. 25,000/- per month but stock portfolio of Rs. 1
          crore might not earn that much dividends! Don't you think real estate
          is the definite winner here?
        </p>
        <div className="w-full h-[1px] bg-gray-200 my-8"></div>
        <h3 className="text-2xl font-bold text-[#111B22] mb-4">
          Gerard Colaco:
        </h3>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          I'm afraid not. Dividend yields on stocks are much more stable. Rental
          yields on real estate are very misleading, because what you see is
          certainly not what you get!
        </p>
        <h4 className="text-xl font-bold text-[#111B22] mt-8 mb-3">
          1. Hidden Expenses
        </h4>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          First, no one sets off expenses against the rental yields, so what you
          are looking at is the gross yield. When property taxes, repairs,
          maintenance costs including civil works, plumbing and electrical
          repairs, periodic painting, renovation, contribution to common
          expenses and sinking funds, expenses in rental documentation, etc.,
          are taken into account, rental yields on residential apartments for
          example, can fall by 30 to 40%, if not more.
        </p>
        <h4 className="text-xl font-bold text-[#111B22] mt-8 mb-3">
          2. Vacancy Factors
        </h4>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          Second, you are assuming that the property will always be tenanted.
          But in real life, there can be months when a property lies vacant. The
          present period is a good example. Because of the excessive stock of
          properties, it is increasingly difficult to get tenants for apartments
          and houses. And because of the economic slowdown, it is very hard to
          get tenants for commercial properties.
        </p>
        <h4 className="text-xl font-bold text-[#111B22] mt-8 mb-3">
          3. Tenant Reliability
        </h4>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          Third, you are assuming that all tenants are satisfactory. In fact,
          they are not. Right now a client of mine who has let out two shops
          told me that over the last three years both his tenants were highly
          unsatisfactory. They did not pay rent and he had to engage the
          services of a lawyer to evict them. These costs and losses must be
          taken into account to arrive at the true rental yield.
        </p>
        <blockquote className="border-l-4 border-[#324CEA] pl-6 py-4 my-8 italic text-xl text-gray-700 bg-gray-50 rounded-r-lg">
          "The second and third points above expose the instability of rental
          incomes. On the other hand, in a well-diversified portfolio of sixty
          or more stocks, there is no question of the portfolio not producing a
          dividend."
        </blockquote>
        <h4 className="text-xl font-bold text-[#111B22] mt-8 mb-3">
          4. Volatility vs Stability
        </h4>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          Fourth, it is absolutely wrong that dividend yields on stocks are not
          stable. In fact, they are very stable. It is stock prices that are
          volatile, not stock dividends. For example, from January 2008 to April
          2009, in the wake of the global financial crisis, stock prices fell by
          60%. But stock dividend yields fell by 10%, over the next year. But
          the year after that, they were back to their previous levels and
          thereafter, actually increased. On the contrary, the problem in the
          property rental market has been continuing for the last four years.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-[#111B22] font-bold">
          I would say that real estate is the definite loser here.
        </p>
      </>
    ),
  },
  {
    id: 2,
    date: { day: "20", month: "FEB", year: "2019" },
    title: "The gig economy is here. What does it mean for you?",
    subtitle:
      "From ownership to access: Understanding the Millennial 'NOwner' mindset.",
    category: "BLOG",
    author: "Simplus Team",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1920&auto=format&fit=crop",
    content: (
      <>
        <blockquote className="border-l-4 border-[#324CEA] pl-6 py-4 mb-8 italic text-xl text-gray-700 bg-gray-50 rounded-r-lg">
          "I'm a baby boomer. In my generation, you bought a home as quickly as
          you could, for stability," said Laurie Goodman, Vice President of the
          Urban Institute. "And you didn't take a vacation for years to save for
          the down payment."
        </blockquote>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          Would a millennial relate to Laurie's story? Probably not. Because as
          a generation, millennials have moved away from ownership. Be it of
          homes, cars, or even furniture. They are being called{" "}
          <strong>'NOwners'</strong>, says Jamie Gutfreund, CMO of Deep Focus.
          Access to goods is what's essential for them, not ownership.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          This preference has ushered in a shared or a gig economy,
          characterized by on-demand access to the things or experiences we
          desire. It's access for short periods and can be rented. Once used,
          the goods are released back into the market. Like rented cars. The
          conventional need to invest in or own things for stability is now
          gone.
        </p>
        <h3 className="text-2xl font-bold text-[#111B22] mt-10 mb-4">
          What is driving this movement?
        </h3>
        <h4 className="text-xl font-bold text-[#111B22] mt-6 mb-3">
          Shifting Affordability
        </h4>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          Baby boomers could afford to buy homes/cars due to a more stable
          economy. For millennials, the recession of 2008 was a turning point
          which amplified debts. But, it also kick-started the trend of
          products/services becoming affordable and competitive. New
          technology-enabled business models were built around sharing assets
          than owning them – like taxi and clothing rentals. It also offered the
          'owners' a way to monetize their belongings (e.g., Airbnb).
        </p>
        <h4 className="text-xl font-bold text-[#111B22] mt-6 mb-3">
          A Need for Novelty
        </h4>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          Millennials are the most experimental consumers, and have an affinity
          for products from different cultures. This can be attributed to the
          exposure that the internet offers. Brands now are consistently trying
          to appease a generation driven by curiosity, a desire for freshness,
          and an appetite for new. Novelty also changes our relationship to
          saving money. Since the pressure to stack up on traditional milestones
          is gone, our money is then available for fulfilling other dreams, like
          travel.
        </p>
        <h4 className="text-xl font-bold text-[#111B22] mt-6 mb-3">
          Changing Values
        </h4>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          Given the global, connected lives we live, many people don't want to
          be tied down to one job, or one location. There is a need to keep
          moving at a faster pace. This changes what we want to put our money
          into. For example, 30-somethings are known to quit jobs with cushy
          paychecks and start their own businesses.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          All these factors question our traditional approach, where one saved
          to buy assets. If earlier, people derived a sense of worth from owning
          things, the markers for today's success hinge around building
          credibility in the market and creating trust, so we can share
          commodities. It's a way of life we are pursuing, and people will drive
          this aspect of our economy.{" "}
          <strong>Are you ready to participate in it?</strong>
        </p>
      </>
    ),
  },
  {
    id: 3,
    date: { day: "05", month: "FEB", year: "2019" },
    title: "Why pay for expert advice?",
    subtitle:
      "In the day of easy access to information, why hire a professional?",
    category: "BLOG",
    author: "Simplus Team",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1920&auto=format&fit=crop",
    content: (
      <>
        <p className="mb-6 text-lg leading-relaxed text-gray-600 first-letter:text-5xl first-letter:font-bold first-letter:text-[#111B22] first-letter:mr-3 first-letter:float-left">
          When was the last time you consulted a travel agent on your upcoming
          holiday? Chances are, years ago. Because the need to do so does not
          exist anymore. Travelers write detailed blogs about their journeys,
          and what you should/should not do. Platforms like AirBnB and
          MakeMyTrip make booking accommodations and tickets easy.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          Consumers across industries have access to information which empowers
          them to make their own decisions. Thus, when most of the information
          is available online, and for free, why would paying experts for their
          advice and assistance make sense? Here are a few reasons to consider:
        </p>

        <h4 className="text-xl font-bold text-[#111B22] mt-8 mb-3">
          1. It helps look at the bigger picture
        </h4>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          Consider the rise of self-medication – our tendency to buy
          over-the-counter drugs without consulting a doctor to save time and
          money. While it may seem like a simple thing to do for a cold or
          cough, a deeper think suggests that the risks outweigh the benefits.
          An in-person doctor consult could be expensive, but the diagnosis
          would be far more accurate. Experts, like doctors or financial
          planners, can take a step back and join the dots across time or other
          aspects of life.
        </p>

        <h4 className="text-xl font-bold text-[#111B22] mt-8 mb-3">
          2. It uncovers unique perspectives
        </h4>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          When researching online, be it for DIY furniture ideas or stock
          options, we are often stumped by confirmation bias - our preference to
          seek or favor information that adheres to our pre-existing beliefs.
          This blocks out a whole range of other approaches. Hiring experts
          preempts this, as they bring a range of perspectives relevant to their
          domain. Since they are invested in delivering results, they can take
          an objective look at the problem, challenging our biases.
        </p>

        <h4 className="text-xl font-bold text-[#111B22] mt-8 mb-3">
          3. It gets things done
        </h4>
        <p className="mb-6 text-lg leading-relaxed text-gray-600">
          Imagine you want to build a house and you are an interior designer.
          Would you spend countless hours learning to build electrical circuits,
          painting, and plumbing? While there may be a lot of information
          available online about these areas, it'll take time to sift through
          the material. Hiring experts will cut through this process, bring in
          better work quality, less room for error, and more accountability.
        </p>

        <blockquote className="border-l-4 border-[#324CEA] pl-6 py-4 my-8 italic text-xl text-gray-700 bg-gray-50 rounded-r-lg">
          "A good consultant, expert, or professional will work with you to
          deliver results. In this age of instant access to resources, it's
          tempting to do it all yourself. But when the need is to make progress
          on tasks, or if lack of accurate advice could prove to be costly, then
          consider paying for expertise."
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
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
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
            </div>

            {/* Article Body */}
            <div className="prose prose-lg max-w-none text-gray-600">
              {post.content}
            </div>
          </div>

          {/* RIGHT COLUMN: Sidebar (Subscribe + Related) */}
          <div className="w-full lg:w-[400px] flex flex-col gap-6 pt-12 pb-12 lg:pt-0">
            {/* --- NEW: SUBSCRIBE BOX --- */}
            <div className="bg-[#111B22] rounded-3xl p-8 pb-26 shadow-xl border border-gray-800 relative overflow-hidden">
              {/* Decorative Glow */}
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

            {/* --- Related Posts Container --- */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 ">
              <h3 className="text-[#111B22] font-bold text-base uppercase tracking-widest mb-8 pb-4 border-b border-gray-100">
                Related Analysis
              </h3>

              <div className="flex flex-col gap-6">
                {allResources.map((relatedPost) => {
                  const isActive = relatedPost.id === post.id;
                  return (
                    <Link
                      key={relatedPost.id}
                      href={`/philosophy/resource/${relatedPost.id}`}
                      className={`group flex flex-col sm:flex-row gap-4 items-start p-3 rounded-2xl transition-all duration-300 ${
                        isActive
                          ? "bg-[#324CEA]/5 border border-[#324CEA]/20 shadow-sm ring-1 ring-[#324CEA]/10"
                          : "hover:bg-gray-50 border border-transparent"
                      }`}
                    >
                      <div className="w-full sm:w-28 h-20 rounded-xl overflow-hidden relative flex-shrink-0 border border-gray-100">
                        <Image
                          src={relatedPost.image}
                          fill
                          alt={relatedPost.title}
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold text-[#324CEA] uppercase tracking-wider mb-1 block">
                          {relatedPost.category}
                        </span>
                        <h4
                          className={`font-bold leading-tight text-sm mb-2 line-clamp-2 ${
                            isActive
                              ? "text-[#324CEA]"
                              : "text-[#111B22] group-hover:text-[#324CEA]"
                          }`}
                        >
                          {relatedPost.title}
                        </h4>
                        <div className="text-xs text-gray-500 flex items-center gap-2">
                          <Clock size={12} /> {relatedPost.readTime}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
