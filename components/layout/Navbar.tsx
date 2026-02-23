"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Code2, Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6">
      <nav className="w-full max-w-6xl backdrop-blur-md bg-black/60 border border-white/10 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.5)]">

        <div className="flex justify-between items-center px-6 py-4">

          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-wide text-white hover:text-blue-400 transition-colors"
            onClick={() => setOpen(false)}
          >
            <Code2 className="w-4 h-4 text-blue-400" />
            jacobbananal.dev
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-10 text-sm text-neutral-400">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative group transition-colors duration-300 ${
                    isActive ? "text-white" : "hover:text-white"
                  }`}
                >
                  {link.name}

                  <span
                    className={`absolute left-0 -bottom-1 h-0.5 bg-blue-500 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </Link>
              );
            })}
          </div>

          {/* Desktop Resume */}
          <Link
            href="/resume.pdf"
            target="_blank"
            className="hidden md:inline-flex items-center bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium px-4 py-2 rounded-md transition-all duration-300"
          >
            Resume
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden border-t border-white/10 px-6 py-4 space-y-4 text-neutral-300 bg-black/70 backdrop-blur-md rounded-b-xl">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block text-sm ${
                    isActive ? "text-white" : "hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <Link
              href="/resume.pdf"
              target="_blank"
              className="block text-sm text-blue-400 hover:text-blue-300"
              onClick={() => setOpen(false)}
            >
              Resume
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
}