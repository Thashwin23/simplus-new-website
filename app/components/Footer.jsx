"use client";
import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const router = useRouter();
  const send = (link) => {
    router.push(link);
  };

  let pathname = usePathname();
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    if (pathname == "/") {
      setShowFooter(false);
    } else {
      setShowFooter(true);
    }
  }, [pathname]);

  return (
    <>
      {showFooter && (
        <>
          <footer className="bg-[#111B22] text-gray-300 relative z-10 overflow-hidden font-sans border-t border-[#324CEA]/20">
            {/* Glossy Top Highlight */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#324CEA]/50 to-transparent shadow-[0_0_10px_#324CEA]" />

            {/* Background Texture (Subtle) */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay pointer-events-none" />

            <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 relative z-10">
              {/* --- MAIN GRID LAYOUT --- */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
                {/* 1. LEFT COLUMN: Brand & CIN */}
                <div className="lg:col-span-4 flex flex-col justify-between">
                  <div>
                    {/* Logo Area */}
                    <div className="mb-6 inline-block">
                      <img
                        src="/assets/common/Logo2.png"
                        alt="Simplus Wealth"
                        className="w-48 h-auto object-contain brightness-110"
                      />
                    </div>

                    <p className="text-[#83898D] text-base leading-relaxed max-w-sm mb-8 font-medium">
                      An educated investor is a successful investor. We guide
                      you towards financial clarity and long-term growth.
                    </p>
                  </div>

                  {/* CIN - Single Line */}
                  <div className="pt-6 border-t border-gray-800/50">
                    <p className="text-sm text-gray-500 font-mono tracking-wide">
                      {/* Changed CIN label to Green for accent */}
                      <span className="text-[#10B981] font-bold mr-2">
                        CIN:
                      </span>
                      U67190KA2011PTC058778
                    </p>
                  </div>
                </div>

                {/* 2. RIGHT COLUMN: Links & Contact (Grid inside Grid) */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 lg:pl-12 lg:border-l lg:border-gray-800/50">
                  {/* Column A: Contact Info */}
                  <div className="space-y-6">
                    <h4 className="text-white font-bold text-lg tracking-wide mb-6 relative inline-block">
                      Get in Touch
                      <span className="absolute -bottom-2 left-0 w-8 h-[2px] bg-[#324CEA]" />
                    </h4>

                    <div className="space-y-5">
                      {/* Address */}
                      <div className="flex gap-4 items-start group">
                        {/* Green Icon */}
                        <div className="p-2 rounded-lg bg-[#10B981]/10 shrink-0 mt-1">
                          <MapPin className="w-5 h-5 text-[#10B981]" />
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                          No. 269, Ground Floor, 12th Cross,
                          <br />
                          9th Main, 2nd Block, Jayanagar,
                          <br />
                          Bangalore - 560 011, Karnataka
                        </p>
                      </div>

                      {/* Phone */}
                      <div className="flex gap-4 items-start group">
                        {/* Green Icon */}
                        <div className="p-2 rounded-lg bg-[#10B981]/10 shrink-0 mt-1">
                          <Phone className="w-5 h-5 text-[#10B981]" />
                        </div>
                        <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors pt-1">
                          +91 93792 15250 <br />
                          0824 - 4281155
                        </p>
                      </div>

                      {/* Email */}
                      <div className="flex gap-4 items-start group">
                        {/* Green Icon */}
                        <div className="p-2 rounded-lg bg-[#10B981]/10 shrink-0 mt-1">
                          <Mail className="w-5 h-5 text-[#10B981]" />
                        </div>
                        <a
                          href="mailto:contact@simpluswealth.com"
                          className="text-sm text-gray-400 hover:text-white transition-colors pt-2"
                        >
                          contact@simpluswealth.com
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Column B: Quick Links */}
                  <div>
                    <h4 className="text-white font-bold text-lg tracking-wide mb-6 relative inline-block">
                      Quick Links
                      <span className="absolute -bottom-2 left-0 w-8 h-[2px] bg-[#324CEA]" />
                    </h4>
                    <ul className="space-y-3 text-sm">
                      {[
                        "Home",
                        "About Us",
                        "Our Philosophy",
                        "Brokerage Structure",
                        "Disclosures",
                        "Member Login",
                      ].map((item, i) => {
                        let clickHandler = null;
                        let href = null;

                        if (item === "Home") clickHandler = () => send("/home");
                        else if (item === "About Us")
                          clickHandler = () => send("/about");
                        else if (item === "Our Philosophy")
                          clickHandler = () => send("/philosophy");
                        else if (item === "Brokerage Structure")
                          href = "/brokerage";
                        else if (item === "Disclosures") href = "/disclosures";
                        else href = "#";

                        return (
                          <li key={i}>
                            {clickHandler ? (
                              <button
                                onClick={clickHandler}
                                className="text-gray-400 hover:text-[#324CEA] hover:translate-x-1 transition-all duration-300 text-left"
                              >
                                {item}
                              </button>
                            ) : (
                              <a
                                href={href}
                                className="text-gray-400 hover:text-[#324CEA] hover:translate-x-1 transition-all duration-300 block"
                              >
                                {item}
                              </a>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Column C: Legal */}
                  <div>
                    <h4 className="text-white font-bold text-lg tracking-wide mb-6 relative inline-block">
                      Legal
                      <span className="absolute -bottom-2 left-0 w-8 h-[2px] bg-[#324CEA]" />
                    </h4>
                    <ul className="space-y-3 text-sm">
                      {[
                        "Disclaimer",
                        "Privacy Policy",
                        "Terms & Conditions",
                        "Help & Support",
                        "Security",
                      ].map((item, i) => (
                        <li key={i}>
                          <a
                            href="#"
                            className="text-gray-400 hover:text-[#324CEA] hover:translate-x-1 transition-all duration-300 block"
                          >
                            {item}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </footer>

          {/* --- BOTTOM DISCLAIMER BAR --- */}
          <div className=" bg-[#0D1419] text-gray-400 py-10 px-6 md:px-12 border-t border-gray-800">
            {/* UPDATED: Increased text size to text-sm and brightness */}
            <div className=" md:px-6 max-w-[1400px] mx-auto text-sm leading-7 space-y-4">
              <p className="font-semibold text-gray-300">
                © 2021–2025 Simplus Wealth Private Limited. All Rights Reserved.
              </p>
              <div className="h-[1px] w-full bg-gray-800/50 my-4" />
              <p>
                We act as mutual fund distributors registered with AMFI
                (ARN-XXXXX). We do not provide portfolio management services or
                fee-based investment advisory services. Mutual fund investments
                are subject to market risks. Read all scheme-related documents
                carefully before investing.
              </p>
              <p>
                Past performance is not indicative of future results. The value
                of your investments may go up or down, and you may receive back
                less than you invest. Nothing on this website should be
                construed as a promise, guarantee or assurance of any level of
                return, or as a solicitation to buy or sell any specific
                financial product.
              </p>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Footer;
