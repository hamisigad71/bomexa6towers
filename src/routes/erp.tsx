import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
 ArrowRight,
 LineChart,
 Wallet,
 Cpu,
 ShieldCheck,
 Building2,
 Users,
 Bell,
 Wrench,
 FileText,
 BarChart3,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
 ResponsiveContainer,
 LineChart as RLine,
 Line,
 XAxis,
 YAxis,
 Tooltip,
 CartesianGrid,
} from "recharts";

export const Route = createFileRoute("/erp")({
 component: ERP,
 head: () => ({
 meta: [
 { title: "Bomexa ERP — The Operating System for Modern Property" },
 { name: "description", content: "Bomexa ERP unifies finance, operations, tenant management, construction tracking, and analytics into one platform for property owners and developers." },
 ],
 }),
});

const revData = [
 { m: "Jan", v: 2.4 }, { m: "Feb", v: 2.7 }, { m: "Mar", v: 3.1 },
 { m: "Apr", v: 3.4 }, { m: "May", v: 3.6 }, { m: "Jun", v: 3.9 },
 { m: "Jul", v: 4.0 }, { m: "Aug", v: 4.2 }, { m: "Sep", v: 4.4 },
];

function ERP() {
 return (
 <div>
 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
 <Badge variant="outline" className="border-royal/50 text-royal mb-5">Bomexa ERP</Badge>
 <h1 className="font-display text-5xl sm:text-7xl font-bold max-w-4xl leading-[0.95]">
 One platform. <span className="text-gradient-gold">Every property.</span>
 </h1>
 <p className="mt-6 max-w-2xl text-muted-foreground">
 Manage finance, tenants, construction, maintenance, and reporting in a single beautiful
 dashboard — designed for landlords, developers, and asset managers.
 </p>

 <div className="mt-12 rounded-3xl glass-strong border border-[#D9DEE7] p-3 sm:p-5 grain relative overflow-hidden">
 <div className="rounded-2xl bg-card/80 overflow-hidden">
 <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5">
 <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
 <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
 <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
 <span className="ml-3 text-[10px] text-muted-foreground tracking-wider uppercase">app.bomexa.co.ke</span>
 </div>
 <div className="grid lg:grid-cols-[200px_1fr] min-h-[480px]">
 <aside className="border-r border-white/5 p-4 space-y-1 hidden lg:block">
 {[
 { i: BarChart3, l: "Dashboard", a: true },
 { i: Building2, l: "Properties" },
 { i: Users, l: "Tenants" },
 { i: Wallet, l: "Finance" },
 { i: Wrench, l: "Maintenance" },
 { i: FileText, l: "Documents" },
 { i: Bell, l: "Alerts" },
 ].map((m) => (
 <div key={m.l} className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm ${m.a ? "bg-royal/30 text-foreground" : "text-muted-foreground"}`}>
 <m.i className="h-3.5 w-3.5" />{m.l}
 </div>
 ))}
 </aside>

 <div className="p-5 space-y-4">
 <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
 {[
 { l: "Portfolio value", v: "KSh 412M", c: "+12.4%" },
 { l: "Occupancy", v: "94.2%", c: "+3.1%" },
 { l: "Monthly NOI", v: "KSh 4.2M", c: "+8.6%" },
 { l: "Active tenants", v: "328", c: "+12" },
 ].map((m) => (
 <div key={m.l} className="rounded-xl bg-white/5 p-3">
 <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{m.l}</div>
 <div className="font-display text-lg font-bold mt-1">{m.v}</div>
 <div className="text-[10px] text-emerald-400 mt-0.5">{m.c}</div>
 </div>
 ))}
 </div>

 <div className="rounded-xl bg-white/5 p-4 h-64">
 <div className="flex items-center justify-between mb-3">
 <span className="text-xs text-muted-foreground">Revenue (KSh M)</span>
 <span className="text-xs text-gold">Last 9 months</span>
 </div>
 <ResponsiveContainer width="100%" height="86%">
 <RLine data={revData}>
 <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
 <XAxis dataKey="m" stroke="oklch(1 0 0 / 0.4)" fontSize={10} />
 <YAxis stroke="oklch(1 0 0 / 0.4)" fontSize={10} />
 <Tooltip contentStyle={{ background: "oklch(0.16 0.04 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
 <Line type="monotone" dataKey="v" stroke="oklch(0.80 0.16 78)" strokeWidth={2.5} dot={{ fill: "oklch(0.80 0.16 78)", r: 3 }} />
 </RLine>
 </ResponsiveContainer>
 </div>

 <div className="grid sm:grid-cols-2 gap-3">
 <div className="rounded-xl bg-white/5 p-4">
 <div className="text-xs text-muted-foreground mb-3">Construction progress</div>
 {[{ n: "Indigo Tower", p: 62 }, { n: "Horizon One", p: 38 }].map((c) => (
 <div key={c.n} className="mb-3 last:mb-0">
 <div className="flex justify-between text-xs mb-1.5"><span>{c.n}</span><span className="text-gold">{c.p}%</span></div>
 <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
 <motion.div initial={{ width: 0 }} whileInView={{ width: `${c.p}%` }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="h-full bg-gradient-to-r from-royal to-gold" />
 </div>
 </div>
 ))}
 </div>
 <div className="rounded-xl bg-white/5 p-4">
 <div className="text-xs text-muted-foreground mb-3">Recent rent collection</div>
 {[{ n: "Apt 12B · J. Mwangi", v: "KSh 65,000" }, { n: "Apt 7A · S. Auma", v: "KSh 90,000" }, { n: "Apt 3C · L. Kipchoge", v: "KSh 45,000" }].map((r, i) => (
 <div key={i} className="flex items-center justify-between py-1.5 text-xs border-b border-white/5 last:border-0">
 <span className="text-muted-foreground">{r.n}</span>
 <span className="text-emerald-400 font-medium">{r.v}</span>
 </div>
 ))}
 </div>
 </div>
 </div>
 </div>
 </div>
 </div>
 </section>

 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
 <h2 className="font-display text-4xl sm:text-5xl font-bold mb-12">Built for every workflow.</h2>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
 {[
 { i: LineChart, t: "Real-time analytics", d: "Live KPIs across your entire portfolio with anomaly detection." },
 { i: Wallet, t: "Finance automation", d: "Auto-generated invoices, M-Pesa reconciliation, IFRS-ready statements." },
 { i: Cpu, t: "Construction tracking", d: "Track milestones, BOQs, and contractor billing in real time." },
 { i: Users, t: "Tenant CRM", d: "Onboarding, lease lifecycle, and self-service tenant portal." },
 { i: ShieldCheck, t: "Compliance & audit", d: "KRA-ready reporting, role-based access, complete audit trails." },
 { i: Wrench, t: "Maintenance ops", d: "Tickets, vendor SLAs, and preventive maintenance scheduling." },
 ].map((f, i) => (
 <motion.div
 key={f.t}
 initial={{ opacity: 0, y: 30 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: i * 0.05 }}
 className="rounded-2xl glass p-6"
 >
 <f.i className="h-6 w-6 text-gold" />
 <h3 className="mt-4 font-display text-xl font-bold">{f.t}</h3>
 <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.d}</p>
 </motion.div>
 ))}
 </div>

 <div className="mt-16 rounded-3xl p-10 sm:p-14 text-center grain relative overflow-hidden border border-[#0A3A8A]/30" style={{background:'linear-gradient(135deg, #06132A 0%, #0A3A8A 100%)'}}>
 <h2 className="font-display text-3xl sm:text-5xl font-bold">Ready to upgrade your operation?</h2>
 <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">Free 30-day pilot for property owners managing 20+ units.</p>
 <Button asChild className="mt-6 bg-gold text-gold-foreground hover:opacity-90 rounded-full h-11 px-6 font-semibold">
 <Link to="/contact">Request a demo <ArrowRight className="ml-2 h-4 w-4" /></Link>
 </Button>
 </div>
 </section>
 </div>
 );
}
