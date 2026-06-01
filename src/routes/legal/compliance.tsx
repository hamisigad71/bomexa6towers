import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Scale, ShieldCheck, AlertCircle, CheckCircle2, History, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/legal/compliance")({
  component: ComplianceLog,
});

const logs = [
  { event: "KRA Tax Clearance Renewed", category: "Statutory", status: "Active", date: "Oct 24, 2026", actor: "Finance Dir" },
  { event: "Annual Return Filed (Form 25)", category: "Corporate", status: "Completed", date: "Oct 20, 2026", actor: "Company Sec" },
  { event: "AML Audit Prep Started", category: "Audit", status: "In Progress", date: "Oct 18, 2026", actor: "Compliance Off" },
  { event: "Business License - Nairobi County", category: "Permit", status: "Expiring Soon", date: "Nov 01, 2026", actor: "Operations" },
];

function ComplianceLog() {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-[#06132A] font-display">Compliance History & Logs</h2>
            <p className="text-[#06132A]/60 mt-1">Audit trail of all statutory filings and regulatory compliance events.</p>
          </div>

          <div className="space-y-4">
            {logs.map((log, i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#D9DEE7] p-5 shadow-sm hover:shadow-md transition">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#EEF2F7] flex items-center justify-center border border-[#D9DEE7]/50 mt-1">
                      <History className="w-5 h-5 text-[#06132A]/50" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#06132A]">{log.event}</h4>
                      <div className="flex items-center gap-3 mt-1.5 font-sans">
                        <span className="text-[11px] font-bold text-[#FF4D17] uppercase">{log.category}</span>
                        <span className="text-[#D9DEE7]">•</span>
                        <span className="text-[11px] text-[#06132A]/50 uppercase font-bold">{log.date}</span>
                        <span className="text-[#D9DEE7]">•</span>
                        <span className="text-[11px] text-[#06132A]/50 font-medium">By {log.actor}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                    log.status === 'Active' || log.status === 'Completed'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                      : 'bg-amber-50 text-amber-700 border-amber-100'
                  }`}>
                    {log.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#06132A] rounded-2xl p-6 text-white shadow-xl">
             <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 border border-white/20">
               <ShieldCheck className="w-6 h-6 text-[#FF4D17]" />
             </div>
             <h3 className="text-xl font-bold font-display">Compliance Score</h3>
             <div className="mt-4 flex items-end gap-2">
                <span className="text-5xl font-bold font-display">98.2</span>
                <span className="text-white/40 font-bold mb-1">/ 100</span>
             </div>
             <p className="text-white/60 text-sm mt-4 font-sans leading-relaxed">
               Bomexa Ltd is currently in the "Excellence" category for residential REIT compliance standards in Kenya.
             </p>
             <button className="w-full mt-8 py-3 bg-[#FF4D17] hover:bg-[#E04A10] text-white rounded-xl text-sm font-bold shadow-lg shadow-[#FF4D17]/20 transition">
               Download Compliance Cert
             </button>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm">
            <h3 className="text-sm font-bold text-[#06132A] font-display uppercase tracking-widest mb-6">Upcoming Audits</h3>
            <div className="space-y-6">
              {[
                { title: "Internal Quality Audit", date: "Nov 12, 2026", urgency: "Normal" },
                { title: "Statutory ESG Filing", date: "Dec 05, 2026", urgency: "Review" },
              ].map((a, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <div>
                    <p className="text-sm font-bold text-[#06132A] group-hover:text-[#FF4D17] transition">{a.title}</p>
                    <p className="text-xs text-[#06132A]/40 mt-0.5">{a.date}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#D9DEE7] group-hover:text-[#06132A]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
