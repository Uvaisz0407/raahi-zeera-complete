"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const PRODUCTS = [
  { name: "Raahi Zeera 250ml", volume: "250ml", price: "₹20", type: "PET Bottle", color: "from-[#E8F5E9] to-[#C8E6C9]" },
  { name: "Raahi Zeera 500ml", volume: "500ml", price: "₹35", type: "PET Bottle", color: "from-[#C8E6C9] to-[#A5D6A7]", featured: true },
  { name: "Raahi Zeera 1L", volume: "1 Litre", price: "₹60", type: "PET Bottle", color: "from-[#A5D6A7] to-[#81C784]" },
  { name: "Raahi Zeera 2L", volume: "2 Litres", price: "₹99", type: "Family Pack", color: "from-[#81C784] to-[#66BB6A]" },
];

function BottleSVG({ scale = 1, featured = false }: { scale?: number; featured?: boolean }) {
  return (
    <svg
      viewBox="0 0 100 250"
      className={`drop-shadow-xl ${featured ? "w-32 h-auto" : "w-24 h-auto"}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="40" y="0" width="20" height="10" rx="3" fill="#1B5E20" />
      <rect x="38" y="8" width="24" height="7" rx="2" fill="#2E7D32" />
      <path d="M38,15 C38,15 34,22 32,32 L68,32 C66,22 62,15 62,15 Z" fill="url(#sbg)" />
      <path d="M32,32 C27,37 22,45 21,55 L79,55 C78,45 73,37 68,32 Z" fill="url(#sbg)" />
      <rect x="21" y="55" width="58" height="155" rx="1" fill="url(#sbg)" />
      <path d="M21,210 Q50,225 79,210 L79,215 Q50,230 21,215 Z" fill="#4CAF50" />
      <rect x="24" y="62" width="52" height="142" rx="2" fill="url(#sliq)" opacity="0.5" />
      <rect x="26" y="80" width="48" height="95" rx="2" fill="white" opacity="0.9" />
      <text x="50" y="128" fontFamily="serif" fontWeight="900" fontSize="26" fill="#1B5E20" textAnchor="middle">R</text>
      <text x="50" y="143" fontFamily="sans-serif" fontWeight="700" fontSize="7" fill="#1B5E20" textAnchor="middle">Raahi</text>
      <text x="50" y="153" fontFamily="sans-serif" fontWeight="500" fontSize="5" fill="#4CAF50" textAnchor="middle" letterSpacing="2">ZEERA</text>
      <path d="M27,65 Q30,110 29,205" stroke="white" strokeWidth="2" opacity="0.25" fill="none" strokeLinecap="round" />
      <circle cx="32" cy="72" r="2" fill="white" opacity="0.4" />
      <circle cx="68" cy="67" r="1.5" fill="white" opacity="0.3" />
      <defs>
        <linearGradient id="sbg" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A5D6A7" />
          <stop offset="50%" stopColor="#E8F5E9" />
          <stop offset="100%" stopColor="#81C784" />
        </linearGradient>
        <linearGradient id="sliq" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF9C4" />
          <stop offset="100%" stopColor="#F9A825" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function ProductShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-[#4CAF50] font-bold tracking-[0.3em] uppercase text-sm mb-3">Section 6</p>
          <h2 className="text-4xl sm:text-5xl font-black text-[#1B5E20]">
            Product Showcase
          </h2>
          <p className="mt-4 text-[#555] max-w-xl mx-auto">
            Premium jeera drink with a zeera background effect — available in multiple sizes
          </p>
        </motion.div>

        {/* Full-width showcase with gradient bg */}
        <div className="relative bg-gradient-to-r from-[#1B5E20] via-[#2E7D32] to-[#1B5E20] rounded-3xl p-12 overflow-hidden">
          {/* Background circles */}
          <div className="absolute inset-0 overflow-hidden opacity-10">
            {[200, 350, 500].map((size, i) => (
              <div
                key={i}
                className="absolute rounded-full border border-white"
                style={{
                  width: size,
                  height: size,
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              />
            ))}
          </div>

          {/* Spice elements */}
          <div className="absolute top-8 left-8 text-5xl opacity-20">🌰</div>
          <div className="absolute bottom-8 right-8 text-5xl opacity-20">🍋</div>

          <div className="relative z-10 flex items-end justify-center gap-8 sm:gap-12">
            {PRODUCTS.map((product, i) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -12 }}
                className={`flex flex-col items-center gap-4 cursor-pointer group ${product.featured ? "scale-110" : ""}`}
              >
                <motion.div
                  animate={{
                    y: product.featured ? [-8, 8, -8] : [-5, 5, -5],
                  }}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.3,
                  }}
                >
                  <BottleSVG featured={product.featured} />
                </motion.div>

                {/* Product info */}
                <div className="text-center">
                  <div className="px-4 py-2 bg-white/15 backdrop-blur-sm rounded-2xl">
                    <p className="text-white font-bold text-sm">{product.volume}</p>
                    <p className="text-[#81C784] font-black text-lg">{product.price}</p>
                    <p className="text-white/70 text-xs">{product.type}</p>
                  </div>
                </div>

                {product.featured && (
                  <span className="px-3 py-1 bg-[#FFF9C4] text-[#F57F17] text-xs font-bold rounded-full">
                    Best Seller ⭐
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <a
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#2E7D32] text-[#1B5E20] font-bold rounded-full hover:bg-[#2E7D32] hover:text-white transition-all"
          >
            View All Products →
          </a>
        </div>
      </div>
    </section>
  );
}
