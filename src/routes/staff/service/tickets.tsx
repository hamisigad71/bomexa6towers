import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { AlertTriangle, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/staff/service/tickets")({
  component: ServiceTicketsPage,
});

const tickets = [
  { id: "TKT-8910", user: "John Otieno",    issue: "Water leakage in Unit 4B, Indigo Towers",       priority: "Critical", status: "Open",        time: "5 min ago"  },
  { id: "TKT-8909", user: "Mary Wanjiku",   issue: "Investor dividend not reflected in portal",      priority: "High",     status: "Open",        time: "25 min ago" },
  { id: "TKT-8908", user: "Peter Kamau",    issue: "Lift out of service – Block C, Sunrise Heights", priority: "High",     status: "In Progress", time: "1 hr ago"   },
  { id: "TKT-8907", user: "Amina Ochieng",  issue: "Cannot log in to investor portal",              priority: "Normal",   status: "In Progress", time: "2 hrs ago"  },
  { id: "TKT-8906", user: "James Mwenda",   issue: "Request for Q3 rent statement",                 priority: "Normal",   status: "Resolved",    time: "4 hrs ago"  },
];

const priorityColors: Record<string,string> = {
  Critical: "bg-red-100 text-red-700 border-red-200",
  High:     "bg-orange-50 text-[#FF4D17] border-orange-200",
  Normal:   "bg-slate-100 text-slate-500 border-slate-200",
};
const statusColors: Record<string,string> = {
  Open:         "bg-[#FF4D17]/10 text-[#FF4D17] border-[#FF4D17]/20",
  "In Progress":"bg-blue-50 text-blue-700 border-blue-200",
  Resolved:     "bg-emerald-50 text-emerald-700 border-emerald-200",
};

function ServiceTicketsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div>
          <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">Ticket Queue</h1>
          <p className="text-[#06132A]/60 mt-1">All open and in-progress support tickets.</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[{label:"Open",value:"12",color:"text-[#FF4D17]"},{label:"In Progress",value:"8",color:"text-blue-600"},{label:"Resolved Today",value:"84",color:"text-emerald-600"}].map((s,i)=>(
            <div key={i} className="bg-white rounded-2xl border border-[#D9DEE7] p-5 shadow-sm hover:shadow-md transition">
              <p className="text-xs uppercase tracking-wider text-[#06132A]/50 font-semibold mb-2">{s.label}</p>
              <h3 className={`text-3xl font-bold font-display ${s.color}`}>{s.value}</h3>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#EEF2F7]/50 text-xs uppercase tracking-wider text-[#06132A]/50">
                <th className="px-6 py-4 font-semibold">ID</th>
                <th className="px-6 py-4 font-semibold">Client</th>
                <th className="px-6 py-4 font-semibold">Issue</th>
                <th className="px-6 py-4 font-semibold">Priority</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9DEE7]">
              {tickets.map((t,i)=>(
                <tr key={i} className="hover:bg-[#EEF2F7]/30 transition-colors cursor-pointer">
                  <td className="px-6 py-4 text-xs font-mono font-bold text-[#06132A]/50">{t.id}</td>
                  <td className="px-6 py-4 text-sm font-bold text-[#06132A]">{t.user}</td>
                  <td className="px-6 py-4 text-sm text-[#06132A]/70 max-w-xs truncate">{t.issue}</td>
                  <td className="px-6 py-4"><span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${priorityColors[t.priority]}`}>{t.priority}</span></td>
                  <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase border ${statusColors[t.status]}`}>{t.status}</span></td>
                  <td className="px-6 py-4 text-xs text-[#06132A]/40">{t.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
