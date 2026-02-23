"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0b0f1a]/95 backdrop-blur-md border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <span
            className={`text-lg transition ${
              pathname === "/"
                ? "text-blue-500"
                : "text-neutral-400 group-hover:text-white"
            }`}
          >
            &lt;/&gt;
          </span>
          <span className="text-neutral-200 font-medium tracking-tight">
            jacobbananal.dev
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-4">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition duration-200 ${
                  active
                    ? "text-blue-400 font-medium"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {active ? `<${item.name}/>` : item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Icons (Desktop) */}
        <div className="hidden md:flex items-center gap-6 text-neutral-400 text-lg">
          <a
            href="https://www.linkedin.com/in/jacob-bananal-76a418217/"
            target="_blank"
            className="hover:text-white transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/JacobBananalDev"
            target="_blank"
            className="hover:text-white transition"
          >
            <FaGithub />
          </a>
          <a
            href="bananal.r.jacob@gmail.com"
            className="hover:text-white transition"
          >
            <HiOutlineMail />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-neutral-300 text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden border-t border-white/5 bg-[#0b0f1a]/95 px-6 pb-6 pt-4 space-y-4">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block py-3 text-base transition ${
                  active
                    ? "text-blue-400 font-medium"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {active ? `<${item.name}/>` : item.name}
              </Link>
            );
          })}

          <div className="flex gap-6 pt-4 text-neutral-400 text-xl">
            <FaLinkedin />
            <FaGithub />
            <HiOutlineMail />
          </div>
        </div>
      )}
    </header>
  );
}
