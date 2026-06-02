"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

export default function RetailerProgram() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] rounded-3xl p-10 sm:p-16 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#4CAF50]/10 rounded-full translate-x-16 -translate-y-16" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#2E7D32]/10 rounded-full -translate-x-8 translate-y-8" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
            >
              <p className="text-[#4CAF50] font-bold tracking-[0.3em] uppercase text-sm mb-3">Section 7.2</p>
              <h2 className="text-4xl sm:text-5xl font-black text-[#1B5E20] mb-5">Retailer Program</h2>
              <p className="text-[#2E7D32] leading-relaxed mb-6 text-lg">
                Stock Raahi Zeera at your store and join India's most profitable premium beverage retail network. High demand, great margins, full support.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["Great Margins", "Free POS Material", "Easy Ordering", "Retail Support"].map(t => (
                  <span key={t} className="px-4 py-2 bg-white rounded-full text-sm font-bold text-[#1B5E20] shadow-sm">✓ {t}</span>
                ))}
              </div>
              <div className="flex gap-3">
                <Link href="/retailers" className="px-8 py-3 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-bold rounded-full hover:scale-105 transition-transform shadow-lg">
                  Become Retailer
                </Link>
                <Link href="/login" className="px-8 py-3 border-2 border-[#2E7D32] text-[#1B5E20] font-bold rounded-full hover:bg-[#2E7D32]/10 transition-all">
                  Retailer Login
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: "🏪", title: "10,000+", sub: "Retail Partners" },
                { icon: "📦", title: "Same Day", sub: "Stock Replenish" },
                { icon: "💰", title: "15–20%", sub: "Retailer Margin" },
                { icon: "📣", title: "Free", sub: "Display Materials" },
              ].map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="bg-white rounded-2xl p-5 text-center shadow-sm"
                >
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <p className="font-black text-[#1B5E20] text-xl">{s.title}</p>
                  <p className="text-[#666] text-xs mt-0.5">{s.sub}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
