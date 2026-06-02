"use client";

import { useState } from "react";
import { submitRetailerApplication } from "@/actions";

const STATES = ["Andhra Pradesh","Delhi","Gujarat","Haryana","Karnataka","Kerala","Maharashtra","Madhya Pradesh","Punjab","Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","West Bengal","Other"];
const SHOP_TYPES = ["General Store","Supermarket","Convenience Store","Restaurant/Café","Dhaba","Hotel","Online Store","Other"];

export default function RetailerForm() {
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name:"", email:"", phone:"", shopName:"", shopType:"", city:"", state:"", address:"", message:"" });

  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const result = await submitRetailerApplication(form);
    if (result.success) setStatus("success");
    else { setStatus("error"); setError(result.error || "Something went wrong"); }
  };

  if (status === "success") return (
    <div className="bg-[#F1F8E9] rounded-3xl p-12 text-center">
      <div className="text-6xl mb-4">✅</div>
      <h3 className="text-2xl font-black text-[#1B5E20] mb-3">Application Received!</h3>
      <p className="text-[#666]">Our retail team will connect with you within 2 business days.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-lg p-8 border border-green-50 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {[{k:"name",l:"Your Name *",t:"text"},{k:"email",l:"Email *",t:"email"},{k:"phone",l:"Phone *",t:"tel"},{k:"shopName",l:"Shop Name *",t:"text"}].map(f => (
          <div key={f.k}>
            <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">{f.l}</label>
            <input type={f.t} value={form[f.k as keyof typeof form]} onChange={e => set(f.k, e.target.value)} required className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Shop Type</label>
          <select value={form.shopType} onChange={e => set("shopType", e.target.value)} className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] bg-white">
            <option value="">Select type</option>
            {SHOP_TYPES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">City *</label>
          <input type="text" value={form.city} onChange={e => set("city", e.target.value)} required className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">State *</label>
          <select value={form.state} onChange={e => set("state", e.target.value)} required className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] bg-white">
            <option value="">Select State</option>
            {STATES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Shop Address</label>
        <input type="text" value={form.address} onChange={e => set("address", e.target.value)} className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" />
      </div>
      <div>
        <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Message</label>
        <textarea rows={3} value={form.message} onChange={e => set("message", e.target.value)} className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] resize-none" />
      </div>
      {status === "error" && <p className="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-3">{error}</p>}
      <button type="submit" disabled={status === "loading"} className="w-full py-4 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-black rounded-xl hover:shadow-lg transition-all disabled:opacity-60 text-sm">
        {status === "loading" ? "Submitting..." : "Submit Retailer Application →"}
      </button>
    </form>
  );
}
