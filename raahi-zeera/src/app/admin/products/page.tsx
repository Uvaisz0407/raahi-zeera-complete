import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit, Trash2, Eye } from "lucide-react";

export default async function AdminProductsPage() {
  let products: Array<{ id: string; name: string; volume: string | null; price: number | null; isActive: boolean; isFeatured: boolean; views: number; sku: string | null }> = [];
  try { products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } }); } catch {}

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div><h1 className="text-2xl font-black text-gray-900">Products</h1><p className="text-gray-500 mt-1">{products.length} products total</p></div>
        <Link href="/admin/products/new" className="flex items-center gap-2 px-5 py-2.5 bg-[#1B5E20] text-white font-bold rounded-xl hover:bg-[#2E7D32] transition-colors text-sm"><Plus className="w-4 h-4" /> Add Product</Link>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {products.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">📦</div>
            <h3 className="font-black text-gray-700 mb-1">No products yet</h3>
            <p className="text-gray-400 text-sm">Add your first product to get started</p>
            <Link href="/admin/products/new" className="inline-block mt-4 px-6 py-2 bg-[#1B5E20] text-white font-bold rounded-xl text-sm">Add Product</Link>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{["Product","SKU","Volume","Price","Status","Views","Actions"].map(h => <th key={h} className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4"><p className="font-semibold text-gray-900 text-sm">{p.name}</p></td>
                  <td className="px-6 py-4 text-sm text-gray-500">{p.sku || "—"}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{p.volume || "—"}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{p.price ? `₹${p.price}` : "—"}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${p.isActive ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{p.isActive ? "Active" : "Draft"}</span>
                      {p.isFeatured && <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-yellow-50 text-yellow-700">Featured</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 flex items-center gap-1"><Eye className="w-3 h-3" />{p.views}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Link href={`/admin/products/${p.id}/edit`} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"><Edit className="w-4 h-4 text-gray-500" /></Link>
                      <button className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4 text-red-400" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
