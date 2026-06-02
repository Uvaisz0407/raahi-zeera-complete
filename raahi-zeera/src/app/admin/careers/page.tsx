import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit, Trash2 } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function AdminCareersPage() {
  let careers: Array<{ id: string; title: string; department: string; location: string; type: string; isActive: boolean; createdAt: Date; _count?: { applications: number } }> = [];
  let applications: Array<{ id: string; name: string; email: string; phone: string; status: string; createdAt: Date; career: { title: string } }> = [];

  try {
    [careers, applications] = await Promise.all([
      prisma.career.findMany({
        orderBy: { createdAt: "desc" },
        include: { _count: { select: { applications: true } } },
      }),
      prisma.careerApplication.findMany({
        orderBy: { createdAt: "desc" },
        take: 30,
        include: { career: { select: { title: true } } },
      }),
    ]);
  } catch {}

  const statusBadge = (s: string) => {
    const map: Record<string, string> = {
      PENDING: "bg-yellow-50 text-yellow-700",
      SHORTLISTED: "bg-blue-50 text-blue-700",
      INTERVIEWED: "bg-purple-50 text-purple-700",
      HIRED: "bg-green-50 text-green-700",
      REJECTED: "bg-red-50 text-red-700",
    };
    return map[s] || "bg-gray-50 text-gray-600";
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Careers</h1>
          <p className="text-gray-500 mt-1">{careers.length} open positions · {applications.length} applications</p>
        </div>
        <Link href="/admin/careers/new" className="flex items-center gap-2 px-5 py-2.5 bg-[#1B5E20] text-white font-bold rounded-xl hover:bg-[#2E7D32] transition-colors text-sm">
          <Plus className="w-4 h-4" /> Add Position
        </Link>
      </div>

      {/* Job Listings */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-black text-gray-900">Open Positions</h2>
        </div>
        {careers.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 text-sm">No positions yet</p>
            <Link href="/admin/careers/new" className="inline-block mt-3 px-5 py-2 bg-[#1B5E20] text-white font-bold rounded-xl text-sm">Add First Position</Link>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {["Title", "Department", "Location", "Type", "Applications", "Status", "Actions"].map(h => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {careers.map(job => (
                <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-900 text-sm">{job.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{job.department}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{job.location}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${job.type === "Internship" ? "bg-yellow-50 text-yellow-700" : "bg-blue-50 text-blue-700"}`}>
                      {job.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-[#1B5E20]">
                    {(job as { _count?: { applications: number } })._count?.applications ?? 0}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${job.isActive ? "bg-green-50 text-green-700" : "bg-gray-50 text-gray-500"}`}>
                      {job.isActive ? "Active" : "Closed"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Link href={`/admin/careers/${job.id}/edit`} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                        <Edit className="w-4 h-4 text-gray-500" />
                      </Link>
                      <button className="p-1.5 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Applications */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-black text-gray-900">Recent Applications <span className="text-[#4CAF50] ml-1">{applications.length}</span></h2>
        </div>
        {applications.length === 0 ? (
          <p className="text-center py-10 text-gray-400 text-sm">No applications yet</p>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {["Applicant", "Email", "Phone", "Role", "Status", "Applied"].map(h => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {applications.map(app => (
                <tr key={app.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-900 text-sm">{app.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{app.email}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{app.phone}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 max-w-[160px] truncate">{app.career.title}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${statusBadge(app.status)}`}>{app.status}</span>
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-400">{formatDate(app.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
