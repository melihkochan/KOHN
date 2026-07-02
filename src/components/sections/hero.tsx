"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail, ChevronDown } from "lucide-react";
import { GithubIcon, XIcon } from "@/components/social-icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Hero() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Premium animation transitions (cubic-bezier)
  const easeOutExpo = [0.16, 1, 0.3, 1] as const;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: easeOutExpo,
      },
    },
  };

  const navVariants = {
    hidden: { opacity: 0, y: -10 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: easeOutExpo,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between px-6 md:px-12 lg:px-24 py-6 bg-black overflow-hidden select-none">
      {/* Header/Navbar */}
      <motion.header
        variants={navVariants}
        initial="hidden"
        animate="show"
        className="w-full flex items-center justify-between z-50 h-16"
      >
        <a
          href="#"
          className="text-lg md:text-xl font-bold tracking-[0.35em] text-white hover:opacity-80 transition-opacity"
        >
          KOHN
        </a>
        <nav className="flex items-center gap-6 md:gap-8">
          <a
            href="#about"
            className="text-xs md:text-sm font-medium text-[#888888] hover:text-white transition-all duration-300 hover:underline underline-offset-4 decoration-neutral-800"
          >
            About
          </a>
          <a
            href="#products"
            className="text-xs md:text-sm font-medium text-[#888888] hover:text-white transition-all duration-300 hover:underline underline-offset-4 decoration-neutral-800"
          >
            Products
          </a>
          <a
            href="mailto:melihkochan00@gmail.com"
            className="text-xs md:text-sm font-medium text-[#888888] hover:text-white transition-all duration-300 hover:underline underline-offset-4 decoration-neutral-800"
          >
            Contact
          </a>
        </nav>
      </motion.header>

      {/* Main Content Area - Left aligned, slightly lower top offset */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex-grow flex flex-col justify-center max-w-4xl w-full z-10 py-12 md:py-24 pt-24 md:pt-32"
      >
        <motion.div variants={itemVariants} className="mb-4">
          <span className="text-xs md:text-sm font-semibold tracking-[0.28em] text-[#555555] uppercase">
            Modern Digital Product Studio
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl md:text-8xl font-medium tracking-tight text-white leading-[1.05] mb-8"
        >
          Small products.
          <br />
          Exceptional execution.
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg md:text-xl text-[#888888] max-w-2xl leading-relaxed mb-8"
        >
          KOHN is an independent digital product studio creating polished games,
          apps and software designed to be used, enjoyed and remembered.
        </motion.p>

        {/* Thin Grey Line & Brand Signature */}
        <motion.div
          variants={itemVariants}
          className="w-full max-w-sm mb-10"
        >
          <div className="h-[1px] bg-[#111111] w-full mb-6" />
          <div className="text-[13px] font-medium text-[#555555] tracking-wide leading-relaxed uppercase">
            Build less.
            <br />
            Build better.
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 relative">
          <a
            href="#products"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 px-6 rounded-full bg-white text-black! font-semibold hover:bg-neutral-200 transition-all hover:scale-[1.02] active:scale-[0.98] duration-300 cursor-pointer text-sm flex items-center justify-center"
            )}
          >
            Products
            <ArrowDown className="ml-1 size-4 opacity-80" />
          </a>

          <div className="relative">
            <Button
              onClick={() => setIsContactOpen(!isContactOpen)}
              size="lg"
              variant="outline"
              className="h-12 px-6 rounded-full border border-[#1c1c1e] bg-transparent text-white font-medium hover:bg-neutral-900 transition-all hover:scale-[1.02] active:scale-[0.98] duration-300 cursor-pointer text-sm flex items-center gap-1.5"
            >
              Contact
              <ChevronDown
                className={`size-4 opacity-60 transition-transform duration-300 ${
                  isContactOpen ? "rotate-180" : ""
                }`}
              />
            </Button>

            {isContactOpen && (
              <>
                {/* Backdrop overlay to close dropdown */}
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setIsContactOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: easeOutExpo }}
                  className="absolute left-0 mt-2 w-max min-w-full rounded-xl border border-[#1c1c1e] bg-[#0a0a0a] p-1.5 shadow-2xl z-30"
                >
                  <a
                    href="mailto:melihkochan00@gmail.com"
                    className="flex items-center gap-2.5 px-3 py-2 text-sm text-[#888888] hover:text-white rounded-lg hover:bg-neutral-900/60 transition-all whitespace-nowrap"
                  >
                    <Mail className="size-4" />
                    melihkochan00@gmail.com
                  </a>
                  <a
                    href="https://github.com/melihkochan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-3 py-2 text-sm text-[#888888] hover:text-white rounded-lg hover:bg-neutral-900/60 transition-all whitespace-nowrap"
                  >
                    <GithubIcon className="size-4" />
                    GitHub
                  </a>
                  <a
                    href="https://x.com/melihkochan1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-3 py-2 text-sm text-[#888888] hover:text-white rounded-lg hover:bg-neutral-900/60 transition-all whitespace-nowrap"
                  >
                    <XIcon className="size-4" />
                    X (Twitter)
                  </a>
                </motion.div>
              </>
            )}
          </div>
        </motion.div>

        {/* Status Line */}
        <motion.div 
          variants={itemVariants} 
          className="mt-16 flex items-center gap-2.5 text-xs font-mono text-[#555555]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-neutral-400"></span>
          </span>
          <span>Independent since 2026 / Building our first products</span>
        </motion.div>
      </motion.div>

      {/* Decorative subtle visual anchor indicating scroll direction */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 1, duration: 1 }}
        className="w-full flex justify-center py-4"
      >
        <a href="#about" className="text-[#555555] hover:text-white transition-colors duration-300">
          <ArrowDown className="size-5 animate-pulse" />
        </a>
      </motion.div>
    </section>
  );
}


