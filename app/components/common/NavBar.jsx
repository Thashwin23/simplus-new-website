"use client";

import React, { useEffect, useState } from "react";
import { CloseCircle, HambergerMenu } from "iconsax-react";
import { usePathname, useRouter } from "next/navigation";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Navigation Links
  const navLinks = [
    { title: "About", href: "/about" },
    { title: "Philosophy", href: "/philosophy" },
    { title: "Brokerage Structure", href: "/brokerage" },
    { title: "Disclosures", href: "/disclosures" },
  ];

  // --- Logic: Handle Scroll & Page Changes ---
  useEffect(() => {
    // 1. If we are on the Home Page ("/"), handle transparency based on scroll
    if (pathname === "/" || pathname==="/home") {
      const handleScroll = () => {
        if (window.scrollY > 50) {
          setIsScrolled(true);
        } else {
          setIsScrolled(false);
        }
      };

      // Set initial state based on current scroll
      handleScroll();

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    } 
    
    // 2. If we are on ANY other page, force the "Scrolled" look (White Bg) immediately
    else {
      setIsScrolled(true);
    }
  }, [pathname]); // Re-run this effect whenever the URL path changes

  // Styles based on state
  // isScrolled is TRUE when: (Home Page + Scrolled Down) OR (Any Other Page)
  const navBgClass = isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5";
  const textColorClass = isScrolled ? "text-[#111B22]" : "text-white";
  const logoFilter = isScrolled ? "" : "brightness-0 invert"; // Inverts logo to white on transparent bg

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out px-6 md:px-12 flex justify-between items-center ${navBgClass}`}
      >
        {/* --- Logo --- */}
        <div
          className="w-32 md:w-40 h-12 relative cursor-pointer shrink-0 transition-transform hover:scale-105"
          onClick={() => router.push("/")}
        >
          {/* Note: Ensure your logo is visible on dark/light backgrounds. 
              The filter below assumes a dark logo that needs to turn white on transparent bg. 
              Remove `filter: logoFilter` if your logo is already colored/visible. */}
          <img
            src={"/assets/common/logo.png"}
            alt="Company Logo"
            className={`object-contain w-full h-full transition-all duration-300`}
            style={{ filter: logoFilter }} 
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
                  className={`text-sm font-semibold tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "text-[#324CEA]" // Active Color (Purple) - Global
                      : isScrolled
                      ? "text-[#111B22] hover:text-[#324CEA]" // Normal Page or Scrolled Home
                      : "text-white/90 hover:text-white" // Transparent Home Top
                  }`}
                >
                  {link.title}
                </span>
                
                {/* Sliding Underline Animation */}
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-[#324CEA] transition-all duration-300 ease-out ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </div>
            );
          })}

          {/* Login Button */}
          <a
            href="#login"
            className={`
              px-8 py-2.5 rounded-full text-sm font-bold tracking-wider transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5
              ${
                isScrolled
                  ? "bg-[#111B22] text-white hover:bg-[#324CEA]"
                  : "bg-white text-[#111B22] hover:bg-[#324CEA] hover:text-white"
              }
            `}
          >
            Member Login
          </a>
        </div>

        {/* --- Mobile Menu Button --- */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-1 rounded-md transition-colors ${textColorClass}`}
          >
            {isOpen ? (
              // Ensure close icon is visible when menu is open (menu is white)
              <CloseCircle size={32} className="text-[#111B22]" />
            ) : (
              <HambergerMenu size={32} />
            )}
          </button>
        </div>

        {/* --- Mobile Menu (Dropdown) --- */}
        <div
          className={`
            absolute top-0 left-0 w-full bg-white shadow-2xl transition-all duration-500 ease-in-out -z-10 flex flex-col items-center justify-center gap-8 overflow-hidden
            ${isOpen ? "h-screen opacity-100" : "h-0 opacity-0"}
          `}
        >
          {navLinks.map((link) => (
            <div
              key={link.title}
              className={`text-2xl font-bold tracking-tight cursor-pointer transition-colors ${
                pathname === link.href ? "text-[#324CEA]" : "text-[#111B22]"
              }`}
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
            className="bg-[#324CEA] text-white px-10 py-4 rounded-full text-lg font-bold shadow-lg mt-4"
            onClick={() => setIsOpen(false)}
          >
            Member Login
          </a>
        </div>
      </nav>
    </>
  );
}