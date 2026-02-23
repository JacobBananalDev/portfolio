import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiCode } from "react-icons/hi";
import pkg from "../../package.json";

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-[#0b1120]">
      
      {/* Subtle top gradient line */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-blue-500/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">

          {/* Brand */}
          <div className="flex items-center gap-3 text-neutral-300">
            <HiCode className="text-blue-400 text-xl" />
            <span className="font-medium">Jacob Bananal</span>
          </div>

          {/* Copyright + Version */}
          <div className="text-sm text-neutral-500 text-center">
            © {new Date().getFullYear()} Jacob Bananal
            <span className="mx-2">•</span>
            <span className="text-neutral-600">v{pkg.version}</span>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/JacobBananalDev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-white transition-colors"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/jacob-bananal-76a418217/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-white transition-colors"
            >
              <FaLinkedin size={18} />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}