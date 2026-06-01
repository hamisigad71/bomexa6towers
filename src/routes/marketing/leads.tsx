import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

export const Route = createFileRoute("/marketing/leads")({
 component: LeadsMarketingComponent,
});

function LeadsMarketingComponent() {
 return (
 <DashboardLayout>
 <div className="space-y-8">
 <div>
 <h1 className="text-3xl font-bold text-[#06132A] tracking-tight">
 Lead Management
 </h1>
 <p className="text-[#06132A]/60 mt-1">
 Tracking inquiries and conversion rates.
 </p>
 </div>
 <div className="bg-white backdrop-blur-md rounded-2xl p-8 border border-[#D9DEE7] shadow-lg flex items-center justify-center min-h-[400px]">
 <p className="text-[#06132A]/60 font-medium">Interactive components for Lead Management will render here.</p>
 </div>
 </div>
 </DashboardLayout>
 );
}
