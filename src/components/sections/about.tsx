"use client";

import { motion } from "framer-motion";

export default function About() {
  const easeOutExpo = [0.16, 1, 0.3, 1] as const;

  return (
    <section id="about" className="py-24 md:py-36 px-6 md:px-12 lg:px-24 bg-black border-t border-[#111111]/30 select-none">
      <div className="max-w-4xl mx-auto flex flex-col md:grid md:grid-cols-3 gap-12 md:gap-24">
        {/* Left column: section title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="col-span-1"
        >
          <h2 className="text-xs md:text-sm font-semibold tracking-[0.2em] text-[#555555] uppercase">
            01 / Focus
          </h2>
          <h3 className="text-lg md:text-xl font-medium text-white mt-2">
            Built with intention.
          </h3>
        </motion.div>

        {/* Right column: content details */}
        <div className="col-span-2 flex flex-col gap-8">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: easeOutExpo }}
            className="text-lg sm:text-xl text-[#888888] leading-relaxed font-light"
          >
            KOHN is an independent digital product studio focused on creating polished experiences across games, mobile apps and software.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: easeOutExpo }}
            className="text-lg sm:text-xl text-[#888888] leading-relaxed font-light"
          >
            We believe simple products executed exceptionally well always outlast complicated ideas.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3, ease: easeOutExpo }}
            className="mt-4 pt-6 border-t border-[#111111]"
          >
            <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
              We don't chase trends.
              <br />
              We build products that deserve to exist.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
