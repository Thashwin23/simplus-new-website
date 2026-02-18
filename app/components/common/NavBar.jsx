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

  // --- Dynamic Styles for Main Bar (Closed State) ---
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

  // Icon color for the Hamburger Menu (when closed)
  const hamburgerColor = isHomePage ? "#FFFFFF" : "#111B22";

  const logoSrc = isHomePage
    ? "/assets/common/logo-white.png"
    : "/assets/common/logo.png";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-in-out px-6 md:px-12 flex justify-between items-center ${navBgClass}`}
      >
        {/* --- Logo (Visible when menu is closed) --- */}
        <div
          className={`w-32 md:w-40 h-12 relative cursor-pointer shrink-0 z-[102] transition-transform hover:scale-105 ${
            isOpen ? "opacity-0" : "opacity-100"
          }`} // Hide main logo when menu opens to avoid duplication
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

          <a
            href="https://app.simpluswealth.com/"
            target="_blank"
            rel="noopener noreferrer"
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

        {/* --- Mobile Menu Toggle Button (Visible when closed) --- */}
        <div
          className={`lg:hidden z-[102] flex items-center ${
            isOpen ? "opacity-0" : "opacity-100"
          }`}
        >
          <button
            onClick={() => setIsOpen(true)}
            className="p-1 focus:outline-none transition-transform active:scale-95"
          >
            <HambergerMenu size="32" color={hamburgerColor} variant="Linear" />
          </button>
        </div>
      </nav>

      {/* --- MOBILE MENU (LIGHT THEME) --- */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* 1. Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110] lg:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* 2. Top-Down Dropdown Menu (White, Square Bottom) */}
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              // Light Background, Square corners (removed rounded-b)
              className="fixed top-0 left-0 w-full bg-white z-[120] shadow-2xl overflow-hidden lg:hidden flex flex-col"
            >
              {/* --- Mobile Menu Header (Logo Left, Close Right) --- */}
              <div className="flex justify-between items-center px-6 pt-6 pb-4 border-b border-gray-100">
                {/* Logo (Always dark logo for white menu) */}
                <div
                  className="w-36 h-16 relative cursor-pointer"
                  onClick={() => {
                    setIsOpen(false);
                    router.push("/home");
                  }}
                >
                  <img
                    src="/assets/common/logo.png"
                    alt="Logo"
                    className="object-contain w-full h-full"
                  />
                </div>

                {/* Close Button (Dark Icon) */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 focus:outline-none transition-transform active:scale-95"
                >
                  <CloseCircle size="32" color="#111B22" variant="Bold" />
                </button>
              </div>

              {/* --- Menu Links --- */}
              <div className="px-8 pt-8 pb-10 flex flex-col gap-6">
                <div className="flex flex-col space-y-2">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
                    >
                      <div
                        className="group flex items-center justify-between py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 px-2 rounded-lg transition-colors"
                        onClick={() => {
                          setIsOpen(false);
                          router.push(link.href);
                        }}
                      >
                        <span
                          className={`text-lg font-bold tracking-wide transition-colors duration-300 ${
                            pathname === link.href
                              ? "text-[#324CEA]"
                              : "text-[#111B22] group-hover:text-[#324CEA]"
                          }`}
                        >
                          {link.title}
                        </span>

                        <ArrowRight
                          size="20"
                          className={`transform transition-all duration-300 ${
                            pathname === link.href
                              ? "text-[#324CEA] opacity-100"
                              : "text-gray-400 opacity-50 group-hover:text-[#324CEA] group-hover:translate-x-1 group-hover:opacity-100"
                          }`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* --- Login Button (Rounded Pill) --- */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-4"
                >
                  <a
                    href="https://app.simpluswealth.com/"
                    onClick={() => setIsOpen(false)}
                    className="block"
                  >
                    <button className="w-full group relative px-6 py-4 bg-[#111B22] text-white rounded-full font-bold transition-all shadow-lg hover:bg-[#324CEA] overflow-hidden">
                      {/* Glossy Sheen */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />

                      <span className="relative z-10 flex items-center justify-center gap-3">
                        Member Login
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </button>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
