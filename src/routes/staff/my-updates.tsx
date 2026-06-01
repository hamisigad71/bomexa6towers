import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useState, useEffect } from "react";
import { Send, CheckCircle2, ClipboardList } from "lucide-react";
import { getCurrentEmployee, getSubmissions, addSubmission, type Submission } from "@/lib/employees";

export const Route = createFileRoute("/staff/my-updates")({
  component: MyUpdatesPage,
});

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  if (diff < 60000)   return 'Just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} min ago`;
  if (diff < 86400000)return `${Math.floor(diff / 3600000)} hrs ago`;
  return `${Math.floor(diff / 86400000)} days ago`;
}

function MyUpdatesPage() {
  const employee = getCurrentEmployee();
  const [newWork, setNewWork]         = useState("");
  const [myPosts, setMyPosts]         = useState<Submission[]>([]);

  useEffect(() => {
    const all = getSubmissions();
    // Filter to only THIS employee's posts
    const mine = all.filter(s => s.employeeId === employee?.id);
    setMyPosts(mine);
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
    setMyPosts(prev => [entry, ...prev]);
    setNewWork("");
  };

  if (!employee) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <ClipboardList className="w-12 h-12 text-[#06132A]/20 mb-4" />
          <h2 className="text-xl font-bold text-[#06132A]">Not logged in</h2>
          <p className="text-[#06132A]/50 text-sm mt-2">Please log in as an employee to view your work updates.</p>
          <a href="/auth" className="mt-6 bg-[#06132A] text-white text-sm font-bold px-6 py-2.5 rounded-xl hover:bg-[#041E4A] transition">Go to Login</a>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12 max-w-3xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">My Work Updates</h1>
            <p className="text-[#06132A]/60 mt-1">Your personal daily log — visible only to you.</p>
          </div>
          <div className="flex items-center gap-3 bg-brand px-4 py-2 rounded-xl text-sm font-semibold shadow-md">
            <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-[11px] font-bold text-white">
              {employee.initials}
            </div>
            <span className="text-white">{employee.name}</span>
          </div>
        </div>

        {/* Submit form */}
        <div className="bg-white rounded-[2rem] border border-[#D9DEE7] shadow-sm p-6">
          <h3 className="text-base font-bold text-[#06132A] font-display mb-4 flex items-center gap-2">
            <Send className="w-4 h-4 text-[#FF4D17]" /> Log today's work
          </h3>
          <form onSubmit={handleSubmit} className="flex gap-3">
            <textarea
              value={newWork}
              onChange={(e) => setNewWork(e.target.value)}
              placeholder="What did you accomplish today?"
              className="flex-1 bg-[#EEF2F7]/50 border border-[#D9DEE7] text-[#06132A] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF4D17] transition resize-none h-20"
            />
            <button
              type="submit"
              disabled={!newWork.trim()}
              className="self-end flex items-center gap-2 bg-[#FF4D17] hover:bg-[#E04A10] disabled:bg-[#EEF2F7] disabled:text-[#06132A]/40 disabled:cursor-not-allowed text-white px-5 py-3 rounded-xl text-sm font-bold shadow-md transition"
            >
              <Send className="w-4 h-4" /> Post
            </button>
          </form>
        </div>

        {/* My posts */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-[#06132A]/50 uppercase tracking-wider flex items-center gap-2">
            <ClipboardList className="w-4 h-4" /> My History ({myPosts.length} updates)
          </h3>

          {myPosts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#D9DEE7] p-12 text-center">
              <ClipboardList className="w-10 h-10 text-[#06132A]/10 mx-auto mb-3" />
              <p className="text-[#06132A]/40 text-sm">No updates yet. Log your first work update above!</p>
            </div>
          ) : (
            myPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm p-5 hover:shadow-md transition">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold text-[#06132A]/40 uppercase tracking-widest">{timeAgo(post.timestamp)}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-sm text-[#06132A]/80 leading-relaxed bg-[#EEF2F7]/50 p-4 rounded-xl border border-[#D9DEE7]/50 border-l-2 border-l-[#FF4D17]">
                  "{post.text}"
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
