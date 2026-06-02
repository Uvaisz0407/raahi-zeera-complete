import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";

export default async function AdminGalleryPage() {
  let gallery: Array<{ id: string; title: string; imageUrl: string; category: string | null; isActive: boolean }> = [];
  try { gallery = await prisma.gallery.findMany({ orderBy: { order: "asc" } }); } catch {}

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div><h1 className="text-2xl font-black text-gray-900">Gallery</h1><p className="text-gray-500 mt-1">{gallery.length} images</p></div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-[#1B5E20] text-white font-bold rounded-xl hover:bg-[#2E7D32] text-sm"><Plus className="w-4 h-4" /> Upload Image</button>
      </div>
      {gallery.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-gray-100">
          <div className="text-5xl mb-3">🖼️</div>
          <h3 className="font-black text-gray-700 mb-1">No images yet</h3>
          <p className="text-gray-400 text-sm">Upload images to populate the gallery</p>
          <button className="inline-block mt-4 px-6 py-2 bg-[#1B5E20] text-white font-bold rounded-xl text-sm">Upload Image</button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {gallery.map(img => (
            <div key={img.id} className="group relative bg-gray-100 rounded-2xl overflow-hidden aspect-square">
              <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button className="p-2 bg-white/20 rounded-lg hover:bg-red-500 transition-colors"><Trash2 className="w-4 h-4 text-white" /></button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white text-xs font-semibold truncate">{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
