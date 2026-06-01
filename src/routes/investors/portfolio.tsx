import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { 
  TrendingUp, 
  Wallet, 
  Building2, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight, 
  MoreHorizontal,
  Plus,
  Target,
  PieChart as PieChartIcon
} from "lucide-react";

export const Route = createFileRoute("/investors/portfolio")({
  component: PortfolioPortalComponent,
});

const myInvestments = [
  {
    id: 1,
    name: "Indigo Tower",
    location: "Nairobi, Westlands",
    units: "1.5 BR Appt (Unit 4C)",
    invested: 15500000,
    currentValue: 17200000,
    roi: 10.9,
    status: "Active",
    equity: "100%",
    nextDividend: "Nov 15, 2026",
    growth: 4.2
  },
  {
    id: 2,
    name: "Azure Heights",
    location: "Mombasa, Nyali",
    units: "Group Share (15%)",
    invested: 4200000,
    currentValue: 4650000,
    roi: 10.7,
    status: "Developing",
    equity: "15%",
    nextDividend: "Jan 10, 2027",
    growth: 8.5
  },
  {
    id: 3,
    name: "Emerald Estate",
    location: "Kiambu Road",
    units: "2 Shop Units",
    invested: 8900000,
    currentValue: 9100000,
    roi: 2.2,
    status: "Active",
    equity: "100%",
    nextDividend: "Nov 28, 2026",
    growth: -1.2
  }
];

function PortfolioPortalComponent() {
  const totalInvested = myInvestments.reduce((acc, curr) => acc + curr.invested, 0);
  const totalValue = myInvestments.reduce((acc, curr) => acc + curr.currentValue, 0);
  const totalGrowth = ((totalValue - totalInvested) / totalInvested) * 100;

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">
              Investment Portfolio
            </h1>
            <p className="text-[#06132A]/60 mt-1">
              Overview of your capital allocation and property performance.
            </p>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-5 py-2.5 bg-white border border-[#D9DEE7] text-[#06132A] rounded-xl text-sm font-bold hover:bg-[#EEF2F7] transition">
                Export Statement
             </button>
             <button className="px-5 py-2.5 bg-[#FF4D17] text-white rounded-xl text-sm font-bold shadow-lg shadow-[#FF4D17]/20 hover:bg-[#E04A10] transition flex items-center gap-2">
                <Plus className="w-4 h-4" /> New Investment
             </button>
          </div>
        </div>

        {/* Top Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm relative overflow-hidden group">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF2F7] flex items-center justify-center border border-[#D9DEE7]/50">
                    <Wallet className="w-5 h-5 text-[#06132A]" />
                  </div>
                  <span className="text-[10px] font-bold text-[#06132A]/40 uppercase tracking-widest">Capital Assets</span>
                </div>
                <p className="text-xs text-[#06132A]/50 font-bold uppercase tracking-widest mb-1">Total Portfolio Value</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold text-[#06132A] font-display">KES {(totalValue/1000000).toFixed(1)}M</h3>
                  <span className="text-sm font-bold text-emerald-600 flex items-center bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100">
                    <ArrowUpRight className="w-3 h-3 mr-1" /> {totalGrowth.toFixed(1)}%
                  </span>
                </div>
              </div>
           </div>

           <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm relative overflow-hidden group">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF4D17]/5 flex items-center justify-center border border-[#FF4D17]/10">
                    <Target className="w-5 h-5 text-[#FF4D17]" />
                  </div>
                  <span className="text-[10px] font-bold text-[#06132A]/40 uppercase tracking-widest">Performance</span>
                </div>
                <p className="text-xs text-[#06132A]/50 font-bold uppercase tracking-widest mb-1">Total Appreciation</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold text-[#06132A] font-display">KES {((totalValue - totalInvested)/1000).toFixed(0)}K</h3>
                  <span className="text-[10px] text-[#06132A]/40 font-medium">Unrealized Profit</span>
                </div>
              </div>
           </div>

           <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm relative overflow-hidden group font-display">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF2F7] flex items-center justify-center border border-[#D9DEE7]/50">
                    <Calendar className="w-5 h-5 text-[#06132A]" />
                  </div>
                  <span className="text-[10px] font-bold text-[#06132A]/40 uppercase tracking-widest">Yields</span>
                </div>
                <p className="text-xs text-[#06132A]/50 font-bold uppercase tracking-widest mb-1">Upcoming Dividends</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold text-[#06132A]">KES 84,200</h3>
                  <span className="text-[10px] text-[#06132A]/40 font-medium">Est. Payout Nov '26</span>
                </div>
              </div>
           </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Portfolio List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#06132A] font-display">My Held Assets</h3>
              <div className="flex items-center gap-2">
                 <button className="p-1.5 rounded-lg hover:bg-[#EEF2F7] text-[#06132A]/40 hover:text-[#06132A] transition">
                    <TrendingUp className="w-4 h-4" />
                 </button>
                 <button className="p-1.5 rounded-lg hover:bg-[#EEF2F7] text-[#06132A]/40 hover:text-[#06132A] transition">
                    <MoreHorizontal className="w-4 h-4" />
                 </button>
              </div>
            </div>

            <div className="space-y-4">
               {myInvestments.map((inv) => (
                 <div key={inv.id} className="bg-white rounded-2xl p-5 border border-[#D9DEE7] shadow-sm hover:shadow-md transition-all group cursor-pointer">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                       <div className="flex items-center gap-4">
                          <div className="w-20 h-20 rounded-xl bg-[#EEF2F7] overflow-hidden flex items-center justify-center border border-[#D9DEE7]/50 relative">
                             <Building2 className="w-8 h-8 text-[#06132A]/20" />
                             <div className="absolute inset-0 bg-gradient-to-tr from-[#06132A]/5 to-transparent"></div>
                          </div>
                          <div>
                             <h4 className="font-bold text-[#06132A] text-lg group-hover:text-[#FF4D17] transition-colors">{inv.name}</h4>
                             <p className="text-xs text-[#06132A]/40 font-medium mb-2">{inv.location}</p>
                             <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold px-2 py-0.5 bg-[#EEF2F7] text-[#06132A] rounded-md border border-[#D9DEE7]/50">
                                   {inv.units}
                                </span>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                                   inv.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-blue-50 text-blue-600 border-blue-100'
                                }`}>
                                   {inv.status}
                                </span>
                             </div>
                          </div>
                       </div>

                       <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 md:text-right">
                          <div>
                             <p className="text-[10px] font-bold text-[#06132A]/30 uppercase tracking-widest mb-1">Market Value</p>
                             <p className="text-sm font-bold text-[#06132A]">KES {(inv.currentValue/1000000).toFixed(1)}M</p>
                             <p className="text-[10px] text-[#06132A]/40 mt-0.5">Purchased at {(inv.invested/1000000).toFixed(1)}M</p>
                          </div>
                          <div className="hidden lg:block">
                             <p className="text-[10px] font-bold text-[#06132A]/30 uppercase tracking-widest mb-1">Equity Share</p>
                             <p className="text-sm font-bold text-[#06132A]">{inv.equity}</p>
                             <p className="text-[10px] text-[#06132A]/40 mt-0.5">Title Registered</p>
                          </div>
                          <div>
                             <p className="text-[10px] font-bold text-[#06132A]/30 uppercase tracking-widest mb-1">Total Return</p>
                             <div className="flex items-center md:justify-end gap-1.5 font-bold">
                                {inv.roi >= 0 ? (
                                   <div className="flex items-center text-emerald-600 text-sm">
                                      <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                                      {inv.roi}%
                                   </div>
                                ) : (
                                   <div className="flex items-center text-rose-600 text-sm">
                                      <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />
                                      {inv.roi}%
                                   </div>
                                )}
                             </div>
                             <p className="text-[10px] text-[#06132A]/40 mt-0.5">Next Div: {inv.nextDividend.split(',')[0]}</p>
                          </div>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          {/* Side Content: Allocations & Actions */}
          <div className="space-y-6">
             <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm">
                <div className="flex items-center justify-between mb-6">
                   <h3 className="text-sm font-bold text-[#06132A] font-display uppercase tracking-widest">Asset Allocation</h3>
                   <PieChartIcon className="w-4 h-4 text-[#06132A]/30" />
                </div>
                
                <div className="space-y-6">
                   {myInvestments.map((inv) => {
                      const percentage = (inv.currentValue / totalValue) * 100;
                      return (
                        <div key={inv.id} className="space-y-2">
                           <div className="flex justify-between items-end">
                              <span className="text-xs font-bold text-[#06132A]">{inv.name}</span>
                              <span className="text-xs font-bold text-[#06132A]/40">{percentage.toFixed(0)}%</span>
                           </div>
                           <div className="w-full h-2 bg-[#EEF2F7] rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-[#06132A] rounded-full"
                                style={{ width: `${percentage}%` }}
                              />
                           </div>
                        </div>
                      )
                   })}
                </div>

                <div className="mt-8 pt-6 border-t border-[#D9DEE7] space-y-3">
                   <div className="flex items-center gap-2 text-xs font-bold text-[#06132A]/60">
                      <div className="w-2 h-2 rounded-full bg-[#06132A]" /> Residential Properties
                   </div>
                   <div className="flex items-center gap-2 text-xs font-bold text-[#06132A]/60">
                      <div className="w-2 h-2 rounded-full bg-[#D9DEE7]" /> Commercial & Retail
                   </div>
                </div>
             </div>

             <div className="bg-brand rounded-2xl p-6 border border-[#001B4D] shadow-xl text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                   <Plus className="w-6 h-6 text-white/20" />
                </div>
                <h4 className="text-lg font-bold font-display leading-tight">Diversify your portfolio</h4>
                <p className="text-white/60 text-xs mt-2 mb-6 font-sans">Access pre-market deals and high-yield commercial shares today.</p>
                <button className="w-full py-3 bg-[#FF4D17] text-white rounded-xl text-xs font-bold hover:bg-[#E04A10] transition-colors shadow-lg shadow-orange-900/40">
                   Browse Market Opportunities
                </button>
             </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
