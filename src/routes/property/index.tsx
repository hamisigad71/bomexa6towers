import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

export const Route = createFileRoute("/property/")({
 component: PropertyPortalComponent,
});

function PropertyPortalComponent() {
 return (
 <DashboardLayout>
 <div className="space-y-8">
 <div>
 <h1 className="text-3xl font-bold text-[#06132A] tracking-tight">
 Property Management
 </h1>
 <p className="text-[#06132A]/60 mt-1">
 Manage operations, units, and maintenance requests.
 </p>
 </div>
 <div className="bg-white backdrop-blur-md rounded-2xl p-8 border border-[#D9DEE7] shadow-lg text-center">
 <p className="text-[#06132A]/60">Property dashboard widgets and tables will go here.</p>
 </div>
 </div>
 </DashboardLayout>
 );
}
