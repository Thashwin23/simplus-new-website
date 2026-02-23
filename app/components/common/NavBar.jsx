"use client";

import React, { useEffect, useState } from "react";
import { CloseCircle, HambergerMenu, ArrowRight } from "iconsax-react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom"; // Added for professional modal layering
import { X } from "lucide-react";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoginPortalPending, setIsLoginPortalPending] = useState(false); // State for the "Coming Soon" modal
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false); // To handle hydration for portal
  const router = useRouter();
  const pathname = usePathname();

  const navLinks = [
    { title: "About", href: "/about" },
    { title: "Philosophy", href: "/philosophy" },
    { title: "Commission Structure", href: "/commission" },
    { title: "Disclosures", href: "/disclosures" },
  ];

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Lock body scroll when menu or modal is open
  useEffect(() => {
    if (isOpen || isLoginPortalPending) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen, isLoginPortalPending]);

  if (pathname === "/") return null;

  const isHomePage = pathname === "/home";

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
  const hamburgerColor = isHomePage ? "#FFFFFF" : "#111B22";
  const logoSrc = isHomePage
    ? "/assets/common/logo-white.png"
    : "/assets/common/logo.png";

  // --- SUB-COMPONENT: Coming Soon Modal ---
  const renderComingSoonModal = () => (
    <AnimatePresence>
      {isLoginPortalPending && (
        <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0a0f14]/40 backdrop-blur-[2px]"
            onClick={() => setIsLoginPortalPending(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="relative w-full max-w-xs bg-white rounded-xl shadow-2xl z-[1000000] p-12 text-center"
          >
            <button
              onClick={() => setIsLoginPortalPending(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 transition-colors"
            >
              <X size={18} />
            </button>
            <p className="text-[#111B22] font-bold text-lg">
              Will be updated soon
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 px-6 md:px-12 flex justify-between items-center ${navBgClass}`}
      >
        <div
          className={`w-32 md:w-40 h-12 relative cursor-pointer shrink-0 z-[102] transition-transform hover:scale-105 ${isOpen ? "opacity-0" : "opacity-100"}`}
          onClick={() => {
            setIsOpen(false);
            router.push("/home");
          }}
        >
          <img
            src={logoSrc}
            alt="Company Logo"
            className="object-contain w-full h-full"
          />
        </div>

        {/* --- Desktop Nav Bar --- */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <div
              key={link.title}
              onClick={() => router.push(link.href)}
              className="relative group cursor-pointer"
            >
              <span
                className={`text-lg font-medium tracking-wide transition-colors ${pathname === link.href ? "text-[#324CEA]" : `${textColorClass} ${hoverColorClass} opacity-90 hover:opacity-100`}`}
              >
                {link.title}
              </span>
              <span
                className={`absolute -bottom-1 left-0 h-[2px] transition-all duration-300 ${pathname === link.href ? "w-full bg-[#324CEA]" : `w-0 group-hover:w-full ${navLinkBorderColor}`}`}
              />
            </div>
          ))}

          {/* Member Login Button (Desktop) */}
          <button
            onClick={() => setIsLoginPortalPending(true)}
            className={`px-7 py-2.5 rounded-full text-md font-bold tracking-wider transition-all duration-300 border ${
              isHomePage
                ? isScrolled
                  ? "bg-white/10 text-white border-white/20 hover:bg-[#324CEA]"
                  : "bg-white text-[#111B22] border-white hover:bg-[#324CEA] hover:text-white"
                : "bg-[#111B22] text-white border-[#111B22] hover:bg-[#324CEA]"
            }`}
          >
            Member Login
          </button>
        </div>

        <div
          className={`lg:hidden z-[102] flex items-center ${isOpen ? "opacity-0" : "opacity-100"}`}
        >
          <button
            onClick={() => setIsOpen(true)}
            className="p-1 active:scale-95 transition-transform"
          >
            <HambergerMenu size="32" color={hamburgerColor} />
          </button>
        </div>
      </nav>

      {/* --- MOBILE MENU --- */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110] lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className="fixed top-0 left-0 w-full bg-white z-[120] shadow-2xl overflow-hidden lg:hidden flex flex-col"
            >
              <div className="flex justify-between items-center px-6 pt-6 pb-4 border-b border-gray-100">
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
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 active:scale-95"
                >
                  <CloseCircle size="32" color="#111B22" variant="Bold" />
                </button>
              </div>

              <div className="px-8 pt-8 pb-10 flex flex-col gap-6">
                <div className="flex flex-col space-y-2">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                    >
                      <div
                        className="group flex items-center justify-between py-3 border-b border-gray-100 cursor-pointer"
                        onClick={() => {
                          setIsOpen(false);
                          router.push(link.href);
                        }}
                      >
                        <span
                          className={`text-lg font-bold tracking-wide transition-colors ${pathname === link.href ? "text-[#324CEA]" : "text-[#111B22] group-hover:text-[#324CEA]"}`}
                        >
                          {link.title}
                        </span>
                        <ArrowRight
                          size="20"
                          className={`transform transition-all ${pathname === link.href ? "text-[#324CEA] opacity-100" : "text-gray-400 group-hover:text-[#324CEA] group-hover:translate-x-1"}`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Member Login Button (Mobile) */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-4"
                >
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setIsLoginPortalPending(true);
                    }}
                    className="w-full group relative px-6 py-4 bg-[#111B22] text-white rounded-full font-bold transition-all shadow-lg hover:bg-[#324CEA] overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      Member Login
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Render the portal-based modal */}
      {mounted && createPortal(renderComingSoonModal(), document.body)}
    </>
  );
}
