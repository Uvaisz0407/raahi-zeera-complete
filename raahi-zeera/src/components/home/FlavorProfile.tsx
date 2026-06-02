"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const FLAVOR_METERS = [
  { label: "Refreshment", value: 92, color: "#4CAF50" },
  { label: "Fizz Level", value: 78, color: "#2196F3" },
  { label: "Spice", value: 65, color: "#FF5722" },
  { label: "Sweetness", value: 55, color: "#FFC107" },
];

const FLAVOR_BARS = [
  { label: "Spice", value: 65, color: "#FF5722" },
  { label: "Sweetness", value: 55, color: "#FFC107" },
  { label: "Refreshment", value: 92, color: "#4CAF50" },
];

function GaugeMeter({ value, color, label }: { value: number; color: string; label: string }) {
  const circumference = 2 * Math.PI * 36;
  const dashOffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
          <circle cx="40" cy="40" r="36" fill="none" stroke="#E0E0E0" strokeWidth="7" />
          <motion.circle
            cx="40" cy="40" r="36"
            fill="none"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-black text-lg text-[#1B5E20]">{value}%</span>
        </div>
      </div>
      <span className="text-xs font-semibold text-[#555] text-center">{label}</span>
    </div>
  );
}

export default function FlavorProfile() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-[#F1F8E9] to-[#E8F5E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#4CAF50] font-bold tracking-[0.3em] uppercase text-sm mb-3">Section 3</p>
            <h2 className="text-4xl sm:text-5xl font-black text-[#1B5E20] mb-6">
              Flavor Profile
            </h2>
            <p className="text-[#555] mb-8 leading-relaxed">
              Every sip of Raahi Zeera is a carefully calibrated experience. Our master blenders have perfected the balance of spice, freshness, and fizz to create an unforgettable taste.
            </p>

            {/* Gauge Meters Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {FLAVOR_METERS.map((meter) => (
                <GaugeMeter key={meter.label} {...meter} />
              ))}
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-24 h-24">
                  <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                    <circle cx="40" cy="40" r="36" fill="none" stroke="#E0E0E0" strokeWidth="7" />
                    <motion.circle
                      cx="40" cy="40" r="36"
                      fill="none"
                      stroke="#9C27B0"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 36}
                      initial={{ strokeDashoffset: 2 * Math.PI * 36 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 36 * 0.28 }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-black text-lg text-[#1B5E20]">72%</span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#555] text-center">Spiciness</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-24 h-24">
                  <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                    <circle cx="40" cy="40" r="36" fill="none" stroke="#E0E0E0" strokeWidth="7" />
                    <motion.circle
                      cx="40" cy="40" r="36"
                      fill="none"
                      stroke="#00BCD4"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 36}
                      initial={{ strokeDashoffset: 2 * Math.PI * 36 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 36 * 0.16 }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.7 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-black text-lg text-[#1B5E20]">84%</span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#555] text-center">Sweetness</span>
              </div>
            </div>

            {/* Bar sliders */}
            <div className="mt-8 space-y-3">
              {FLAVOR_BARS.map((bar, i) => (
                <div key={bar.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-[#555]">
                    <span>{bar.label}</span>
                    <span>{bar.value}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: bar.color }}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${bar.value}%` } : { width: 0 }}
                      transition={{ duration: 1.2, delay: 0.5 + i * 0.2, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Big Bottle */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 bg-[#4CAF50]/20 rounded-full blur-3xl" />
              </div>

              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg viewBox="0 0 200 480" className="w-56 h-auto drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
                  <rect x="82" y="0" width="36" height="20" rx="6" fill="#1B5E20" />
                  <rect x="78" y="16" width="44" height="14" rx="4" fill="#2E7D32" />
                  <path d="M78,30 C78,30 70,45 66,65 L134,65 C130,45 122,30 122,30 Z" fill="url(#bg2)" />
                  <path d="M66,65 C55,75 45,90 42,110 L158,110 C155,90 145,75 134,65 Z" fill="url(#bg2)" />
                  <rect x="42" y="110" width="116" height="290" rx="2" fill="url(#bg2)" />
                  <path d="M42,400 Q100,430 158,400 L158,410 Q100,440 42,410 Z" fill="#4CAF50" />
                  <rect x="46" y="120" width="108" height="275" rx="2" fill="url(#liq2)" opacity="0.6" />
                  <rect x="50" y="155" width="100" height="185" rx="4" fill="white" opacity="0.93" />
                  <text x="100" y="235" fontFamily="serif" fontWeight="900" fontSize="52" fill="#1B5E20" textAnchor="middle">R</text>
                  <text x="100" y="262" fontFamily="sans-serif" fontWeight="800" fontSize="14" fill="#1B5E20" textAnchor="middle">Raahi</text>
                  <text x="100" y="278" fontFamily="sans-serif" fontWeight="600" fontSize="9" fill="#4CAF50" textAnchor="middle" letterSpacing="4">ZEERA</text>
                  <text x="100" y="295" fontFamily="sans-serif" fontSize="7" fill="#888" textAnchor="middle">Premium Jeera Drink</text>
                  <path d="M55,120 Q60,200 58,380" stroke="white" strokeWidth="4" opacity="0.2" fill="none" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#A5D6A7" />
                      <stop offset="50%" stopColor="#E8F5E9" />
                      <stop offset="100%" stopColor="#81C784" />
                    </linearGradient>
                    <linearGradient id="liq2" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFF9C4" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#F9A825" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>

              {/* Flavor Tags */}
              {[
                { label: "Jeera 🌰", top: "15%", right: "-20%" },
                { label: "Fizz 💧", top: "40%", left: "-20%" },
                { label: "Lemon 🍋", bottom: "30%", right: "-25%" },
                { label: "Mint 🌿", bottom: "10%", left: "-15%" },
              ].map((tag) => (
                <motion.div
                  key={tag.label}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2 + Math.random(), repeat: Infinity }}
                  className="absolute px-3 py-1.5 bg-white rounded-full shadow-lg text-xs font-bold text-[#1B5E20] border border-green-100"
                  style={{
                    top: tag.top,
                    bottom: tag.bottom,
                    left: tag.left,
                    right: tag.right,
                  }}
                >
                  {tag.label}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
