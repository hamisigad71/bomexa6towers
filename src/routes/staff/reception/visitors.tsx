import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Users, Search, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/staff/reception/visitors")({
  component: ReceptionVisitorsPage,
});

const visitors = [
  { name: "Michael Osei",    company: "Equity Group Holdings", time: "10:30 AM", status: "In Building", host: "James K.", badge: "V-0421" },
  { name: "Sarah Lawson",    company: "Private Investor",      time: "1:00 PM",  status: "Expected",    host: "Amanda R.", badge: "V-0422" },
  { name: "David Mutua",     company: "Safaricom PLC",         time: "3:45 PM",  status: "Expected",    host: "James K.", badge: "V-0423" },
  { name: "Nancy Kimani",    company: "NIC Bank",              time: "4:00 PM",  status: "Completed",   host: "Peter M.", badge: "V-0420" },
  { name: "Abdul Rashid",    company: "Gulf Capital",          time: "9:00 AM",  status: "Completed",   host: "Amanda R.", badge: "V-0419" },
];

const statusColors: Record<string, string> = {
  "In Building": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Expected":    "bg-blue-50 text-blue-600 border-blue-200",
  "Completed":   "bg-slate-100 text-slate-500 border-slate-200",
};

function ReceptionVisitorsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">Visitor Log</h1>
            <p className="text-[#06132A]/60 mt-1">All visitor check-ins and appointments for today.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-white border border-[#D9DEE7] rounded-xl px-4 py-2 text-sm">
              <Search className="w-4 h-4 text-[#06132A]/40" />
              <input placeholder="Search visitor..." className="bg-transparent outline-none text-sm text-[#06132A] placeholder:text-[#06132A]/30 w-40" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#EEF2F7]/50 text-xs uppercase tracking-wider text-[#06132A]/50">
                <th className="px-6 py-4 font-semibold">Visitor</th>
                <th className="px-6 py-4 font-semibold">Company</th>
                <th className="px-6 py-4 font-semibold">Host</th>
                <th className="px-6 py-4 font-semibold">Time</th>
                <th className="px-6 py-4 font-semibold">Badge</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9DEE7]">
              {visitors.map((v, i) => (
                <tr key={i} className="hover:bg-[#EEF2F7]/30 transition-colors cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#06132A] text-white text-xs font-bold flex items-center justify-center">{v.name.charAt(0)}</div>
                      <span className="text-sm font-bold text-[#06132A]">{v.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#06132A]/70">{v.company}</td>
                  <td className="px-6 py-4 text-sm text-[#06132A]/70">{v.host}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-[#06132A]">{v.time}</td>
                  <td className="px-6 py-4 text-xs font-mono font-bold text-[#06132A]/50">{v.badge}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase border ${statusColors[v.status]}`}>{v.status}</span>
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
