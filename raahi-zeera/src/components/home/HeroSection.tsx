"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef } from "react";

const FEATURES = [
  { icon: "🌿", title: "Authentic Jeera Taste", desc: "Premium cumin spice blend" },
  { icon: "🍋", title: "Lemon Freshness", desc: "Natural lemon freshness" },
  { icon: "⭐", title: "Premium Ingredients", desc: "Finest ingredients sourced" },
  { icon: "✨", title: "Sparkling Refreshment", desc: "Sparkling carbonation" },
];

function BubbleParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/20 border border-white/30"
          style={{
            width: Math.random() * 40 + 10,
            height: Math.random() * 40 + 10,
            left: `${Math.random() * 100}%`,
            bottom: "-5%",
          }}
          animate={{
            y: [0, -(Math.random() * 600 + 300)],
            x: [0, (Math.random() - 0.5) * 100],
            opacity: [0, 0.6, 0],
            scale: [0.5, 1, 0.8],
          }}
          transition={{
            duration: Math.random() * 6 + 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#E8F5E9] via-[#C8E6C9] to-[#A5D6A7] overflow-hidden flex items-center">
      {/* Background Orbs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#4CAF50]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#81C784]/30 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-[#FFF9C4]/40 rounded-full blur-2xl" />

      <BubbleParticles />

      {/* Large Background Circle */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border-2 border-[#4CAF50]/20"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute right-[-5%] top-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full border border-[#66BB6A]/30"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="inline-block px-4 py-1.5 bg-[#2E7D32]/10 border border-[#4CAF50]/30 rounded-full text-[#2E7D32] text-sm font-bold mb-4 tracking-wider uppercase">
                🌿 India's Premium Zeera Drink
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-[#1B5E20] leading-tight">
                Taste The
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E7D32] to-[#81C784]">
                  Refreshing
                </span>
                <br />
                Tradition
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[#2E7D32] text-lg leading-relaxed max-w-lg"
            >
              Premium Jeera-Based Carbonated Soft Drink is the premium beverage brand maintaining premium quality and authentic taste.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/products"
                className="px-8 py-4 bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white font-bold rounded-full shadow-lg hover:shadow-green-400/40 hover:scale-105 transition-all"
              >
                Explore Product
              </Link>
              <Link
                href="/distributors"
                className="px-8 py-4 border-2 border-[#2E7D32] text-[#1B5E20] font-bold rounded-full hover:bg-[#2E7D32]/10 transition-all"
              >
                Become Distributor
              </Link>
            </motion.div>

            {/* Feature Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="grid grid-cols-2 gap-3 pt-4"
            >
              {FEATURES.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + i * 0.1 }}
                  whileHover={{ scale: 1.03, y: -2 }}
                  className="bg-white/60 backdrop-blur-sm border border-white/80 rounded-2xl p-3 flex items-start gap-3 shadow-sm"
                >
                  <span className="text-2xl">{f.icon}</span>
                  <div>
                    <p className="text-xs font-bold text-[#1B5E20]">{f.title}</p>
                    <p className="text-xs text-[#4CAF50]">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right — Floating Bottle */}
          <div className="relative flex items-center justify-center h-[550px]">
            {/* Glow behind bottle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-72 h-72 bg-[#4CAF50]/25 rounded-full blur-3xl" />
            </div>

            {/* Decorative circles */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute w-80 h-80 rounded-full bg-gradient-to-br from-[#4CAF50]/20 to-transparent"
            />

            {/* Bottle */}
            <motion.div
              animate={{
                y: [-12, 12, -12],
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10"
            >
              {/* SVG Bottle Representation */}
              <div className="relative w-48 h-[420px]">
                <svg viewBox="0 0 200 480" className="w-full h-full drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
                  {/* Cap */}
                  <rect x="82" y="0" width="36" height="20" rx="6" fill="#1B5E20" />
                  <rect x="78" y="16" width="44" height="14" rx="4" fill="#2E7D32" />

                  {/* Neck */}
                  <path d="M78,30 C78,30 70,45 66,65 L134,65 C130,45 122,30 122,30 Z" fill="url(#bottleGrad)" />

                  {/* Shoulder */}
                  <path d="M66,65 C55,75 45,90 42,110 L158,110 C155,90 145,75 134,65 Z" fill="url(#bottleGrad)" />

                  {/* Body */}
                  <rect x="42" y="110" width="116" height="290" rx="2" fill="url(#bottleGrad)" />

                  {/* Bottom */}
                  <path d="M42,400 Q100,430 158,400 L158,410 Q100,440 42,410 Z" fill="url(#bottleBottom)" />

                  {/* Liquid inside */}
                  <rect x="46" y="120" width="108" height="275" rx="2" fill="url(#liquidGrad)" opacity="0.7" />

                  {/* Label Background */}
                  <rect x="46" y="160" width="108" height="180" rx="4" fill="white" opacity="0.92" />

                  {/* Brand R */}
                  <text x="72" y="245" fontFamily="serif" fontWeight="900" fontSize="48" fill="#1B5E20">R</text>

                  {/* Raahi text */}
                  <text x="100" y="265" fontFamily="sans-serif" fontWeight="800" fontSize="12" fill="#1B5E20" textAnchor="middle">Raahi</text>
                  <text x="100" y="280" fontFamily="sans-serif" fontWeight="600" fontSize="8" fill="#4CAF50" textAnchor="middle" letterSpacing="3">ZEERA</text>

                  {/* Zeera seeds decoration */}
                  <g opacity="0.6">
                    <ellipse cx="60" cy="300" rx="3" ry="6" fill="#8B6914" transform="rotate(-30 60 300)" />
                    <ellipse cx="140" cy="295" rx="3" ry="6" fill="#8B6914" transform="rotate(20 140 295)" />
                    <ellipse cx="70" cy="315" rx="2" ry="5" fill="#8B6914" transform="rotate(10 70 315)" />
                    <ellipse cx="130" cy="310" rx="2" ry="5" fill="#8B6914" transform="rotate(-15 130 310)" />
                  </g>

                  {/* Bubbles inside */}
                  <circle cx="65" cy="200" r="4" fill="white" opacity="0.4" />
                  <circle cx="135" cy="180" r="3" fill="white" opacity="0.3" />
                  <circle cx="80" cy="150" r="5" fill="white" opacity="0.35" />
                  <circle cx="120" cy="165" r="3.5" fill="white" opacity="0.3" />

                  {/* Shine */}
                  <path d="M55,120 Q60,200 58,380" stroke="white" strokeWidth="3" opacity="0.25" fill="none" strokeLinecap="round" />
                  <path d="M65,115 Q69,180 67,370" stroke="white" strokeWidth="1.5" opacity="0.15" fill="none" strokeLinecap="round" />

                  <defs>
                    <linearGradient id="bottleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#A5D6A7" />
                      <stop offset="40%" stopColor="#C8E6C9" />
                      <stop offset="70%" stopColor="#E8F5E9" />
                      <stop offset="100%" stopColor="#81C784" />
                    </linearGradient>
                    <linearGradient id="bottleBottom" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#81C784" />
                      <stop offset="100%" stopColor="#4CAF50" />
                    </linearGradient>
                    <linearGradient id="liquidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFF9C4" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#F9A825" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Floating elements around bottle */}
                <motion.div
                  animate={{ y: [-5, 5, -5], rotate: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  className="absolute -right-8 top-1/4 text-4xl"
                >
                  🍋
                </motion.div>
                <motion.div
                  animate={{ y: [5, -5, 5], rotate: [0, -10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
                  className="absolute -left-8 top-1/3 text-3xl"
                >
                  🌿
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  className="absolute -right-4 bottom-1/4 text-2xl"
                >
                  ✨
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" className="fill-white">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
