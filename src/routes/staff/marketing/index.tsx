import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Megaphone, Users, Target, MousePointerClick, ArrowUpRight, ArrowDownRight, Layers } from "lucide-react";

export const Route = createFileRoute("/staff/marketing/")({
  component: StaffMarketingComponent,
});

const adPerformance = [
  { day: 'Mon', spend: 400, leads: 24 },
  { day: 'Tue', spend: 300, leads: 18 },
  { day: 'Wed', spend: 550, leads: 32 },
  { day: 'Thu', spend: 450, leads: 28 },
  { day: 'Fri', spend: 600, leads: 40 },
  { day: 'Sat', spend: 200, leads: 12 },
  { day: 'Sun', spend: 250, leads: 15 },
];

const campaigns = [
  { name: 'Q4 Luxury Real Estate Push', platform: 'Meta Ads', budget: '$5,000', spent: '$3,200', status: 'Active', cpl: '$14.20' },
  { name: 'NRI Investor Outreach', platform: 'LinkedIn', budget: '$2,500', spent: '$2,500', status: 'Completed', cpl: '$22.50' },
  { name: 'Google Search: "Dubai Villas"', platform: 'Google Ads', budget: '$10,000', spent: '$4,100', status: 'Active', cpl: '$9.80' },
  { name: 'Email Nurture Sequence A', platform: 'Mailchimp', budget: '$500', spent: '$120', status: 'Active', cpl: '$2.10' },
];

function StaffMarketingComponent() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">
              Marketing & Campaigns
            </h1>
            <p className="text-[#06132A]/60 mt-1">
              Track active campaigns, ad spends, and lead generation velocity.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-[#EEF2F7] border border-[#D9DEE7] text-[#06132A] hover:bg-[#D9DEE7] px-4 py-2 rounded-xl text-sm font-semibold transition">
              <Layers className="w-4 h-4" /> Manage Ads
            </button>
            <button className="flex items-center gap-2 bg-[#FF4D17] hover:bg-[#E04A10] text-white px-5 py-2 rounded-xl text-sm font-semibold shadow-md transition">
              <Megaphone className="w-4 h-4" /> New Campaign
            </button>
          </div>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#D9DEE7] shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-[#06132A]/10 flex items-center justify-center">
                <Users className="w-4 h-4 text-[#06132A]" />
              </div>
              <p className="text-xs text-[#06132A]/60 font-semibold uppercase tracking-wider">Total Leads</p>
            </div>
            <h3 className="text-2xl font-bold text-[#06132A] font-display">1,424</h3>
            <p className="flex items-center gap-1 text-xs font-semibold text-emerald-600 mt-1">
              <ArrowUpRight className="w-3 h-3" /> 12% this week
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#D9DEE7] shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center">
                <Target className="w-4 h-4 text-[#FF4D17]" />
              </div>
              <p className="text-xs text-[#06132A]/60 font-semibold uppercase tracking-wider">Avg CPL</p>
            </div>
            <h3 className="text-2xl font-bold text-[#06132A] font-display">$12.45</h3>
            <p className="flex items-center gap-1 text-xs font-semibold text-emerald-600 mt-1">
              <ArrowDownRight className="w-3 h-3" /> -5% this week
            </p>
          </div>

          {/* Deep Navy Feature Card */}
          <div className="md:col-span-2 bg-brand rounded-2xl p-5 border border-[#001B4D] shadow-xl relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#38BDF8] opacity-20 blur-3xl rounded-full transition-opacity group-hover:opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#FF4D17] opacity-10 blur-3xl rounded-full transition-opacity group-hover:opacity-20"></div>

            <div className="relative z-10 flex items-center justify-between h-full">
              <div>
                <p className="text-xs text-[#E9EEF5]/70 font-semibold uppercase tracking-wider mb-1">Ad Spend (MTD)</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold text-white font-display">$9,920</h3>
                  <span className="text-xs text-white/50">/ $15,000 Budget</span>
                </div>
              </div>
              <div className="text-right">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md">
                  <MousePointerClick className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics Chart */}
        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-[#06132A] font-display">Lead Generation Velocity</h3>
              <p className="text-sm text-[#06132A]/50">Correlation between daily Ad Spend and Leads Acquired.</p>
            </div>
            <div className="flex items-center gap-4 text-sm font-medium">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-[#FF4D17]"></div> Ad Spend ($)
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-[#06132A]"></div> New Leads
              </div>
            </div>
          </div>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={adPerformance} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF4D17" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#FF4D17" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06132A" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#06132A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E9EEF5" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#06132A', opacity: 0.5, fontSize: 12 }} dy={10} />
                <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: '#06132A', opacity: 0.5, fontSize: 12 }} />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#FF4D17', opacity: 0.5, fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #D9DEE7', boxShadow: '0 4px 6px -1px rgba(6, 43, 102, 0.05)' }}
                  itemStyle={{ color: '#06132A', fontWeight: 600 }}
                />
                <Area yAxisId="right" type="monotone" dataKey="spend" stroke="#FF4D17" strokeWidth={2} fillOpacity={1} fill="url(#colorSpend)" />
                <Area yAxisId="left" type="monotone" dataKey="leads" stroke="#06132A" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Campaigns Table */}
        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#D9DEE7]">
            <h3 className="text-lg font-bold text-[#06132A] font-display">Active Campaigns</h3>
            <p className="text-sm text-[#06132A]/50">Overview of currently running marketing pushes across platforms.</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EEF2F7]/50 text-xs uppercase tracking-wider text-[#06132A]/50">
                  <th className="px-6 py-4 font-semibold">Campaign Name</th>
                  <th className="px-6 py-4 font-semibold">Platform</th>
                  <th className="px-6 py-4 font-semibold">Spent / Budget</th>
                  <th className="px-6 py-4 font-semibold">Avg CPL</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9DEE7]">
                {campaigns.map((camp, i) => (
                  <tr key={i} className="hover:bg-[#EEF2F7]/30 transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-[#06132A]">
                      {camp.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#06132A]/70">
                      <span className="bg-[#EEF2F7] px-2.5 py-1 rounded-md text-xs font-semibold">{camp.platform}</span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-[#06132A]">
                      {camp.spent} <span className="text-[#06132A]/40">/ {camp.budget}</span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-[#06132A]">{camp.cpl}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                        camp.status === 'Active' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : 'bg-slate-100 text-slate-500 border border-slate-200'
                      }`}>
                        {camp.status}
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
