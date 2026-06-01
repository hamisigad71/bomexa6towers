import { Bell, Menu, Search, User } from "lucide-react";
import { Link, useLocation } from "@tanstack/react-router";
import { getCurrentEmployee } from "@/lib/employees";

export function TopNav({ onMenuClick }: { onMenuClick: () => void }) {
  const employee = getCurrentEmployee();
  const location = useLocation();
  const isStaffRoute = location.pathname.startsWith('/staff');

  // For staff routes use the logged-in employee; otherwise show generic investor
  const displayName  = isStaffRoute && employee ? employee.name  : 'Investor Portal';
  const displayRole  = isStaffRoute && employee ? employee.title : 'Premium Investor';
  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 bg-white/80 backdrop-blur-xl border-b border-[#D9DEE7] sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 -ml-2 rounded-md text-[#06132A]/70 hover:bg-[#EEF2F7] hover:text-[#06132A]"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        {/* Optional Search Bar */}
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-[#EEF2F7] border border-transparent focus-within:border-[#06132A]/20 focus-within:ring-1 focus-within:ring-[#06132A]/10 transition-all w-64">
          <Search className="w-4 h-4 text-[#06132A]/50" />
          <input 
            type="text" 
            placeholder="Search investments, users..." 
            className="bg-transparent border-none outline-none text-sm w-full text-[#06132A] placeholder:text-[#06132A]/40"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-full text-[#06132A]/70 hover:bg-[#EEF2F7] hover:text-[#06132A] transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#FF4D17] rounded-full border-2 border-white"></span>
        </button>

        <div className="h-8 w-px bg-[#D9DEE7] mx-1"></div>

        {/* User Profile Hook */}
        <Link to="/investors" className="flex items-center gap-2 pl-2">
          <div className="w-8 h-8 rounded-full bg-gradient-cta flex items-center justify-center p-[2px]">
             <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <User className="w-4 h-4 text-[#FF4D17]" />
             </div>
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-medium text-[#06132A] leading-none font-display">{displayName}</p>
            <p className="text-xs text-[#06132A]/60 mt-0.5 font-sans">{displayRole}</p>
          </div>
        </Link>
      </div>
    </header>
  );
}
