import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { AlertTriangle, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/staff/service/escalations")({
  component: ServiceEscalationsPage,
});

const escalations = [
  { id: "ESC-201", user: "John Otieno",   issue: "Unit 4B structural defect – legal notice received", level: "Legal",   status: "Active",   sla: "24 hrs" },
  { id: "ESC-200", user: "Equity Group",  issue: "Investment disbursement delay – investor complaint",  level: "Board",   status: "Active",   sla: "6 hrs"  },
  { id: "ESC-199", user: "Mary Wanjiku",  issue: "Repeated billing errors on investor account",         level: "Manager", status: "Resolved", sla: "Done"   },
];

const levelColors: Record<string,string> = {
  Legal:   "bg-red-100 text-red-700 border-red-200",
  Board:   "bg-purple-50 text-purple-700 border-purple-200",
  Manager: "bg-orange-50 text-[#FF4D17] border-orange-200",
};

function ServiceEscalationsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div>
          <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">Escalations</h1>
          <p className="text-[#06132A]/60 mt-1">High-priority cases that require senior intervention.</p>
        </div>

        <div className="bg-red-50 border border-red-100 rounded-2xl p-5 flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-red-700">2 active escalations require immediate attention</p>
            <p className="text-xs text-red-600 mt-0.5">Please review and action within the SLA window to avoid breach.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#EEF2F7]/50 text-xs uppercase tracking-wider text-[#06132A]/50">
                <th className="px-6 py-4 font-semibold">ID</th>
                <th className="px-6 py-4 font-semibold">Raised By</th>
                <th className="px-6 py-4 font-semibold">Issue</th>
                <th className="px-6 py-4 font-semibold">Escalated To</th>
                <th className="px-6 py-4 font-semibold">SLA</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9DEE7]">
              {escalations.map((e,i) => (
                <tr key={i} className="hover:bg-[#EEF2F7]/30 transition-colors cursor-pointer">
                  <td className="px-6 py-4 text-xs font-mono font-bold text-[#06132A]/50">{e.id}</td>
                  <td className="px-6 py-4 text-sm font-bold text-[#06132A]">{e.user}</td>
                  <td className="px-6 py-4 text-sm text-[#06132A]/70 max-w-xs truncate">{e.issue}</td>
                  <td className="px-6 py-4"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${levelColors[e.level]}`}>{e.level}</span></td>
                  <td className="px-6 py-4 text-xs font-bold text-[#06132A]">{e.sla}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase border ${e.status === 'Active' ? 'bg-[#FF4D17]/10 text-[#FF4D17] border-[#FF4D17]/20' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`}>{e.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
