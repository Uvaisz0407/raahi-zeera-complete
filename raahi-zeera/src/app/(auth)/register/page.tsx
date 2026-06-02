"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerUser } from "@/actions";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "USER" });
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const result = await registerUser(form);
    if (result.success) { setStatus("success"); setTimeout(() => router.push("/login"), 2000); }
    else { setStatus("error"); setError(result.error || "Registration failed"); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1B5E20] to-[#4CAF50] flex items-center justify-center mx-auto mb-4 shadow-xl">
            <span className="text-white font-black text-2xl">R</span>
          </div>
          <h1 className="text-3xl font-black text-[#1B5E20]">Create Account</h1>
          <p className="text-[#666] mt-1">Join the Raahi Zeera community</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          {status === "success" ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-3">✅</div>
              <h3 className="text-xl font-black text-[#1B5E20]">Account Created!</h3>
              <p className="text-[#666] text-sm mt-2">Redirecting to login...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Full Name</label>
                <input type="text" value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} required className="w-full border border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4CAF50]" placeholder="Your full name" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Email Address</label>
                <input type="email" value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))} required className="w-full border border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4CAF50]" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Password</label>
                <input type="password" value={form.password} onChange={e => setForm(p => ({...p, password: e.target.value}))} required minLength={8} className="w-full border border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4CAF50]" placeholder="Min 8 characters" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">I am a...</label>
                <div className="grid grid-cols-3 gap-3">
                  {[{v:"USER",l:"Consumer"},{v:"DISTRIBUTOR",l:"Distributor"},{v:"RETAILER",l:"Retailer"}].map(r => (
                    <button type="button" key={r.v} onClick={() => setForm(p => ({...p, role: r.v}))} className={`py-2.5 rounded-xl text-sm font-bold border-2 transition-all ${form.role === r.v ? "border-[#4CAF50] bg-[#E8F5E9] text-[#1B5E20]" : "border-gray-200 text-gray-500 hover:border-green-300"}`}>
                      {r.l}
                    </button>
                  ))}
                </div>
              </div>
              {status === "error" && <p className="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-3">{error}</p>}
              <button type="submit" disabled={status === "loading"} className="w-full py-3.5 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-black rounded-xl hover:shadow-lg transition-all disabled:opacity-60">
                {status === "loading" ? "Creating Account..." : "Create Account"}
              </button>
              <p className="text-xs text-[#888] text-center">By registering you agree to our <Link href="/terms" className="text-[#4CAF50] hover:underline">Terms</Link> and <Link href="/privacy-policy" className="text-[#4CAF50] hover:underline">Privacy Policy</Link></p>
            </form>
          )}
        </div>

        <p className="text-center text-sm text-[#666] mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-[#4CAF50] font-bold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
