"use client";

import React, { useEffect, useState } from "react";
import { CloseCircle, HambergerMenu } from "iconsax-react";
import { usePathname, useRouter } from "next/navigation";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const navLinks = [
    { title: "About", href: "/about" },
    { title: "Philosophy", href: "/philosophy" },
    { title: "Brokerage Structure", href: "/brokerage" },
    { title: "Disclosures", href: "/disclosures" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  if (pathname === "/") {
    return null;
  }

  // --- Theme Logic ---
  const isHomePage = pathname === "/home";

  // 1. Background Logic
  let navBgClass;
  if (isHomePage) {
    // HOME: Transparent at top, Dark Glass on scroll
    navBgClass = isScrolled
      ? "bg-[#111B22]/85 backdrop-blur-xl border-b border-white/5 shadow-lg py-3"
      : "bg-transparent py-6";
  } else {
    // OTHERS: Always White Glass
    navBgClass =
      "bg-white/85 backdrop-blur-xl border-b border-gray-200 shadow-sm py-3";
  }

  // 2. Text Color Logic
  const textColorClass = isHomePage ? "text-white" : "text-[#111B22]";
  const hoverColorClass = isHomePage
    ? "hover:text-white"
    : "hover:text-[#324CEA]";
  const navLinkBorderColor = isHomePage ? "bg-[#324CEA]" : "bg-[#111B22]";

  // 3. Icon Color Logic
  const iconColor = isHomePage ? "#FFFFFF" : "#111B22";

  // 4. Logo Logic (UPDATED)
  const logoSrc = isHomePage
    ? "/assets/common/logo-white.png" // White Logo for Home
    : "/assets/common/logo.png"; // Standard Logo for other pages

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out px-6 md:px-12 flex justify-between items-center ${navBgClass}`}
    >
      {/* --- Logo --- */}
      <div
        className="w-32 md:w-40 h-12 relative cursor-pointer shrink-0 z-50 transition-transform hover:scale-105"
        onClick={() => {
          setIsOpen(false);
          router.push("/home");
        }}
      >
        <img
          src={logoSrc}
          alt="Company Logo"
          className="object-contain w-full h-full transition-all duration-300"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/200x80/cccccc/111B22?text=Logo";
          }}
        />
      </div>

      {/* --- Desktop Nav Bar --- */}
      <div className="hidden lg:flex items-center gap-10">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <div
              key={link.title}
              onClick={() => router.push(link.href)}
              className="relative group cursor-pointer"
            >
              <span
                className={`text-lg font-medium tracking-wide transition-colors duration-300 ${
                  isActive
                    ? "text-[#324CEA]"
                    : `${textColorClass} ${hoverColorClass} opacity-90 hover:opacity-100`
                }`}
              >
                {link.title}
              </span>
              <span
                className={`absolute -bottom-1 left-0 h-[2px] transition-all duration-300 ease-out ${
                  isActive
                    ? `w-full bg-[#324CEA]`
                    : `w-0 group-hover:w-full ${navLinkBorderColor}`
                }`}
              />
            </div>
          );
        })}

        {/* Member Login Button */}
        <a
          href="#login"
          className={`
            px-7 py-2.5 rounded-full text-md font-bold tracking-wider transition-all duration-300 border
            ${
              isHomePage
                ? isScrolled
                  ? "bg-white/10 text-white border-white/20 hover:bg-[#324CEA] hover:border-[#324CEA]"
                  : "bg-white text-[#111B22] border-white hover:bg-[#324CEA] hover:text-white hover:border-[#324CEA]"
                : "bg-[#111B22] text-white border-[#111B22] hover:bg-[#324CEA] hover:border-[#324CEA]" // Style for White Pages
            }
          `}
        >
          Member Login
        </a>
      </div>

      {/* --- Mobile Menu Button --- */}
      <div className="lg:hidden z-50 flex items-center">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 focus:outline-none transition-transform active:scale-95"
        >
          {isOpen ? (
            <CloseCircle size="32" color="#FFFFFF" variant="Bold" />
          ) : (
            <HambergerMenu size="32" color={iconColor} variant="Linear" />
          )}
        </button>
      </div>

      {/* --- Mobile Menu (Always Dark Glass) --- */}
      <div
        className={`
          fixed inset-0 w-full h-screen z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1)
          ${
            isOpen
              ? "opacity-100 translate-y-0 visible"
              : "opacity-0 -translate-y-full invisible"
          }
          bg-[#111B22]/95 backdrop-blur-2xl border-b border-white/5
        `}
      >
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-[80%] h-[50%] bg-[#324CEA]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[80%] h-[50%] bg-[#00CE67]/10 rounded-full blur-[120px] pointer-events-none" />

        {navLinks.map((link, i) => (
          <div
            key={link.title}
            className={`text-xl font-medium tracking-wide cursor-pointer transition-all duration-300 transform hover:scale-105 relative z-10 ${
              pathname === link.href
                ? "text-[#324CEA]"
                : "text-gray-200 hover:text-white"
            }`}
            style={{
              transitionDelay: isOpen ? `${i * 100}ms` : "0ms",
            }}
            onClick={() => {
              setIsOpen(false);
              router.push(link.href);
            }}
          >
            {link.title}
          </div>
        ))}

        <a
          href="#login"
          onClick={() => setIsOpen(false)}
          className="group relative px-9 py-3 mt-6 rounded-full bg-transparent border border-[#324CEA] text-white text-lg font-bold shadow-[0_0_20px_rgba(50,76,234,0.3)] overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(50,76,234,0.6)] active:scale-95 z-10"
        >
          <button className="group relative px-8 py-3 md:px-10 md:py-4 bg-[#111B22] text-white rounded-full font-bold transition-all shadow-[0_0_20px_rgba(17,27,34,0.1)] hover:shadow-[0_0_30px_rgba(50,76,234,0.3)] hover:-translate-y-1 overflow-hidden text-sm md:text-base">
            {/* Glossy Sheen */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />

            <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors duration-300">
              Member Login
            </span>
          </button>
        </a>
      </div>
    </nav>
  );
}
