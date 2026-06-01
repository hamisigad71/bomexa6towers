import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

export const Route = createFileRoute("/investors/properties")({
 component: PropertiesPortalComponent,
});

function PropertiesPortalComponent() {
 return (
 <DashboardLayout>
 <div className="space-y-8">
 <div>
 <h1 className="text-3xl font-bold text-[#06132A] tracking-tight">
 Owned Properties
 </h1>
 <p className="text-[#06132A]/60 mt-1">
 Property status, lease documents, and maintenance tracking.
 </p>
 </div>
 <div className="bg-white backdrop-blur-md rounded-2xl p-8 border border-[#D9DEE7] shadow-lg flex items-center justify-center min-h-[400px]">
 <p className="text-[#06132A]/60 font-medium">Interactive components for Owned Properties will render here.</p>
 </div>
 </div>
 </DashboardLayout>
 );
}
