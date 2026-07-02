"use client";

import { motion } from "framer-motion";

export default function Philosophy() {
  const easeOutExpo = [0.16, 1, 0.3, 1] as const;

  const cards = [
    {
      number: "01",
      title: "Small. Focused. Finished.",
      description: "We avoid bloat. Every project is scoped with razor-sharp precision and finished to absolute completion before it leaves our hands."
    },
    {
      number: "02",
      title: "Craft quality over quantity.",
      description: "We work slowly on a few select things rather than rushing many. Our pride is in the execution, pixel alignment, and user feelings."
    },
    {
      number: "03",
      title: "Build. Ship. Repeat.",
      description: "We maintain constant forward momentum. Polish is nothing without release. We put software in users' hands, learn, and iterate."
    }
  ];

  return (
    <section id="philosophy" className="py-24 md:py-36 px-6 md:px-12 lg:px-24 bg-black select-none border-t border-[#111111]/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="mb-16"
        >
          <span className="text-xs md:text-sm font-semibold tracking-[0.2em] text-[#555555] uppercase">
            03 / Philosophy
          </span>
          <h2 className="text-lg md:text-xl font-medium text-white mt-2">
            How we work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: easeOutExpo }}
              whileHover={{ 
                y: -3,
                backgroundColor: "#0d0d0d",
                borderColor: "#2c2c2e"
              }}
              className="flex flex-col justify-between p-8 md:p-10 rounded-2xl border border-[#111111] bg-[#050505] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group"
            >
              <div>
                <span className="text-xs font-mono text-[#555555] group-hover:text-[#888888] transition-colors duration-500">
                  {card.number}
                </span>
                <h3 className="text-xl md:text-2xl font-medium text-[#888888] group-hover:text-white transition-colors duration-500 mt-6 leading-snug">
                  {card.title}
                </h3>
              </div>
              <p className="text-sm md:text-base text-[#555555] group-hover:text-[#888888] transition-colors duration-500 mt-8 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
