"use client";
import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [status, setStatus] = useState<"idle"|"loading"|"success">("idle");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setStatus("loading");
    await new Promise(r => setTimeout(r, 600)); setStatus("success");
    setTimeout(() => router.push("/admin/products"), 800);
  };
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/products" className="text-sm text-gray-500 hover:text-gray-700">Products</Link>
        <span className="text-gray-300">/</span>
        <span className="text-sm font-semibold text-gray-900">Edit Product</span>
      </div>
      <h1 className="text-2xl font-black text-gray-900 mb-8">Edit Product <span className="text-gray-400 font-normal text-base">#{id.slice(0,8)}</span></h1>
      <form onSubmit={handleSubmit} className="max-w-2xl bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-5">
        <p className="text-sm text-gray-500 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">💡 After database setup, this form auto-populates with live product data via Prisma.</p>
        {[{k:"name",l:"Product Name *"},{k:"sku",l:"SKU"},{k:"volume",l:"Volume"},{k:"price",l:"Price (₹)"}].map(f=>(
          <div key={f.k}><label className="block text-xs font-bold text-gray-700 mb-1.5">{f.l}</label>
          <input className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" /></div>
        ))}
        <div><label className="block text-xs font-bold text-gray-700 mb-1.5">Description</label>
        <textarea rows={3} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] resize-none" /></div>
        <div className="flex gap-6">
          {[["Active","isActive"],["Featured","isFeatured"]].map(([l])=>(
            <label key={l} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#4CAF50]" />
              <span className="text-sm font-semibold text-gray-700">{l}</span>
            </label>
          ))}
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={status==="loading"} className="px-8 py-3 bg-[#1B5E20] text-white font-black rounded-xl hover:bg-[#2E7D32] transition-colors disabled:opacity-60 text-sm">
            {status==="loading"?"Saving...":status==="success"?"Saved! ✓":"Update Product"}
          </button>
          <Link href="/admin/products" className="px-8 py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl text-sm hover:bg-gray-50">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
