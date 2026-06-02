import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export default async function AdminUsersPage() {
  let users: Array<{ id: string; name: string | null; email: string; role: string; emailVerified: Date | null; createdAt: Date }> = [];
  try { users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } }); } catch {}

  const roleBadge = (r: string) => {
    const map: Record<string, string> = { ADMIN: "bg-red-50 text-red-700", DISTRIBUTOR: "bg-green-50 text-green-700", RETAILER: "bg-blue-50 text-blue-700", USER: "bg-gray-50 text-gray-700" };
    return map[r] || "bg-gray-50 text-gray-700";
  };

  return (
    <div>
      <div className="mb-8"><h1 className="text-2xl font-black text-gray-900">Users</h1><p className="text-gray-500 mt-1">{users.length} registered users</p></div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>{["Name","Email","Role","Verified","Joined"].map(h => <th key={h} className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map(u => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-semibold text-gray-900">{u.name || "—"}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{u.email}</td>
                <td className="px-6 py-4"><span className={`px-2 py-0.5 rounded-full text-xs font-bold ${roleBadge(u.role)}`}>{u.role}</span></td>
                <td className="px-6 py-4"><span className={`text-xs font-bold ${u.emailVerified ? "text-green-600" : "text-gray-400"}`}>{u.emailVerified ? "✓ Yes" : "No"}</span></td>
                <td className="px-6 py-4 text-xs text-gray-400">{formatDate(u.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="text-center py-12 text-gray-400">No users registered yet</p>}
      </div>
    </div>
  );
}
