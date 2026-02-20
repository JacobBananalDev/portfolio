"use client";

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodeWindowProps {
    title?: string;
    language?: string;
    code: string;
}

export default function CodeWindow({
    title = "untitled.ts",
    language = "typescript",
    code,
}: CodeWindowProps) {
    return (
        <div className="bg-[#111214] border border-white/10 rounded-lg shadow-2xl overflow-hidden w-full">

            {/* Windows Title Bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-[#1A1B1E] border-b border-white/10">
                <span className="text-xs text-neutral-400">
                    {title}
                </span>

                <div className="flex gap-2">
                    <div className="w-3 h-3 bg-neutral-500 rounded-sm" />
                    <div className="w-3 h-3 bg-neutral-500 rounded-sm" />
                    <div className="w-3 h-3 bg-red-500 rounded-sm" />
                </div>
            </div>

            {/* Code Content */}
            <div className="text-sm">
                <SyntaxHighlighter
                    language={language}
                    style={oneDark}
                    showLineNumbers
                    lineNumberStyle={{
                        color: "#555",
                        marginRight: "1rem",
                    }}
                    customStyle={{
                        margin: 0,
                        padding: "1.5rem",
                        background: "transparent",
                    }}
                    codeTagProps={{
                        style: { fontFamily: "var(--font-geist-mono)" },
                    }}
                >
                    {code}
                </SyntaxHighlighter>
            </div>
        </div>
    )
}