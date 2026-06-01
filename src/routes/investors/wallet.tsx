import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { 
  Wallet, ArrowDownToLine, ArrowUpFromLine, Smartphone, 
  Building, Download, CheckCircle2, Clock, FileText,
  TrendingUp, ArrowUpRight, ShieldCheck, CreditCard,
  ChevronRight, MoreHorizontal, PieChart, Activity,
  Settings, Plus, ArrowRight
} from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/investors/wallet")({
  component: WalletPortalComponent,
});

const earningData = [
  { name: 'Jan', earnings: 120, projected: 110 },
  { name: 'Feb', earnings: 125, projected: 115 },
  { name: 'Mar', earnings: 130, projected: 125 },
  { name: 'Apr', earnings: 145, projected: 140 },
  { name: 'May', earnings: 140, projected: 150 },
  { name: 'Jun', earnings: 155, projected: 160 },
  { name: 'Jul', earnings: 165, projected: 175 },
];

const invoices = [
  { id: 'TXN-8821', entity: 'Indigo Tower', type: 'Dividend Distribution', amount: 'KES 45,000', date: 'Oct 12, 2026', status: 'Settled' },
  { id: 'TXN-8819', entity: 'Azure Heights', type: 'Share Buyback', amount: 'KES 2,420,000', date: 'Oct 01, 2026', status: 'Pending' },
  { id: 'TXN-8815', entity: 'Savannah Villas', type: 'Monthly Rental Yield', amount: 'KES 32,500', date: 'Sep 28, 2026', status: 'Settled' },
  { id: 'TXN-8812', entity: 'Property Portal', type: 'Service Fee Refund', amount: 'KES 5,200', date: 'Sep 15, 2026', status: 'Settled' },
  { id: 'TXN-8805', entity: 'Emerald Estate', type: 'Capital Distribution', amount: 'KES 420,000', date: 'Sep 05, 2026', status: 'Settled' },
];

function WalletPortalComponent() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        {/* Institutional Header */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-extrabold text-[#06132A] font-display tracking-tight leading-none">
              Capital Management
            </h1>
            <p className="text-[#06132A]/60 font-medium max-w-lg">Institutional-grade liquidity tracking and ROI distribution center.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
             <button className="px-5 py-2.5 bg-white border border-[#D9DEE7] text-[#06132A] rounded-xl text-sm font-bold shadow-sm hover:bg-[#EEF2F7] transition flex items-center gap-2">
                <Download className="w-4 h-4" /> Financial Export
             </button>
             <button className="px-5 py-2.5 bg-[#FF4D17] text-white rounded-xl text-sm font-bold shadow-xl shadow-[#FF4D17]/20 hover:bg-[#E04A10] transition flex items-center gap-2 group">
                <ArrowDownToLine className="w-4 h-4 group-hover:scale-110 transition-transform" /> Rapid Withdrawal
             </button>
          </div>
        </div>

        {/* Financial Vaults Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           
           {/* Primary Vault: Liquid Balance */}
           <div className="lg:col-span-8 bg-[#06132A] rounded-[2.5rem] p-8 md:p-10 text-white shadow-2xl relative overflow-hidden group">
              {/* Complex Glassmorphic patterns */}
              <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-gradient-to-br from-[#FF4D17]/20 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] opacity-30 group-hover:opacity-50 transition-opacity" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full blur-[80px]" />
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8 h-full">
                 <div className="space-y-8 flex-1">
                    <div className="flex items-center gap-4">
                       <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                          <Wallet className="w-7 h-7 text-white" />
                       </div>
                       <div>
                          <p className="text-white/40 text-[10px] font-extrabold uppercase tracking-[0.2em]">Liquid Capital Vault</p>
                          <div className="flex items-center gap-2 mt-0.5">
                             <ShieldCheck className="w-3.5 h-3.5 text-[#FF4D17]" />
                             <span className="text-xs font-bold text-white/80 tracking-wide underline underline-offset-4 decoration-[#FF4D17]/40 cursor-help">Account Fully 2FA Protected</span>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-3">
                       <p className="text-white/60 text-sm font-medium">Available for immediate withdrawal</p>
                       <h2 className="text-5xl md:text-7xl font-extrabold font-display tracking-tightest text-white">
                          <span className="text-2xl text-white/30 align-top mr-2 font-sans font-normal italic">KES</span>
                          4,250,000<span className="text-3xl text-white/30">.00</span>
                       </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-4">
                       <button className="px-10 py-3.5 bg-white text-[#06132A] rounded-2xl text-sm font-extrabold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
                          Initiate Transfer
                       </button>
                       <button className="px-10 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-2xl text-sm font-extrabold transition-colors">
                          Top Up Balance
                       </button>
                    </div>
                 </div>

                 {/* Side Stats in Vault */}
                 <div className="md:w-px md:h-48 bg-white/10 hidden md:block" />

                 <div className="space-y-8 md:min-w-[200px]">
                    <div className="space-y-1">
                       <p className="text-[10px] font-extrabold text-white/40 uppercase tracking-widest">Locked Equity</p>
                       <p className="text-2xl font-bold font-display">64.5M</p>
                       <div className="flex items-center gap-2 text-[10px] font-bold text-white/60">
                          <Activity className="w-3 h-3 text-[#FF4D17]" /> Growth: +14.2%
                       </div>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-extrabold text-white/40 uppercase tracking-widest">Pending Payouts</p>
                       <p className="text-2xl font-bold font-display text-white italic">2.42M</p>
                       <div className="flex items-center gap-2 text-[10px] font-bold text-white/40">
                          <Clock className="w-3 h-3" /> Scheduled Oct 15
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Linked Accounts: Premium Side Card */}
           <div className="lg:col-span-4 bg-white rounded-[2.5rem] border border-[#D9DEE7] p-8 shadow-sm flex flex-col group">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-sm font-extrabold text-[#06132A] font-display uppercase tracking-widest">Linked Entities</h3>
                 <Settings className="w-4 h-4 text-[#06132A]/20 cursor-pointer hover:text-[#06132A] transition-colors" />
              </div>

              <div className="space-y-4 flex-1">
                 {/* M-PESA */}
                 <div className="p-5 rounded-2xl border-2 border-[#D9DEE7] hover:border-emerald-500/50 hover:bg-emerald-50/10 transition-all cursor-pointer group/card relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-0 group-hover/card:opacity-100 transition-opacity">
                       <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div className="flex items-center gap-4 mb-4">
                       <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                          <Smartphone className="w-5 h-5" />
                       </div>
                       <span className="text-[10px] font-bold text-[#06132A]/40 uppercase tracking-widest">Primary Mobile</span>
                    </div>
                    <p className="text-lg font-bold text-[#06132A] leading-none mb-1">+254 716 *** *13</p>
                    <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest italic flex items-center gap-1.5">
                       <ShieldCheck className="w-3 h-3" /> SMS Verified
                    </p>
                 </div>

                 {/* KCB Bank */}
                 <div className="p-5 rounded-2xl border-2 border-transparent bg-[#EEF2F7] hover:border-[#06132A]/30 transition-all cursor-pointer group/card relative">
                    <div className="flex items-center gap-4 mb-4">
                       <div className="w-10 h-10 rounded-xl bg-white border border-[#D9DEE7] flex items-center justify-center text-[#06132A]">
                          <Building className="w-5 h-5" />
                       </div>
                       <span className="text-[10px] font-bold text-[#06132A]/40 uppercase tracking-widest">Bank Settlement</span>
                    </div>
                    <p className="text-lg font-bold text-[#06132A] leading-none mb-1">**** **** 4208</p>
                    <p className="text-[10px] font-bold text-[#06132A]/30 uppercase tracking-widest italic">KCB Group Holdings</p>
                 </div>
              </div>

              <button className="mt-8 py-3.5 border-2 border-dashed border-[#D9DEE7] rounded-2xl flex items-center justify-center gap-2 text-xs font-bold text-[#06132A]/60 hover:text-[#06132A] hover:bg-[#EEF2F7] transition-all group/btn leading-none">
                 <Plus className="w-4 h-4 group-hover/btn:rotate-90 transition-transform" /> Add Settlement Source
              </button>
           </div>
        </div>

        {/* Secondary Insights: Yield Area Chart */}
        <div className="bg-white rounded-[2.5rem] border border-[#D9DEE7] p-8 shadow-sm">
           <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
              <div>
                 <h3 className="text-xl font-bold text-[#06132A] font-display flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#FF4D17]" /> Yield Trajectory
                 </h3>
                 <p className="text-sm text-[#06132A]/40 font-medium mt-1">Institutional performance benchmarking against projected dividends.</p>
              </div>
              <div className="flex items-center gap-6">
                 <div className="flex items-center gap-2 text-xs font-bold text-[#06132A]">
                    <div className="w-3 h-3 rounded-full bg-[#06132A]" /> Realized Returns
                 </div>
                 <div className="flex items-center gap-2 text-xs font-bold text-[#06132A]/30">
                    <div className="w-3 h-3 rounded-full bg-[#D9DEE7]" /> Projections
                 </div>
              </div>
           </div>

           <div className="h-80 w-full px-2">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={earningData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                       <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06132A" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#06132A" stopOpacity={0}/>
                       </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#D9DEE7" strokeOpacity={0.5} />
                    <XAxis 
                       dataKey="name" 
                       axisLine={false} 
                       tickLine={false} 
                       tick={{ fill: '#06132A', opacity: 0.3, fontSize: 10, fontWeight: 800, textTransform: 'uppercase' }} 
                       dy={15} 
                    />
                    <YAxis 
                       axisLine={false} 
                       tickLine={false} 
                       tick={{ fill: '#06132A', opacity: 0.3, fontSize: 10, fontWeight: 800 }} 
                       tickFormatter={(v) => `KSH ${v}k`}
                    />
                    <Tooltip 
                       contentStyle={{ borderRadius: '20px', border: 'none', background: '#06132A', color: 'white', padding: '15px', boxShadow: '0 20px 40px -10px rgba(6,43,102,0.4)' }}
                       labelStyle={{ fontWeight: 800, marginBottom: '5px', opacity: 0.6 }}
                    />
                    <Area type="monotone" dataKey="earnings" stroke="#06132A" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
                    <Area type="monotone" dataKey="projected" stroke="#D9DEE7" strokeWidth={2} strokeDasharray="8 8" fill="transparent" />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Transaction History Ledger */}
        <div className="bg-white rounded-[2.5rem] border border-[#D9DEE7] shadow-sm overflow-hidden flex flex-col">
           <div className="p-10 border-b border-[#D9DEE7] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                 <h3 className="text-xl font-bold text-[#06132A] font-display">Capital Distributions Ledger</h3>
                 <p className="text-sm text-[#06132A]/40 mt-1 italic">Verified historical log of yield payouts and asset reinvestments.</p>
              </div>
              <div className="flex bg-[#EEF2F7] p-1.5 rounded-[1.2rem]">
                 <button className="px-6 py-2.5 bg-white text-[#06132A] rounded-xl text-xs font-extrabold shadow-sm uppercase tracking-widest">All Records</button>
                 <button className="px-6 py-2.5 text-[#06132A]/40 hover:text-[#06132A] text-xs font-bold uppercase tracking-widest transition">Yields</button>
                 <button className="px-6 py-2.5 text-[#06132A]/40 hover:text-[#06132A] text-xs font-bold uppercase tracking-widest transition">Withdrawals</button>
              </div>
           </div>

           <div className="overflow-x-auto overflow-y-hidden">
              <table className="w-full text-left">
                 <thead>
                    <tr className="bg-[#EEF2F7]/40 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#06132A]/30 border-b border-[#D9DEE7]">
                       <th className="px-10 py-5">Accounting Entity</th>
                       <th className="px-10 py-5">Classification</th>
                       <th className="px-10 py-5">Settlement (KES)</th>
                       <th className="px-10 py-5">Persistence</th>
                       <th className="px-10 py-5 text-right flex items-center justify-end gap-2">Documents <FileText className="w-3.5 h-3.5" /></th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-[#D9DEE7]/50">
                    {invoices.map((inv, i) => (
                      <tr key={i} className="hover:bg-[#EEF2F7]/20 transition-all group cursor-pointer">
                         <td className="px-10 py-6">
                            <div>
                               <p className="text-sm font-bold text-[#06132A] group-hover:text-[#FF4D17] transition-colors">{inv.entity}</p>
                               <div className="flex items-center gap-1.5 mt-0.5 opacity-40">
                                  <CreditCard className="w-3 h-3 text-[#06132A]" />
                                  <span className="text-[10px] font-extrabold font-mono tracking-tighter uppercase">{inv.id}</span>
                               </div>
                            </div>
                         </td>
                         <td className="px-10 py-6">
                            <span className="text-xs font-bold text-[#06132A]/60 italic font-serif leading-none">{inv.type}</span>
                         </td>
                         <td className="px-10 py-6">
                            <span className={cn(
                              "text-sm font-extrabold",
                              inv.amount.includes('-') ? "text-rose-600" : "text-[#06132A]"
                            )}>{inv.amount}</span>
                         </td>
                         <td className="px-10 py-6">
                            <span className={cn(
                              "inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-extrabold uppercase tracking-wider border transition-all",
                              inv.status === 'Settled' ? "bg-emerald-50 text-emerald-700 border-emerald-100 group-hover:bg-emerald-100" : "bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-100"
                            )}>
                               <div className={cn("w-1.5 h-1.5 rounded-full", inv.status === 'Settled' ? "bg-emerald-500" : "bg-blue-500 animate-pulse")} />
                               {inv.status}
                            </span>
                         </td>
                         <td className="px-10 py-6 text-right">
                            <div className="flex items-center justify-end gap-1">
                               <button className="p-2.5 text-[#06132A]/20 hover:text-[#06132A] hover:bg-[#EEF2F7] rounded-xl transition">
                                  <FileText className="w-5 h-5" />
                               </button>
                               <button className="p-2.5 text-[#06132A]/20 hover:text-[#06132A] hover:bg-[#EEF2F7] rounded-xl transition">
                                  <MoreHorizontal className="w-5 h-5" />
                               </button>
                            </div>
                         </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>

           <div className="p-8 bg-[#EEF2F7]/10 text-center">
              <button className="text-[10px] font-extrabold text-[#06132A]/30 hover:text-[#06132A] uppercase tracking-[0.3em] transition cursor-help">
                 Verify Ledger against Blockchain Nodes
              </button>
           </div>
        </div>

        {/* Pro Tip Banner */}
        <div className="bg-[#EEF2F7] rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-[#D9DEE7] shadow-inner relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
              <PieChart className="w-48 h-48 text-[#06132A]" />
           </div>
           <div className="relative z-10 space-y-3 text-center md:text-left">
              <h4 className="text-2xl font-extrabold text-[#06132A] font-display">Automate your wealth creation</h4>
              <p className="text-[#06132A]/60 text-sm font-medium max-w-lg">Enable Smart Reinvestment to automatically allocate quarterly yields into high-growth property pools without manual overhead.</p>
           </div>
           <button className="relative z-10 px-8 py-4 bg-[#06132A] text-white rounded-2xl text-sm font-extrabold shadow-2xl shadow-[#06132A]/20 hover:bg-[#001B4D] transition-all hover:scale-105 active:scale-95 flex items-center gap-3">
              Configure Auto-Reinvest <ArrowRight className="w-4 h-4" />
           </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
