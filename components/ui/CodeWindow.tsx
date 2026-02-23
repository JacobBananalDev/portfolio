"use client";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface CodeWindowProps {
  title?: string;
  language?: string;
  code: string;
}

export default function CodeWindow({
  title = "engineer.ts",
  language = "typescript",
  code,
}: CodeWindowProps) {
  return (
    <div className="relative w-full rounded-xl bg-[#0f1525]/80 backdrop-blur-md border border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden">

      {/* Subtle Glow Background */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-600/5 to-transparent pointer-events-none" />

      {/* Minimal Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 text-xs text-neutral-500">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>

        <span className="tracking-wide text-neutral-400">
          {title}
        </span>

        <div />
      </div>

      {/* Code */}
      <SyntaxHighlighter
        language={language}
        style={oneDark}
        showLineNumbers
        lineNumberStyle={{
          color: "#3f4654",
          fontSize: "0.75rem",
        }}
        customStyle={{
          margin: 0,
          padding: "1.75rem",
          background: "transparent",
          fontSize: "0.9rem",
        }}
        codeTagProps={{
          style: {
            fontFamily: "var(--font-geist-mono)",
          },
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}