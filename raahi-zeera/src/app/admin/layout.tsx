import Link from "next/link";
import { LayoutDashboard, Package, FileText, Image, Star, Users, MessageSquare, Briefcase, TrendingUp, Settings, LogOut } from "lucide-react";

const NAV = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/products", icon: Package, label: "Products" },
  { href: "/admin/blogs", icon: FileText, label: "Blogs" },
  { href: "/admin/gallery", icon: Image, label: "Gallery" },
  { href: "/admin/testimonials", icon: Star, label: "Testimonials" },
  { href: "/admin/leads", icon: TrendingUp, label: "Leads" },
  { href: "/admin/careers", icon: Briefcase, label: "Careers" },
  { href: "/admin/users", icon: Users, label: "Users" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-[#0A2E0A] text-white flex flex-col fixed h-full z-40">
        <div className="p-6 border-b border-[#1B5E20]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4CAF50] to-[#81C784] flex items-center justify-center shadow-lg">
              <span className="text-white font-black">R</span>
            </div>
            <div>
              <p className="font-black text-sm text-white">Raahi Zeera</p>
              <p className="text-green-400 text-xs">Admin Panel</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {NAV.map(item => (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-green-200 hover:bg-[#1B5E20] hover:text-white transition-colors text-sm font-medium">
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-[#1B5E20] space-y-1">
          <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-green-200 hover:bg-[#1B5E20] text-sm font-medium">
            <MessageSquare className="w-4 h-4" /> View Website
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-green-200 hover:bg-[#1B5E20] text-sm font-medium">
            <Settings className="w-4 h-4" /> Settings
          </Link>
          <Link href="/api/auth/signout" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-300 hover:bg-red-900/30 text-sm font-medium">
            <LogOut className="w-4 h-4" /> Sign Out
          </Link>
        </div>
      </aside>
      <main className="flex-1 ml-64">
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-30">
          <div />
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400 font-medium">Admin Portal</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4CAF50] to-[#1B5E20] flex items-center justify-center shadow-sm">
              <span className="text-white text-xs font-black">A</span>
            </div>
          </div>
        </header>
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
