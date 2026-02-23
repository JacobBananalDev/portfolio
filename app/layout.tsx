import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import BootLoader from "@/components/ui/BootLoader";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Jacob Bananal | Software Engineer",
    template: "%s | Jacob Bananal",
  },
  description:
    "Software Engineer specializing in .NET, WPF modernization, and secure backend systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          antialiased
          relative
          bg-[#0a0f1c]
          text-[#EAEAEA]
          min-h-screen
          pt-32`}
      >
        {/* Global Ambient Glow */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div
            className="absolute top-[-20%] left-[-10%] w-300 h-300 
                    bg-blue-600/15 blur-[220px] rounded-full"
          />

          <div
            className="absolute bottom-[-25%] right-[-15%] w-250 h-250 
                    bg-blue-500/10 blur-[200px] rounded-full"
          />
        </div>
        <BootLoader />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
