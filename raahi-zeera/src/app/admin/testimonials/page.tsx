import { prisma } from "@/lib/prisma";
import { Plus, Star, Trash2 } from "lucide-react";

export default async function AdminTestimonialsPage() {
  let testimonials: Array<{ id: string; name: string; role: string | null; content: string; rating: number; isActive: boolean; isFeatured: boolean }> = [];
  try { testimonials = await prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } }); } catch {}

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div><h1 className="text-2xl font-black text-gray-900">Testimonials</h1><p className="text-gray-500 mt-1">{testimonials.length} testimonials</p></div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-[#1B5E20] text-white font-bold rounded-xl hover:bg-[#2E7D32] text-sm"><Plus className="w-4 h-4" /> Add Testimonial</button>
      </div>
      {testimonials.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-gray-100"><div className="text-5xl mb-3">⭐</div><h3 className="font-black text-gray-700">No testimonials yet</h3></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map(t => (
            <div key={t.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex justify-between mb-3">
                <div className="flex gap-0.5">{Array.from({length:t.rating}).map((_,i)=><Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400"/>)}</div>
                <div className="flex gap-2">
                  {t.isFeatured && <span className="px-2 py-0.5 bg-yellow-50 text-yellow-700 text-xs font-bold rounded-full">Featured</span>}
                  <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${t.isActive ? "bg-green-50 text-green-700" : "bg-gray-50 text-gray-500"}`}>{t.isActive ? "Active" : "Hidden"}</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 italic mb-4 line-clamp-3">"{t.content}"</p>
              <div className="flex items-center justify-between">
                <div><p className="font-bold text-gray-900 text-sm">{t.name}</p><p className="text-xs text-gray-400">{t.role}</p></div>
                <button className="p-1.5 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4 text-red-400"/></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
