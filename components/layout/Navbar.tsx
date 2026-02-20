import Link from "next/link";

export default function Navbar() {
  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center">
      <nav className="w-[90%] max-w-5xl backdrop-blur-md bg-white/5 border border-white/10 rounded-full px-8 py-4 flex justify-between items-center">
        <Link
          href="/"
          className="text-sm tracking-wide font-medium hover:text-white transition-colors"
        >
          jacobbananal.dev
        </Link>

        <div className="flex gap-8 text-sm text-neutral-400">
          <Link href="/projects" className="hover:text-white transition-colors">
            Projects
          </Link>
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
        </div>
      </nav>
    </div>
  );
}