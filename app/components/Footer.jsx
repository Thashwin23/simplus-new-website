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
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#324CEA]/50 to-transparent shadow-[0_0_10px_#324CEA]" />

            {/* Background Texture (Subtle) */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay pointer-events-none" />

            <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 relative z-10">
              {/* --- MAIN GRID LAYOUT --- */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                {/* 1. LEFT COLUMN: Brand & CIN (Spans 4 columns) */}
                <div className="lg:col-span-4 flex flex-col justify-between">
                  <div>
                    {/* Logo Area */}
                    <div className=" inline-block">
                      <img
                        src="/assets/common/Logo2.png"
                        alt="Simplus Wealth"
                        className="w-48 h-auto object-contain brightness-110"
                      />
                    </div>
                    {/* --- HIGHLIGHTED QUOTE --- */}
                    <div className="mb-6">
                      <p className="text-xl md:text-2xl font-bold tracking-tight ">
                        <span className="bg-gradient-to-r from-[#10B981] via-[#14c489] to-[#3e54e4] bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                          Safety first, Return next
                        </span>
                      </p>
                      {/* <div className="h-1 w-12 bg-[#10B981] rounded-full mt-1 opacity-60" /> */}
                    </div>

                    <p className="text-[#83898D] text-base leading-relaxed max-w-sm mb-8 font-medium">
                      An educated investor is a successful investor. We guide
                      you towards financial clarity and long-term growth.
                    </p>
                  </div>

                  {/* CIN - Single Line */}
                  <div className="pt-6 border-t border-gray-800/50">
                    <p className="text-sm text-gray-500 font-mono tracking-wide">
                      <span className="text-[#10B981] font-bold mr-2">
                        CIN:
                      </span>
                      U67190KA2011PTC058778
                    </p>
                  </div>
                </div>

                {/* 2. RIGHT COLUMN: Links & Contact (Spans 8 columns) */}
                {/* UPDATED: Added lg:pl-0 to remove excess padding if gaps are enough */}
                <div className="lg:col-span-8 lg:border-l lg:border-gray-800/50 lg:pl-12">
                  {/* INNER GRID: Custom widths [2fr 1fr 1fr] to give Address more space and keep links tight */}
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr] gap-8 lg:gap-4">
                    {/* Column A: Contact Info (Wider Column) */}
                    <div className="space-y-6">
                      <h4 className="text-white font-bold text-lg tracking-wide mb-6 relative inline-block">
                        Get in Touch
                        <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#324CEA]" />
                      </h4>

                      <div className="space-y-5">
                        {/* Address */}
                        <div className="flex gap-4 items-start group">
                          <div className="p-2 rounded-lg bg-[#10B981]/10 shrink-0 mt-1">
                            <MapPin className="w-5 h-5 text-[#10B981]" />
                          </div>
                          {/* UPDATED: Added whitespace-nowrap to lg screens or ensured width allows 3 lines */}
                          <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                            No. 296, Ground Floor, 12th Cross,
                            <br />
                            9th Main, 2nd Block, Jayanagar,
                            <br />
                            Bengaluru – 560011, Karnataka, India
                          </p>
                        </div>

                        {/* Phone */}
                        <div className="flex gap-4 items-start group">
                          <div className="p-2 rounded-lg bg-[#10B981]/10 shrink-0 mt-1">
                            <Phone className="w-5 h-5 text-[#10B981]" />
                          </div>
                          <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors pt-1">
                            +91 93792 15250 <br />
                            0824 - 4281155 (Mangalore)
                            <br />
                            080-26578496 (Bangalore)
                          </p>
                        </div>

                        {/* Email */}
                        <div className="flex gap-4 items-start group">
                          <div className="p-2 rounded-lg bg-[#10B981]/10 shrink-0 mt-1">
                            <Mail className="w-5 h-5 text-[#10B981]" />
                          </div>
                          <a
                            href="mailto:contact@simpluswealth.com"
                            className="text-sm text-gray-400 hover:text-white transition-colors pt-1"
                          >
                            contact@simpluswealth.com
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Column B: Quick Links (Narrower) */}
                    <div>
                      <h4 className="text-white font-bold text-lg tracking-wide mb-6 relative inline-block">
                        Quick Links
                        <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#324CEA]" />
                      </h4>
                      <ul className="space-y-3 text-sm">
                        {[
                          "Home",
                          "About Us",
                          "Our Philosophy",
                          "Commission Structure",
                          "Disclosures",
                          "Member Login",
                        ].map((item, i) => {
                          let clickHandler = null;
                          let href = null;

                          if (item === "Home")
                            clickHandler = () => send("/home");
                          else if (item === "About Us")
                            clickHandler = () => send("/about");
                          else if (item === "Our Philosophy")
                            clickHandler = () => send("/philosophy");
                          else if (item === "Commission Structure")
                            href = "/commission";
                          else if (item === "Disclosures")
                            href = "/disclosures";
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
                        <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-[#324CEA]" />
                      </h4>
                      <ul className="space-y-3 text-sm">
                        {[
                          { name: "Disclaimer", link: "/legal#disclaimer" }, // Updated Link
                          { name: "Privacy Policy", link: "/legal#privacy" }, // Updated Link
                          { name: "Terms & Conditions", link: "/legal#terms" }, // Updated Link
                          { name: "Security", link: "/legal#security" }, // Updated Link
                          {
                            name: "Help & Support",
                            link: "mailto:contact@simpluswealth.com",
                          },
                        ].map((item, i) => (
                          <li key={i}>
                            <a
                              href={item.link}
                              className="text-gray-400 hover:text-[#324CEA] hover:translate-x-1 transition-all duration-300 block"
                            >
                              {item.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </footer>

          {/* --- BOTTOM DISCLAIMER BAR --- */}
          {/* --- BOTTOM DISCLAIMER BAR --- */}
          <div className="bg-[#0D1419] text-gray-400 py-10 px-6 md:px-12 border-t border-gray-800">
            <div className="md:px-6 max-w-[1400px] mx-auto text-sm leading-7">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <p className="font-semibold text-gray-300">
                  © 2026 Simplus Wealth Private Limited. All Rights Reserved.
                </p>

                {/* --- NEW DESIGNED BY SECTION --- */}
                <div className="group flex items-center gap-2 text-xs tracking-widest  font-semibold">
                  <span className="text-gray-500">Designed by:</span>
                  <a
                    href="https://tikanga.in" // Replace with actual URL if needed
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#10B981] hover:text-[#324CEA] transition-all duration-500 relative"
                  >
                    Tikanga
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#324CEA] transition-all duration-500 group-hover:w-full shadow-[0_0_8px_#324CEA]" />
                  </a>
                </div>
              </div>

              <div className="h-px w-full bg-gray-800/50 mb-6" />

              <div className="space-y-4 opacity-80">
                <p>
                  We act as mutual fund distributors registered with AMFI
                  (ARN-115725). We do not provide portfolio management services
                  or fee-based investment advisory services. Mutual fund
                  investments are subject to market risks. Read all
                  scheme-related documents carefully before investing.
                </p>
                <p>
                  Past performance is not indicative of future results. The
                  value of your investments may go up or down, and you may
                  receive back less than you invest. Nothing on this website
                  should be construed as a promise, guarantee or assurance of
                  any level of return, or as a solicitation to buy or sell any
                  specific financial product.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Footer;
