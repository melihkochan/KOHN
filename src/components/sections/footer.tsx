"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, XIcon } from "@/components/social-icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const easeOutExpo = [0.16, 1, 0.3, 1] as const;

  return (
    <footer className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-black select-none border-t border-[#111111]">
      <div className="max-w-6xl mx-auto flex flex-col gap-12 md:gap-16">
        
        {/* Top footer section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Logo & Description */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
            className="md:col-span-5 flex flex-col gap-2"
          >
            <span className="text-base md:text-lg font-bold tracking-[0.35em] text-white">
              KOHN
            </span>
            <span className="text-xs text-[#555555] tracking-[0.28em] uppercase">
              Modern Digital Product Studio
            </span>
          </motion.div>

          {/* Core Philosophy statement */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: easeOutExpo }}
            className="md:col-span-4 text-xs md:text-sm text-[#888888] flex flex-col gap-1"
          >
            <span className="text-white font-medium">Built independently.</span>
            <span>Designed for longevity.</span>
          </motion.div>

          {/* Socials & Contact */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: easeOutExpo }}
            className="md:col-span-3 flex flex-col gap-3"
          >
            <span className="text-xs text-[#555555] uppercase tracking-wider font-semibold">
              Connect
            </span>
            <div className="flex flex-col gap-2 text-sm text-[#888888]">
              <a 
                href="mailto:melihkochan00@gmail.com" 
                className="flex items-center gap-2 hover:text-white transition-colors w-fit"
              >
                <Mail className="size-4" />
                melihkochan00@gmail.com
              </a>
              <a 
                href="https://github.com/melihkochan" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 hover:text-white transition-colors w-fit"
              >
                <GithubIcon className="size-4" />
                GitHub
              </a>
              <a 
                href="https://x.com/melihkochan1" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 hover:text-white transition-colors w-fit"
              >
                <XIcon className="size-4" />
                X (Twitter)
              </a>
            </div>
          </motion.div>

        </div>

        {/* Bottom footer section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="border-t border-[#111111] pt-8 flex flex-col md:flex-row md:justify-between gap-4 text-xs text-[#555555]"
        >
          {/* Status Message */}
          <div>
            Currently building our first products. More coming soon.
          </div>

          {/* Copyright & Domain */}
          <div className="flex items-center gap-4">
            <span>© {currentYear} KOHN.</span>
            <a href="https://kohn.studio" className="hover:text-white transition-colors font-mono">
              kohn.studio
            </a>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}
