import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { FileText, Search, Filter, ArrowUpRight, Download, MoreHorizontal } from "lucide-react";

export const Route = createFileRoute("/legal/assets")({
  component: LegalAssets,
});

const categories = ["All Assets", "Property Deeds", "Lease Agreements", "Corporate Docs", "Tax & Statutory"];

const documentList = [
  { name: "Indigo Tower - Deed of Sale", type: "Property Deed", owner: "Bomexa Ltd", date: "Oct 24, 2026", size: "2.4 MB" },
  { name: "Azure Heights - Master Lease", type: "Lease Agreement", owner: "Bomexa Ltd", date: "Oct 22, 2026", size: "1.8 MB" },
  { name: "Incorporation Certificate", type: "Corporate Doc", owner: "Bomexa Ltd", date: "Jan 12, 2024", size: "0.5 MB" },
  { name: "Sectional Title - Unit 102", type: "Property Deed", owner: "John Doe", date: "Sep 15, 2026", size: "1.1 MB" },
  { name: "VAT Compliance - Q3 2026", type: "Tax & Statutory", owner: "Bomexa Ltd", date: "Aug 30, 2026", size: "0.9 MB" },
];

function LegalAssets() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-[#06132A] font-display">Legal Assets & Repository</h2>
          <button className="bg-[#FF4D17] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#E04A10] transition flex items-center gap-2">
            <Download className="w-4 h-4" /> Export Registry
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((c, i) => (
            <button 
              key={c} 
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                i === 0 ? "bg-[#06132A] text-white" : "bg-white text-[#06132A]/60 border border-[#D9DEE7] hover:bg-[#EEF2F7]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <div className="p-4 border-b border-[#D9DEE7] bg-[#EEF2F7]/30 flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#06132A]/30" />
              <input 
                type="text" 
                placeholder="Search by asset name, type or owner..." 
                className="w-full pl-9 pr-4 py-2 bg-white border border-[#D9DEE7] rounded-lg text-xs outline-none"
              />
            </div>
            <button className="p-2 border border-[#D9DEE7] rounded-lg text-[#06132A] hover:bg-white transition">
              <Filter className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] uppercase font-bold text-[#06132A]/40 border-b border-[#D9DEE7]">
                  <th className="px-6 py-4">Asset Name</th>
                  <th className="px-6 py-4">Classification</th>
                  <th className="px-6 py-4">Beneficial Owner</th>
                  <th className="px-6 py-4">Registered Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9DEE7]">
                {documentList.map((doc, i) => (
                  <tr key={i} className="hover:bg-[#EEF2F7]/50 transition cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-[#EEF2F7] flex items-center justify-center text-[#06132A]">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#06132A]">{doc.name}</p>
                          <p className="text-[10px] text-[#06132A]/40">{doc.size}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-semibold text-[#06132A]/70">{doc.type}</td>
                    <td className="px-6 py-4 text-xs font-medium text-[#06132A]">{doc.owner}</td>
                    <td className="px-6 py-4 text-xs text-[#06132A]/50">{doc.date}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1.5 hover:bg-[#EEF2F7] rounded text-[#06132A]"><ArrowUpRight className="w-4 h-4" /></button>
                        <button className="p-1.5 hover:bg-[#EEF2F7] rounded text-[#06132A]"><MoreHorizontal className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
