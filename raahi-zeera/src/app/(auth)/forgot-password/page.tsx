"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle"|"loading"|"success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // In production: call server action to send reset email
    await new Promise(r => setTimeout(r, 1000));
    setStatus("success");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1B5E20] to-[#4CAF50] flex items-center justify-center mx-auto mb-4 shadow-xl">
            <span className="text-white font-black text-2xl">R</span>
          </div>
          <h1 className="text-3xl font-black text-[#1B5E20]">Forgot Password?</h1>
          <p className="text-[#666] mt-1">Enter your email and we'll send a reset link</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          {status === "success" ? (
            <div className="text-center py-6">
              <div className="text-5xl mb-3">📧</div>
              <h3 className="text-xl font-black text-[#1B5E20] mb-2">Reset Link Sent!</h3>
              <p className="text-[#666] text-sm">Check your inbox at <strong>{email}</strong>. The link expires in 1 hour.</p>
              <Link href="/login" className="inline-block mt-6 px-6 py-2 bg-[#4CAF50] text-white font-bold rounded-full text-sm hover:bg-[#2E7D32] transition-colors">Back to Login</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full border border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4CAF50]" placeholder="you@example.com" />
              </div>
              <button type="submit" disabled={status === "loading"} className="w-full py-3.5 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-black rounded-xl hover:shadow-lg transition-all disabled:opacity-60">
                {status === "loading" ? "Sending..." : "Send Reset Link"}
              </button>
              <Link href="/login" className="block text-center text-sm text-[#4CAF50] hover:underline">← Back to Login</Link>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
