"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Product {
  id: string;
  name: string;
  type: string;
  year: string;
  status: "in-development" | "released";
  description: string;
  link?: string;
}

export default function Products() {
  const easeOutExpo = [0.16, 1, 0.3, 1] as const;

  // Future-proof products list array
  // Add new products here to automatically display them in the UI
  const productsList: Product[] = [
    {
      id: "kohn-01",
      name: "Product Zero",
      type: "Desktop App / Game",
      year: "2026",
      status: "in-development",
      description: "Our first product is currently in development. More products will follow. Stay tuned.",
    },
  ];

  return (
    <section id="products" className="py-24 md:py-36 px-6 md:px-12 lg:px-24 bg-black select-none border-t border-[#111111]/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="mb-16"
        >
          <span className="text-xs md:text-sm font-semibold tracking-[0.2em] text-[#555555] uppercase">
            04 / Works
          </span>
          <h2 className="text-lg md:text-xl font-medium text-white mt-2">
            Products
          </h2>
        </motion.div>

        {/* Products Table/List Layout */}
        <div className="border-t border-[#111111]">
          {productsList.map((product, index) => {
            const isInDevelopment = product.status === "in-development";

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: easeOutExpo }}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-8 border-b border-[#111111] items-start hover:bg-neutral-950/20 px-2 transition-all duration-300 group"
              >
                {/* Name */}
                <div className="md:col-span-3">
                  <h3 className="text-lg font-medium text-white flex items-center gap-1.5">
                    {product.name}
                    {!isInDevelopment && (
                      <ArrowUpRight className="size-4 text-[#555555] group-hover:text-white transition-colors" />
                    )}
                  </h3>
                  <span className="text-xs text-[#555555] font-mono mt-1 block">
                    {product.type}
                  </span>
                </div>

                {/* Description */}
                <div className="md:col-span-5 text-sm sm:text-base text-[#888888] leading-relaxed">
                  {product.description}
                </div>

                {/* Year */}
                <div className="md:col-span-2 text-xs md:text-sm text-[#555555] font-mono">
                  {product.year}
                </div>

                {/* Status Indicator */}
                <div className="md:col-span-2 flex items-center md:justify-end gap-2 text-xs md:text-sm">
                  {isInDevelopment ? (
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1c1c1e] bg-neutral-950 font-mono text-xs text-[#888888]">
                      {/* Pulse circle animation */}
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-neutral-400"></span>
                      </span>
                      In Dev
                    </div>
                  ) : (
                    <a
                      href={product.link}
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white bg-white font-mono text-xs text-black font-medium hover:bg-neutral-200 transition-colors"
                    >
                      Available
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
