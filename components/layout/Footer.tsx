export default function Footer() {
  return (
    <footer className="mt-40 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-neutral-100">
        <div>© {new Date().getFullYear()} Jacob Bananal</div>

        <div className="flex gap-6">
          <a
            href="https://github.com/YOUR_GITHUB"
            target="_blank"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/YOUR_LINKEDIN"
            target="_blank"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
