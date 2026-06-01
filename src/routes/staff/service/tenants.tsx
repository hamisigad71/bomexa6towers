import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Users } from "lucide-react";

export const Route = createFileRoute("/staff/service/tenants")({
  component: ServiceTenantsPage,
});

const tenants = [
  { name: "Amara Juma",    unit: "4B – Indigo Towers",   type: "Residential", issue: "AC maintenance request",    status: "Pending" },
  { name: "George Wafula", unit: "12A – Sunrise Heights", type: "Residential", issue: "Rent receipt not received", status: "Pending" },
  { name: "Alice Mwende",  unit: "Office 6 – East Wing",  type: "Commercial",  issue: "Parking bay dispute",       status: "Resolved" },
  { name: "David Ochieng", unit: "2C – Indigo Towers",   type: "Residential", issue: "Water supply interruption", status: "In Progress" },
];

const statusColors: Record<string,string> = {
  Pending:      "bg-[#FF4D17]/10 text-[#FF4D17] border-[#FF4D17]/20",
  "In Progress":"bg-blue-50 text-blue-700 border-blue-200",
  Resolved:     "bg-emerald-50 text-emerald-700 border-emerald-200",
};

function ServiceTenantsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div>
          <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">Tenant Requests</h1>
          <p className="text-[#06132A]/60 mt-1">Open service requests from tenants across all properties.</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#EEF2F7]/50 text-xs uppercase tracking-wider text-[#06132A]/50">
                <th className="px-6 py-4 font-semibold">Tenant</th>
                <th className="px-6 py-4 font-semibold">Unit</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Issue</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9DEE7]">
              {tenants.map((t,i) => (
                <tr key={i} className="hover:bg-[#EEF2F7]/30 transition-colors cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#06132A] text-white text-xs font-bold flex items-center justify-center">{t.name.charAt(0)}</div>
                      <span className="text-sm font-bold text-[#06132A]">{t.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#06132A]/70">{t.unit}</td>
                  <td className="px-6 py-4"><span className="bg-[#EEF2F7] px-2.5 py-1 rounded-md text-xs font-semibold text-[#06132A]">{t.type}</span></td>
                  <td className="px-6 py-4 text-sm text-[#06132A]/70 max-w-xs truncate">{t.issue}</td>
                  <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase border ${statusColors[t.status]}`}>{t.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
