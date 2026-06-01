import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Users, Clock, Calendar, MessageSquare, Plus, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/staff/reception/")({
  component: StaffReceptionComponent,
});

const visitors = [
  { name: 'Michael Osei', company: 'Equity Group Holdings', time: '10:30 AM', status: 'In Building', host: 'James K.' },
  { name: 'Sarah Lawson', company: 'Private Investor', time: '1:00 PM', status: 'Expected', host: 'Amanda R.' },
  { name: 'David Mutua', company: 'Safaricom PLC', time: '3:45 PM', status: 'Expected', host: 'James K.' },
];

function StaffReceptionComponent() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">
              Reception Desk
            </h1>
            <p className="text-[#06132A]/60 mt-1">
              Visitor logs, meeting room schedules, and incoming parcels.
            </p>
          </div>
          <button className="flex items-center gap-2 bg-[#FF4D17] hover:bg-[#E04A10] text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md transition">
            <Plus className="w-4 h-4" /> Guest Check-in
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-[2rem] border border-[#D9DEE7] shadow-sm p-6 relative overflow-hidden group hover:shadow-md transition">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#38BDF8] opacity-10 blur-2xl rounded-full transition-opacity group-hover:opacity-20"></div>
              <h3 className="text-lg font-bold text-[#06132A] font-display mb-6">Today's Expected Visitors</h3>
              
              <div className="space-y-4">
                {visitors.map((visitor, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-[#D9DEE7] bg-[#EEF2F7]/30 hover:bg-[#EEF2F7] transition">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#06132A]/5 flex items-center justify-center border border-[#06132A]/10">
                        <Users className="w-5 h-5 text-[#06132A]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#06132A] text-sm">{visitor.name}</h4>
                        <p className="text-xs text-[#06132A]/60">{visitor.company} • Host: {visitor.host}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs font-bold text-[#06132A] flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {visitor.time}</span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${visitor.status === 'In Building' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                        {visitor.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-brand rounded-[2rem] border border-[#001B4D] p-6 shadow-xl relative overflow-hidden">
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-[#FF4D17] opacity-10 blur-2xl rounded-full"></div>
              <h3 className="text-lg font-bold text-white font-display mb-4 relative z-10">Meeting Rooms</h3>
              
              <div className="space-y-3 relative z-10">
                <div className="bg-black/20 backdrop-blur-md rounded-xl p-4 border border-white/10 flex justify-between items-center">
                  <div>
                    <h4 className="text-white font-bold text-sm">Boardroom A</h4>
                    <p className="text-emerald-400 text-xs mt-0.5 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Available</p>
                  </div>
                  <button className="text-xs font-semibold bg-white/10 text-white px-3 py-1.5 rounded-lg hover:bg-white/20 transition">Book</button>
                </div>
                <div className="bg-black/20 backdrop-blur-md rounded-xl p-4 border border-white/10 flex justify-between items-center">
                  <div>
                    <h4 className="text-white font-bold text-sm">Conference Room 1</h4>
                    <p className="text-[#FF4D17] text-xs mt-0.5 flex items-center gap-1"><Clock className="w-3 h-3" /> In Use (until 2PM)</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-[2rem] border border-[#D9DEE7] shadow-sm p-6 flex flex-col justify-center items-center text-center hover:shadow-md transition">
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mb-3">
                <MessageSquare className="w-5 h-5 text-[#FF4D17]" />
              </div>
              <h4 className="font-bold text-[#06132A]">Global Broadcast</h4>
              <p className="text-xs text-[#06132A]/60 mt-2 mb-4">Send an intercom message to all active staff members on the premises.</p>
              <button className="w-full text-sm font-semibold bg-[#EEF2F7] text-[#06132A] py-2 rounded-lg hover:bg-[#D9DEE7] transition">Announce</button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
