"use client";

import { useState } from "react";
import { submitDistributorApplication } from "@/actions";

const STATES = ["Andhra Pradesh","Delhi","Gujarat","Haryana","Karnataka","Kerala","Maharashtra","Madhya Pradesh","Punjab","Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","West Bengal","Other"];

export default function DistributorForm() {
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name:"", email:"", phone:"", company:"", territory:"", city:"", state:"", experience:"", investment:"", message:"" });

  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const result = await submitDistributorApplication(form);
    if (result.success) { setStatus("success"); }
    else { setStatus("error"); setError(result.error || "Something went wrong"); }
  };

  if (status === "success") return (
    <div className="bg-[#F1F8E9] rounded-3xl p-12 text-center">
      <div className="text-6xl mb-4">🎉</div>
      <h3 className="text-2xl font-black text-[#1B5E20] mb-3">Application Submitted!</h3>
      <p className="text-[#666]">Thank you for your interest. Our team will review your application and contact you within 48 hours.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-lg p-8 border border-green-50 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {[{k:"name",l:"Full Name *",t:"text",r:true},{k:"email",l:"Email Address *",t:"email",r:true},{k:"phone",l:"Phone Number *",t:"tel",r:true},{k:"company",l:"Company Name *",t:"text",r:true}].map(f => (
          <div key={f.k}>
            <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">{f.l}</label>
            <input type={f.t} value={form[f.k as keyof typeof form]} onChange={e => set(f.k, e.target.value)} required={f.r} className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] transition-colors" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Territory *</label>
          <input type="text" value={form.territory} onChange={e => set("territory", e.target.value)} required className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" placeholder="e.g. West Delhi" />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">City *</label>
          <input type="text" value={form.city} onChange={e => set("city", e.target.value)} required className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">State *</label>
          <select value={form.state} onChange={e => set("state", e.target.value)} required className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] bg-white">
            <option value="">Select State</option>
            {STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Distribution Experience</label>
          <select value={form.experience} onChange={e => set("experience", e.target.value)} className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] bg-white">
            <option value="">Select experience</option>
            {["No experience","1–2 years","3–5 years","5–10 years","10+ years"].map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Investment Capacity</label>
          <select value={form.investment} onChange={e => set("investment", e.target.value)} className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] bg-white">
            <option value="">Select range</option>
            {["₹1–5 Lakhs","₹5–10 Lakhs","₹10–25 Lakhs","₹25 Lakhs+"].map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-[#1B5E20] mb-1.5">Additional Message</label>
        <textarea rows={3} value={form.message} onChange={e => set("message", e.target.value)} className="w-full border border-green-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] resize-none" placeholder="Tell us about your business..." />
      </div>
      {status === "error" && <p className="text-red-500 text-sm bg-red-50 rounded-xl px-4 py-3">{error}</p>}
      <button type="submit" disabled={status === "loading"} className="w-full py-4 bg-gradient-to-r from-[#1B5E20] to-[#4CAF50] text-white font-black rounded-xl hover:shadow-lg transition-all disabled:opacity-60 text-sm">
        {status === "loading" ? "Submitting..." : "Submit Distributor Application →"}
      </button>
    </form>
  );
}
