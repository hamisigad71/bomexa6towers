import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { 
  Users, 
  TrendingUp, 
  AlertCircle, 
  RefreshCw, 
  ArrowUpRight, 
  ChevronRight, 
  Settings, 
  Plus, 
  Activity,
  ShieldCheck,
  Zap,
  MoreVertical,
  Search,
  Bell
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/")({
  component: AdminPortalComponent,
});

const adminStats = [
  { label: "Total Users", value: "12,450", change: "+12.5%", icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
  { label: "Platform Revenue", value: "KES 1.2B", change: "+8.2%", icon: TrendingUp, color: "text-amber-500", bg: "bg-amber-50" },
  { label: "Active Subs", value: "1,204", change: "+24.1%", icon: RefreshCw, color: "text-emerald-500", bg: "bg-emerald-50" },
  { label: "System Health", value: "99.9%", change: "Stable", icon: Zap, color: "text-indigo-500", bg: "bg-indigo-50" },
];

const recentLogs = [
  { id: "LOG-001", user: "Admin (Peter)", event: "System Upgrade v2.1", status: "Success", time: "2m ago", severity: "low" },
  { id: "LOG-002", user: "Staff (Milly)", event: "Equity Re-allocation", status: "Review", time: "15m ago", severity: "med" },
  { id: "LOG-003", user: "System", event: "Auto-Scale (Cluster A)", status: "Active", time: "42m ago", severity: "low" },
  { id: "LOG-004", user: "External API", event: "Exchange Rate Update", status: "Failed", time: "1h ago", severity: "high" },
  { id: "LOG-005", user: "Admin (Peter)", event: "New Listing Approved", status: "Success", time: "3h ago", severity: "low" },
];

function AdminPortalComponent() {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        {/* Header Section */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-3 mb-2">
               <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold border border-emerald-100 uppercase tracking-widest animate-pulse">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> System Online
               </span>
               <span className="text-[#06132A]/30 text-xs font-semibold uppercase tracking-widest">• Global Region</span>
            </div>
            <h1 className="text-4xl font-extrabold text-[#06132A] font-display tracking-tight leading-none">
              Super Administrator
            </h1>
            <p className="text-[#06132A]/60 font-medium">Control tower for platform performance and enterprise scaling.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
             <div className="relative hidden lg:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#06132A]/30" />
                <input 
                  type="text" 
                  placeholder="Universal search..." 
                  className="pl-9 pr-4 py-2.5 bg-white border border-[#D9DEE7] rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#06132A]/5 transition w-64 shadow-sm"
                />
             </div>
             <button className="p-2.5 bg-white border border-[#D9DEE7] text-[#06132A] rounded-xl hover:bg-[#EEF2F7] transition shadow-sm relative">
                <Bell className="w-5 h-5" />
                <div className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#FF4D17] border-2 border-white"></div>
             </button>
             <button className="px-5 py-2.5 bg-[#06132A] text-white rounded-xl text-sm font-bold shadow-xl shadow-[#06132A]/20 hover:bg-[#001B4D] transition flex items-center gap-2 group">
                <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" /> New Portal Resource
             </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {adminStats.map((s, i) => (
            <div key={i} className="bg-white rounded-3xl p-6 border border-[#D9DEE7] shadow-sm relative overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#06132A]/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>
               
               <div className="relative z-10">
                 <div className="flex items-center justify-between mb-6">
                    <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center border border-black/5", s.bg)}>
                       <s.icon className={cn("w-6 h-6", s.color)} />
                    </div>
                    <div className={cn(
                      "flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold border",
                      s.change.startsWith('+') ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-blue-50 text-indigo-600 border-indigo-100"
                    )}>
                       {s.change.startsWith('+') && <ArrowUpRight className="w-3 h-3" />}
                       {s.change}
                    </div>
                 </div>
                 
                 <p className="text-xs font-bold text-[#06132A]/40 uppercase tracking-widest mb-1">{s.label}</p>
                 <h3 className="text-3xl font-display font-extrabold text-[#06132A]">{s.value}</h3>
                 <div className="mt-4 pt-4 border-t border-[#D9DEE7]/50 flex items-center justify-between">
                    <span className="text-[10px] text-[#06132A]/40 font-bold uppercase tracking-widest">Real-time Feed</span>
                    <Activity className="w-3.5 h-3.5 text-[#06132A]/20" />
                 </div>
               </div>
            </div>
          ))}
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           
           {/* Primary Section: Analytics & Activity */}
           <div className="lg:col-span-2 space-y-8">
              
              {/* Analytics Wrapper */}
              <div className="bg-[#06132A] rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                 <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#FF4D17] rounded-full mix-blend-screen filter blur-[120px] opacity-10"></div>
                 
                 <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                       <h3 className="text-xl font-bold font-display flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-[#FF4D17]" /> Platform Capital Flow
                       </h3>
                       <p className="text-white/50 text-sm mt-1">Institutional vs Private Investor liquidity tracking.</p>
                    </div>
                    <div className="flex bg-white/10 p-1 rounded-xl border border-white/10 backdrop-blur-md">
                       {['Volume', 'Daily', 'YTD'].map(t => (
                         <button 
                           key={t}
                           className={cn(
                             "px-4 py-1.5 rounded-lg text-xs font-bold transition",
                             t === 'Volume' ? "bg-white text-[#06132A]" : "text-white/60 hover:text-white"
                           )}
                         >
                           {t}
                         </button>
                       ))}
                    </div>
                 </div>

                 {/* Simulated Chart Visualization */}
                 <div className="relative h-64 flex items-end gap-3 px-2 mb-4">
                    {[65, 45, 75, 55, 90, 70, 85, 40, 60, 45, 80, 95].map((h, i) => (
                      <div key={i} className="flex-1 group relative">
                         <div 
                           className="w-full bg-gradient-to-t from-[#FF4D17] to-[#FF4D17]/30 rounded-t-lg transition-all duration-700 hover:opacity-100 opacity-60"
                           style={{ height: `${h}%` }}
                         >
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-[#06132A] px-2 py-1 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
                               {h * 123}K
                            </div>
                         </div>
                         <div className="h-1 w-full bg-white/10 mt-3 rounded-full overflow-hidden">
                            {i % 3 === 0 && <div className="h-full bg-white/40 w-full animate-progress" />}
                         </div>
                      </div>
                    ))}
                 </div>
                 <div className="grid grid-cols-4 text-center">
                    {['Q1', 'Q2', 'Q3', 'Q4'].map(q => <span key={q} className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">{q}</span>)}
                 </div>
              </div>

              {/* Activity Log Card */}
              <div className="bg-white rounded-[2rem] border border-[#D9DEE7] shadow-sm overflow-hidden flex flex-col">
                 <div className="p-8 border-b border-[#D9DEE7] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div>
                      <h3 className="text-xl font-bold text-[#06132A] font-display">System Event Log</h3>
                      <p className="text-sm text-[#06132A]/40 mt-1">Platform monitor for transparency and audit compliance.</p>
                    </div>
                    <button className="px-4 py-2 bg-[#EEF2F7] text-[#06132A] rounded-xl text-xs font-bold hover:bg-[#D9DEE7] transition flex items-center gap-2">
                       View Full Log <ChevronRight className="w-4 h-4" />
                    </button>
                 </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead>
                          <tr className="bg-[#EEF2F7]/50 text-[10px] font-extrabold uppercase tracking-widest text-[#06132A]/40 border-b border-[#D9DEE7]">
                             <th className="px-8 py-5">Event Detail</th>
                             <th className="px-8 py-5">Initiator</th>
                             <th className="px-8 py-5">Status</th>
                             <th className="px-8 py-5 text-right">Time</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-[#D9DEE7]/50">
                          {recentLogs.map((log) => (
                            <tr key={log.id} className="hover:bg-[#EEF2F7]/30 transition group cursor-pointer">
                               <td className="px-8 py-5">
                                  <div className="flex items-center gap-4">
                                     <div className={cn(
                                       "w-2 h-2 rounded-full",
                                       log.severity === 'high' ? "bg-rose-500 animate-pulse" : log.severity === 'med' ? "bg-amber-500" : "bg-emerald-500"
                                     )} />
                                     <div>
                                        <p className="text-sm font-bold text-[#06132A] group-hover:text-[#FF4D17] transition-colors">{log.event}</p>
                                        <p className="text-[10px] text-[#06132A]/40 font-mono mt-0.5">{log.id}</p>
                                     </div>
                                  </div>
                               </td>
                               <td className="px-8 py-5">
                                  <span className="text-xs font-semibold text-[#06132A]/70 italic">{log.user}</span>
                               </td>
                               <td className="px-8 py-5">
                                  <span className={cn(
                                    "px-2.5 py-1 rounded-lg text-[10px] font-extrabold border",
                                    log.status === 'Success' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : 
                                    log.status === 'Failed' ? "bg-rose-50 text-rose-600 border-rose-100" : "bg-blue-50 text-blue-600 border-blue-100"
                                  )}>
                                     {log.status.toUpperCase()}
                                  </span>
                               </td>
                               <td className="px-8 py-5 text-right">
                                  <span className="text-xs font-bold text-[#06132A]/40">{log.time}</span>
                               </td>
                            </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
                 <div className="p-4 bg-[#EEF2F7]/20 border-t border-[#D9DEE7] text-center">
                    <button className="text-[10px] font-extrabold text-[#06132A]/40 hover:text-[#06132A] uppercase tracking-widest transition">
                       Download Daily Audit Report
                    </button>
                 </div>
              </div>
           </div>

           {/* Side Navigation / Status Panel */}
           <div className="space-y-8">
              
              {/* System Health Widget */}
              <div className="bg-white rounded-[2rem] border border-[#D9DEE7] p-8 shadow-sm">
                 <h3 className="text-sm font-extrabold text-[#06132A] font-display uppercase tracking-widest mb-8 border-b border-[#D9DEE7] pb-4">System Infrastructure</h3>
                 
                 <div className="space-y-6">
                    {[
                      { label: "Main Registry Cluster", status: "Healthy", val: 92, icon: Activity },
                      { label: "Asset Storage APIs", status: "Healthy", val: 78, icon: ShieldCheck },
                      { label: "Payment Gateway", status: "Maintenance", val: 45, icon: RefreshCw },
                    ].map((item, i) => (
                      <div key={i} className="space-y-3">
                         <div className="flex justify-between items-end">
                            <div className="flex items-center gap-2">
                               <item.icon className="w-3.5 h-3.5 text-[#06132A]/40" />
                               <span className="text-xs font-bold text-[#06132A]">{item.label}</span>
                            </div>
                            <span className={cn(
                              "text-[10px] font-bold uppercase",
                              item.status === 'Healthy' ? "text-emerald-500" : "text-amber-500"
                            )}>{item.status}</span>
                         </div>
                         <div className="w-full h-1.5 bg-[#EEF2F7] rounded-full overflow-hidden">
                            <div 
                              className={cn(
                                "h-full rounded-full transition-all duration-1000",
                                item.val > 80 ? "bg-[#06132A]" : item.val > 50 ? "bg-[#FF4D17]" : "bg-rose-500"
                              )}
                              style={{ width: `${item.val}%` }}
                            />
                         </div>
                      </div>
                    ))}
                 </div>
                 
                 <button className="w-full mt-8 py-3 bg-[#EEF2F7] hover:bg-[#D9DEE7] text-[#06132A] rounded-xl text-xs font-extrabold transition uppercase tracking-widest">
                    Network Topology View
                 </button>
              </div>

              {/* Admin Quick Links */}
              <div className="grid grid-cols-2 gap-4">
                 {[
                   { label: "Configuration", icon: Settings },
                   { label: "API Keys", icon: Zap },
                   { label: "Roles", icon: Users },
                   { label: "Security", icon: ShieldCheck },
                 ].map((link, i) => (
                   <button key={i} className="flex flex-col items-center justify-center p-6 bg-white border border-[#D9DEE7] rounded-2xl hover:border-[#FF4D17] hover:shadow-lg hover:-translate-y-1 transition-all group">
                      <link.icon className="w-6 h-6 text-[#06132A]/40 group-hover:text-[#FF4D17] transition-colors mb-3" />
                      <span className="text-[11px] font-bold text-[#06132A]">{link.label}</span>
                   </button>
                 ))}
              </div>

              {/* Pro Invite Banner */}
              <div className="bg-gradient-to-br from-[#FF4D17] to-[#E04A10] rounded-[2rem] p-8 text-white shadow-xl shadow-orange-900/20 relative overflow-hidden">
                 <div className="absolute bottom-0 right-0 p-4 opacity-10">
                    <TrendingUp className="w-24 h-24 text-white" />
                 </div>
                 <h4 className="text-xl font-bold font-display leading-tight mb-4">Enterprise Insights</h4>
                 <p className="text-white/70 text-xs font-sans mb-8">Deploy machine learning models to forecast asset growth benchmarks.</p>
                 <button className="w-full py-3 bg-white text-[#FF4D17] rounded-xl text-xs font-extrabold shadow-lg hover:bg-white/90 transition-colors uppercase tracking-widest">
                    Upgrade Console
                 </button>
              </div>

           </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
