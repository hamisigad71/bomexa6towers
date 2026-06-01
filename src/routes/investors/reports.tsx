import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { FileText, Download, Filter, Calendar, BarChart3, Receipt, FileBarChart } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export const Route = createFileRoute("/investors/reports")({
  component: ReportsPortalComponent,
});

const yearlyPerformance = [
  { month: 'Jan', return: 1.2 },
  { month: 'Feb', return: 1.4 },
  { month: 'Mar', return: 0.8 },
  { month: 'Apr', return: 1.5 },
  { month: 'May', return: 2.1 },
  { month: 'Jun', return: 1.9 },
  { month: 'Jul', return: 2.4 },
  { month: 'Aug', return: 2.2 },
  { month: 'Sep', return: 2.8 },
  { month: 'Oct', return: 2.5 },
];

const documents = [
  { id: 'ST-2026-Q3', name: 'Q3 2026 Portfolio Statement', type: 'Quarterly Report', date: 'Oct 01, 2026', size: '2.4 MB' },
  { id: 'TX-2025-WHT', name: 'KRA Withholding Tax Certificate', type: 'Tax Document', date: 'Jan 15, 2026', size: '1.1 MB' },
  { id: 'ST-2026-Q2', name: 'Q2 2026 Portfolio Statement', type: 'Quarterly Report', date: 'Jul 01, 2026', size: '2.3 MB' },
  { id: 'INV-DIV-004', name: 'Dividend Direct Deposit Slip', type: 'Payment Receipt', date: 'Jul 05, 2026', size: '0.8 MB' },
  { id: 'ST-2025-ANN', name: '2025 Annual Investment Summary', type: 'Annual Report', date: 'Jan 10, 2026', size: '4.5 MB' },
];

function ReportsPortalComponent() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">
              Reports & Documents
            </h1>
            <p className="text-[#06132A]/60 mt-1">
              Access your tax documents, annual statements, and performance analytics.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-[#EEF2F7] border border-[#D9DEE7] text-[#06132A] hover:bg-[#D9DEE7] px-4 py-2 rounded-xl text-sm font-semibold transition">
              <Filter className="w-4 h-4" /> Filter
            </button>
            <button className="flex items-center gap-2 bg-[#06132A] hover:bg-[#001B4D] text-white px-5 py-2 rounded-xl text-sm font-semibold shadow-md transition">
              <Download className="w-4 h-4" /> Export All (PDF)
            </button>
          </div>
        </div>

        {/* Top Report Summaries */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm flex items-start gap-4 hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-[#EEF2F7] flex items-center justify-center shrink-0 border border-[#D9DEE7]">
              <FileBarChart className="w-6 h-6 text-[#06132A]" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#06132A]/50 mb-1">Total Yield 2026</p>
              <h3 className="text-2xl font-bold text-[#06132A] font-display">14.2%</h3>
              <p className="text-xs text-emerald-600 font-medium mt-1">↑ 2.1% from last year</p>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm flex items-start gap-4 hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0 border border-orange-100">
              <Receipt className="w-6 h-6 text-[#FF4D17]" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#06132A]/50 mb-1">Tax Withheld</p>
              <h3 className="text-2xl font-bold text-[#06132A] font-display">KES 14,250</h3>
              <p className="text-xs text-[#06132A]/50 font-medium mt-1">Ready for KRA filing</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm flex flex-col justify-center gap-2 hover:shadow-md transition border-dashed border-2">
            <h4 className="font-bold text-[#06132A]">Need a Custom Report?</h4>
            <p className="text-xs text-[#06132A]/60">Generate an audited statement for your bank or institution.</p>
            <button className="mt-2 w-full py-2 bg-[#EEF2F7] text-[#06132A] hover:bg-[#D9DEE7] font-semibold text-sm rounded-lg transition">Request Statement</button>
          </div>
        </div>

        {/* Area Chart: Performance Over Time */}
        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-[#06132A] font-display">Asset Performance Summary</h3>
              <p className="text-sm text-[#06132A]/50">Percentage return across your entire portfolio.</p>
            </div>
            <select className="bg-[#EEF2F7] border border-[#D9DEE7] text-sm font-medium text-[#06132A] rounded-lg py-1.5 px-3 outline-none hover:bg-[#D9DEE7]/50 transition cursor-pointer">
              <option>2026 (YTD)</option>
              <option>2025</option>
            </select>
          </div>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={yearlyPerformance} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorReturn" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF4D17" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#FF4D17" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E9EEF5" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#06132A', opacity: 0.5, fontSize: 12 }} 
                  dy={10} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#06132A', opacity: 0.5, fontSize: 12 }} 
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #D9DEE7', boxShadow: '0 4px 6px -1px rgba(6, 43, 102, 0.05)' }}
                  itemStyle={{ color: '#06132A', fontWeight: 600 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="return" 
                  stroke="#FF4D17" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorReturn)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Document Ledger */}
        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#D9DEE7] flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#06132A] font-display">Generated Documents</h3>
              <p className="text-sm text-[#06132A]/50">Your consolidated tax files and reports.</p>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EEF2F7]/50 text-xs uppercase tracking-wider text-[#06132A]/50">
                  <th className="px-6 py-4 font-semibold">Document Name</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Date Issued</th>
                  <th className="px-6 py-4 font-semibold">Size</th>
                  <th className="px-6 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9DEE7]">
                {documents.map((doc, i) => (
                  <tr key={i} className="hover:bg-[#EEF2F7]/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#06132A]/5 flex items-center justify-center text-[#06132A]">
                          <FileText className="w-4 h-4"/>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#06132A]">{doc.name}</p>
                          <p className="text-[11px] text-[#06132A]/50">{doc.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-[#EEF2F7] border border-[#D9DEE7] text-[#06132A] px-2.5 py-1 rounded-md text-xs font-semibold">
                        {doc.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#06132A]/60 flex items-center gap-1.5 mt-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {doc.date}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#06132A]/60">{doc.size}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-[#06132A]/50 hover:text-[#06132A] hover:bg-[#EEF2F7] rounded-lg transition" title="Download PDF">
                        <Download className="w-5 h-5" />
                      </button>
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
