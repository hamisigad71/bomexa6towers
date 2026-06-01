import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useState, useEffect } from "react";
import { Send, CheckCircle2, MessageSquare, Users, Briefcase } from "lucide-react";
import { getCurrentEmployee, getSubmissions, addSubmission, DEPT_COLORS, type Submission } from "@/lib/employees";

export const Route = createFileRoute("/staff/collab")({
  component: StaffCollabComponent,
});

// Seed data so the board feels alive from day one
const SEED_SUBMISSIONS: Submission[] = [
  {
    id: 1, employeeId: 'emp-005', employeeName: 'Esther Wanjiru',
    department: 'Customer Service', initials: 'EW',
    text: 'Successfully resolved the Indigo Tower tenant disputes. Sent follow-up satisfaction survey to all affected tenants.',
    time: '2 hrs ago', timestamp: Date.now() - 7200000,
  },
  {
    id: 2, employeeId: 'emp-007', employeeName: 'Grace Kamau',
    department: 'Receptionist', initials: 'GK',
    text: 'Incoming investment contracts from Equity Group Holdings have been logged, scanned, and forwarded to legal.',
    time: '4 hrs ago', timestamp: Date.now() - 14400000,
  },
  {
    id: 3, employeeId: 'emp-001', employeeName: 'Aisha Mwangi',
    department: 'Marketing Team', initials: 'AM',
    text: 'Q4 campaign brief finalized and sent to design. Meta Ads CPL is down to $9.20 — best performing week this quarter.',
    time: 'Yesterday', timestamp: Date.now() - 86400000,
  },
];

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  if (diff < 60000)  return 'Just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} min ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} hrs ago`;
  return `${Math.floor(diff / 86400000)} days ago`;
}

function StaffCollabComponent() {
  const employee = getCurrentEmployee();
  const [newWork, setNewWork]       = useState("");
  const [submissions, setSubmissions] = useState<Submission[]>([]);

  useEffect(() => {
    const saved = getSubmissions();
    // Merge seeds only if the board has never had seeds
    const allIds = saved.map(s => s.id);
    const merged = [...saved, ...SEED_SUBMISSIONS.filter(s => !allIds.includes(s.id))];
    merged.sort((a, b) => b.timestamp - a.timestamp);
    setSubmissions(merged);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWork.trim() || !employee) return;

    const entry: Submission = {
      id: Date.now(),
      employeeId: employee.id,
      employeeName: employee.name,
      department: employee.department,
      initials: employee.initials,
      text: newWork.trim(),
      time: 'Just now',
      timestamp: Date.now(),
    };

    addSubmission(entry);
    setSubmissions(prev => [entry, ...prev]);
    setNewWork("");
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">
              Collaboration Board
            </h1>
            <p className="text-[#06132A]/60 mt-1">
              Submit daily updates and stay aligned across all departments.
            </p>
          </div>
          {employee && (
            <div className="bg-brand text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-bold">
                {employee.initials}
              </div>
              <span className="text-white/70">Logged in as</span>
              <span className="text-[#FF4D17]">{employee.name}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Submission Form */}
          <div className="lg:col-span-1">
            {employee ? (
              <div className="bg-white rounded-[2rem] border border-[#D9DEE7] shadow-sm p-6 sticky top-6">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-10 h-10 rounded-full bg-[#06132A] text-white flex items-center justify-center font-bold text-sm">
                    {employee.initials}
                  </div>
                  <div>
                    <p className="font-bold text-[#06132A] text-sm">{employee.name}</p>
                    <p className="text-[11px] text-[#06132A]/50">{employee.title} · {employee.department}</p>
                  </div>
                </div>

                <div className="my-4 border-t border-[#EEF2F7]" />

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-[#06132A] uppercase tracking-widest mb-1 block">
                      What did you work on?
                    </label>
                    <textarea
                      value={newWork}
                      onChange={(e) => setNewWork(e.target.value)}
                      placeholder="E.g. Completed onboarding deck for new tenants..."
                      className="w-full bg-[#EEF2F7]/50 border border-[#D9DEE7] text-[#06132A] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF4D17] transition resize-none h-32"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!newWork.trim()}
                    className="w-full flex items-center justify-center gap-2 bg-[#FF4D17] hover:bg-[#E04A10] disabled:bg-[#EEF2F7] disabled:text-[#06132A]/40 disabled:cursor-not-allowed text-white px-5 py-3 rounded-xl text-sm font-bold shadow-md shadow-[#FF4D17]/20 transition"
                  >
                    <Send className="w-4 h-4" /> Post Update
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-white/80 rounded-[2rem] border border-[#D9DEE7] p-6 text-center shadow-sm">
                <div className="w-14 h-14 rounded-full bg-[#EEF2F7] flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-[#06132A]/40" />
                </div>
                <h3 className="font-bold text-[#06132A] text-sm mb-2">Not Logged In</h3>
                <p className="text-xs text-[#06132A]/60 mb-4">
                  Log in as a staff member to post updates to the board.
                </p>
                <a
                  href="/auth"
                  className="inline-block bg-[#06132A] text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#041E4A] transition"
                >
                  Go to Login
                </a>
              </div>
            )}
          </div>

          {/* Activity Feed */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold text-[#06132A] font-display flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-[#FF4D17]" /> Team Feed
              <span className="ml-auto text-xs font-medium text-[#06132A]/40">{submissions.length} updates</span>
            </h3>

            {submissions.map((sub) => {
              const colors = DEPT_COLORS[sub.department] || DEPT_COLORS['Marketing Team'];
              const isMyPost = employee?.id === sub.employeeId;
              return (
                <div
                  key={sub.id}
                  className={`bg-white rounded-2xl border shadow-sm p-6 hover:shadow-md transition ${isMyPost ? 'border-[#FF4D17]/30 ring-1 ring-[#FF4D17]/10' : 'border-[#D9DEE7]'}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#06132A] text-white flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0">
                        {sub.initials}
                      </div>
                      <div>
                        <h4 className="font-bold text-[#06132A] text-sm">
                          {sub.employeeName}
                          {isMyPost && <span className="ml-2 text-[10px] text-[#FF4D17] font-bold">· You</span>}
                        </h4>
                        <p className="text-[11px] text-[#06132A]/50">{timeAgo(sub.timestamp)}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}>
                      {sub.department}
                    </span>
                  </div>

                  <p className="text-[#06132A]/80 text-sm leading-relaxed bg-[#EEF2F7]/50 p-4 rounded-xl border border-[#D9DEE7]/50 border-l-2 border-l-[#FF4D17]">
                    "{sub.text}"
                  </p>

                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-[#EEF2F7]">
                    <button className="flex items-center gap-1.5 text-xs font-semibold text-[#06132A]/50 hover:text-emerald-600 transition">
                      <CheckCircle2 className="w-4 h-4" /> Acknowledge
                    </button>
                    <button className="flex items-center gap-1.5 text-xs font-semibold text-[#06132A]/50 hover:text-[#06132A] transition">
                      <MessageSquare className="w-4 h-4" /> Reply
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
