"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ShieldCheck,
  FileWarning,
  Lock,
  ScrollText,
  Eye,
  Server,
  AlertTriangle,
  Home,
} from "lucide-react";

export default function LegalPage() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState("disclaimer");
  const observer = useRef(null);

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 2) {
      router.back();
    } else {
      router.push("/");
    }
  };

  // Scroll to section handling
  useEffect(() => {
    const handleHashChange = () => {
      setTimeout(() => {
        const hash = window.location.hash.replace("#", "");
        if (hash) {
          const element = document.getElementById(hash);
          if (element) {
            const offset = 120;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition =
              elementPosition + window.pageYOffset - offset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            setActiveSection(hash);
          }
        }
      }, 100);
    };
    handleHashChange();
  }, []);

  // Intersection Observer
  useEffect(() => {
    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id);
            window.history.replaceState(null, null, `#${id}`);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.1 },
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.current.observe(section));

    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, []);

  const navItems = [
    { id: "disclaimer", label: "Disclaimer", icon: FileWarning },
    { id: "privacy", label: "Privacy Policy", icon: Lock },
    { id: "terms", label: "Terms & Conditions", icon: ScrollText },
    { id: "security", label: "Security", icon: ShieldCheck },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 120;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans text-[#111B22] scroll-smooth relative">
      {/* --- TOP STICKY HEADER --- */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-200/60 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#324CEA]/10 rounded-xl flex items-center justify-center border border-[#324CEA]/20">
              <ShieldCheck className="w-5 h-5 text-[#324CEA]" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#111B22] leading-tight">
                Legal Center
              </h1>
              <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-wider">
                Simplus Wealth
              </p>
            </div>
          </div>

          {/* Mobile Back Button (Hidden on Large Screens) */}
          <button
            onClick={handleBack}
            className="lg:hidden group flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-[#111B22] font-bold text-sm hover:bg-[#324CEA] hover:text-white transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 lg:flex gap-16 relative">
        {/* --- LEFT SIDEBAR (Desktop Navigation) --- */}
        <aside className="hidden lg:block w-72 shrink-0 relative">
          <div className="sticky top-32 space-y-8">
            {/* 1. BACK BUTTON (Top of Sidebar) */}
            <button
              onClick={handleBack}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#111B22] text-white shadow-lg shadow-gray-300 hover:shadow-xl hover:shadow-[#324CEA]/20 hover:bg-[#324CEA] transition-all duration-300 transform hover:-translate-y-1 font-bold text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to previous</span>
            </button>

            {/* Navigation List */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 px-2">
                Table of Contents
              </p>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-bold transition-all duration-300 group relative overflow-hidden ${
                    activeSection === item.id
                      ? "bg-white text-[#324CEA] shadow-md border border-gray-100 translate-x-2"
                      : "text-gray-500 hover:text-[#324CEA] hover:bg-white/50"
                  }`}
                >
                  <item.icon
                    className={`w-5 h-5 transition-colors relative z-10 ${
                      activeSection === item.id
                        ? "text-[#324CEA]"
                        : "text-gray-400 group-hover:text-[#324CEA]"
                    }`}
                  />
                  <span className="relative z-10">{item.label}</span>

                  {/* Active Indicator Bar */}
                  {activeSection === item.id && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#324CEA] rounded-l-xl" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* --- MAIN CONTENT AREA --- */}
        <main className="flex-1 space-y-16 md:space-y-24">
          {/* 1. DISCLAIMER SECTION (LIGHT) */}
          <section id="disclaimer" className="scroll-mt-32">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-amber-50 rounded-bl-full -mr-10 -mt-10 opacity-60 pointer-events-none" />

              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100">
                  <FileWarning className="w-8 h-8 text-amber-500" />
                </div>
                <h2 className="text-3xl font-bold text-[#111B22]">
                  Disclaimer
                </h2>
              </div>

              <div className="space-y-8 relative z-10">
                <div className="p-6 bg-amber-50/50 rounded-2xl border border-amber-100/50">
                  <h3 className="text-lg font-bold text-[#111B22] mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    Important Disclosure
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-base">
                    The information provided on{" "}
                    <span className="font-bold text-[#111B22]">
                      Simplus Wealth
                    </span>{" "}
                    is for educational and informational purposes only. We are
                    an AMFI-registered Mutual Fund Distributor{" "}
                    <strong>(ARN-115725)</strong> and do not provide investment
                    advisory services or portfolio management services.
                  </p>
                </div>

                <div className="prose prose-gray max-w-none text-gray-600">
                  <h4 className="text-lg font-bold text-[#111B22] mb-2">
                    No Warranties
                  </h4>
                  <p className="mb-6 leading-relaxed">
                    While we strive to keep the information up to date and
                    correct, we make no representations or warranties of any
                    kind, express or implied, about the completeness, accuracy,
                    reliability, suitability, or availability with respect to
                    the website or the information.
                  </p>

                  <h4 className="text-lg font-bold text-[#111B22] mb-2">
                    Market Risks
                  </h4>
                  <p className="leading-relaxed">
                    Mutual Fund investments are subject to market risks. Please
                    read all scheme-related documents carefully before
                    investing. Past performance is not an indicator of future
                    returns.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. PRIVACY POLICY SECTION (DARK) */}
          <section id="privacy" className="scroll-mt-32">
            <div className="bg-[#111B22] rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-gray-200">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

              <div className="flex items-center gap-4 mb-10 relative z-10">
                <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                  <Lock className="w-8 h-8 text-purple-300" />
                </div>
                <h2 className="text-3xl font-bold">Privacy Policy</h2>
              </div>

              <div className="space-y-10 relative z-10">
                <p className="text-lg text-gray-300 leading-relaxed">
                  At Simplus Wealth, we value your trust. This policy outlines
                  how we collect, use, and safeguard your personal data in
                  compliance with Indian regulations.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors duration-300">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-purple-500/20 rounded-lg">
                        <Eye className="w-5 h-5 text-purple-300" />
                      </div>
                      <h3 className="font-bold text-white text-lg">
                        Data Collection
                      </h3>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      We collect information you provide directly, such as name,
                      email, phone, and financial information required for KYC
                      compliance mandated by SEBI/AMFI.
                    </p>
                  </div>

                  <div className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors duration-300">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-blue-500/20 rounded-lg">
                        <ShieldCheck className="w-5 h-5 text-blue-300" />
                      </div>
                      <h3 className="font-bold text-white text-lg">
                        Usage & Protection
                      </h3>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      We use data to process transactions and comply with
                      regulations. We never sell your personal data to third
                      parties for marketing purposes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. TERMS & CONDITIONS SECTION (LIGHT) */}
          <section id="terms" className="scroll-mt-32">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-8 -mt-8 opacity-50 pointer-events-none" />

              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100">
                  <ScrollText className="w-8 h-8 text-[#324CEA]" />
                </div>
                <h2 className="text-3xl font-bold text-[#111B22]">
                  Terms & Conditions
                </h2>
              </div>

              <div className="space-y-6 relative z-10">
                <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mb-4">
                  Last Updated: January 2026
                </p>

                {[
                  {
                    title: "Acceptance of Terms",
                    text: "By accessing and using the Simplus Wealth website and services, you accept and agree to be bound by the terms and provision of this agreement.",
                  },
                  {
                    title: "Eligibility",
                    text: "You must be at least 18 years of age to use our services. By using this site, you represent and warrant that you have the right, authority, and capacity to enter into this agreement.",
                  },
                  {
                    title: "Investment Risks",
                    text: "You acknowledge that all investments involve risk. Simplus Wealth does not guarantee any specific results from the use of our services. You are solely responsible for your investment decisions.",
                  },
                  {
                    title: "Intellectual Property",
                    text: "The content, organization, graphics, design, and other matters related to the Site are protected under applicable copyrights and other proprietary laws.",
                  },
                ].map((term, i) => (
                  <div
                    key={i}
                    className="flex gap-5 group p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#324CEA]/10 text-[#324CEA] flex items-center justify-center text-sm font-bold shrink-0 mt-1 group-hover:bg-[#324CEA] group-hover:text-white transition-all duration-300 shadow-sm">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-bold text-[#111B22] mb-2 text-lg">
                        {term.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {term.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. SECURITY SECTION (DARK) */}
          <section id="security" className="scroll-mt-32">
            <div className="bg-[#111B22] rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-xl shadow-blue-900/20">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#324CEA]/20 rounded-full blur-[80px] pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-[#324CEA]/20 rounded-2xl backdrop-blur-sm border border-[#324CEA]/30">
                    <Server className="w-8 h-8 text-[#324CEA]" />
                  </div>
                  <h2 className="text-3xl font-bold">Security</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-10">
                  <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-colors duration-300">
                    <h3 className="font-bold text-lg mb-3 text-white flex items-center gap-2">
                      <Lock className="w-5 h-5 text-[#324CEA]" /> 256-bit
                      Encryption
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      All sensitive data is encrypted using AES-256 standards
                      during transmission and at rest.
                    </p>
                  </div>
                  <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-colors duration-300">
                    <h3 className="font-bold text-lg mb-3 text-white flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-[#324CEA]" /> Secure
                      Infrastructure
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Hosted in world-class data centers with 24/7 monitoring
                      and redundant disaster recovery protocols.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 rounded-3xl bg-[#324CEA]/10 border border-[#324CEA]/30 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <h4 className="font-bold text-white mb-1 text-lg">
                      Found a Vulnerability?
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Help us keep our community safe.
                    </p>
                  </div>
                  <a
                    href="mailto:contact@simpluswealth.com"
                    className="relative z-10 px-8 py-3 bg-white text-[#111B22] rounded-full text-sm font-bold hover:bg-[#324CEA] hover:text-white transition-all shadow-lg shadow-white/10 hover:shadow-blue-500/50"
                  >
                    Report Issue
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
