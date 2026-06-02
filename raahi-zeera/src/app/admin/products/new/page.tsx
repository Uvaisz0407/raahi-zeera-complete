"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", slug: "", description: "", price: "", volume: "", sku: "", isActive: true, isFeatured: false });
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const set = (k: string, v: string | boolean) => setForm(p => ({ ...p, [k]: v }));

  const autoSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, "-");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // In production: call server action to create product in DB
    await new Promise(r => setTimeout(r, 800));
    setStatus("success");
    setTimeout(() => router.push("/admin/products"), 1000);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/products" className="text-sm text-gray-500 hover:text-gray-700">Products</Link>
        <span className="text-gray-300">/</span>
        <span className="text-sm font-semibold text-gray-900">New Product</span>
      </div>
      <h1 className="text-2xl font-black text-gray-900 mb-8">Add New Product</h1>

      <form onSubmit={handleSubmit} className="max-w-2xl bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-5">
        <div className="grid grid-cols-2 gap-5">
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Product Name *</label>
            <input value={form.name} onChange={e => { set("name", e.target.value); set("slug", autoSlug(e.target.value)); }} required className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" placeholder="e.g. Raahi Zeera Original 500ml" />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Slug *</label>
            <input value={form.slug} onChange={e => set("slug", e.target.value)} required className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] font-mono text-xs" />
          </div>
          {[{ k: "sku", l: "SKU", p: "RZ-500" }, { k: "volume", l: "Volume", p: "500ml" }, { k: "price", l: "Price (₹)", p: "35" }].map(f => (
            <div key={f.k}>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">{f.l}</label>
              <input value={form[f.k as keyof typeof form] as string} onChange={e => set(f.k, e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" placeholder={f.p} />
            </div>
          ))}
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Description</label>
            <textarea rows={3} value={form.description} onChange={e => set("description", e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] resize-none" />
          </div>
        </div>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isActive} onChange={e => set("isActive", e.target.checked)} className="w-4 h-4 accent-[#4CAF50]" />
            <span className="text-sm font-semibold text-gray-700">Active</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isFeatured} onChange={e => set("isFeatured", e.target.checked)} className="w-4 h-4 accent-[#4CAF50]" />
            <span className="text-sm font-semibold text-gray-700">Featured</span>
          </label>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={status === "loading"} className="px-8 py-3 bg-[#1B5E20] text-white font-black rounded-xl hover:bg-[#2E7D32] transition-colors disabled:opacity-60 text-sm">
            {status === "loading" ? "Saving..." : status === "success" ? "Saved! ✓" : "Save Product"}
          </button>
          <Link href="/admin/products" className="px-8 py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 text-sm">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
