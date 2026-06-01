import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Headphones, Clock, ArrowUpRight, CheckCircle2, AlertCircle, RefreshCcw } from "lucide-react";

export const Route = createFileRoute("/staff/service/")({
  component: StaffServiceComponent,
});

const tickets = [
  { id: 'TKT-8902', user: 'James Kimani', issue: 'Maintenance request for AC unit not blowing cold air.', status: 'Open', priority: 'High', time: '10 mins ago' },
  { id: 'TKT-8901', user: 'Sarah Lawson', issue: 'Inquiry regarding Q3 dividend payout schedule.', status: 'In Progress', priority: 'Normal', time: '2 hrs ago' },
  { id: 'TKT-8900', user: 'David W.', issue: 'Unable to download annual tax summary PDF.', status: 'Resolved', priority: 'Normal', time: '5 hrs ago' },
];

function StaffServiceComponent() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">
              Customer Support
            </h1>
            <p className="text-[#06132A]/60 mt-1">
              Manage active tickets, tenant complaints, and investor resolutions.
            </p>
          </div>
          <button className="flex items-center gap-2 bg-[#EEF2F7] border border-[#D9DEE7] text-[#06132A] hover:bg-[#D9DEE7] px-5 py-2.5 rounded-xl text-sm font-semibold transition shadow-sm">
            <RefreshCcw className="w-4 h-4" /> Sync Tickets
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-brand rounded-[2rem] border border-[#001B4D] p-6 shadow-xl relative overflow-hidden group md:col-span-1 min-h-[200px] flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#38BDF8] opacity-10 blur-2xl rounded-full transition-opacity group-hover:opacity-20"></div>
            <div className="flex justify-between items-center relative z-10">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20 backdrop-blur-md">
                <Clock className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="relative z-10">
              <p className="text-[11px] uppercase tracking-widest text-white/60 font-semibold mb-1">Avg Resolution Time</p>
              <h3 className="text-4xl font-bold font-display text-white">4.2 <span className="text-xl text-white/50">hrs</span></h3>
              <p className="text-xs text-[#38BDF8] font-bold mt-2 flex items-center gap-1"><ArrowUpRight className="w-3 h-3"/> -1.5 hrs this week</p>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] border border-[#D9DEE7] p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between">
             <div className="flex justify-between items-center">
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center border border-orange-100">
                <AlertCircle className="w-5 h-5 text-[#FF4D17]" />
              </div>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#06132A]/50 font-semibold mb-1">Critical Tickets</p>
              <h3 className="text-4xl font-bold font-display text-[#06132A]">12</h3>
              <p className="text-xs text-[#06132A]/60 mt-2">Requires immediate action</p>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] border border-[#D9DEE7] p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between">
             <div className="flex justify-between items-center">
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-100">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#06132A]/50 font-semibold mb-1">Resolved Today</p>
              <h3 className="text-4xl font-bold font-display text-[#06132A]">84</h3>
              <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center gap-1"><ArrowUpRight className="w-3 h-3"/> Fantastic pace</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#D9DEE7] flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-[#06132A] font-display">Active Support Queue</h3>
              <p className="text-sm text-[#06132A]/50">Latest inquiries mapped across all Bomexa portals.</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-xs font-semibold bg-[#EEF2F7] text-[#06132A] rounded-lg">Unassigned</button>
              <button className="px-3 py-1.5 text-xs font-semibold bg-[#06132A] text-white rounded-lg">My Tickets</button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EEF2F7]/50 text-xs uppercase tracking-wider text-[#06132A]/50">
                  <th className="px-6 py-4 font-semibold">TKT ID</th>
                  <th className="px-6 py-4 font-semibold">Client / Tenant</th>
                  <th className="px-6 py-4 font-semibold">Message Preview</th>
                  <th className="px-6 py-4 font-semibold">Priority</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9DEE7]">
                {tickets.map((tkt, i) => (
                  <tr key={i} className="hover:bg-[#EEF2F7]/30 transition-colors cursor-pointer group">
                    <td className="px-6 py-4 text-xs font-bold text-[#06132A]/50 group-hover:text-[#FF4D17] transition">
                      {tkt.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#06132A] text-white flex items-center justify-center text-xs font-bold shadow-sm">
                          {tkt.user.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#06132A] leading-none mb-1">{tkt.user}</p>
                          <p className="text-[10px] text-[#06132A]/50 font-bold uppercase">{tkt.time}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#06132A]/70 truncate max-w-xs">{tkt.issue}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${tkt.priority === 'High' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-[#EEF2F7] text-[#06132A]/60'}`}>
                        {tkt.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                        tkt.status === 'Open' ? 'bg-[#FF4D17]/10 text-[#FF4D17] border-[#FF4D17]/20' : 
                        tkt.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                        'bg-blue-50 text-blue-700 border-blue-200'
                      }`}>
                        {tkt.status}
                      </span>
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
