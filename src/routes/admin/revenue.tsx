import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { 
  TrendingUp, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight, 
  CreditCard, 
  DollarSign, 
  PieChart as PieChartIcon,
  Filter,
  Download,
  Calendar,
  ChevronRight,
  Target,
  Layers,
  ArrowRight
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/revenue")({
  component: AdminRevenueComponent,
});

const revenueStreams = [
  { label: "Management Fees", amount: "524.2M", growth: "+12.4%", icon: Layers, color: "text-blue-500", bg: "bg-blue-50" },
  { label: "Equity Sales", amount: "892.1M", growth: "+45.2%", icon: Target, color: "text-amber-500", bg: "bg-amber-50" },
  { label: "Subscription Tiers", amount: "42.8M", growth: "+8.1%", icon: CreditCard, color: "text-emerald-500", bg: "bg-emerald-50" },
  { label: "Legal Document Fees", amount: "12.4M", growth: "-2.3%", icon: DollarSign, color: "text-rose-500", bg: "bg-rose-50" },
];

const transactionLedger = [
  { id: "TXN-8821", entity: "Indigo Tower (Westlands)", type: "Asset Sale", amount: "15,500,000", status: "Completed", date: "Today, 2:42 PM" },
  { id: "TXN-8822", entity: "Premium Account (Sarah)", type: "Subscription", amount: "45,000", status: "Verified", date: "Today, 1:15 PM" },
  { id: "TXN-8823", entity: "Azure Heights (Mombasa)", type: "Maintenance Fee", amount: "820,000", status: "Pending", date: "Today, 11:30 AM" },
  { id: "TXN-8824", entity: "Legal Audit (Commercial)", type: "Document Fee", amount: "125,000", status: "Completed", date: "Yesterday" },
  { id: "TXN-8825", entity: "Emerald Estate (Kiambu)", type: "Share Yield Payout", amount: "-4,200,000", status: "Disbursed", date: "Yesterday" },
];

function AdminRevenueComponent() {
  const [timeframe, setTimeframe] = useState('Quarterly');

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">
              Global Revenue Analytics
            </h1>
            <p className="text-[#06132A]/60 mt-1">
              Consolidated financial performance across all platform operations.
            </p>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-5 py-2.5 bg-white border border-[#D9DEE7] text-[#06132A] rounded-xl text-sm font-bold hover:bg-[#EEF2F7] transition flex items-center gap-2 shadow-sm">
                <Download className="w-4 h-4" /> Financial Export
             </button>
             <button className="px-5 py-2.5 bg-[#06132A] text-white rounded-xl text-sm font-bold shadow-lg shadow-[#06132A]/20 hover:bg-[#001B4D] transition flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Tax Reports
             </button>
          </div>
        </div>

        {/* Revenue Streams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {revenueStreams.map((s, i) => (
             <div key={i} className="bg-white rounded-[1.5rem] p-6 border border-[#D9DEE7] shadow-sm relative overflow-hidden group hover:shadow-md transition">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#06132A]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                   <div className="flex items-center justify-between mb-4">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center border border-black/5", s.bg)}>
                         <s.icon className={cn("w-5 h-5", s.color)} />
                      </div>
                      <div className={cn(
                        "flex items-center gap-1 text-[10px] font-bold",
                        s.growth.startsWith('+') ? "text-emerald-600" : "text-rose-600"
                      )}>
                         {s.growth.startsWith('+') ? <TrendingUp className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                         {s.growth}
                      </div>
                   </div>
                   <p className="text-[10px] font-bold text-[#06132A]/40 uppercase tracking-widest mb-1">{s.label}</p>
                   <h3 className="text-2xl font-extrabold text-[#06132A] font-display">KES {s.amount}</h3>
                </div>
             </div>
           ))}
        </div>

        {/* Main Financial View */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           
           {/* Detailed Ledger */}
           <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                 <h3 className="text-xl font-bold text-[#06132A] font-display">Global Transaction Ledger</h3>
                 <div className="flex bg-[#EEF2F7] p-1 rounded-xl">
                    {['All', 'Inflow', 'Outflow'].map(t => (
                      <button key={t} className={cn("px-4 py-1.5 rounded-lg text-[10px] font-bold transition", t === 'All' ? "bg-white text-[#06132A] shadow-sm" : "text-[#06132A]/50 hover:text-[#06132A]")}>
                         {t}
                      </button>
                    ))}
                 </div>
              </div>

              <div className="bg-white rounded-[2rem] border border-[#D9DEE7] shadow-sm overflow-hidden flex flex-col">
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead>
                          <tr className="bg-[#EEF2F7]/50 text-[10px] font-extrabold uppercase tracking-widest text-[#06132A]/40 border-b border-[#D9DEE7]">
                             <th className="px-8 py-5">Accounting Entity</th>
                             <th className="px-8 py-5">Classification</th>
                             <th className="px-8 py-5">Value (KES)</th>
                             <th className="px-8 py-5 text-right">Status</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-[#D9DEE7]/50">
                          {transactionLedger.map((txn) => (
                            <tr key={txn.id} className="hover:bg-[#EEF2F7]/20 transition group cursor-pointer">
                               <td className="px-8 py-5">
                                  <div>
                                     <p className="text-sm font-bold text-[#06132A] group-hover:text-[#FF4D17] transition-colors">{txn.entity}</p>
                                     <p className="text-[10px] text-[#06132A]/40 font-mono mt-0.5">{txn.id}</p>
                                  </div>
                               </td>
                               <td className="px-8 py-5">
                                  <span className="text-xs font-semibold text-[#06132A]/60">{txn.type}</span>
                               </td>
                               <td className="px-8 py-5">
                                  <span className={cn(
                                    "text-sm font-bold",
                                    txn.amount.startsWith('-') ? "text-rose-600" : "text-[#06132A]"
                                  )}>{txn.amount}</span>
                               </td>
                               <td className="px-8 py-5 text-right">
                                  <div className="flex flex-col items-end">
                                     <span className={cn(
                                       "px-2.5 py-1 rounded-lg text-[10px] font-extrabold border uppercase tracking-wider",
                                       txn.status === 'Completed' || txn.status === 'Verified' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : 
                                       txn.status === 'Pending' ? "bg-amber-50 text-amber-600 border-amber-100" : "bg-blue-50 text-blue-600 border-blue-100"
                                     )}>
                                        {txn.status}
                                     </span>
                                     <span className="text-[10px] text-[#06132A]/30 font-bold mt-1">{txn.date}</span>
                                  </div>
                               </td>
                            </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
                 <button className="p-4 bg-[#EEF2F7]/30 border-t border-[#D9DEE7] text-[10px] font-extrabold text-[#06132A]/40 hover:text-[#06132A] uppercase tracking-[0.2em] transition">
                    View Reconciliation Archive
                 </button>
              </div>
           </div>

           {/* Side Breakdown */}
           <div className="space-y-6">
              <div className="bg-[#06132A] rounded-[2rem] p-8 text-white shadow-xl relative overflow-hidden">
                 <div className="relative z-10 flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                    <h3 className="text-sm font-extrabold uppercase tracking-widest font-display">Revenue Forecast</h3>
                    <PieChartIcon className="w-5 h-5 text-[#FF4D17]" />
                 </div>
                 
                 <div className="space-y-8">
                    {[
                      { l: "Platform Fees", v: 85, c: "bg-white" },
                      { l: "Listing Renewals", v: 62, c: "bg-[#FF4D17]" },
                      { l: "Investor Tiers", v: 44, c: "bg-blue-400" },
                    ].map((item, i) => (
                      <div key={i} className="space-y-3">
                         <div className="flex justify-between items-end">
                            <span className="text-xs font-bold">{item.l}</span>
                            <span className="text-xs font-bold text-white/40">{item.v}% of Target</span>
                         </div>
                         <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div className={cn("h-full rounded-full transition-all duration-1000", item.c)} style={{ width: `${item.v}%` }} />
                         </div>
                      </div>
                    ))}
                 </div>

                 <div className="mt-12 p-6 bg-white/5 border border-white/10 rounded-2xl">
                    <div className="flex items-center justify-between mb-4">
                       <span className="text-xs font-bold text-white/60">Estimated Yield (Q4)</span>
                       <span className="text-emerald-400 text-xs font-bold flex items-center"><ArrowUpRight className="w-3 h-3 mr-1" /> +18%</span>
                    </div>
                    <p className="text-2xl font-extrabold font-display leading-none">KES 142.5M</p>
                    <button className="w-full mt-6 py-3 bg-[#FF4D17] text-white rounded-xl text-[10px] font-extrabold uppercase tracking-widest shadow-lg shadow-orange-900/40 hover:bg-[#E04A10] transition">
                       Allocation Logic
                    </button>
                 </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-[2rem] border border-[#D9DEE7] p-8 shadow-sm">
                 <h4 className="text-[10px] font-extrabold text-[#06132A]/40 uppercase tracking-widest mb-6">Internal Controls</h4>
                 <div className="space-y-4">
                    <button className="w-full py-4 px-5 bg-[#EEF2F7] rounded-2xl flex items-center justify-between group hover:bg-[#06132A] hover:text-white transition-all">
                       <span className="text-xs font-extrabold uppercase tracking-widest">Withdrawal Approvals</span>
                       <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-[#FF4D17] text-white rounded text-[10px] font-bold">12</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                       </div>
                    </button>
                    <button className="w-full py-4 px-5 bg-[#EEF2F7] rounded-2xl flex items-center justify-between group hover:bg-[#06132A] hover:text-white transition-all">
                       <span className="text-xs font-extrabold uppercase tracking-widest">Payment Dispute Log</span>
                       <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                 </div>
              </div>
           </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
