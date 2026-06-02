import Link from "next/link";
import { TrendingUp, Download, MapPin, Package, Bell, User } from "lucide-react";

export default function DistributorPortalPage() {
  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Portal Header */}
      <div className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-300 text-sm mb-1">Distributor Portal</p>
              <h1 className="text-2xl font-black">Welcome Back, Partner 👋</h1>
              <p className="text-green-200 text-sm mt-1">Manage your Raahi Zeera distribution business</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"><Bell className="w-5 h-5" /></button>
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-black">D</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Monthly Sales", value: "₹2.4L", icon: TrendingUp, color: "text-green-600 bg-green-50" },
            { label: "Active Retailers", value: "38", icon: User, color: "text-blue-600 bg-blue-50" },
            { label: "Pending Orders", value: "5", icon: Package, color: "text-orange-600 bg-orange-50" },
            { label: "Territory", value: "West Delhi", icon: MapPin, color: "text-purple-600 bg-purple-50" },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <p className="text-xl font-black text-gray-900">{s.value}</p>
              <p className="text-sm text-gray-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-black text-gray-900 mb-5">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Submit Lead", desc: "Report a new retailer", icon: "🤝", color: "bg-green-50 hover:bg-green-100 border-green-100" },
                { label: "Request Territory", desc: "Expand your area", icon: "🗺️", color: "bg-blue-50 hover:bg-blue-100 border-blue-100" },
                { label: "Download Catalog", desc: "Latest product catalog", icon: "📋", color: "bg-purple-50 hover:bg-purple-100 border-purple-100" },
                { label: "Marketing Kit", desc: "Branding materials", icon: "📣", color: "bg-orange-50 hover:bg-orange-100 border-orange-100" },
                { label: "View Orders", desc: "Track your orders", icon: "📦", color: "bg-yellow-50 hover:bg-yellow-100 border-yellow-100" },
                { label: "Update Profile", desc: "Edit your details", icon: "👤", color: "bg-gray-50 hover:bg-gray-100 border-gray-100" },
              ].map(a => (
                <button key={a.label} className={`flex items-center gap-3 p-4 rounded-xl border transition-colors text-left ${a.color}`}>
                  <span className="text-2xl">{a.icon}</span>
                  <div>
                    <p className="font-bold text-sm text-gray-900">{a.label}</p>
                    <p className="text-xs text-gray-500">{a.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Downloads */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-black text-gray-900 mb-5">Downloads</h2>
            <div className="space-y-3">
              {[
                { name: "Product Catalog 2025", size: "2.4 MB", type: "PDF" },
                { name: "Price List Q1 2025", size: "340 KB", type: "PDF" },
                { name: "Brand Guidelines", size: "5.1 MB", type: "PDF" },
                { name: "Marketing Assets Pack", size: "24 MB", type: "ZIP" },
                { name: "Retailer Agreement", size: "180 KB", type: "DOCX" },
              ].map(d => (
                <div key={d.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{d.name}</p>
                    <p className="text-xs text-gray-400">{d.size} • {d.type}</p>
                  </div>
                  <button className="p-1.5 text-[#4CAF50] hover:bg-green-100 rounded-lg transition-colors"><Download className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
