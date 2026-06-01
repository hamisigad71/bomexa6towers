import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Users, Phone, Mail, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/staff/marketing/leads")({
  component: MarketingLeadsPage,
});

const leads = [
  { name: "Amara Juma",     source: "Meta Ads",    status: "Hot",    value: "KES 4.5M",  contact: "+254 712 345 678", date: "Today"     },
  { name: "Robert Njoroge", source: "Google Ads",  status: "Warm",   value: "KES 2.1M",  contact: "+254 733 987 654", date: "Yesterday" },
  { name: "Fatuma Odhiambo",source: "LinkedIn",    status: "Cold",   value: "KES 7.8M",  contact: "+254 722 111 222", date: "2 days ago"},
  { name: "James Mwenda",   source: "Referral",    status: "Hot",    value: "KES 12.3M", contact: "+254 700 555 444", date: "Today"     },
  { name: "Helen Wafula",   source: "Email",       status: "Warm",   value: "KES 3.2M",  contact: "+254 721 888 777", date: "3 days ago"},
];

const statusColors: Record<string, string> = {
  Hot:  "bg-red-50 text-red-600 border-red-200",
  Warm: "bg-orange-50 text-[#FF4D17] border-orange-200",
  Cold: "bg-blue-50 text-blue-600 border-blue-200",
};

function MarketingLeadsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">Leads & CRM</h1>
            <p className="text-[#06132A]/60 mt-1">Track and manage all incoming investor leads.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white border border-[#D9DEE7] rounded-xl px-4 py-2 text-sm">
              <span className="text-[#06132A]/50 font-medium">Total Leads</span>
              <span className="ml-2 font-bold text-[#06132A]">1,424</span>
            </div>
            <div className="bg-white border border-[#D9DEE7] rounded-xl px-4 py-2 text-sm flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
              <span className="font-bold text-emerald-600">+12% this week</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#D9DEE7] flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#06132A] font-display">Lead Pipeline</h3>
            <div className="flex gap-2">
              {["Hot","Warm","Cold"].map(s => (
                <span key={s} className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusColors[s]}`}>{s}</span>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#EEF2F7]/50 text-xs uppercase tracking-wider text-[#06132A]/50">
                  <th className="px-6 py-4 font-semibold">Lead Name</th>
                  <th className="px-6 py-4 font-semibold">Source</th>
                  <th className="px-6 py-4 font-semibold">Est. Value</th>
                  <th className="px-6 py-4 font-semibold">Contact</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Added</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9DEE7]">
                {leads.map((l, i) => (
                  <tr key={i} className="hover:bg-[#EEF2F7]/30 transition-colors cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#06132A] text-white text-xs font-bold flex items-center justify-center">{l.name.charAt(0)}</div>
                        <span className="text-sm font-bold text-[#06132A]">{l.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4"><span className="bg-[#EEF2F7] px-2.5 py-1 rounded-md text-xs font-semibold text-[#06132A]">{l.source}</span></td>
                    <td className="px-6 py-4 text-sm font-bold text-[#06132A]">{l.value}</td>
                    <td className="px-6 py-4 text-sm text-[#06132A]/70 flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#06132A]/40" />{l.contact}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase border ${statusColors[l.status]}`}>{l.status}</span>
                    </td>
                    <td className="px-6 py-4 text-xs text-[#06132A]/50 font-medium">{l.date}</td>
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
