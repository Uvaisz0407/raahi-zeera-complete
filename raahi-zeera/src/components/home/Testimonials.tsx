"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Rajesh Kumar",
    role: "Distributor, Delhi",
    avatar: "RK",
    content: "Partnering with Raahi Zeera has been the best business decision. The demand is incredible and the support team is always available.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Retailer, Mumbai",
    avatar: "PS",
    content: "My customers absolutely love Raahi Zeera! It's flying off the shelves. The authentic jeera taste is something nobody else offers.",
    rating: 5,
  },
  {
    name: "Amit Patel",
    role: "Consumer, Ahmedabad",
    avatar: "AP",
    content: "Finally a premium jeera drink that tastes like my grandmother's homemade jeera water but better! Love the carbonation.",
    rating: 5,
  },
  {
    name: "Sunita Verma",
    role: "Distributor, Jaipur",
    avatar: "SV",
    content: "The margins are excellent and the brand is growing rapidly. Very proud to be an official Raahi Zeera distributor.",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section ref={ref} className="py-24 bg-[#F1F8E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-[#4CAF50] font-bold tracking-[0.3em] uppercase text-sm mb-3">What People Say</p>
          <h2 className="text-4xl sm:text-5xl font-black text-[#1B5E20]">Testimonials</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl transition-all border border-green-50"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-[#FFC107] text-[#FFC107]" />
                ))}
              </div>

              <p className="text-[#555] text-sm leading-relaxed mb-6 italic">"{t.content}"</p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4CAF50] to-[#1B5E20] flex items-center justify-center text-white font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-[#1B5E20] text-sm">{t.name}</p>
                  <p className="text-xs text-[#888]">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
