"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState<"idle"|"loading"|"error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const result = await signIn("credentials", { ...form, redirect: false });
    if (result?.error) { setStatus("error"); setError("Invalid email or password"); }
    else { router.push("/"); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1B5E20] to-[#4CAF50] flex items-center justify-center mx-auto mb-4 shadow-xl">
            <span className="text-white font-black text-2xl">R</span>
          </div>
          <h1 className="text-3xl font-black text-[#1B5E20]">Welcome Back</h1>
          <p className="text-[#666] mt-1">Sign in to your Raahi Zeera account</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Email Address</label>
              <input type="email" value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))} required className="w-full border border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4CAF50] transition-colors" placeholder="you@example.com" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold text-[#1B5E20]">Password</label>
                <Link href="/forgot-password" className="text-xs text-[#4CAF50] hover:underline">Forgot password?</Link>
              </div>
              <input type="password" value={form.password} onChange={e => setForm(p => ({...p, password: e.target.value}))} required className="w-full border border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4CAF50]" placeholder="••••••••" />
            </div>
            {status === "error" && <p className="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-3">{error}</p>}
            <button type="submit" disabled={status === "loading"} className="w-full py-3.5 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-black rounded-xl hover:shadow-lg transition-all disabled:opacity-60">
              {status === "loading" ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
            <div className="relative flex justify-center"><span className="px-3 bg-white text-xs text-gray-400">or continue with</span></div>
          </div>

          <button onClick={() => signIn("google", { callbackUrl: "/" })} className="w-full py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
            <span className="text-lg">G</span> Sign in with Google
          </button>
        </div>

        <p className="text-center text-sm text-[#666] mt-6">
          Don't have an account?{" "}
          <Link href="/register" className="text-[#4CAF50] font-bold hover:underline">Register here</Link>
        </p>
      </div>
    </div>
  );
}
