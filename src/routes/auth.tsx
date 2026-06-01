import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, Shield, HardHat, Briefcase, Megaphone, Users, ArrowRight, PenLine, Scale } from "lucide-react";
import { cn } from "@/lib/utils";
import { EMPLOYEES, DEPT_COLORS, setCurrentEmployee, type Employee, type Department } from "@/lib/employees";

const DEPARTMENTS: Department[] = ['Marketing Team', 'Customer Service', 'Receptionist', 'Staff Manager'];

export const Route = createFileRoute("/auth")({
  component: AuthComponent,
});

const portals = [
  { id: "investor",     name: "Premium Investor",  path: "/investors",      icon: Building2, desc: "Portfolio & ROI Tracking"  },
  { id: "property",     name: "Property Manager",  path: "/property",    icon: Briefcase, desc: "Units & Rent Collection"   },
  { id: "admin",        name: "Super Admin",        path: "/admin",       icon: Shield,    desc: "System Control Panel"      },
  { id: "legal",       name: "Legal & Compliance", path: "/legal",       icon: Scale,     desc: "Contracts & Documents"     },
  { id: "marketing",    name: "Marketing & CRM",    path: "/marketing",   icon: Megaphone, desc: "Leads & Social Auto"      },
  { id: "staff",        name: "Employee Portal",    path: "/staff",       icon: Users,     desc: "Tasks & Collaboration"    },
];

const DEPT_PATH: Record<Department, string> = {
  'Marketing Team':   '/staff/marketing',
  'Customer Service': '/staff/service',
  'Receptionist':     '/staff/reception',
  'Staff Manager':    '/staff',
};

function AuthComponent() {
  const navigate = useNavigate();
  const [selectedPortal, setSelectedPortal]     = useState<string | null>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [guestMode, setGuestMode]               = useState(false);
  const [guestName, setGuestName]               = useState('');
  const [guestDept, setGuestDept]               = useState<Department>('Marketing Team');
  const [isLoading, setIsLoading]               = useState(false);

  const canLogin = selectedPortal && (
    selectedPortal !== 'staff' ||
    selectedEmployee !== null ||
    (guestMode && guestName.trim().length > 1)
  );

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPortal) return;

    setIsLoading(true);
    const portal = portals.find(p => p.id === selectedPortal);
    let targetPath = portal?.path;

    if (selectedPortal === 'staff') {
      if (selectedEmployee) {
        setCurrentEmployee(selectedEmployee);
        targetPath = selectedEmployee.portalPath;
      } else if (guestMode && guestName.trim()) {
        // Build a temporary guest employee object
        const initials = guestName.trim().split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
        const guestEmployee: Employee = {
          id: `guest-${Date.now()}`,
          name: guestName.trim(),
          department: guestDept,
          title: guestDept,
          initials,
          portalPath: DEPT_PATH[guestDept],
        };
        setCurrentEmployee(guestEmployee);
        targetPath = guestEmployee.portalPath;
      }
    }

    setTimeout(() => {
      navigate({ to: targetPath });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-brand flex items-center justify-center relative overflow-hidden py-12 px-4 grain">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF4D17] rounded-full mix-blend-screen filter blur-[128px] opacity-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#001B4D] rounded-full mix-blend-screen filter blur-[128px] opacity-40"></div>

      <div className="relative z-10 w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Branding */}
        <div className="hidden lg:block space-y-8">
          <div className="inline-flex items-center gap-3">
             <div className="w-12 h-12 rounded-xl bg-gold flex items-center justify-center shadow-[0_0_20px_rgba(255,90,31,0.3)]">
                <span className="text-white font-bold text-xl tracking-tighter">B</span>
             </div>
             <span className="text-2xl font-bold text-white tracking-widest uppercase">Bomexa</span>
          </div>
          <div>
            <h1 className="text-5xl font-extrabold text-white leading-tight">
              Invest in the <br />
              <span className="text-gradient-gold">Future of Living.</span>
            </h1>
            <p className="text-white/70 text-lg mt-4 max-w-md font-sans">
              Securely access your personalized dashboard. Monitor portfolios, manage operations, and forecast revenue in real-time.
            </p>
          </div>
          <div className="glass-strong border border-white/20 backdrop-blur-md rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-white/5 mix-blend-overlay"></div>
            <div className="flex items-center gap-4 relative z-10">
               <Shield className="w-8 h-8 text-[#06132A]" />
               <div>
                 <h4 className="text-[#06132A] font-display font-bold">Bank-Grade Security</h4>
                 <p className="text-[#06132A]/70 text-sm font-sans">256-bit encryption for all proprietary data.</p>
               </div>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Selector */}
        <div className="glass-strong shadow-xl rounded-3xl p-8 w-full max-w-md mx-auto relative overflow-hidden">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-2 bg-gradient-cta opacity-80 blur-sm"></div>
           
           <div className="text-center mb-8 lg:hidden">
              <span className="text-xl font-bold text-[#06132A] tracking-widest uppercase mb-2 block font-display">Bomexa</span>
           </div>

           <div className="mb-8 text-center">
             <h2 className="text-2xl font-bold text-[#06132A] font-display">System Access</h2>
             <p className="text-[#06132A]/60 text-sm mt-1 font-sans">Select your portal to continue</p>
           </div>

           <form onSubmit={handleLogin} className="space-y-6">
              
              <div className="grid grid-cols-2 gap-3">
                 {portals.map((portal) => {
                    const isSelected = selectedPortal === portal.id;
                    return (
                      <button
                        key={portal.id}
                        type="button"
                        onClick={() => { setSelectedPortal(portal.id); setSelectedEmployee(null); }}
                        className={cn(
                          "relative flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200 text-left w-full h-full min-h-[100px]",
                          isSelected 
                            ? "bg-white border-[#FF4D17] shadow-[0_0_15px_rgba(255,90,31,0.15)] ring-1 ring-[#FF4D17]"
                            : "bg-white/50 border-[#D9DEE7] hover:bg-white hover:border-[#06132A]"
                        )}
                      >
                         {isSelected && (
                           <div className="absolute inset-0 opacity-5 bg-gold rounded-xl"></div>
                         )}
                         <portal.icon className={cn(
                           "w-6 h-6 mb-2 transition-colors", 
                           isSelected ? "text-[#FF4D17]" : "text-[#06132A]/60"
                         )} />
                         <span className={cn(
                            "text-xs font-semibold text-center leading-tight font-sans",
                            isSelected ? "text-[#06132A]" : "text-[#06132A]/70"
                         )}>{portal.name}</span>
                         {isSelected && (
                           <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#FF4D17] animate-pulse"></div>
                         )}
                       </button>
                    )
                 })}
              </div>

              {/* Employee picker — only shown when Staff is selected */}
              {selectedPortal === 'staff' && (
                <div className="bg-white/60 border border-[#D9DEE7] rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#FF4D17]" />
                    <p className="text-xs font-bold text-[#06132A] uppercase tracking-wider">Who are you?</p>
                  </div>

                  <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                    {EMPLOYEES.map((emp) => {
                      const isChosen = selectedEmployee?.id === emp.id;
                      const colors = DEPT_COLORS[emp.department];
                      return (
                        <button
                          key={emp.id}
                          type="button"
                          onClick={() => { setSelectedEmployee(emp); setGuestMode(false); }}
                          className={cn(
                            "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border text-left transition-all",
                            isChosen
                              ? "bg-[#06132A] border-[#06132A] text-white shadow-md"
                              : "bg-white border-[#D9DEE7] hover:border-[#06132A] hover:bg-[#EEF2F7]/50"
                          )}
                        >
                          <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0",
                            isChosen ? "bg-white/20 text-white" : "bg-[#06132A] text-white"
                          )}>
                            {emp.initials}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={cn("text-sm font-bold truncate", isChosen ? "text-white" : "text-[#06132A]")}>{emp.name}</p>
                            <p className={cn("text-[11px] truncate", isChosen ? "text-white/70" : "text-[#06132A]/50")}>{emp.title}</p>
                          </div>
                          <span className={cn(
                            "text-[10px] font-bold px-2 py-0.5 rounded-full border flex-shrink-0",
                            isChosen
                              ? "bg-white/20 text-white border-white/30"
                              : `${colors.bg} ${colors.text} ${colors.border}`
                          )}>
                            {emp.department.split(' ')[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Guest / custom entry */}
                  <div className="border-t border-[#D9DEE7] pt-3">
                    <button
                      type="button"
                      onClick={() => { setGuestMode(v => !v); setSelectedEmployee(null); }}
                      className={cn(
                        "w-full flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg transition",
                        guestMode
                          ? "bg-[#FF4D17]/10 text-[#FF4D17] border border-[#FF4D17]/20"
                          : "text-[#06132A]/50 hover:text-[#06132A] hover:bg-[#EEF2F7]"
                      )}
                    >
                      <PenLine className="w-3.5 h-3.5" />
                      {guestMode ? "Cancel — pick from list" : "My name isn't listed — enter manually"}
                    </button>

                    {guestMode && (
                      <div className="mt-3 space-y-2">
                        <input
                          type="text"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full bg-white border border-[#D9DEE7] focus:border-[#FF4D17] text-[#06132A] rounded-lg px-3 py-2 text-sm font-medium outline-none transition placeholder:text-[#06132A]/30"
                        />
                        <select
                          value={guestDept}
                          onChange={(e) => setGuestDept(e.target.value as Department)}
                          className="w-full bg-white border border-[#D9DEE7] focus:border-[#FF4D17] text-[#06132A] rounded-lg px-3 py-2 text-sm font-semibold outline-none transition"
                        >
                          {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              )}


              <button
                type="submit"
                disabled={!canLogin || isLoading}
                className={cn(
                  "w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-medium transition-all",
                  (!canLogin || isLoading) 
                    ? "bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300" 
                    : "btn-primary shadow-lg shadow-orange-900/10 hover:shadow-orange-900/20 hover:-translate-y-0.5"
                )}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2 text-white">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Authenticating...
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-white">
                    Secure Login <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </button>

           </form>

           <div className="mt-6 text-center">
             <p className="text-[#06132A]/50 text-xs font-sans">
               Protected by Enterprise SSO Integration
             </p>
           </div>
        </div>

      </div>
    </div>
  );
}
