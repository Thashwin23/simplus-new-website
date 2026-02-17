"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ShieldCheck,
  FileWarning,
  Lock,
  ScrollText,
  LifeBuoy,
  AlertTriangle,
  Scale,
  Fingerprint,
  Database,
  ShieldAlert,
  Clock,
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

  const navItems = [
    { id: "disclaimer", label: "Disclaimer", icon: FileWarning },
    { id: "privacy", label: "Privacy Policy", icon: Lock },
    { id: "terms", label: "Terms & Conditions", icon: ScrollText },
    { id: "security", label: "Security", icon: ShieldCheck },
    { id: "support", label: "Help & Support", icon: LifeBuoy },
  ];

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
    return () => observer.current?.disconnect();
  }, []);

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
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#324CEA]/10 rounded-xl flex items-center justify-center border border-[#324CEA]/20">
              <ShieldCheck className="w-5 h-5 text-[#324CEA]" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#111B22]">
                Legal Center
              </h1>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                Simplus Wealth
              </p>
            </div>
          </div>
          <button
            onClick={handleBack}
            className="lg:hidden p-2 rounded-full bg-gray-100"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12 lg:flex gap-16">
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="sticky top-32 space-y-8">
            <button
              onClick={handleBack}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#111B22] text-white font-bold text-sm hover:bg-[#324CEA] transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> <span>Back to Home</span>
            </button>
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 mb-4">
                Table of Contents
              </p>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-bold transition-all ${
                    activeSection === item.id
                      ? "bg-white text-[#324CEA] shadow-md border border-gray-100 translate-x-1"
                      : "text-gray-500 hover:text-[#324CEA]"
                  }`}
                >
                  <item.icon className="w-4 h-4" /> <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <main className="flex-1 space-y-24">
          {/* 1. DISCLAIMER */}
          <section id="disclaimer" className="scroll-mt-32">
            <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100">
                  <FileWarning className="w-8 h-8 text-amber-500" />
                </div>
                <h2 className="text-3xl font-bold text-[#111B22]">
                  Disclaimer
                </h2>
              </div>
              <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
                <div className="p-6 bg-red-50 rounded-2xl border border-red-100 text-red-900">
                  <h3 className="font-bold flex items-center gap-2 mb-2 uppercase text-xs">
                    {" "}
                    <AlertTriangle className="w-4 h-4" /> SEBI & AMFI Caution
                  </h3>
                  <p>
                    Mutual Fund investments are subject to market risks. Please
                    read all scheme-related documents (SID/SAI/KIM) carefully
                    before investing. Simplus Wealth is an{" "}
                    <strong>
                      AMFI-registered Mutual Fund Distributor (ARN-115725)
                    </strong>
                    . We provide an <strong>execution-only platform</strong> and
                    do not offer investment advisory services as defined under
                    SEBI Regulations.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-10">
                  <div>
                    <h4 className="font-bold text-[#111B22] mb-3">
                      No Profit Guarantee
                    </h4>
                    <p>
                      Past performance is not an indicator of future returns. We
                      do not warrant the accuracy or completeness of data
                      obtained from third-party Asset Management Companies
                      (AMCs). Any investment decision you make is solely at your
                      discretion and risk.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#111B22] mb-3">
                      Remuneration Disclosure
                    </h4>
                    <p>
                      In accordance with SEBI circulars, we disclose that we
                      receive commissions from AMCs for investments routed
                      through our platform. These commissions do not impact the
                      Net Asset Value (NAV) of the schemes you invest in.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. PRIVACY POLICY */}
          <section id="privacy" className="scroll-mt-32">
            <div className="bg-[#111B22] rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden">
              <div className="flex items-center gap-4 mb-10 relative z-10">
                <div className="p-3 bg-white/10 rounded-2xl">
                  <Lock className="w-8 h-8 text-[#324CEA]" />
                </div>
                <h2 className="text-3xl font-bold">Privacy Policy</h2>
              </div>
              <div className="space-y-12 relative z-10">
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      {" "}
                      <Database className="w-5 h-5 text-[#324CEA]" />{" "}
                      Information Collection
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      We collect Personal Information including Name, PAN,
                      Aadhaar (via e-KYC), and Bank details to facilitate your
                      account opening. Providing Aadhaar is voluntary but
                      necessary for authenticated transactions under PMLA
                      guidelines.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      {" "}
                      <Fingerprint className="w-5 h-5 text-[#324CEA]" /> Data
                      Usage
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      We use your data solely to fulfill service requests,
                      process transactions, and comply with regulatory mandates.
                      We do not share your personal information with third
                      parties for marketing purposes without your explicit
                      consent.
                    </p>
                  </div>
                </div>
                <div className="p-8 bg-white/5 border border-white/10 rounded-3xl">
                  <h4 className="font-bold mb-4">Linking Email Accounts</h4>
                  <p className="text-sm text-gray-400">
                    If you choose to connect your email account, we use that
                    data solely to consolidate your investment details and
                    history. This data is never used for serving ads or
                    retargeting.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. TERMS & CONDITIONS */}
          <section id="terms" className="scroll-mt-32">
            <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100">
                  <ScrollText className="w-8 h-8 text-[#324CEA]" />
                </div>
                <h2 className="text-3xl font-bold text-[#111B22]">
                  Terms & Conditions
                </h2>
              </div>
              <div className="space-y-10 text-sm text-gray-600 leading-relaxed">
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <h4 className="font-bold text-[#111B22] text-lg">
                      Platform Usage
                    </h4>
                    <p>
                      By registering on Simplus Wealth, you agree that you are
                      at least 18 years of age and capable of entering into a
                      binding contract. You are granted a limited, non-exclusive
                      license to use this platform for personal investment
                      purposes only.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-bold text-[#111B22] text-lg flex items-center gap-2">
                      {" "}
                      <Clock className="w-5 h-5 text-gray-400" /> Order
                      Execution
                    </h4>
                    <p>
                      Mutual Fund orders are subject to SEBI-defined cut-off
                      timings. Orders placed before 2:30 PM (or the specific AMC
                      cut-off) are usually processed at the same day's NAV.
                      Simplus is not liable for transaction failures due to
                      technical link issues beyond our control.
                    </p>
                  </div>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
                  <h4 className="font-bold text-[#111B22] mb-3">
                    Termination Rights
                  </h4>
                  <p>
                    We reserve the right to suspend or terminate your account if
                    we determine you have violated these terms or acted in a
                    fraudulent/unlawful manner. Termination does not extinguish
                    your pending contractual obligations.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 4. SECURITY */}
          <section id="security" className="scroll-mt-32">
            <div className="bg-[#111B22] rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden">
              <div className="flex items-center gap-4 mb-10 relative z-10">
                <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                  <ShieldAlert className="w-8 h-8 text-[#324CEA]" />
                </div>
                <h2 className="text-3xl font-bold">Security Practices</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8 relative z-10">
                <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                  <h4 className="font-bold mb-3 text-lg">
                    Cloud Infrastructure
                  </h4>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Our infrastructure utilizes Virtual Private Cloud (VPC)
                    environments on top-tier cloud platforms, ensuring strict
                    network segmentation and isolated services.
                  </p>
                </div>
                <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                  <h4 className="font-bold mb-3 text-lg">Data Encryption</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    All critical information and payment data are protected by
                    strong encryption mechanisms during rest and transit within
                    our systems.
                  </p>
                </div>
              </div>
              <div className="mt-8 p-6 bg-[#324CEA]/10 border border-[#324CEA]/30 rounded-2xl relative z-10">
                <h4 className="font-bold mb-2">Multi-Factor Authentication</h4>
                <p className="text-sm text-gray-300">
                  We enforce 2FA (PIN for every session) and 3FA (OTP for new
                  devices/browsers) to protect your account integrity.
                </p>
              </div>
            </div>
          </section>

          {/* 5. HELP & SUPPORT */}
          <section id="support" className="scroll-mt-32 pb-10">
            <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-100">
                  <LifeBuoy className="w-8 h-8 text-indigo-600" />
                </div>
                <h2 className="text-3xl font-bold text-[#111B22]">
                  Help & Support
                </h2>
              </div>
              <div className="space-y-10">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <h4 className="font-bold text-[#111B22] text-lg">
                      Grievance Officer
                    </h4>
                    <p className="text-sm text-gray-600">
                      For any grievances or concerns, please contact our
                      designated Grievance Officer:
                    </p>
                    <div className="p-4 bg-gray-50 rounded-xl text-sm border border-gray-200">
                      <p>
                        <strong>Name:</strong> [Insert Name]
                      </p>
                      <p>
                        <strong>Email:</strong> support@simpluswealth.com
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4 text-sm text-gray-600">
                    <h4 className="font-bold text-[#111B22] text-lg">
                      Escalation Matrix
                    </h4>
                    <p>1. Contact Customer Support via email.</p>
                    <p>
                      2. Escalate to Grievance Officer if unresolved within 7
                      days.
                    </p>
                    <p>3. Approach SEBI SCORES portal for final escalation.</p>
                  </div>
                </div>
                <div className="p-8 bg-indigo-50/50 rounded-3xl border border-indigo-100 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="max-w-md">
                    <h4 className="font-bold text-[#111B22] mb-1 text-lg flex items-center gap-2">
                      {" "}
                      <Scale className="w-5 h-5 text-indigo-600" /> SEBI SCORES
                    </h4>
                    <p className="text-sm text-gray-600">
                      You can lodge a complaint with SEBI SCORES if your
                      grievance is not resolved to your satisfaction.
                    </p>
                  </div>
                  <a
                    href="https://scores.gov.in"
                    target="_blank"
                    className="px-8 py-3 bg-[#111B22] text-white rounded-full text-sm font-bold hover:bg-[#324CEA] transition-all"
                  >
                    Visit SCORES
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
