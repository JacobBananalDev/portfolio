"use client";

import { useEffect, useState } from "react";

export default function BootLoader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let value = 0;

    const interval = setInterval(() => {
      value += 5;
      setProgress(value);

      if (value >= 100) {
        clearInterval(interval);
        setTimeout(() => setDone(true), 300);
      }
    }, 30); // total ~600ms

    return () => clearInterval(interval);
  }, []);

  if (done) return null;

  return (
    <div className="fixed inset-0 z-9999 bg-[#0c0f16] flex items-center justify-center">
      <div className="w-75">
        <p className="text-lg tracking-widest text-neutral-400 mb-4 text-center">
          INITIALIZING SYSTEM
        </p>

        <div className="h-8 rounded-md bg-white/10 overflow-hidden">
          <div
            className="h-full bg-blue-500 transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}