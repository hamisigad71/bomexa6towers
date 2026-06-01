import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Award, Compass, Eye, Sparkles, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import skyline from "@/assets/hero-skyline.jpg";

export const Route = createFileRoute("/about")({
 component: About,
 head: () => ({
 meta: [
 { title: "About — Bomexa | Building the Future of African Real Estate" },
 { name: "description", content: "Bomexa fuses luxury real estate development, group investment and a prop-tech ERP into one platform. Meet the team building modern African property." },
 ],
 }),
});

function About() {
 return (
 <div>
 <section className="relative overflow-hidden">
 <div className="absolute inset-0 -z-10">
 <img src={skyline} alt="" className="h-full w-full object-cover opacity-30" />
 <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background" />
 </div>
 <div className="mx-auto max-w-7xl px-4 sm:px-6 py-24 sm:py-32">
 <Badge variant="outline" className="border-gold/40 text-gold mb-5">About Bomexa</Badge>
 <h1 className="font-display text-5xl sm:text-7xl font-bold leading-[0.95] max-w-4xl">
 We build <span className="text-gradient-gold">enduring places</span> — and the systems that run them.
 </h1>
 <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed">
 Bomexa is a Nairobi-based property and prop-tech company. We develop luxury residential
 assets, syndicate group investments, and operate the ERP platform that powers modern
 property management across East Africa.
 </p>
 </div>
 </section>

 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24 grid md:grid-cols-3 gap-6">
 {[
 { i: Target, t: "Mission", d: "Make institutional-grade real estate accessible, transparent, and rewarding for every African investor." },
 { i: Eye, t: "Vision", d: "To be the operating system of African property — from blueprint to balance sheet." },
 { i: Compass, t: "Values", d: "Trust. Innovation. Long-term thinking. And craftsmanship in every detail we ship." },
 ].map((c, i) => (
 <motion.div
 key={c.t}
 initial={{ opacity: 0, y: 30 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: i * 0.1 }}
 className="rounded-2xl glass p-7"
 >
 <c.i className="h-6 w-6 text-gold mb-5" />
 <h3 className="font-display text-2xl font-bold">{c.t}</h3>
 <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.d}</p>
 </motion.div>
 ))}
 </section>

 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
 <div className="mb-12">
 <Badge variant="outline" className="border-gold/40 text-gold mb-4">Leadership</Badge>
 <h2 className="font-display text-4xl sm:text-5xl font-bold">The team behind Bomexa.</h2>
 </div>
 <div className="grid sm:grid-cols-3 gap-6">
 {[
 { img: team1, n: "Kimani Otieno", r: "Co-founder & CEO" },
 { img: team2, n: "Amina Wanjiru", r: "Chief Investment Officer" },
 { img: team3, n: "Brian Kiprop", r: "Head of Engineering" },
 ].map((p, i) => (
 <motion.div
 key={p.n}
 initial={{ opacity: 0, y: 30 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: i * 0.1 }}
 className="group relative overflow-hidden rounded-2xl glass"
 >
 <img src={p.img} alt={p.n} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
 <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-background to-transparent">
 <div className="font-display text-xl font-bold">{p.n}</div>
 <div className="text-xs text-gold uppercase tracking-widest mt-1">{p.r}</div>
 </div>
 </motion.div>
 ))}
 </div>
 </section>

 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
 <div className="rounded-3xl glass-strong p-10 sm:p-14 grain relative overflow-hidden">
 <div className="absolute -top-20 -right-20 w-96 h-96 bg-gold rounded-full blur-3xl opacity-10" />
 <Award className="h-8 w-8 text-gold" />
 <h2 className="font-display text-3xl sm:text-5xl font-bold mt-5 max-w-3xl">
 Recognised for innovation in African prop-tech.
 </h2>
 <div className="mt-10 grid sm:grid-cols-4 gap-6">
 {["Africa Property Awards 2025", "Top 50 PropTech 2024", "Best ERP Platform — KePSA", "Investor's Choice 2024"].map((a) => (
 <div key={a} className="flex items-start gap-3">
 <Sparkles className="h-4 w-4 text-gold mt-1 shrink-0" />
 <span className="text-sm">{a}</span>
 </div>
 ))}
 </div>
 <Button asChild className="mt-10 bg-gold text-gold-foreground hover:opacity-90 rounded-full">
 <Link to="/contact">Work with us <ArrowRight className="ml-2 h-4 w-4" /></Link>
 </Button>
 </div>
 </section>
 </div>
 );
}
