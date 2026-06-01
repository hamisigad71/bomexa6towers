import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Package, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/staff/reception/parcels")({
  component: ReceptionParcelsPage,
});

const parcels = [
  { id: "PKG-2201", recipient: "James Kamau",   from: "Nairobi Lands Office", type: "Documents",  status: "Awaiting Pickup", arrived: "Today 9:15 AM"  },
  { id: "PKG-2200", recipient: "Amanda Rop",    from: "DHL Kenya",            type: "Package",    status: "Collected",       arrived: "Today 8:00 AM"  },
  { id: "PKG-2199", recipient: "Finance Dept.", from: "KRA Nairobi",          type: "Documents",  status: "Awaiting Pickup", arrived: "Yesterday"      },
  { id: "PKG-2198", recipient: "CEO Office",    from: "Legal Associates",     type: "Confidential",status:"Collected",       arrived: "2 days ago"     },
];

function ReceptionParcelsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div>
          <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">Parcels & Mail</h1>
          <p className="text-[#06132A]/60 mt-1">All incoming deliveries and mail awaiting collection.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-brand rounded-2xl p-5 shadow-xl relative overflow-hidden">
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-[#FF4D17] opacity-10 blur-2xl rounded-full" />
            <p className="text-xs uppercase tracking-widest text-white/50 font-semibold mb-1">Awaiting Pickup</p>
            <h3 className="text-4xl font-bold text-white font-display">2</h3>
          </div>
          <div className="bg-white rounded-2xl border border-[#D9DEE7] p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 mb-3" />
            <div>
              <p className="text-xs uppercase tracking-widest text-[#06132A]/50 font-semibold mb-1">Collected Today</p>
              <h3 className="text-4xl font-bold text-[#06132A] font-display">2</h3>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#D9DEE7] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#D9DEE7]">
            <h3 className="text-lg font-bold text-[#06132A] font-display">Parcel Log</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#EEF2F7]/50 text-xs uppercase tracking-wider text-[#06132A]/50">
                  <th className="px-6 py-4 font-semibold">Parcel ID</th>
                  <th className="px-6 py-4 font-semibold">Recipient</th>
                  <th className="px-6 py-4 font-semibold">From</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Arrived</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9DEE7]">
                {parcels.map((p, i) => (
                  <tr key={i} className="hover:bg-[#EEF2F7]/30 transition-colors">
                    <td className="px-6 py-4 text-xs font-mono font-bold text-[#06132A]/50">{p.id}</td>
                    <td className="px-6 py-4 text-sm font-bold text-[#06132A]">{p.recipient}</td>
                    <td className="px-6 py-4 text-sm text-[#06132A]/70">{p.from}</td>
                    <td className="px-6 py-4"><span className="bg-[#EEF2F7] px-2.5 py-1 rounded-md text-xs font-semibold text-[#06132A]">{p.type}</span></td>
                    <td className="px-6 py-4 text-xs text-[#06132A]/50">{p.arrived}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase border ${p.status === 'Collected' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-[#FF4D17]/10 text-[#FF4D17] border-[#FF4D17]/20'}`}>{p.status}</span>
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
