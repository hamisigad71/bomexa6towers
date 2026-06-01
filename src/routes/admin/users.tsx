import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  UserPlus, 
  MoreHorizontal, 
  ShieldCheck, 
  Clock, 
  Mail, 
  ChevronRight,
  ShieldAlert,
  UserCheck
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/users")({
  component: AdminUsersComponent,
});

const userSegments = [
  { label: "Total Users", count: "12,450", color: "text-[#06132A]", bg: "bg-[#EEF2F7]" },
  { label: "Investors", count: "8,920", color: "text-[#FF4D17]", bg: "bg-[#FF4D17]/5" },
  { label: "Employees", count: "124", color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Tenants", count: "3,406", color: "text-emerald-600", bg: "bg-emerald-50" },
];

const mockUsers = [
  { id: "USR-001", name: "Peter Njagi", email: "peter@bomexa.com", role: "Super Admin", status: "Verified", joined: "Jan 2024", lastLogin: "2m ago" },
  { id: "USR-442", name: "Sarah Chen", email: "sarah.c@gmail.com", role: "Premium Investor", status: "Verified", joined: "Mar 2024", lastLogin: "1h ago" },
  { id: "USR-991", name: "David Kimani", email: "d.kimani@outlook.com", role: "Tenant", status: "Verified", joined: "May 2024", lastLogin: "3h ago" },
  { id: "USR-203", name: "Milly Wambui", email: "milly@bomexa.com", role: "Marketing Team", status: "Pending", joined: "Oct 2026", lastLogin: "Never" },
  { id: "USR-551", name: "Robert Ochieng", email: "robert@invest.co", role: "Investor", status: "Flagged", joined: "Jun 2024", lastLogin: "1d ago" },
  { id: "USR-112", name: "Alice Mwangi", email: "alice.m@reception.com", role: "Receptionist", status: "Verified", joined: "Feb 2024", lastLogin: "4h ago" },
];

function AdminUsersComponent() {
  const [filter, setFilter] = useState('All');

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">
              User Management
            </h1>
            <p className="text-[#06132A]/60 mt-1">
              Manage enterprise employees, global investors, and property tenants.
            </p>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-5 py-2.5 bg-white border border-[#D9DEE7] text-[#06132A] rounded-xl text-sm font-bold hover:bg-[#EEF2F7] transition flex items-center gap-2 shadow-sm">
                <Download className="w-4 h-4" /> Export Directory
             </button>
             <button className="px-5 py-2.5 bg-[#06132A] text-white rounded-xl text-sm font-bold shadow-lg shadow-[#06132A]/20 hover:bg-[#001B4D] transition flex items-center gap-2 group">
                <UserPlus className="w-4 h-4 group-hover:scale-110 transition-transform" /> Invite User
             </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
           {userSegments.map((s, i) => (
             <div key={i} className="bg-white rounded-2xl p-6 border border-[#D9DEE7] shadow-sm hover:shadow-md transition group">
                <p className="text-[10px] font-bold text-[#06132A]/40 uppercase tracking-widest mb-2">{s.label}</p>
                <div className="flex items-end justify-between">
                   <h3 className={cn("text-3xl font-extrabold font-display", s.color)}>{s.count}</h3>
                   <div className={cn("p-2 rounded-lg opacity-40 group-hover:opacity-100 transition-opacity", s.bg)}>
                      <Users className={cn("w-4 h-4", s.color)} />
                   </div>
                </div>
             </div>
           ))}
        </div>

        {/* Filters & Table Wrapper */}
        <div className="bg-white rounded-[2rem] border border-[#D9DEE7] shadow-sm overflow-hidden min-h-[500px] flex flex-col">
           
           {/* Table Header / Filters */}
           <div className="p-8 border-b border-[#D9DEE7] bg-[#EEF2F7]/10 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
              <div className="flex items-center gap-1 p-1 bg-white border border-[#D9DEE7] rounded-xl overflow-x-auto no-scrollbar">
                 {['All', 'Investors', 'Staff', 'Tenants', 'New Requests'].map((t) => (
                   <button
                     key={t}
                     onClick={() => setFilter(t)}
                     className={cn(
                       "px-4 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap",
                       filter === t ? "bg-[#06132A] text-white shadow-md shadow-[#06132A]/10" : "text-[#06132A]/60 hover:bg-[#EEF2F7]"
                     )}
                   >
                     {t}
                   </button>
                 ))}
              </div>

              <div className="flex items-center gap-3">
                 <div className="relative flex-1 sm:min-w-[300px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#06132A]/30" />
                    <input 
                      type="text" 
                      placeholder="Search name, UID, or email..." 
                      className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D9DEE7] rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#06132A]/5 transition"
                    />
                 </div>
                 <button className="p-2.5 bg-white border border-[#D9DEE7] rounded-xl text-[#06132A] hover:bg-[#EEF2F7] transition">
                    <Filter className="w-5 h-5" />
                 </button>
              </div>
           </div>

           {/* Table Content */}
           <div className="overflow-x-auto flex-1">
              <table className="w-full text-left">
                 <thead>
                    <tr className="bg-[#EEF2F7]/50 text-[10px] font-extrabold uppercase tracking-widest text-[#06132A]/40 border-b border-[#D9DEE7]">
                       <th className="px-8 py-5">User Profile</th>
                       <th className="px-8 py-5">Role / Tier</th>
                       <th className="px-8 py-5">Verification</th>
                       <th className="px-8 py-5">Activity</th>
                       <th className="px-8 py-5 text-right">Settings</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-[#D9DEE7]/50">
                    {mockUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-[#EEF2F7]/20 transition group">
                         <td className="px-8 py-5">
                            <div className="flex items-center gap-4">
                               <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#06132A] to-[#0A3A8A] flex items-center justify-center text-white text-xs font-bold border-2 border-[#D9DEE7] shadow-sm">
                                  {user.name.split(' ').map(n => n[0]).join('')}
                               </div>
                               <div>
                                  <p className="text-sm font-bold text-[#06132A]">{user.name}</p>
                                  <div className="flex items-center gap-1.5 mt-0.5 text-[#06132A]/40">
                                     <Mail className="w-3 h-3" />
                                     <span className="text-[10px] font-medium">{user.email}</span>
                                  </div>
                               </div>
                            </div>
                         </td>
                         <td className="px-8 py-5">
                            <div className="flex flex-col">
                               <span className="text-xs font-bold text-[#06132A]">{user.role}</span>
                               <span className="text-[10px] text-[#06132A]/40 font-medium">UID: {user.id}</span>
                            </div>
                         </td>
                         <td className="px-8 py-5">
                            <span className={cn(
                              "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold border capitalize",
                              user.status === 'Verified' ? "bg-emerald-50 text-emerald-700 border-emerald-100" : 
                              user.status === 'Pending' ? "bg-amber-50 text-amber-700 border-amber-100" :
                              "bg-rose-50 text-rose-700 border-rose-100"
                            )}>
                               {user.status === 'Verified' ? <UserCheck className="w-3 h-3" /> : user.status === 'Pending' ? <Clock className="w-3 h-3" /> : <ShieldAlert className="w-3 h-3" />}
                               {user.status}
                            </span>
                         </td>
                         <td className="px-8 py-5">
                            <div className="flex flex-col">
                               <span className="text-xs font-semibold text-[#06132A]">Active {user.lastLogin}</span>
                               <span className="text-[10px] text-[#06132A]/30 font-medium">Signed in {user.joined}</span>
                            </div>
                         </td>
                         <td className="px-8 py-5 text-right">
                            <div className="flex items-center justify-end gap-2">
                               <button className="p-2 hover:bg-[#EEF2F7] rounded-lg text-[#06132A]/30 hover:text-[#06132A] transition">
                                  <Mail className="w-4 h-4" />
                               </button>
                               <button className="p-2 hover:bg-[#EEF2F7] rounded-lg text-[#06132A]/30 hover:text-[#06132A] transition">
                                  <MoreHorizontal className="w-4 h-4" />
                               </button>
                            </div>
                         </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>

           {/* Pagination Footer */}
           <div className="p-6 bg-[#EEF2F7]/30 border-t border-[#D9DEE7] flex items-center justify-between">
              <p className="text-[11px] font-bold text-[#06132A]/40 uppercase tracking-widest">
                 Showing 1 - 6 of 12,450 records
              </p>
              <div className="flex items-center gap-2">
                 <button className="px-4 py-1.5 rounded-lg border border-[#D9DEE7] text-xs font-bold text-[#06132A]/40 cursor-not-allowed">
                    Previous
                 </button>
                 <button className="px-4 py-1.5 rounded-lg border border-[#06132A] text-xs font-bold text-[#06132A] hover:bg-[#06132A] hover:text-white transition">
                    Next Page
                 </button>
              </div>
           </div>
        </div>

        {/* Security & Access Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <div className="lg:col-span-2 bg-[#06132A] rounded-[2rem] p-8 text-white relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-8">
              <div className="relative z-10">
                 <h3 className="text-xl font-bold font-display flex items-center gap-2">
                    <ShieldCheck className="w-6 h-6 text-[#FF4D17]" /> Enterprise Permission Engine
                 </h3>
                 <p className="text-white/60 text-sm mt-2 max-w-md">Define custom roles, manage cross-department visibility, and audit access logs from a central dashboard.</p>
              </div>
              <button className="relative z-10 px-6 py-3 bg-[#FF4D17] text-white rounded-xl text-sm font-bold shadow-lg shadow-orange-900/40 whitespace-nowrap">
                 Manage Role Matrix
              </button>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
           </div>

           <div className="bg-white border border-[#D9DEE7] rounded-[2rem] p-8 flex flex-col justify-center items-center text-center group">
              <div className="w-12 h-12 rounded-2xl bg-[#EEF2F7] flex items-center justify-center text-[#06132A] mb-4 group-hover:scale-110 transition-transform">
                 <UserPlus className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-[#06132A] font-display uppercase tracking-widest text-[10px] mb-2">Mass Management</h4>
              <p className="text-xs text-[#06132A]/40 leading-relaxed max-w-[180px] mb-6">Bulk import investors or employees from CSV/VCF files.</p>
              <button className="text-xs font-extrabold text-[#06132A] flex items-center gap-2 hover:text-[#FF4D17] transition-colors">
                 Launch Batch Importer <ChevronRight className="w-4 h-4" />
              </button>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
