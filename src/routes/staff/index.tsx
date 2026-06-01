import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { CheckCircle2, Clock, Users, ArrowUpRight, TrendingUp, Presentation, Headphones, FileText, Send } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export const Route = createFileRoute("/staff/")({
  component: StaffPortalComponent,
});

const performanceData = [
  { day: 'Mon', tasks: 12, resolved: 10 },
  { day: 'Tue', tasks: 18, resolved: 15 },
  { day: 'Wed', tasks: 14, resolved: 14 },
  { day: 'Thu', tasks: 22, resolved: 18 },
  { day: 'Fri', tasks: 20, resolved: 22 }, // Caught up
];

const teamUpdates = [
  { team: 'Marketing', icon: Presentation, text: 'Q4 Social Campaign launched successfully. Monitoring ad spend across Meta.', time: '10 mins ago', active: true },
  { team: 'Customer Service', icon: Headphones, text: 'Ticket resolution time hit record low at 4.2 mins average.', time: '1 hr ago', active: true },
  { team: 'Reception', icon: FileText, text: 'VIP Investor tour scheduled for Indigo Tower at 2:00 PM today.', time: '2 hrs ago', active: false },
];

function StaffPortalComponent() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">
              Staff Workspace
            </h1>
            <p className="text-[#06132A]/60 mt-1">
              Internal tasks, collaboration, and employee performance metrics.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-[#EEF2F7] border border-[#D9DEE7] text-[#06132A] hover:bg-[#D9DEE7] px-4 py-2 rounded-xl text-sm font-semibold transition">
              <Clock className="w-4 h-4" /> Clock In
            </button>
            <button className="flex items-center gap-2 bg-[#FF4D17] hover:bg-[#E04A10] text-white px-5 py-2 rounded-xl text-sm font-semibold shadow-md transition">
              <Send className="w-4 h-4" /> New Message
            </button>
          </div>
        </div>

        {/* Top Department Overview Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-[#06132A]/10 flex items-center justify-center border border-[#06132A]/20">
                <CheckCircle2 className="w-5 h-5 text-[#06132A]" />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-full">
                92% Efficiency
              </span>
            </div>
            <p className="text-xs text-[#06132A]/50 uppercase tracking-widest font-semibold mb-1">My Task Completion</p>
            <h3 className="text-3xl font-bold text-[#06132A] font-display">18 / 20</h3>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-[#FF4D17]/10 flex items-center justify-center border border-[#FF4D17]/20">
                <TrendingUp className="w-5 h-5 text-[#FF4D17]" />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-full">
                <ArrowUpRight className="w-3 h-3" />
                +14% wow
              </span>
            </div>
            <p className="text-xs text-[#06132A]/50 uppercase tracking-widest font-semibold mb-1">Global Team Output</p>
            <h3 className="text-3xl font-bold text-[#06132A] font-display">Excelling</h3>
          </div>

          {/* Deep Navy Premium Action Card */}
          <div className="bg-brand rounded-2xl p-6 border border-[#001B4D] shadow-xl relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#38BDF8] opacity-20 blur-3xl rounded-full transition-opacity group-hover:opacity-30"></div>
            
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20 backdrop-blur-md">
                <Users className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-xs text-[#E9EEF5]/70 uppercase tracking-widest font-semibold mb-1 relative z-10">Active Staff Online</p>
            <h3 className="text-3xl font-bold text-white mt-1 relative z-10 font-display">42 Members</h3>
            <button className="mt-4 text-xs font-semibold text-[#38BDF8] hover:text-white transition relative z-10 flex items-center gap-1">
              Open Directory <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Middle Row: Analytics vs Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Chart: Team Performance */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-[#D9DEE7] shadow-sm p-6 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-[#06132A] font-display">Weekly Performance</h3>
                <p className="text-sm text-[#06132A]/50">Assigned Tasks vs Resolved Tickets</p>
              </div>
              <div className="flex items-center gap-4 text-sm font-medium">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-[#EEF2F7] border border-[#D9DEE7]"></div> Assigned
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-[#06132A]"></div> Resolved
                </div>
              </div>
            </div>
            
            <div className="h-72 w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E9EEF5" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#06132A', opacity: 0.5, fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#06132A', opacity: 0.5, fontSize: 12 }} />
                  <Tooltip 
                    cursor={{ fill: '#EEF2F7', opacity: 0.5 }}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #D9DEE7', boxShadow: '0 4px 6px -1px rgba(6, 43, 102, 0.05)' }}
                    itemStyle={{ color: '#06132A', fontWeight: 600 }}
                  />
                  <Bar dataKey="tasks" fill="#EEF2F7" radius={[6, 6, 6, 6]} barSize={25} />
                  <Bar dataKey="resolved" fill="#06132A" radius={[6, 6, 6, 6]} barSize={25} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Side Module: Live Department Feed */}
          <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-[#06132A] font-display">Live Feed</h3>
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4D17] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF4D17]"></span>
              </span>
            </div>
            
            <div className="space-y-6 flex-1">
              {teamUpdates.map((update, i) => (
                <div key={i} className="flex gap-4">
                  <div className="relative flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${update.active ? 'bg-[#FF4D17]/10 border-[#FF4D17]/20' : 'bg-[#EEF2F7] border-[#D9DEE7]'}`}>
                      <update.icon className={`w-4 h-4 ${update.active ? 'text-[#FF4D17]' : 'text-[#06132A]'}`} />
                    </div>
                    {i !== teamUpdates.length - 1 && (
                      <div className="w-px h-full bg-[#D9DEE7] my-2"></div>
                    )}
                  </div>
                  <div className="pb-4">
                    <h4 className="font-semibold text-[#06132A] text-sm flex items-center justify-between gap-10">
                      {update.team}
                      <span className="text-[10px] font-normal text-[#06132A]/40 whitespace-nowrap">{update.time}</span>
                    </h4>
                    <p className="text-xs text-[#06132A]/60 mt-1 leading-snug">{update.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-4 w-full py-2.5 text-sm font-semibold text-[#06132A] bg-[#EEF2F7] hover:bg-[#D9DEE7] rounded-xl transition">
              Open Workstreams
            </button>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
