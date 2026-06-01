import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { CheckCircle2, Clock, Plus } from "lucide-react";

export const Route = createFileRoute("/staff/reception/rooms")({
  component: ReceptionRoomsPage,
});

const rooms = [
  { name: "Boardroom A",      floor: "12F", capacity: 20, status: "Available", next: "2:00 PM – James K." },
  { name: "Conference Room 1",floor: "10F", capacity: 10, status: "In Use",     next: "Free from 3:30 PM" },
  { name: "Meeting Room 2",   floor: "10F", capacity: 6,  status: "Available", next: "4:00 PM – Amanda R." },
  { name: "Executive Suite",  floor: "14F", capacity: 8,  status: "Reserved",  next: "3:00 PM – CEO Office" },
];

function ReceptionRoomsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#06132A] font-display tracking-tight">Meeting Rooms</h1>
            <p className="text-[#06132A]/60 mt-1">Room availability and upcoming reservations.</p>
          </div>
          <button className="flex items-center gap-2 bg-[#FF4D17] hover:bg-[#E04A10] text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md transition">
            <Plus className="w-4 h-4" /> Book Room
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {rooms.map((room, i) => (
            <div key={i} className={`bg-white rounded-2xl border p-6 shadow-sm hover:shadow-md transition ${room.status === 'In Use' ? 'border-[#FF4D17]/30 ring-1 ring-[#FF4D17]/10' : 'border-[#D9DEE7]'}`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-[#06132A] text-lg font-display">{room.name}</h3>
                  <p className="text-xs text-[#06132A]/50 mt-0.5">Floor {room.floor} · Capacity: {room.capacity} pax</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase border ${room.status === 'Available' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : room.status === 'In Use' ? 'bg-[#FF4D17]/10 text-[#FF4D17] border-[#FF4D17]/20' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                  {room.status}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#06132A]/60 bg-[#EEF2F7]/50 rounded-xl px-4 py-3 border border-[#D9DEE7]/50">
                <Clock className="w-4 h-4 text-[#06132A]/30 flex-shrink-0" />
                <span>{room.next}</span>
              </div>
              {room.status === 'Available' && (
                <button className="mt-4 w-full py-2 rounded-xl text-sm font-semibold bg-[#EEF2F7] text-[#06132A] hover:bg-[#D9DEE7] transition">
                  Book This Room
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
