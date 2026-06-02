"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewBlogPage() {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", slug: "", excerpt: "", content: "", isPublished: false });
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const set = (k: string, v: string | boolean) => setForm(p => ({ ...p, [k]: v }));
  const autoSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, "-");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    await new Promise(r => setTimeout(r, 800));
    setStatus("success");
    setTimeout(() => router.push("/admin/blogs"), 1000);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/blogs" className="text-sm text-gray-500 hover:text-gray-700">Blogs</Link>
        <span className="text-gray-300">/</span>
        <span className="text-sm font-semibold text-gray-900">New Post</span>
      </div>
      <h1 className="text-2xl font-black text-gray-900 mb-8">Write New Blog Post</h1>

      <form onSubmit={handleSubmit} className="max-w-3xl space-y-5">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Title *</label>
            <input value={form.title} onChange={e => { set("title", e.target.value); set("slug", autoSlug(e.target.value)); }} required className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50]" placeholder="Post title..." />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Slug</label>
            <input value={form.slug} onChange={e => set("slug", e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-mono text-xs focus:outline-none focus:border-[#4CAF50]" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Excerpt</label>
            <textarea rows={2} value={form.excerpt} onChange={e => set("excerpt", e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4CAF50] resize-none" placeholder="Short summary shown in listing..." />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <label className="block text-xs font-bold text-gray-700 mb-1.5">Content *</label>
          <textarea rows={16} value={form.content} onChange={e => set("content", e.target.value)} required className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4CAF50] resize-none font-mono" placeholder="Write your blog post content here. Markdown supported..." />
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isPublished} onChange={e => set("isPublished", e.target.checked)} className="w-4 h-4 accent-[#4CAF50]" />
            <span className="text-sm font-semibold text-gray-700">Publish immediately</span>
          </label>
          <div className="flex gap-3">
            <Link href="/admin/blogs" className="px-6 py-2.5 border border-gray-200 text-gray-600 font-semibold rounded-xl text-sm hover:bg-gray-50">Cancel</Link>
            <button type="submit" disabled={status === "loading"} className="px-8 py-2.5 bg-[#1B5E20] text-white font-black rounded-xl hover:bg-[#2E7D32] text-sm disabled:opacity-60">
              {status === "loading" ? "Saving..." : status === "success" ? "Saved! ✓" : form.isPublished ? "Publish Post" : "Save Draft"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
