import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Megaphone, Plus, ArrowUpRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/staff/marketing/campaigns")({
  component: MarketingCampaignsPage,
});

const campaigns = [
  { name: "Q4 Luxury Real Estate Push", platform: "Meta Ads",    budget: "KES 650,000", spent: "KES 416,000", status: "Active",    leads: 142 },
  { name: "NRI Investor Outreach",       platform: "LinkedIn",    budget: "KES 325,000", spent: "KES 325,000", status: "Completed", leads: 58  },
  { name: 'Google Search: "Dubai Villas"',platform: "Google Ads", budget: "KES 1.3M",    spent: "KES 533,000", status: "Active",    leads: 210 },
  { name: "Email Nurture Sequence A",    platform: "Mailchimp",   budget: "KES 65,000",  spent: "KES 15,600",  status: "Active",    leads: 34  },
];

function MarketingCampaignsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">Campaigns</h1>
            <p className="text-[#06132A]/60 mt-1">All running and completed marketing campaigns.</p>
          </div>
          <button className="flex items-center gap-2 bg-[#FF4D17] hover:bg-[#E04A10] text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md transition">
            <Plus className="w-4 h-4" /> New Campaign
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#D9DEE7]">
            <h3 className="text-lg font-bold text-[#06132A] font-display">All Campaigns</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#EEF2F7]/50 text-xs uppercase tracking-wider text-[#06132A]/50">
                  <th className="px-6 py-4 font-semibold">Campaign</th>
                  <th className="px-6 py-4 font-semibold">Platform</th>
                  <th className="px-6 py-4 font-semibold">Budget</th>
                  <th className="px-6 py-4 font-semibold">Spent</th>
                  <th className="px-6 py-4 font-semibold">Leads</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9DEE7]">
                {campaigns.map((c, i) => (
                  <tr key={i} className="hover:bg-[#EEF2F7]/30 transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-[#06132A]">{c.name}</td>
                    <td className="px-6 py-4"><span className="bg-[#EEF2F7] px-2.5 py-1 rounded-md text-xs font-semibold text-[#06132A]">{c.platform}</span></td>
                    <td className="px-6 py-4 text-sm text-[#06132A]/70">{c.budget}</td>
                    <td className="px-6 py-4 text-sm font-bold text-[#06132A]">{c.spent}</td>
                    <td className="px-6 py-4 text-sm font-bold text-[#06132A] flex items-center gap-1"><ArrowUpRight className="w-3 h-3 text-emerald-500" />{c.leads}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${c.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>
                        {c.status === 'Active' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />}
                        {c.status}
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
