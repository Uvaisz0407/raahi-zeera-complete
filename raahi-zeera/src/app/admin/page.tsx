import { prisma } from "@/lib/prisma";
import { TrendingUp, Users, Package, MessageSquare, FileText, Eye, Star, Briefcase } from "lucide-react";

async function getMetrics() {
  try {
    const [distributors, retailers, contacts, blogs, products, careers] = await Promise.all([
      prisma.distributorLead.count(),
      prisma.retailLead.count(),
      prisma.contactLead.count(),
      prisma.blog.count(),
      prisma.product.count(),
      prisma.careerApplication.count(),
    ]);
    return { distributors, retailers, contacts, blogs, products, careers };
  } catch {
    return { distributors: 0, retailers: 0, contacts: 0, blogs: 0, products: 0, careers: 0 };
  }
}

export default async function AdminDashboard() {
  const metrics = await getMetrics();

  const CARDS = [
    { label: "Distributor Leads", value: metrics.distributors, icon: TrendingUp, color: "from-[#1B5E20] to-[#2E7D32]", change: "+12%" },
    { label: "Retailer Leads", value: metrics.retailers, icon: Users, color: "from-[#0D47A1] to-[#1565C0]", change: "+8%" },
    { label: "Contact Messages", value: metrics.contacts, icon: MessageSquare, color: "from-[#E65100] to-[#F57C00]", change: "+5%" },
    { label: "Blog Posts", value: metrics.blogs, icon: FileText, color: "from-[#6A1B9A] to-[#7B1FA2]", change: "0%" },
    { label: "Products", value: metrics.products, icon: Package, color: "from-[#00695C] to-[#00897B]", change: "+2%" },
    { label: "Career Applications", value: metrics.careers, icon: Briefcase, color: "from-[#37474F] to-[#546E7A]", change: "+15%" },
  ];

  const RECENT_ACTIONS = [
    { text: "New distributor application from Mumbai", time: "2 mins ago", dot: "bg-green-500" },
    { text: "Retailer application approved — Delhi", time: "18 mins ago", dot: "bg-blue-500" },
    { text: "New contact message received", time: "1 hr ago", dot: "bg-orange-500" },
    { text: "Blog post published: Health benefits of Jeera", time: "3 hrs ago", dot: "bg-purple-500" },
    { text: "Career application — Brand Marketing Exec", time: "5 hrs ago", dot: "bg-gray-500" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-black text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back, Admin. Here's what's happening today.</p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
        {CARDS.map(card => (
          <div key={card.label} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                <card.icon className="w-5 h-5 text-white" />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${card.change.startsWith("+") ? "bg-green-50 text-green-700" : "bg-gray-50 text-gray-500"}`}>{card.change}</span>
            </div>
            <p className="text-3xl font-black text-gray-900">{card.value}</p>
            <p className="text-gray-500 text-sm mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-black text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {RECENT_ACTIONS.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${a.dot}`} />
                <div className="flex-1">
                  <p className="text-sm text-gray-700">{a.text}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-black text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Add Product", href: "/admin/products/new", color: "bg-[#E8F5E9] text-[#1B5E20] hover:bg-[#C8E6C9]" },
              { label: "Write Blog", href: "/admin/blogs/new", color: "bg-purple-50 text-purple-700 hover:bg-purple-100" },
              { label: "View Leads", href: "/admin/leads", color: "bg-blue-50 text-blue-700 hover:bg-blue-100" },
              { label: "Manage Users", href: "/admin/users", color: "bg-orange-50 text-orange-700 hover:bg-orange-100" },
              { label: "Gallery Upload", href: "/admin/gallery", color: "bg-pink-50 text-pink-700 hover:bg-pink-100" },
              { label: "Testimonials", href: "/admin/testimonials", color: "bg-yellow-50 text-yellow-700 hover:bg-yellow-100" },
            ].map(a => (
              <a key={a.label} href={a.href} className={`${a.color} rounded-xl px-4 py-3 text-sm font-bold transition-colors text-center`}>{a.label}</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
