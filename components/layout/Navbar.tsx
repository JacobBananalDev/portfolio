import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-[#1E1E1E]">
      <div className="mx-auto max-w-5xl px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-medium tracking-tight hover:text-white transition-colors"
        >
          jacobbananal.dev
        </Link>

        <div className="flex items-center gap-8 text-sm text-[#6B7280]">
          <Link
            href="/projects"
            className="hover:text-white transition-colors"
          >
            Projects
          </Link>

          <Link
            href="/about"
            className="hover:text-white transition-colors"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="hover:text-white transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
