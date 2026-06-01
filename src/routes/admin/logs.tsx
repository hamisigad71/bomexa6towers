import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { 
  Activity, 
  Database, 
  Globe, 
  ShieldCheck, 
  Zap, 
  Clock, 
  Search, 
  Filter, 
  Download, 
  Cpu, 
  Server, 
  ArrowUpRight, 
  AlertTriangle,
  FileText,
  ChevronRight,
  MoreVertical
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/logs")({
  component: AdminLogsComponent,
});

const infrastructureHealth = [
  { label: "CPU Usage", value: "32%", status: "Optimal", color: "text-[#06132A]", bg: "bg-blue-50", icon: Cpu },
  { label: "Memory used", value: "4.2GB", status: "Stable", color: "text-emerald-500", bg: "bg-emerald-50", icon: Activity },
  { label: "Network Latency", value: "14ms", status: "Excellent", color: "text-[#FF4D17]", bg: "bg-[#FF4D17]/5", icon: Zap },
  { label: "Active Services", value: "24/24", status: "Online", color: "text-indigo-600", bg: "bg-indigo-50", icon: Server },
];

const auditLogs = [
  { id: "EVT-8902", type: "Security", message: "SuperAdmin login from New IP (Nairobi)", severity: "warn", time: "2m ago", user: "Peter N." },
  { id: "EVT-8901", type: "Database", message: "Auto-replication cluster sync completed", severity: "info", time: "12m ago", user: "System" },
  { id: "EVT-8900", type: "Financial", message: "Revenue report CSV generation triggered", severity: "info", time: "45m ago", user: "Sarah C." },
  { id: "EVT-8899", type: "Access", message: "Failed login attempt (x3) - IP Blocked", severity: "error", time: "1h ago", user: "External" },
  { id: "EVT-8898", type: "Configuration", message: "Global fee structure updated to v2.4", severity: "warn", time: "3h ago", user: "Peter N." },
  { id: "EVT-8897", type: "System", message: "Primary API endpoint migration completed", severity: "info", time: "5h ago", user: "DevOps" },
];

function AdminLogsComponent() {
  const [filter, setFilter] = useState('All Events');

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">
              System Logs & Health
            </h1>
            <p className="text-[#06132A]/60 mt-1">
              Real-time infrastructure monitoring and administrative audit trails.
            </p>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-5 py-2.5 bg-white border border-[#D9DEE7] text-[#06132A] rounded-xl text-sm font-bold hover:bg-[#EEF2F7] transition flex items-center gap-2 shadow-sm">
                <Download className="w-4 h-4" /> Download Logs
             </button>
             <button className="px-5 py-2.5 bg-[#06132A] text-white rounded-xl text-sm font-bold shadow-lg shadow-[#06132A]/20 hover:bg-[#001B4D] transition flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Security Audit
             </button>
          </div>
        </div>

        {/* Infrastructure Health Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {infrastructureHealth.map((item, i) => (
             <div key={i} className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm hover:shadow-md transition group">
                <div className="flex items-center justify-between mb-4">
                   <div className={cn("p-2.5 rounded-xl border border-black/5", item.bg)}>
                      <item.icon className={cn("w-5 h-5", item.color)} />
                   </div>
                   <span className={cn(
                     "text-[10px] font-extrabold px-2 py-0.5 rounded-lg border uppercase tracking-wider",
                     item.status === 'Optimal' || item.status === 'Excellent' || item.status === 'Online' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-blue-50 text-blue-600 border-blue-100"
                   )}>
                      {item.status}
                   </span>
                </div>
                <p className="text-[10px] font-bold text-[#06132A]/40 uppercase tracking-widest mb-1">{item.label}</p>
                <div className="flex items-baseline gap-2">
                   <h3 className="text-3xl font-extrabold text-[#06132A] font-display">{item.value}</h3>
                   <ArrowUpRight className="w-4 h-4 text-[#06132A]/20" />
                </div>
             </div>
           ))}
        </div>

        {/* Audit Log Table Section */}
        <div className="bg-white rounded-[2rem] border border-[#D9DEE7] shadow-sm overflow-hidden flex flex-col min-h-[600px]">
           <div className="p-8 border-b border-[#D9DEE7] bg-[#EEF2F7]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                 <h3 className="text-xl font-bold text-[#06132A] font-display">Administrative Event Stream</h3>
                 <span className="px-2 py-0.5 bg-[#FF4D17] text-white text-[10px] font-bold rounded-lg animate-pulse">LIVE</span>
              </div>
              <div className="flex items-center gap-3">
                 <div className="relative min-w-[280px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#06132A]/30" />
                    <input 
                      type="text" 
                      placeholder="Search message, UID or user..." 
                      className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D9DEE7] rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#06132A]/5 transition shadow-sm"
                    />
                 </div>
                 <button className="p-2.5 bg-white border border-[#D9DEE7] rounded-xl text-[#06132A] hover:bg-[#EEF2F7] transition">
                    <Filter className="w-5 h-5" />
                 </button>
              </div>
           </div>

           <div className="p-1 px-8 bg-[#EEF2F7]/30 border-b border-[#D9DEE7] flex items-center gap-6 overflow-x-auto no-scrollbar">
              {['All Events', 'Security', 'Database', 'Financial', 'System Errors'].map(t => (
                <button 
                  key={t}
                  onClick={() => setFilter(t)}
                  className={cn(
                    "py-4 text-[11px] font-extrabold uppercase tracking-[0.1em] border-b-2 transition-colors whitespace-nowrap",
                    filter === t ? "border-[#FF4D17] text-[#06132A]" : "border-transparent text-[#06132A]/40 hover:text-[#06132A]"
                  )}
                >
                   {t}
                </button>
              ))}
           </div>

           <div className="overflow-x-auto flex-1">
              <table className="w-full text-left">
                 <thead>
                    <tr className="bg-[#EEF2F7]/50 text-[10px] font-extrabold uppercase tracking-widest text-[#06132A]/40 border-b border-[#D9DEE7]">
                       <th className="px-8 py-5">Event Detail</th>
                       <th className="px-8 py-5">Classification</th>
                       <th className="px-8 py-5 text-center">Severity</th>
                       <th className="px-8 py-5">Initiator</th>
                       <th className="px-8 py-5 text-right">Time</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-[#D9DEE7]/50">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-[#EEF2F7]/20 transition group cursor-pointer">
                         <td className="px-8 py-5">
                            <div className="flex items-center gap-4">
                               <div className={cn(
                                 "w-10 h-10 rounded-xl flex items-center justify-center border border-black/5",
                                 log.severity === 'error' ? "bg-rose-50 text-rose-500" : log.severity === 'warn' ? "bg-amber-50 text-amber-500" : "bg-emerald-50 text-emerald-500"
                               )}>
                                  {log.severity === 'error' ? <AlertTriangle className="w-5 h-5" /> : log.severity === 'warn' ? <Activity className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                               </div>
                               <div>
                                  <p className="text-sm font-bold text-[#06132A] group-hover:text-[#FF4D17] transition-colors">{log.message}</p>
                                  <p className="text-[10px] text-[#06132A]/40 font-mono mt-0.5">{log.id}</p>
                               </div>
                            </div>
                         </td>
                         <td className="px-8 py-5">
                            <span className="text-xs font-bold text-[#06132A]/70 italic">{log.type}</span>
                         </td>
                         <td className="px-8 py-5 text-center">
                            <span className={cn(
                              "px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border",
                              log.severity === 'error' ? "bg-rose-50 text-rose-600 border-rose-100" : 
                              log.severity === 'warn' ? "bg-amber-50 text-amber-600 border-amber-100" : "bg-emerald-50 text-emerald-600 border-emerald-100"
                            )}>
                               {log.severity}
                            </span>
                         </td>
                         <td className="px-8 py-5">
                            <div className="flex items-center gap-2">
                               <div className="w-6 h-6 rounded-full bg-[#06132A] flex items-center justify-center text-white text-[10px] font-bold">
                                  {log.user[0]}
                               </div>
                               <span className="text-xs font-bold text-[#06132A]">{log.user}</span>
                            </div>
                         </td>
                         <td className="px-8 py-5 text-right">
                            <span className="text-xs font-extrabold text-[#06132A]/40 flex items-center justify-end gap-1.5">
                               <Clock className="w-3.5 h-3.5" /> {log.time}
                            </span>
                         </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>

           <div className="p-6 bg-[#EEF2F7]/30 border-t border-[#D9DEE7] flex items-center justify-between">
              <p className="text-[11px] font-bold text-[#06132A]/40 uppercase tracking-widest">
                 Streaming 244 events from primary registry cluster
              </p>
              <div className="flex items-center gap-3">
                 <button className="px-4 py-2 bg-[#06132A] text-white rounded-xl text-xs font-bold shadow-lg shadow-[#06132A]/20 transition group">
                    Load Historical Records <ChevronRight className="w-4 h-4 inline ml-1 group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
           </div>
        </div>

        {/* Global Infrastructure Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           
           <div className="lg:col-span-2 bg-[#06132A] rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
              <div className="relative z-10 flex items-center justify-between mb-12">
                 <div>
                    <h3 className="text-xl font-bold font-display uppercase tracking-wider flex items-center gap-2">
                       <Globe className="w-6 h-6 text-[#FF4D17]" /> Regional Persistence
                    </h3>
                    <p className="text-white/40 text-sm font-medium mt-1">Multi-cloud cluster availability and database mirroring.</p>
                 </div>
                 <button className="p-2.5 bg-white/10 rounded-xl hover:bg-white/20 transition-colors border border-white/10">
                    <MoreVertical className="w-5 h-5 text-white/50" />
                 </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                 {[
                   { region: "Nairobi (NBO-1)", status: "Active", load: 24, delay: "4ms" },
                   { region: "Mombasa (MBA-2)", status: "Active", load: 12, delay: "12ms" },
                   { region: "Johannesburg (JNB-4)", status: "Failover", load: 0, delay: "---" },
                 ].map((reg, i) => (
                   <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-[2rem] space-y-6">
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-extrabold uppercase tracking-widest text-white/60">{reg.region}</span>
                         <div className={cn("w-2 h-2 rounded-full", reg.status === 'Active' ? "bg-emerald-500 animate-pulse" : "bg-amber-500")} />
                      </div>
                      <div>
                         <p className="text-2xl font-bold text-white font-display">{reg.delay}</p>
                         <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Round-trip Delay</p>
                      </div>
                      <div className="space-y-2">
                         <div className="flex justify-between text-[10px] font-bold text-white/60">
                            <span>Resource Load</span>
                            <span>{reg.load}%</span>
                         </div>
                         <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-white/40" style={{ width: `${reg.load}%` }} />
                         </div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="space-y-6">
              <div className="bg-white rounded-[2rem] border border-[#D9DEE7] p-8 shadow-sm">
                 <h4 className="text-[10px] font-extrabold text-[#06132A]/40 uppercase tracking-widest mb-8 border-b border-[#D9DEE7] pb-4">Security Notifications</h4>
                 <div className="space-y-6">
                    {[
                      { msg: "Brute force blocked from 192.168.1.1", time: "2h ago", type: "threat" },
                      { msg: "Database SSL certificate renewed", time: "1d ago", type: "info" },
                      { msg: "Access Key revoked for 'Dev_Support'", time: "3d ago", type: "warn" },
                    ].map((n, i) => (
                      <div key={i} className="flex gap-4">
                         <div className={cn(
                           "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center",
                           n.type === 'threat' ? "bg-rose-50 text-rose-500" : n.type === 'warn' ? "bg-amber-50 text-amber-500" : "bg-emerald-50 text-emerald-500"
                         )}>
                            {n.type === 'threat' ? <Zap className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                         </div>
                         <div>
                            <p className="text-xs font-bold text-[#06132A] leading-tight">{n.msg}</p>
                            <p className="text-[10px] text-[#06132A]/40 font-bold mt-1 uppercase tracking-widest">{n.time}</p>
                         </div>
                      </div>
                    ))}
                 </div>
                 <button className="w-full mt-8 py-3 bg-[#EEF2F7] hover:bg-[#06132A] hover:text-white text-[#06132A] rounded-xl text-xs font-extrabold transition uppercase tracking-widest border border-transparent">
                    View Threat Map
                 </button>
              </div>

              <div className="bg-brand rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-orange-900/20 group cursor-pointer border border-[#FF4D17]/30">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                    <Database className="w-16 h-16 text-white" />
                 </div>
                 <h4 className="text-xl font-bold font-display leading-tight mb-4">Registry Archiving</h4>
                 <p className="text-white/60 text-xs font-sans mb-8">Encrypt and export historical system records to cold storage vaults for regulatory compliance.</p>
                 <button className="w-full py-3 bg-white text-[#FF4D17] rounded-xl text-xs font-extrabold shadow-lg hover:bg-white/90 transition-colors uppercase tracking-widest">
                    Initialize Snapshot
                 </button>
              </div>
           </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
