import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { FileText, Plus, Clock, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/staff/marketing/content")({
  component: MarketingContentPage,
});

const posts = [
  { title: "Why Bomexa Towers Is Your Best Q4 Investment", platform: "Blog",      status: "Published", due: "Done",        author: "Carol N." },
  { title: "5 Reasons to Invest in Nairobi Real Estate",   platform: "LinkedIn",  status: "In Review", due: "May 12",      author: "Brian O." },
  { title: "Bomexa Monthly: October Edition Newsletter",   platform: "Email",     status: "Draft",     due: "May 14",      author: "Aisha M." },
  { title: "Property Tour – Indigo Towers Reel",           platform: "Instagram", status: "Draft",     due: "May 11",      author: "Brian O." },
  { title: "Google Ad Copy – Luxury Units 2br/3br",        platform: "Google Ads",status: "Published", due: "Done",        author: "Aisha M." },
];

const statusColors: Record<string, string> = {
  Published: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "In Review": "bg-blue-50 text-blue-700 border-blue-200",
  Draft: "bg-slate-100 text-slate-500 border-slate-200",
};

function MarketingContentPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">Content Planner</h1>
            <p className="text-[#06132A]/60 mt-1">Manage all content across blogs, social, and email channels.</p>
          </div>
          <button className="flex items-center gap-2 bg-[#FF4D17] hover:bg-[#E04A10] text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md transition">
            <Plus className="w-4 h-4" /> New Content
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[{label:"Total Content",value:"24",icon:FileText},{label:"Published",value:"14",icon:CheckCircle2},{label:"Pending",value:"10",icon:Clock}].map((s,i) => (
            <div key={i} className="bg-white rounded-2xl border border-[#D9DEE7] p-5 shadow-sm hover:shadow-md transition">
              <s.icon className="w-5 h-5 text-[#FF4D17] mb-3" />
              <p className="text-2xl font-bold text-[#06132A] font-display">{s.value}</p>
              <p className="text-xs text-[#06132A]/50 font-semibold mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#D9DEE7]">
            <h3 className="text-lg font-bold text-[#06132A] font-display">Content Calendar</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#EEF2F7]/50 text-xs uppercase tracking-wider text-[#06132A]/50">
                  <th className="px-6 py-4 font-semibold">Title</th>
                  <th className="px-6 py-4 font-semibold">Platform</th>
                  <th className="px-6 py-4 font-semibold">Author</th>
                  <th className="px-6 py-4 font-semibold">Due</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9DEE7]">
                {posts.map((p, i) => (
                  <tr key={i} className="hover:bg-[#EEF2F7]/30 transition-colors cursor-pointer">
                    <td className="px-6 py-4 text-sm font-semibold text-[#06132A] max-w-xs truncate">{p.title}</td>
                    <td className="px-6 py-4"><span className="bg-[#EEF2F7] px-2.5 py-1 rounded-md text-xs font-semibold text-[#06132A]">{p.platform}</span></td>
                    <td className="px-6 py-4 text-sm text-[#06132A]/70">{p.author}</td>
                    <td className="px-6 py-4 text-sm text-[#06132A]/70">{p.due}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase border ${statusColors[p.status]}`}>{p.status}</span>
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
