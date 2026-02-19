import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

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
    default: "Jacob Bananal",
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
          bg-[#0A0A0A]
          text-[#EAEAEA]
          min-h-screen`}
      >
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
