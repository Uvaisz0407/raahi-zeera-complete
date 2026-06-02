"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const EXPERIENCES = [
  {
    title: "Authentic Jeera Flavor",
    desc: "Premium Jeera-based soft drink crafted with authentic cumin spice blend for a traditional taste.",
    bg: "from-[#3E2723] to-[#5D4037]",
    textColor: "text-amber-200",
    icon: "🌰",
  },
  {
    title: "Natural Refreshment",
    desc: "Made with natural ingredients that refresh your body and rejuvenate your senses naturally.",
    bg: "from-[#1B5E20] to-[#2E7D32]",
    textColor: "text-green-100",
    icon: "🌿",
  },
  {
    title: "Lemon Notes",
    desc: "A delightful hint of citrus lemon that complements the jeera for a perfectly balanced flavor.",
    bg: "from-[#F57F17] to-[#F9A825]",
    textColor: "text-yellow-50",
    icon: "🍋",
  },
  {
    title: "Chilled Experience",
    desc: "Best served chilled over ice for an ultimate refreshing experience on hot days.",
    bg: "from-[#0D47A1] to-[#1565C0]",
    textColor: "text-blue-100",
    icon: "🧊",
  },
];

export default function ProductExperience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#4CAF50] font-bold tracking-[0.3em] uppercase text-sm mb-3">Section 2</p>
          <h2 className="text-4xl sm:text-5xl font-black text-[#1B5E20]">
            Product Experience
          </h2>
          <p className="mt-4 text-[#555] max-w-xl mx-auto">
            Discover the unique taste journey that makes Raahi Zeera India's most loved jeera drink
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative bg-gradient-to-br ${exp.bg} rounded-3xl p-6 overflow-hidden shadow-lg cursor-pointer group`}
            >
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white translate-x-8 -translate-y-8" />
                <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white -translate-x-4 translate-y-4" />
              </div>

              {/* Bottle SVG */}
              <div className="relative h-40 mb-4 flex items-center justify-center">
                <svg viewBox="0 0 80 200" className="h-full opacity-80 group-hover:scale-110 transition-transform duration-300" xmlns="http://www.w3.org/2000/svg">
                  <rect x="34" y="0" width="12" height="8" rx="3" fill="rgba(255,255,255,0.6)" />
                  <rect x="32" y="6" width="16" height="5" rx="2" fill="rgba(255,255,255,0.4)" />
                  <path d="M32,11 C32,11 28,18 26,26 L54,26 C52,18 48,11 48,11 Z" fill="rgba(255,255,255,0.2)" />
                  <path d="M26,26 C22,30 18,36 17,44 L63,44 C62,36 58,30 54,26 Z" fill="rgba(255,255,255,0.2)" />
                  <rect x="17" y="44" width="46" height="140" rx="1" fill="rgba(255,255,255,0.2)" />
                  <rect x="20" y="55" width="40" height="100" rx="2" fill="rgba(255,255,255,0.5)" />
                  <text x="40" y="105" fontFamily="serif" fontWeight="900" fontSize="18" fill="rgba(255,255,255,0.9)" textAnchor="middle">R</text>
                  <path d="M22,60 Q25,110 24,180" stroke="white" strokeWidth="1.5" opacity="0.3" fill="none" strokeLinecap="round" />
                </svg>
              </div>

              <h3 className={`font-black text-xl mb-2 ${exp.textColor}`}>{exp.title}</h3>
              <p className={`text-sm leading-relaxed ${exp.textColor} opacity-80`}>{exp.desc}</p>

              {/* Icon */}
              <div className="absolute top-5 right-5 text-3xl opacity-60">{exp.icon}</div>
            </motion.div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {EXPERIENCES.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${i === 0 ? "bg-[#4CAF50] w-6" : "bg-gray-300"} transition-all`} />
          ))}
        </div>
      </div>
    </section>
  );
}
