"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const TIMELINE = [
  {
    year: "2023",
    title: "Beginnings Startup",
    desc: "Raahi Zeera was founded with a vision to bring authentic Indian jeera taste to modern consumers in a premium carbonated format.",
  },
  {
    year: "2024",
    title: "Brand Story",
    desc: "Launched across Delhi NCR and major cities, gaining recognition for authentic taste and premium packaging.",
  },
  {
    year: "2024",
    title: "Growers",
    desc: "Partnered with local jeera farmers and spice growers to ensure the finest quality cumin seeds for our beverages.",
  },
  {
    year: "2025",
    title: "Visionary Timeline",
    desc: "Expanding nationally with 500+ distributors and 10,000+ retail outlets across India, targeting pan-India presence.",
  },
];

export default function BrandStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Background pattern */}
            <div className="relative bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] rounded-3xl p-10 overflow-hidden min-h-[400px] flex items-center justify-center">
              <div className="absolute inset-0 opacity-10">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute rounded-full border-2 border-white"
                    style={{
                      width: `${(i + 1) * 80}px`,
                      height: `${(i + 1) * 80}px`,
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  />
                ))}
              </div>

              {/* Ingredient visuals */}
              <div className="relative z-10 grid grid-cols-2 gap-6">
                {[
                  { emoji: "🌰", label: "Jeera" },
                  { emoji: "🍋", label: "Lemon" },
                  { emoji: "🌿", label: "Mint" },
                  { emoji: "💧", label: "Mineral Water" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.15 }}
                    whileHover={{ scale: 1.1 }}
                    className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20"
                  >
                    <span className="text-5xl">{item.emoji}</span>
                    <span className="text-white text-sm font-semibold">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              {[
                { value: "100%", label: "Natural" },
                { value: "0", label: "Artificial Colors" },
                { value: "500+", label: "Retail Partners" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="text-center bg-[#F1F8E9] rounded-2xl py-4 px-2"
                >
                  <p className="text-2xl font-black text-[#1B5E20]">{stat.value}</p>
                  <p className="text-xs text-[#555] font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-[#4CAF50] font-bold tracking-[0.3em] uppercase text-sm mb-3">Section 4</p>
            <h2 className="text-4xl sm:text-5xl font-black text-[#1B5E20] mb-4">
              Brand Story
            </h2>
            <p className="text-[#555] mb-10 leading-relaxed">
              Born from a passion for authentic Indian flavors, Raahi Zeera brings the timeless taste of jeera soda into the modern era.
            </p>

            {/* Timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#4CAF50] to-transparent" />

              <div className="space-y-8">
                {TIMELINE.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.2 }}
                    className="relative flex gap-6"
                  >
                    {/* Dot */}
                    <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#4CAF50] to-[#2E7D32] flex items-center justify-center shadow-lg shadow-green-300/40">
                      <span className="text-white font-black text-xs">{item.year.slice(2)}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-2">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-[#4CAF50]">{item.year}</span>
                      </div>
                      <h3 className="font-bold text-[#1B5E20] text-lg mb-1">{item.title}</h3>
                      <p className="text-sm text-[#666] leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
