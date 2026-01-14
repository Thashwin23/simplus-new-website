// app/layout.js
import "./globals.css";
import Footer from "./components/Footer";
import NavBar from "./components/common/NavBar";
import { DM_Sans } from "next/font/google";

// 1. ADD THE VARIABLE BACK
const dm_sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans", // <--- REQUIRED for Tailwind
});

export const metadata = {
  title: "Simplus: Strategic Investing & Market Insights",
  description: "Your simple path to smart investing.",

  // ---------- FAVICON & APP ICONS ----------
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },

  // ---------- OPEN GRAPH (For WhatsApp, Facebook, LinkedIn) ----------
  openGraph: {
    title: "Simplus: Strategic Investing & Market Insights",
    description:
      "Your simple path to smart investing. Explore transparent brokerage structures, detailed market resources, and expert strategies for long-term growth..",
    url: "implus-new-website-test.vercel.app",
    siteName: "Simplus",
    images: [
      {
        url: "/og-image.png", // Place this file inside /public
        width: 1200,
        height: 630,
        alt: "Simplus - Smart Investing",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // ---------- TWITTER PREVIEW ----------
  twitter: {
    card: "summary_large_image",
    title: "Simplus - Simple Investing",
    description: "Your simple path to smart investing.",
    images: ["/og-image.png"],
  },

  // ---------- ANDROID / WINDOWS THEMES ----------
  themeColor: "#ffffff",
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        // 2. Add dm_sans.variable (so Tailwind can see it)
        // 3. Remove the "!" typo after className
        className={`${dm_sans.variable} ${dm_sans.className} antialiased`}
      >
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
