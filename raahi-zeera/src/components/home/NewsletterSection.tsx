"use client";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { subscribeNewsletter } from "@/actions";

export default function NewsletterSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const result = await subscribeNewsletter({ email });
    setStatus(result.success ? "success" : "error");
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-[#1B5E20] via-[#2E7D32] to-[#388E3C] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        {[100, 200, 350, 500].map((s, i) => (
          <div key={i} className="absolute rounded-full border border-white" style={{ width: s, height: s, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
        ))}
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <p className="text-[#81C784] font-bold tracking-[0.3em] uppercase text-sm mb-3">Stay Connected</p>
          <h2 className="text-4xl font-black text-white mb-4">Get Raahi Zeera Updates</h2>
          <p className="text-green-200 mb-8">New flavours, offers, distributor opportunities and more — straight to your inbox.</p>

          {status === "success" ? (
            <div className="bg-white/15 backdrop-blur-sm border border-white/30 rounded-2xl px-8 py-6">
              <p className="text-2xl mb-2">🎉</p>
              <p className="text-white font-black text-lg">You're in! Welcome to the Raahi family.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
                className="flex-1 bg-white/15 backdrop-blur-sm border border-white/30 rounded-full px-5 py-3 text-white placeholder-green-300 focus:outline-none focus:border-white text-sm"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-6 py-3 bg-white text-[#1B5E20] font-black rounded-full hover:scale-105 transition-transform shadow-lg disabled:opacity-60 text-sm flex-shrink-0"
              >
                {status === "loading" ? "..." : "Subscribe"}
              </button>
            </form>
          )}
          {status === "error" && <p className="text-red-300 text-sm mt-3">Something went wrong. Please try again.</p>}
          <p className="text-green-400 text-xs mt-4">No spam. Unsubscribe anytime.</p>
        </motion.div>
      </div>
    </section>
  );
}
