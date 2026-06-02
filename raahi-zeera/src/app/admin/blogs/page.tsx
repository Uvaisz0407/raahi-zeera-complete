import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit, Eye } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function AdminBlogsPage() {
  let blogs: Array<{ id: string; title: string; slug: string; isPublished: boolean; views: number; publishedAt: Date | null; createdAt: Date }> = [];
  try { blogs = await prisma.blog.findMany({ orderBy: { createdAt: "desc" } }); } catch {}

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div><h1 className="text-2xl font-black text-gray-900">Blog Posts</h1><p className="text-gray-500 mt-1">{blogs.length} posts total</p></div>
        <Link href="/admin/blogs/new" className="flex items-center gap-2 px-5 py-2.5 bg-[#1B5E20] text-white font-bold rounded-xl hover:bg-[#2E7D32] text-sm"><Plus className="w-4 h-4" /> New Post</Link>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {blogs.length === 0 ? (
          <div className="text-center py-16"><div className="text-5xl mb-3">📝</div><h3 className="font-black text-gray-700">No blog posts yet</h3><Link href="/admin/blogs/new" className="inline-block mt-4 px-6 py-2 bg-[#1B5E20] text-white font-bold rounded-xl text-sm">Write First Post</Link></div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{["Title","Status","Views","Published","Actions"].map(h => <th key={h} className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {blogs.map(b => (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4"><p className="font-semibold text-gray-900 text-sm line-clamp-1">{b.title}</p><p className="text-xs text-gray-400 mt-0.5">/blog/{b.slug}</p></td>
                  <td className="px-6 py-4"><span className={`px-2 py-0.5 rounded-full text-xs font-bold ${b.isPublished ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>{b.isPublished ? "Published" : "Draft"}</span></td>
                  <td className="px-6 py-4 text-sm text-gray-500 flex items-center gap-1 mt-3"><Eye className="w-3 h-3" />{b.views}</td>
                  <td className="px-6 py-4 text-xs text-gray-400">{b.publishedAt ? formatDate(b.publishedAt) : "—"}</td>
                  <td className="px-6 py-4"><Link href={`/admin/blogs/${b.id}/edit`} className="p-1.5 hover:bg-gray-100 rounded-lg inline-block transition-colors"><Edit className="w-4 h-4 text-gray-500" /></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
