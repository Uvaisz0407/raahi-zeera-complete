"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const ITEMS = [
  { color: "from-[#1B5E20] to-[#2E7D32]", emoji: "🎉", label: "Product Launch" },
  { color: "from-[#0D47A1] to-[#1565C0]", emoji: "🧊", label: "Chilled Fresh" },
  { color: "from-[#5D4037] to-[#795548]", emoji: "🌾", label: "Farm Sourcing" },
  { color: "from-[#E65100] to-[#F57C00]", emoji: "☀️", label: "Summer Vibes" },
  { color: "from-[#558B2F] to-[#689F38]", emoji: "🍋", label: "Lemon Harvest" },
  { color: "from-[#6A1B9A] to-[#7B1FA2]", emoji: "✨", label: "Premium Pack" },
];

export default function GallerySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-[#F1F8E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-[#4CAF50] font-bold tracking-[0.3em] uppercase text-sm mb-2">Section 8</p>
            <h2 className="text-4xl sm:text-5xl font-black text-[#1B5E20]">Gallery</h2>
          </div>
          <Link href="/gallery" className="hidden sm:inline-block px-6 py-2.5 border-2 border-[#2E7D32] text-[#1B5E20] font-bold rounded-full hover:bg-[#2E7D32] hover:text-white transition-all text-sm">
            View All →
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className={`relative rounded-3xl overflow-hidden cursor-pointer group ${i === 0 ? "sm:col-span-2 row-span-2" : ""}`}
            >
              <div className={`w-full bg-gradient-to-br ${item.color} flex items-center justify-center ${i === 0 ? "h-72 sm:h-full min-h-[280px]" : "h-40"}`}>
                <span className={`${i === 0 ? "text-8xl" : "text-5xl"} group-hover:scale-125 transition-transform duration-300`}>{item.emoji}</span>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-bold text-sm">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link href="/gallery" className="inline-block px-6 py-2.5 border-2 border-[#2E7D32] text-[#1B5E20] font-bold rounded-full text-sm">View All Photos →</Link>
        </div>
      </div>
    </section>
  );
}
