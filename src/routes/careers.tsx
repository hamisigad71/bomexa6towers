import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Briefcase, Sparkles, Heart, Rocket, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/careers")({
 component: Careers,
 head: () => ({
 meta: [
 { title: "Careers — Bomexa | Build the Future of African Real Estate" },
 { name: "description", content: "Join Bomexa. We're hiring engineers, designers, and real estate professionals to build modern African prop-tech." },
 ],
 }),
});

const roles = [
 { t: "Senior Frontend Engineer", d: "Engineering", l: "Nairobi · Hybrid", type: "Full-time" },
 { t: "Real Estate Investment Analyst", d: "Investment", l: "Nairobi", type: "Full-time" },
 { t: "Product Designer (ERP)", d: "Design", l: "Remote · EAT", type: "Full-time" },
 { t: "Construction Project Manager", d: "Operations", l: "Nairobi", type: "Full-time" },
 { t: "Customer Success Lead", d: "Growth", l: "Nairobi", type: "Full-time" },
 { t: "Backend Engineer (Node/PG)", d: "Engineering", l: "Remote · EAT", type: "Full-time" },
];

function Careers() {
 return (
 <div>
 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
 <Badge variant="outline" className="border-gold/40 text-gold mb-5">Careers</Badge>
 <h1 className="font-display text-5xl sm:text-7xl font-bold max-w-4xl leading-[0.95]">
 Build what's <span className="text-gradient-gold">next</span> for African property.
 </h1>
 <p className="mt-6 max-w-xl text-muted-foreground">
 We're a small, ambitious team of engineers, designers, and real estate operators reshaping
 how Africa invests in, builds, and lives in modern property.
 </p>
 </section>

 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
 {[
 { i: Heart, t: "People-first culture", d: "Async, autonomous, and deeply collaborative." },
 { i: Rocket, t: "Real ownership", d: "Equity in everything we build, from day one." },
 { i: Users, t: "Smart team", d: "Work alongside operators from leading PE & tech firms." },
 { i: Sparkles, t: "Modern stack", d: "Latest tools, generous budget for learning." },
 ].map((p, i) => (
 <motion.div
 key={p.t}
 initial={{ opacity: 0, y: 30 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: i * 0.07 }}
 className="rounded-2xl glass p-6"
 >
 <p.i className="h-5 w-5 text-gold" />
 <h3 className="mt-3 font-display text-lg font-bold">{p.t}</h3>
 <p className="mt-2 text-xs text-muted-foreground">{p.d}</p>
 </motion.div>
 ))}
 </div>
 </section>

 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
 <div className="flex items-end justify-between mb-8">
 <h2 className="font-display text-3xl sm:text-5xl font-bold">Open roles</h2>
 <span className="text-sm text-muted-foreground">{roles.length} open positions</span>
 </div>
 <div className="space-y-3">
 {roles.map((r, i) => (
 <motion.div
 key={r.t}
 initial={{ opacity: 0, x: -20 }}
 whileInView={{ opacity: 1, x: 0 }}
 viewport={{ once: true }}
 transition={{ delay: i * 0.05 }}
 className="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl glass p-6 hover:bg-white/5 transition"
 >
 <div className="flex items-center gap-5">
 <div className="h-12 w-12 rounded-xl bg-royal/20 flex items-center justify-center">
 <Briefcase className="h-5 w-5 text-gold" />
 </div>
 <div>
 <div className="font-display text-lg font-bold">{r.t}</div>
 <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
 <span>{r.d}</span>
 <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
 <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{r.l}</span>
 <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
 <span>{r.type}</span>
 </div>
 </div>
 </div>
 <Button asChild variant="outline" className="glass border-white/10 rounded-full">
 <Link to="/contact">Apply <ArrowRight className="ml-2 h-3.5 w-3.5" /></Link>
 </Button>
 </motion.div>
 ))}
 </div>

 <div className="mt-16 rounded-3xl glass-strong p-10 text-center grain">
 <h2 className="font-display text-3xl sm:text-4xl font-bold">Don't see your role?</h2>
 <p className="mt-3 text-muted-foreground">We're always meeting exceptional people. Send us a note.</p>
 <Button asChild className="mt-6 bg-gold text-gold-foreground hover:opacity-90 rounded-full">
 <Link to="/contact">Get in touch <ArrowRight className="ml-2 h-4 w-4" /></Link>
 </Button>
 </div>
 </section>
 </div>
 );
}
