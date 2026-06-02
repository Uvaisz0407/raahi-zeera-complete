"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewCareerPage() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle"|"loading"|"success">("idle");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setStatus("loading");
    await new Promise(r => setTimeout(r, 700)); setStatus("success");
    setTimeout(() => router.push("/admin/careers"), 800);
  };
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/careers" className="text-sm text-gray-500">Careers</Link>
        <span className="text-gray-300">/</span>
        <span className="text-sm font-semibold text-gray-900">New Position</span>
      </div>
      <h1 className="text-2xl font-black text-gray-900 mb-8">Add New Position</h1>
      <form onSubmit={handleSubmit} className="max-w-2xl bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-5">
        <div className="grid grid-cols-2 gap-5">
          <div className="col-span-2"><label className="block text-xs font-bold text-gray-700 mb-1.5">Job Title *</label>
            <input required className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" placeholder="e.g. Regional Sales Manager" /></div>
          {[{k:"department",l:"Department",p:"e.g. Sales"},{k:"location",l:"Location",p:"e.g. Delhi / Mumbai"},{k:"type",l:"Type",p:"Full-time / Internship"}].map(f=>(
            <div key={f.k}><label className="block text-xs font-bold text-gray-700 mb-1.5">{f.l}</label>
            <input className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" placeholder={f.p} /></div>
          ))}
        </div>
        <div><label className="block text-xs font-bold text-gray-700 mb-1.5">Description</label>
          <textarea rows={4} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] resize-none" /></div>
        <div><label className="block text-xs font-bold text-gray-700 mb-1.5">Requirements (one per line)</label>
          <textarea rows={4} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] resize-none font-mono" placeholder="5+ years FMCG experience&#10;Team leadership skills&#10;Willingness to travel" /></div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#4CAF50]" />
          <span className="text-sm font-semibold text-gray-700">Active (visible on website)</span>
        </label>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={status==="loading"} className="px-8 py-3 bg-[#1B5E20] text-white font-black rounded-xl text-sm disabled:opacity-60">
            {status==="loading"?"Saving...":status==="success"?"Saved! ✓":"Create Position"}
          </button>
          <Link href="/admin/careers" className="px-8 py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl text-sm">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
