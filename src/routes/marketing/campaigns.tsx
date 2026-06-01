import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

export const Route = createFileRoute("/marketing/campaigns")({
 component: CampaignsMarketingComponent,
});

function CampaignsMarketingComponent() {
 return (
 <DashboardLayout>
 <div className="space-y-8">
 <div>
 <h1 className="text-3xl font-bold text-[#06132A] tracking-tight">
 Campaign Automation
 </h1>
 <p className="text-[#06132A]/60 mt-1">
 Email, SMS, and WhatsApp marketing campaigns.
 </p>
 </div>
 <div className="bg-white backdrop-blur-md rounded-2xl p-8 border border-[#D9DEE7] shadow-lg flex items-center justify-center min-h-[400px]">
 <p className="text-[#06132A]/60 font-medium">Interactive components for Campaign Automation will render here.</p>
 </div>
 </div>
 </DashboardLayout>
 );
}
