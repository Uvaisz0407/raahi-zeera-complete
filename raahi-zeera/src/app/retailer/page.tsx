import { Package, Phone, ShoppingCart, FileText, Bell, TrendingUp } from "lucide-react";

export default function RetailerPortalPage() {
  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-[#0D47A1] to-[#1565C0] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-300 text-sm mb-1">Retailer Portal</p>
              <h1 className="text-2xl font-black">Welcome, Retail Partner 🏪</h1>
              <p className="text-blue-200 text-sm mt-1">Your Raahi Zeera retail dashboard</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 bg-white/10 rounded-xl"><Bell className="w-5 h-5" /></button>
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-black">R</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "This Month Sales", value: "₹48K", icon: TrendingUp, color: "text-blue-600 bg-blue-50" },
            { label: "Stock Units", value: "240", icon: Package, color: "text-green-600 bg-green-50" },
            { label: "Pending Inquiry", value: "2", icon: ShoppingCart, color: "text-orange-600 bg-orange-50" },
            { label: "Support Tickets", value: "0", icon: Phone, color: "text-purple-600 bg-purple-50" },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}><s.icon className="w-5 h-5" /></div>
              <p className="text-xl font-black text-gray-900">{s.value}</p>
              <p className="text-sm text-gray-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-black text-gray-900 mb-5">Order Inquiry</h2>
            <div className="space-y-3">
              {[
                { item: "Raahi Zeera 500ml (Case of 24)", qty: "10 cases", status: "Delivered", color: "text-green-600" },
                { item: "Raahi Zeera 250ml (Case of 48)", qty: "5 cases", status: "In Transit", color: "text-orange-600" },
                { item: "Raahi Zeera 1L (Case of 12)", qty: "3 cases", status: "Processing", color: "text-blue-600" },
              ].map(o => (
                <div key={o.item} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div><p className="font-semibold text-sm text-gray-900">{o.item}</p><p className="text-xs text-gray-400">{o.qty}</p></div>
                  <span className={`text-xs font-bold ${o.color}`}>{o.status}</span>
                </div>
              ))}
              <button className="w-full py-3 border-2 border-dashed border-[#4CAF50] text-[#4CAF50] font-bold rounded-xl text-sm hover:bg-green-50 transition-colors">+ New Order Inquiry</button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-black text-gray-900 mb-5">Support & Resources</h2>
            <div className="space-y-3">
              {[
                { label: "Product Information Sheet", icon: FileText },
                { label: "Pricing & Margin Guide", icon: TrendingUp },
                { label: "Display Guidelines", icon: Package },
                { label: "Contact Support Team", icon: Phone },
              ].map(r => (
                <button key={r.label} className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
                  <div className="w-8 h-8 rounded-lg bg-[#E8F5E9] flex items-center justify-center"><r.icon className="w-4 h-4 text-[#2E7D32]" /></div>
                  <span className="font-semibold text-sm text-gray-900">{r.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
