"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const REASONS = [
  { icon: "🌰", title: "Authentic Jeera Taste", desc: "Made from premium cumin seeds sourced from Rajasthan" },
  { icon: "🌿", title: "Premium Freshness", desc: "Refreshes instantly with natural ingredients" },
  { icon: "✅", title: "Clean Packaging", desc: "BPA-free premium PET bottles" },
  { icon: "⭐", title: "Premium Ingredients", desc: "No artificial colors or preservatives" },
  { icon: "🔬", title: "Premium Ingredients", desc: "Lab tested quality every batch" },
  { icon: "✨", title: "Sparkling Refreshment", desc: "Perfect carbonation level for maximum refreshment" },
  { icon: "🌍", title: "Good Ingredients", desc: "Sustainably sourced from local farmers" },
  { icon: "🎯", title: "Nourishing Excellence", desc: "Rich in digestive properties of jeera" },
];

export default function WhyRaahiZeera() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-[#E8F5E9] to-[#F1F8E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-[#4CAF50] font-bold tracking-[0.3em] uppercase text-sm mb-3">Section 5</p>
          <h2 className="text-4xl sm:text-5xl font-black text-[#1B5E20]">
            Why Raahi Zeera?
          </h2>
          <p className="mt-4 text-[#555] max-w-xl mx-auto">
            8 compelling reasons why India's discerning consumers choose Raahi Zeera
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {REASONS.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="bg-white rounded-2xl p-5 text-center shadow-sm hover:shadow-md transition-all border border-green-50 cursor-pointer group"
            >
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                {reason.icon}
              </div>
              <h3 className="font-bold text-[#1B5E20] text-sm mb-1 leading-tight">{reason.title}</h3>
              <p className="text-xs text-[#888] leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-bold rounded-full shadow-lg hover:shadow-green-400/40 hover:scale-105 transition-all"
          >
            Discover More →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
