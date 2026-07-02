"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

export default function Principles() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const easeOutExpo = [0.16, 1, 0.3, 1] as const;

  const principlesList = [
    "Small products.",
    "Exceptional execution.",
    "Long-term thinking.",
    "Ship relentlessly.",
    "Never overcomplicate.",
  ];

  return (
    <section 
      id="principles" 
      ref={containerRef}
      className="py-32 md:py-48 px-6 md:px-12 lg:px-24 bg-black select-none border-t border-[#111111]/30"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="mb-12 md:mb-20"
        >
          <span className="text-xs md:text-sm font-semibold tracking-[0.2em] text-[#555555] uppercase">
            02 / Manifesto
          </span>
          <h2 className="text-lg md:text-xl font-medium text-[#888888] mt-2">
            Our Principles
          </h2>
        </motion.div>

        <div className="flex flex-col gap-6 sm:gap-8 md:gap-12">
          {principlesList.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0.2, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-20% 0px -20% 0px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.05, 
                ease: easeOutExpo 
              }}
              className="group"
            >
              <p className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-none text-white transition-colors duration-500 group-hover:text-white dark:text-neutral-700 dark:group-hover:text-white [&.active]:text-white">
                {principle}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
