"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const BENEFITS = [
  "Exclusive territory rights",
  "Attractive margin structure",
  "Marketing support & materials",
  "Training & onboarding",
  "Dedicated account manager",
  "Monthly incentive programs",
];

export default function DistributorProgram() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="text-white"
          >
            <p className="text-[#81C784] font-bold tracking-[0.3em] uppercase text-sm mb-3">Section 7</p>
            <h2 className="text-4xl sm:text-5xl font-black mb-6">
              Distributor Program
            </h2>
            <p className="text-green-200 leading-relaxed mb-8 text-lg">
              Join India's fastest-growing premium beverage brand. Become an authorized Raahi Zeera distributor and grow your business with us.
            </p>

            <div className="space-y-3 mb-8">
              {BENEFITS.map((benefit, i) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-[#81C784] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#1B5E20] text-xs font-black">✓</span>
                  </div>
                  <span className="text-green-100 text-sm">{benefit}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/distributors"
                className="px-8 py-3 bg-white text-[#1B5E20] font-bold rounded-full hover:scale-105 transition-all shadow-lg"
              >
                Become Distributor
              </Link>
              <Link
                href="/login"
                className="px-8 py-3 border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-all"
              >
                Distributor Login
              </Link>
            </div>
          </motion.div>

          {/* Right — Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-5"
          >
            {[
              { value: "500+", label: "Active Distributors", icon: "🤝" },
              { value: "28", label: "States Covered", icon: "🗺️" },
              { value: "25%", label: "Avg Margin", icon: "📈" },
              { value: "₹50L+", label: "Max Annual Revenue", icon: "💰" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <p className="text-3xl font-black text-white mb-1">{stat.value}</p>
                <p className="text-green-200 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
