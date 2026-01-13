"use client";

import React, { useEffect, useState } from "react";
import { CloseCircle, HambergerMenu, ArrowRight } from "iconsax-react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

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
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  if (pathname === "/") return null;

  const isHomePage = pathname === "/home";

  // --- Dynamic Styles for Main Bar ---
  let navBgClass;
  if (isHomePage) {
    navBgClass = isScrolled
      ? "bg-[#111B22]/90 backdrop-blur-xl border-b border-white/5 shadow-lg py-3"
      : "bg-transparent py-6";
  } else {
    navBgClass =
      "bg-white/90 backdrop-blur-xl border-b border-gray-200 shadow-sm py-3";
  }

  const textColorClass = isHomePage ? "text-white" : "text-[#111B22]";
  const hoverColorClass = isHomePage
    ? "hover:text-white"
    : "hover:text-[#324CEA]";
  const navLinkBorderColor = isHomePage ? "bg-[#324CEA]" : "bg-[#111B22]";

  // Icon color: White if menu is open (since bg is dark) OR if on home page. Dark otherwise.
  const iconColor = isOpen ? "#FFFFFF" : isHomePage ? "#FFFFFF" : "#111B22";

  const logoSrc = isHomePage
    ? "/assets/common/logo-white.png"
    : "/assets/common/logo.png";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-in-out px-6 md:px-12 flex justify-between items-center ${navBgClass}`}
      >
        {/* --- Logo --- */}
        <div
          className="w-32 md:w-40 h-12 relative cursor-pointer shrink-0 z-[102] transition-transform hover:scale-105"
          onClick={() => {
            setIsOpen(false);
            router.push("/home");
          }}
        >
          {/* Force white logo when menu is open because the background is dark */}
          <img
            src={isOpen ? "/assets/common/logo-white.png" : logoSrc}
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

          <a
            href="#login"
            className={`
              px-7 py-2.5 rounded-full text-md font-bold tracking-wider transition-all duration-300 border
              ${
                isHomePage
                  ? isScrolled
                    ? "bg-white/10 text-white border-white/20 hover:bg-[#324CEA] hover:border-[#324CEA]"
                    : "bg-white text-[#111B22] border-white hover:bg-[#324CEA] hover:text-white hover:border-[#324CEA]"
                  : "bg-[#111B22] text-white border-[#111B22] hover:bg-[#324CEA] hover:border-[#324CEA]"
              }
            `}
          >
            Member Login
          </a>
        </div>

        {/* --- Mobile Menu Toggle Button --- */}
        <div className="lg:hidden z-[102] flex items-center">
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
      </nav>

      {/* --- MOBILE MENU OVERLAY & DROP DOWN --- */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* 1. Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] lg:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* 2. Top-Down Dropdown Menu */}
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              // Styling: Dark Theme, Rounded Bottom Corners, Drop Shadow
              className="fixed top-0 left-0 w-full bg-[#111B22] z-[100] rounded-b-[3rem] shadow-2xl overflow-hidden lg:hidden"
            >
              {/* Background Glows for visual appeal */}
              <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-50%] right-[-20%] w-[300px] h-[300px] bg-[#324CEA]/10 rounded-full blur-[80px]" />
                <div className="absolute bottom-[-50%] left-[-20%] w-[300px] h-[300px] bg-[#00CE67]/5 rounded-full blur-[80px]" />
              </div>

              {/* Content Container - Padding top allows space for header */}
              <div className="pt-28 pb-10 px-8 relative z-10 flex flex-col gap-6">
                {/* Navigation Links */}
                <div className="flex flex-col space-y-2">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.title}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
                    >
                      <div
                        className="group flex items-center justify-between py-4 border-b border-white/5 cursor-pointer hover:bg-white/5 px-2 rounded-lg transition-colors"
                        onClick={() => {
                          setIsOpen(false);
                          router.push(link.href);
                        }}
                      >
                        <span
                          className={`text-xl font-medium tracking-wide transition-colors duration-300 ${
                            pathname === link.href
                              ? "text-[#324CEA]"
                              : "text-gray-300 group-hover:text-white"
                          }`}
                        >
                          {link.title}
                        </span>

                        {/* Arrow appears on hover/active */}
                        <ArrowRight
                          size="20"
                          className={`transform transition-all duration-300 ${
                            pathname === link.href
                              ? "text-[#324CEA] opacity-100"
                              : "text-gray-500 opacity-50 group-hover:text-white group-hover:translate-x-1 group-hover:opacity-100"
                          }`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Login Button Area */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mt-4"
                >
                  <a
                    href="#login"
                    onClick={() => setIsOpen(false)}
                    className="block"
                  >
                    <button className="w-full group relative px-6 py-4 bg-[#324CEA] text-white rounded-2xl font-bold transition-all shadow-[0_10px_30px_-10px_rgba(50,76,234,0.4)] hover:shadow-[0_20px_40px_-10px_rgba(50,76,234,0.6)] overflow-hidden">
                      {/* Glossy Sheen */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />

                      <span className="relative z-10 flex items-center justify-center gap-3">
                        Member Login
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </button>
                  </a>
                </motion.div>

                {/* Bottom Handle / Decor */}
                <div className="flex justify-center pt-2">
                  <div className="w-16 h-1.5 bg-white/10 rounded-full"></div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
