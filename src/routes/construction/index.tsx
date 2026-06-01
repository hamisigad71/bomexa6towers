import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

export const Route = createFileRoute("/construction/")({
 component: ConstructionPortalComponent,
});

function ConstructionPortalComponent() {
 return (
 <DashboardLayout>
 <div className="space-y-8">
 <div>
 <h1 className="text-3xl font-bold text-[#06132A] tracking-tight">
 Construction & Tracking
 </h1>
 <p className="text-[#06132A]/60 mt-1">
 Track site progress, material costs, and project timelines.
 </p>
 </div>
 <div className="bg-white backdrop-blur-md rounded-2xl p-8 border border-[#D9DEE7] shadow-lg text-center">
 <p className="text-[#06132A]/60">Construction timeline charts will go here.</p>
 </div>
 </div>
 </DashboardLayout>
 );
}
