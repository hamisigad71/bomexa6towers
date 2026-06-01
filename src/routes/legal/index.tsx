import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { FileText, ShieldCheck, Scale, AlertCircle, Clock, CheckCircle2, ChevronRight, Search, Filter } from "lucide-react";

export const Route = createFileRoute("/legal/")({
  component: LegalDashboard,
});

const stats = [
  { label: "Active Contracts", value: "48", icon: FileText, color: "text-[#06132A]", bg: "bg-[#EEF2F7]" },
  { label: "Pending Signatures", value: "12", icon: Clock, color: "text-[#FF4D17]", bg: "bg-[#FF4D17]/10" },
  { label: "Compliance Score", value: "98%", icon: ShieldCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "Open Disputes", value: "2", icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50" },
];

const documents = [
  { id: "DOC-8821", name: "Indigo Tower - Sectional Title Deed", type: "Deed", status: "Verified", date: "Oct 24, 2026" },
  { id: "DOC-9012", name: "Lease Agreement - Unit 402, Azure", type: "Agreement", status: "Signed", date: "Oct 22, 2026" },
  { id: "DOC-7743", name: "Management Contract - FM Services", type: "Contract", status: "Review", date: "Oct 20, 2026" },
  { id: "DOC-6651", name: "Tax Compliance Certificate - Q4", type: "Statutory", status: "Verified", date: "Oct 15, 2026" },
  { id: "DOC-5542", name: "NDA - Global Investors Group", type: "NDA", status: "Signed", date: "Oct 10, 2026" },
];

function LegalDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">
              Legal & Compliance Control
            </h1>
            <p className="text-[#06132A]/60 mt-1">
              Centralized management of Bomexa Limited's legal assets and statutory obligations.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-[#06132A] text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-[#06132A]/10 hover:bg-[#001B4D] transition flex items-center gap-2">
              <FileText className="w-4 h-4" /> New Contract
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm hover:shadow-md transition group">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center border border-black/5`}>
                  <s.icon className={`w-5 h-5 ${s.color}`} />
                </div>
                <ChevronRight className="w-4 h-4 text-[#D9DEE7] group-hover:text-[#06132A] transition" />
              </div>
              <p className="text-xs text-[#06132A]/50 uppercase tracking-widest font-bold mb-1">{s.label}</p>
              <h3 className="text-3xl font-bold text-[#06132A] font-display">{s.value}</h3>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Document Queue */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 border-b border-[#D9DEE7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-[#06132A] font-display">Recent Documents</h3>
                <p className="text-sm text-[#06132A]/50">Status tracking for property deeds & agreements.</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#06132A]/30" />
                  <input 
                    type="text" 
                    placeholder="Search docs..." 
                    className="pl-9 pr-4 py-2 bg-[#EEF2F7] border border-[#D9DEE7] rounded-lg text-xs outline-none focus:ring-1 focus:ring-[#06132A]/20 transition"
                  />
                </div>
                <button className="p-2 bg-[#EEF2F7] border border-[#D9DEE7] rounded-lg text-[#06132A]">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#EEF2F7]/50 text-[10px] uppercase tracking-widest text-[#06132A]/50 font-bold border-b border-[#D9DEE7]">
                    <th className="px-6 py-4">Document ID</th>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D9DEE7]">
                  {documents.map((doc, i) => (
                    <tr key={i} className="hover:bg-[#EEF2F7]/30 transition group cursor-pointer">
                      <td className="px-6 py-4 text-xs font-mono font-bold text-[#06132A]/40">{doc.id}</td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-bold text-[#06132A] group-hover:text-[#FF4D17] transition">{doc.name}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs px-2.5 py-1 rounded-md bg-[#EEF2F7] text-[#06132A] font-semibold border border-[#D9DEE7]/50">{doc.type}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                          doc.status === 'Verified' || doc.status === 'Signed'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                          {doc.status === 'Verified' || doc.status === 'Signed' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                          {doc.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-xs text-[#06132A]/50 font-medium">{doc.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-[#EEF2F7]/30 border-t border-[#D9DEE7] text-center">
              <button className="text-xs font-bold text-[#06132A] hover:text-[#FF4D17] transition">View All Legal Assets</button>
            </div>
          </div>

          {/* Compliance Checklist */}
          <div className="space-y-6">
            <div className="bg-brand rounded-2xl p-6 border border-[#001B4D] shadow-xl text-white">
              <h3 className="text-lg font-bold font-display flex items-center gap-2">
                <Scale className="w-5 h-5 text-[#FF4D17]" /> Compliance Health
              </h3>
              <p className="text-white/60 text-xs mt-1 mb-6">Annual audit Readiness status.</p>
              
              <div className="space-y-4">
                {[
                  { l: "Tax Returns (FY25)", s: true },
                  { l: "KRA PIN Verified", s: true },
                  { l: "Business Permits", s: true },
                  { l: "Board Resolutions", s: false },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white/80">{item.l}</span>
                    {item.s ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-[#FF4D17]" />
                    )}
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-8 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-xs font-bold transition">
                Generate Compliance Log
              </button>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm">
              <h3 className="text-sm font-bold text-[#06132A] font-display uppercase tracking-widest mb-4">Awaiting Action</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#FF4D17] mt-1.5" />
                  <p className="text-xs leading-relaxed text-[#06132A]/70">
                    <span className="font-bold text-[#06132A]">NDA Signature required</span> for incoming investors (Seed Round B).
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#FF4D17] mt-1.5" />
                  <p className="text-xs leading-relaxed text-[#06132A]/70">
                    <span className="font-bold text-[#06132A]">Sectional Deeds</span> for Indigo Tower need final notary stamping.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
