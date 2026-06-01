import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { ArrowUpRight, TrendingUp, Wallet, CheckCircle2, ArrowDownRight, Clock, Building2, MoreHorizontal } from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";
import b1 from "@/assets/bomexa2026501.png";
import b2 from "@/assets/bomexa2026502.png";
import b3 from "@/assets/bomexa2026503.png";
import b4 from "@/assets/bomexa2026504.png";

export const Route = createFileRoute("/investors/")({
  component: InvestorPortalComponent,
});

const chartData = [
  { name: 'Jan', balance: 2.1 },
  { name: 'Feb', balance: 2.3 },
  { name: 'Mar', balance: 2.2 },
  { name: 'Apr', balance: 2.8 },
  { name: 'May', balance: 3.5 },
  { name: 'Jun', balance: 4.25 },
];

const transactions = [
  { id: 'TX-2026-6', property: 'Bomexa 6 Towers (Unit 402)', type: 'Dividend', amount: '+ KES 28,500', date: 'May 28, 2026', status: 'Completed', positive: true },
  { id: 'TX-2026-5', property: 'Bomexa 6 Towers (Unit 102)', type: 'Investment', amount: '- KES 2,990,000', date: 'May 15, 2026', status: 'Completed', positive: false },
  { id: 'TX-2026-4', property: 'Wallet Deposit', type: 'Top Up', amount: '+ KES 5,000,000', date: 'May 10, 2026', status: 'Completed', positive: true },
  { id: 'TX-2026-3', property: 'Indigo Tower (Legacy)', type: 'Dividend', amount: '+ KES 12,500', date: 'Apr 28, 2026', status: 'Completed', positive: true },
];

const myProperties = [
  { name: 'Bomexa 6 Towers (2BR)', units: 2, value: 'KES 13.8M', return: '9.11%', image: b2 },
  { name: 'Bomexa 6 Towers (Studio)', units: 4, value: 'KES 11.9M', return: '10.77%', image: b4 },
  { name: 'Bomexa 6 Towers (1BR)', units: 1, value: 'KES 4.85M', return: '9.31%', image: b3 },
];

function InvestorPortalComponent() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">
              Welcome back, John 👋
            </h1>
            <p className="text-[#06132A]/60 mt-1">
              Here's what's happening with your Bomexa property investments today.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-white border border-[#D9DEE7] text-[#06132A] hover:bg-[#EEF2F7] px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition">
              Download Report
            </button>
            <button className="bg-[#FF4D17] hover:bg-[#E04A10] text-white px-5 py-2 rounded-xl text-sm font-semibold shadow-md shadow-[#FF4D17]/20 transition">
              Invest Now
            </button>
          </div>
        </div>

        {/* Top Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Wallet Balance */}
          <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-[#EEF2F7] flex items-center justify-center border border-[#06132A]/5">
                <Wallet className="w-5 h-5 text-[#06132A]" />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-full">
                <ArrowUpRight className="w-3 h-3" />
                +12.5%
              </span>
            </div>
            <p className="text-xs text-[#06132A]/50 uppercase tracking-widest font-semibold mb-1">Total Wallet Balance</p>
            <h3 className="text-3xl font-bold text-[#06132A] font-display">KES 4,250,000</h3>
          </div>

          {/* Card 2: Portfolio ROI */}
          <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-[#FF4D17]/10 flex items-center justify-center border border-[#FF4D17]/20">
                <TrendingUp className="w-5 h-5 text-[#FF4D17]" />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-full">
                <ArrowUpRight className="w-3 h-3" />
                +8.2%
              </span>
            </div>
            <p className="text-xs text-[#06132A]/50 uppercase tracking-widest font-semibold mb-1">Average ROI</p>
            <h3 className="text-3xl font-bold text-[#06132A] font-display">KES 350,000<span className="text-lg text-[#06132A]/40 font-sans">/mo</span></h3>
          </div>

          {/* Card 3: Active Shares — Deep Navy Premium Card */}
          <div className="bg-brand rounded-2xl p-6 border border-[#001B4D] shadow-xl relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#FF4D17] opacity-20 blur-3xl rounded-full transition-opacity group-hover:opacity-30"></div>
            
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20 backdrop-blur-md">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-xs text-[#E9EEF5]/70 uppercase tracking-widest font-semibold mb-1 relative z-10">Active Property Shares</p>
            <h3 className="text-3xl font-bold text-white mt-1 relative z-10 font-display">14 Units</h3>
            <button className="mt-4 text-xs font-semibold text-[#FF4D17] hover:text-[#E04A10] transition relative z-10 flex items-center gap-1">
              View Your Holdings <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Middle Row: Chart & Quick Properties */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-[#D9DEE7] shadow-sm p-6 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-[#06132A] font-display">Portfolio Growth</h3>
                <p className="text-sm text-[#06132A]/50">Your asset value over time (in Millions)</p>
              </div>
              <select className="bg-[#EEF2F7] border border-[#D9DEE7] text-sm font-medium text-[#06132A] rounded-lg py-1.5 px-3 outline-none hover:bg-[#D9DEE7]/50 transition cursor-pointer">
                <option>Last 6 Months</option>
                <option>This Year</option>
                <option>All Time</option>
              </select>
            </div>
            
            {/* Recharts Area Graph */}
            <div className="h-72 w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF4D17" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#FF4D17" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E9EEF5" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#06132A', opacity: 0.6, fontSize: 12, fontWeight: 500 }} 
                    dy={10} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#06132A', opacity: 0.6, fontSize: 12, fontWeight: 500 }} 
                    tickFormatter={(value) => `${value}M`} 
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid #D9DEE7', boxShadow: '0 4px 6px -1px rgba(6, 43, 102, 0.05)' }}
                    itemStyle={{ color: '#06132A', fontWeight: 600 }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="balance" 
                    stroke="#FF4D17" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorBalance)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Side Module: My Properties overview */}
          <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-[#06132A] font-display">My Properties</h3>
              <button className="text-[#FF4D17] p-1 hover:bg-[#EEF2F7] rounded-md transition"><MoreHorizontal className="w-5 h-5"/></button>
            </div>
            
            <div className="space-y-4 flex-1">
              {myProperties.map((p, i) => (
                <div key={i} className="group flex items-center gap-4 p-3 rounded-xl border border-[#D9DEE7]/50 hover:bg-[#EEF2F7] hover:border-[#D9DEE7] cursor-pointer transition">
                  <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-[#D9DEE7]">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-[#06132A] text-sm truncate">{p.name}</h4>
                    <p className="text-[11px] text-[#06132A]/50 mt-0.5">{p.units} Units Owned</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-[#06132A]">{p.value}</div>
                    <div className="text-[11px] text-emerald-600 font-medium">+{p.return}</div>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-6 w-full py-2.5 text-sm font-semibold text-[#06132A] bg-[#EEF2F7] hover:bg-[#D9DEE7] rounded-xl transition">
              View Portfolio
            </button>
          </div>
        </div>

        {/* Bottom Row: Recent Transactions Table */}
        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#D9DEE7] flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#06132A] font-display">Recent Transactions</h3>
              <p className="text-sm text-[#06132A]/50">Your latest dividends and investments.</p>
            </div>
            <button className="text-sm font-medium text-[#FF4D17] hover:text-[#E04A10]">View All</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EEF2F7]/50 text-xs uppercase tracking-wider text-[#06132A]/50">
                  <th className="px-6 py-4 font-semibold">Transaction ID</th>
                  <th className="px-6 py-4 font-semibold">Property / Source</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Amount</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9DEE7]">
                {transactions.map((tx, i) => (
                  <tr key={i} className="hover:bg-[#EEF2F7]/30 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-[#06132A]">{tx.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#06132A]/5 flex items-center justify-center text-[#06132A]">
                          {tx.property === 'Wallet Deposit' ? <Wallet className="w-4 h-4"/> : <Building2 className="w-4 h-4"/>}
                        </div>
                        <span className="text-sm text-[#06132A] font-medium">{tx.property}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#06132A]/60">{tx.type}</td>
                    <td className="px-6 py-4 text-sm font-semibold">
                      <span className={tx.positive ? "text-emerald-600" : "text-[#06132A]"}>
                        {tx.amount}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#06132A]/60">{tx.date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        tx.status === 'Completed' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {tx.status === 'Completed' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                        {tx.status}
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
