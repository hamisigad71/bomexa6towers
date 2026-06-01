import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { 
  Building2, 
  LayoutDashboard, 
  PieChart, 
  Wallet, 
  Users, 
  FileText, 
  Settings,
  HardHat,
  Megaphone,
  Briefcase,
  X,
  LogOut,
  ClipboardList,
  Scale
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getCurrentEmployee } from "@/lib/employees";

type NavLink = { name: string; href: string; icon: React.ComponentType<{ className?: string }> };
interface NavConfig { label: string; sublabel?: string; links: NavLink[] }

const DEPT_PATH_MAP: Record<string, string> = {
  'Receptionist':     '/staff/reception',
  'Marketing Team':   '/staff/marketing',
  'Customer Service': '/staff/service',
  'Staff Manager':    '/staff',
};

const SHARED_ROUTES = ['/staff/my-updates', '/staff/collab', '/staff/tasks'];

const getNavConfig = (path: string, employeeDept?: string): NavConfig => {
  // For shared pages, resolve sidebar from the employee's home department
  if (SHARED_ROUTES.includes(path) && employeeDept) {
    const deptPath = DEPT_PATH_MAP[employeeDept] ?? '/staff';
    return getNavConfig(deptPath, undefined);
  }

  if (path.startsWith("/admin")) {
    return {
      label: "Admin Portal",
      links: [
        { name: "Super Overview",  href: "/admin",          icon: LayoutDashboard },
        { name: "Users & Roles",   href: "/admin/users",    icon: Users           },
        { name: "Global Revenue",  href: "/admin/revenue",  icon: PieChart        },
        { name: "System Logs",     href: "/admin/logs",     icon: FileText        },
      ],
    };
  }
  if (path.startsWith("/property")) {
    return {
      label: "Property Portal",
      links: [
        { name: "Operations",       href: "/property",             icon: LayoutDashboard },
        { name: "Units & Occupancy",href: "/property/units",       icon: Building2       },
        { name: "Tenants",          href: "/property/tenants",     icon: Users           },
        { name: "Maintenance",      href: "/property/maintenance", icon: Settings        },
      ],
    };
  }
  if (path.startsWith("/legal")) {
    return {
      label: "Legal Portal",
      links: [
        { name: "Compliance HQ",    href: "/legal",             icon: LayoutDashboard },
        { name: "Legal Assets",     href: "/legal/assets",      icon: FileText        },
        { name: "Compliance Log",   href: "/legal/compliance",  icon: Scale           },
      ],
    };
  }
  if (path.startsWith("/construction")) {
    return {
      label: "Construction Portal",
      links: [
        { name: "Sites Overview",    href: "/construction",          icon: LayoutDashboard },
        { name: "Project Timelines", href: "/construction/timelines",icon: HardHat         },
        { name: "Budget Tracking",   href: "/construction/budget",   icon: Wallet          },
      ],
    };
  }
  if (path.startsWith("/marketing")) {
    return {
      label: "Marketing Portal",
      links: [
        { name: "Campaigns",      href: "/marketing",         icon: Megaphone },
        { name: "Leads CRM",      href: "/marketing/leads",   icon: Users     },
        { name: "Content Planner",href: "/marketing/planner", icon: FileText  },
      ],
    };
  }

  // ── Individual department portals — must be checked BEFORE generic /staff ──
  if (path.startsWith("/staff/reception")) {
    return {
      label: "Reception Portal",
      sublabel: "Front Desk",
      links: [
        { name: "Reception Desk",   href: "/staff/reception",          icon: LayoutDashboard },
        { name: "Visitor Log",      href: "/staff/reception/visitors", icon: Users           },
        { name: "Meeting Rooms",    href: "/staff/reception/rooms",    icon: Briefcase       },
        { name: "Parcels & Mail",   href: "/staff/reception/parcels",  icon: FileText        },
        { name: "My Work Updates",  href: "/staff/my-updates",         icon: ClipboardList   },
        { name: "Team Board",       href: "/staff/collab",             icon: Megaphone       },
      ],
    };
  }
  if (path.startsWith("/staff/marketing")) {
    return {
      label: "Marketing Portal",
      sublabel: "Internal Team",
      links: [
        { name: "Marketing HQ",     href: "/staff/marketing",          icon: LayoutDashboard },
        { name: "Campaigns",        href: "/staff/marketing/campaigns",icon: Megaphone       },
        { name: "Leads & CRM",      href: "/staff/marketing/leads",    icon: Users           },
        { name: "Content Planner",  href: "/staff/marketing/content",  icon: FileText        },
        { name: "My Work Updates",  href: "/staff/my-updates",         icon: ClipboardList   },
        { name: "Team Board",       href: "/staff/collab",             icon: Briefcase       },
      ],
    };
  }
  if (path.startsWith("/staff/service")) {
    return {
      label: "Support Portal",
      sublabel: "Customer Service",
      links: [
        { name: "Support Centre",   href: "/staff/service",            icon: LayoutDashboard },
        { name: "Ticket Queue",     href: "/staff/service/tickets",    icon: Briefcase       },
        { name: "Tenant Requests",  href: "/staff/service/tenants",    icon: Users           },
        { name: "Escalations",      href: "/staff/service/escalations",icon: FileText        },
        { name: "My Work Updates",  href: "/staff/my-updates",         icon: ClipboardList   },
        { name: "Team Board",       href: "/staff/collab",             icon: Megaphone       },
      ],
    };
  }

  // ── Shared Staff / Manager portal ──
  if (path.startsWith("/staff")) {
    return {
      label: "Staff Workspace",
      links: [
        { name: "My Workspace",  href: "/staff",       icon: LayoutDashboard },
        { name: "Tasks",         href: "/staff/tasks", icon: Briefcase       },
        { name: "Collaboration", href: "/staff/collab",icon: Users           },
      ],
    };
  }

  // Default: Investor / Client Portal
  return {
    label: "Investor Portal",
    links: [
      { name: "Dashboard",         href: "/investors",          icon: LayoutDashboard },
      { name: "My Portfolio",      href: "/investors/portfolio",icon: Building2       },
      { name: "Earnings & Wallet", href: "/investors/wallet",   icon: Wallet          },
      { name: "Reports",           href: "/investors/reports",  icon: PieChart        },
    ],
  };
};

export function Sidebar({ open, setOpen }: { open: boolean, setOpen: (v: boolean) => void }) {
  const location = useLocation();
  const navigate  = useNavigate();
  const pathname = location.pathname;
  const employee = getCurrentEmployee();
  const { label, sublabel, links } = getNavConfig(pathname, employee?.department);

  const handleLogout = () => {
    localStorage.removeItem('bomexa_current_employee');
    navigate({ to: '/auth' });
  };

  const sidebarClasses = cn(
    "fixed inset-y-0 left-0 z-50 w-64 bg-[#06132A] border-r border-[#001B4D]/50 shadow-2xl shadow-[#06132A]/20 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:flex md:flex-col",
    open ? "translate-x-0" : "-translate-x-full"
  );

  return (
    <>
      {open && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside className={sidebarClasses}>
        {/* Logo + Portal Label */}
        <div className="px-6 pt-5 pb-4 border-b border-[#0A3A8A]">
          <div className="flex items-center justify-between mb-3">
            <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
              <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center shadow-[0_0_15px_rgba(255,90,31,0.4)]">
                <span className="text-white font-bold tracking-tighter">B</span>
              </div>
              <span className="text-lg font-bold text-white tracking-widest uppercase">Bomexa</span>
            </Link>
            <button 
              className="md:hidden text-slate-400 hover:text-white"
              onClick={() => setOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          {/* Portal label pill */}
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Active Portal</span>
            <span className="text-sm font-bold text-[#FF4D17]">{label}</span>
            {sublabel && <span className="text-[11px] text-white/40">{sublabel}</span>}
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 overflow-y-auto space-y-1 scrollbar-hide">
          {links.map((link) => {
            const isExactActive = pathname === link.href || pathname === link.href + '/';
            const isActive = !isExactActive && pathname.startsWith(link.href) && link.href.length > 6;

            return (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative overflow-hidden",
                  isExactActive || isActive
                    ? "text-white bg-[#0A3A8A] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)] border border-[#FF4D17]/20"
                    : "text-white/70 hover:text-white hover:bg-[#0A3A8A]/50"
                )}
              >
                {(isExactActive || isActive) && (
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-cta shadow-[0_0_10px_rgba(255,90,31,0.8)] rounded-r-md"></div>
                )}
                <link.icon className={cn(
                  "w-5 h-5 transition-colors",
                  (isExactActive || isActive) ? "text-[#FF4D17]" : "text-white/50 group-hover:text-white/80"
                )} />
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Footer: employee identity + logout */}
        <div className="p-4 border-t border-[#0A3A8A] space-y-2">
          {employee && (
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
              <div className="w-8 h-8 rounded-full bg-[#FF4D17]/20 border border-[#FF4D17]/30 flex items-center justify-center text-xs font-bold text-[#FF4D17] flex-shrink-0">
                {employee.initials}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-white truncate">{employee.name}</p>
                <p className="text-[10px] text-white/40 truncate">{employee.department}</p>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/60 hover:text-white hover:bg-red-500/20 transition-all w-full group"
          >
            <LogOut className="w-4 h-4 group-hover:text-red-400 transition-colors" />
            Log Out
          </button>
        </div>
      </aside>
    </>
  );
}
