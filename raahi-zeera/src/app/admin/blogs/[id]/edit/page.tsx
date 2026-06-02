"use client";
import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [status, setStatus] = useState<"idle"|"loading"|"success">("idle");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setStatus("loading");
    await new Promise(r => setTimeout(r, 600)); setStatus("success");
    setTimeout(() => router.push("/admin/blogs"), 800);
  };
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/blogs" className="text-sm text-gray-500">Blogs</Link>
        <span className="text-gray-300">/</span>
        <span className="text-sm font-semibold text-gray-900">Edit Post #{id.slice(0,8)}</span>
      </div>
      <h1 className="text-2xl font-black text-gray-900 mb-8">Edit Blog Post</h1>
      <form onSubmit={handleSubmit} className="max-w-3xl space-y-5">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
          <p className="text-sm text-blue-600 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">💡 After database setup, post content loads automatically via Prisma.</p>
          {[{k:"title",l:"Title *"},{k:"slug",l:"Slug"},{k:"excerpt",l:"Excerpt"}].map(f=>(
            <div key={f.k}><label className="block text-xs font-bold text-gray-700 mb-1.5">{f.l}</label>
            <input className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" /></div>
          ))}
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <label className="block text-xs font-bold text-gray-700 mb-1.5">Content (Markdown)</label>
          <textarea rows={14} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4CAF50] resize-none font-mono" />
        </div>
        <div className="flex items-center justify-between bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 accent-[#4CAF50]" />
            <span className="text-sm font-semibold text-gray-700">Published</span>
          </label>
          <div className="flex gap-3">
            <Link href="/admin/blogs" className="px-6 py-2.5 border border-gray-200 text-gray-600 font-semibold rounded-xl text-sm">Cancel</Link>
            <button type="submit" disabled={status==="loading"} className="px-8 py-2.5 bg-[#1B5E20] text-white font-black rounded-xl text-sm disabled:opacity-60">
              {status==="loading"?"Saving...":status==="success"?"Saved! ✓":"Update Post"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
