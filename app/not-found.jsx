"use client";

import { useState, useEffect } from "react";
import { Home, TrendingDown } from "lucide-react";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#0B0F19] text-white selection:bg-red-500/30">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-50 z-0 pointer-events-none"></div>
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[100px]"></div>

      {/* Floating symbols */}
      <div className="absolute top-20 left-20 text-gray-700 text-4xl opacity-20 animate-float">
        $
      </div>
      <div className="absolute bottom-40 left-40 text-gray-700 text-2xl opacity-20 animate-float-delayed">
        %
      </div>
      <div className="absolute top-40 right-20 text-gray-700 text-5xl opacity-20 animate-float">
        €
      </div>
      <div className="absolute bottom-20 right-60 text-gray-700 text-3xl opacity-20 animate-float-delayed">
        £
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl w-full px-6 text-center">
        <div className="relative h-80 mb-8 flex items-center justify-center">
          <h1 className="absolute text-[200px] font-black text-white/10 animate-pulse">
            404
          </h1>

          <svg
            viewBox="0 0 400 200"
            className="w-full h-full drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]"
          >
            <defs>
              <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              d="M0,100 L40,90 L80,110 L120,60 L160,80 L200,40 L240,120 L280,140 L320,180 L400,180 L400,200 L0,200 Z"
              fill="url(#chartGradient)"
              className={`opacity-0 ${
                mounted && "animate-[fade-in-up_1s_ease-out_0.5s_forwards]"
              }`}
            />

            <path
              d="M0,100 L40,90 L80,110 L120,60 L160,80 L200,40 L240,120 L280,140 L320,180"
              fill="none"
              stroke="#EF4444"
              strokeWidth="4"
              className={mounted ? "animate-draw" : ""}
            />
          </svg>
        </div>

        <h2 className="text-5xl font-bold bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
          Page Not Found
        </h2>

        <p className="text-gray-400 text-xl mt-4">
          The page you are trying to access does not exist.
        </p>

        <button
          onClick={() => router.push("/")}
          className="mt-10 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:scale-105 transition flex items-center gap-3 mx-auto"
        >
          <Home />
          Return to Home
        </button>
      </div>
    </div>
  );
}
