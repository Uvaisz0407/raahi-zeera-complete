import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export default async function AdminLeadsPage() {
  let distLeads: Array<{ id: string; name: string; company: string; territory: string; state: string; phone: string; status: string; createdAt: Date }> = [];
  let retailLeads: Array<{ id: string; name: string; shopName: string; city: string; state: string; phone: string; status: string; createdAt: Date }> = [];
  let contactLeads: Array<{ id: string; name: string; email: string; subject: string | null; message: string; isRead: boolean; createdAt: Date }> = [];

  try {
    [distLeads, retailLeads, contactLeads] = await Promise.all([
      prisma.distributorLead.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
      prisma.retailLead.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
      prisma.contactLead.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
    ]);
  } catch {}

  const statusBadge = (s: string) => {
    const map: Record<string, string> = { PENDING: "bg-yellow-50 text-yellow-700", APPROVED: "bg-green-50 text-green-700", REJECTED: "bg-red-50 text-red-700", REVIEWING: "bg-blue-50 text-blue-700" };
    return map[s] || "bg-gray-50 text-gray-700";
  };

  return (
    <div>
      <div className="mb-8"><h1 className="text-2xl font-black text-gray-900">Leads</h1><p className="text-gray-500 mt-1">All incoming business leads and enquiries</p></div>
      
      {/* Tabs */}
      <div className="space-y-8">
        {/* Distributor Leads */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-black text-gray-900">Distributor Leads <span className="text-[#4CAF50] ml-2">{distLeads.length}</span></h2>
          </div>
          {distLeads.length === 0 ? <p className="text-center py-8 text-gray-400 text-sm">No distributor leads yet</p> : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50"><tr>{["Name","Company","Territory","State","Phone","Status","Date"].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {distLeads.map(l => (
                    <tr key={l.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">{l.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{l.company}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{l.territory}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{l.state}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{l.phone}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-bold ${statusBadge(l.status)}`}>{l.status}</span></td>
                      <td className="px-4 py-3 text-xs text-gray-400">{formatDate(l.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Retailer Leads */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-black text-gray-900">Retailer Leads <span className="text-blue-500 ml-2">{retailLeads.length}</span></h2>
          </div>
          {retailLeads.length === 0 ? <p className="text-center py-8 text-gray-400 text-sm">No retailer leads yet</p> : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50"><tr>{["Name","Shop","City","State","Phone","Status","Date"].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {retailLeads.map(l => (
                    <tr key={l.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">{l.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{l.shopName}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{l.city}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{l.state}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{l.phone}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-bold ${statusBadge(l.status)}`}>{l.status}</span></td>
                      <td className="px-4 py-3 text-xs text-gray-400">{formatDate(l.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Contact Messages */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-black text-gray-900">Contact Messages <span className="text-orange-500 ml-2">{contactLeads.length}</span></h2>
          </div>
          <div className="divide-y divide-gray-50">
            {contactLeads.length === 0 ? <p className="text-center py-8 text-gray-400 text-sm">No messages yet</p> : contactLeads.map(c => (
              <div key={c.id} className={`px-6 py-4 hover:bg-gray-50 ${!c.isRead ? "bg-green-50/30" : ""}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-sm text-gray-900">{c.name}</span>
                      {!c.isRead && <span className="w-2 h-2 rounded-full bg-[#4CAF50]" />}
                      <span className="text-xs text-gray-400">{c.email}</span>
                    </div>
                    {c.subject && <p className="text-sm font-semibold text-gray-700 mb-1">{c.subject}</p>}
                    <p className="text-sm text-gray-500 line-clamp-2">{c.message}</p>
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0">{formatDate(c.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
