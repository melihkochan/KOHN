"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  const easeOutExpo = [0.16, 1, 0.3, 1] as const;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 select-none font-sans">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: easeOutExpo }}
        className="flex flex-col items-center gap-6 text-center"
      >
        <span className="text-xs font-mono tracking-[0.2em] text-[#555555] uppercase">
          404 Error
        </span>
        
        <h1 className="text-2xl md:text-3xl font-medium tracking-tight text-[#888888]">
          Nothing here.
        </h1>

        <Link
          href="/"
          className="mt-4 px-5 py-2.5 rounded-full border border-[#1c1c1e] bg-neutral-950 text-xs sm:text-sm font-medium tracking-tight text-white hover:bg-neutral-900 transition-all duration-300"
        >
          Back Home
        </Link>
      </motion.div>
    </div>
  );
}
