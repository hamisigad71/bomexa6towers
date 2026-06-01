import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
 ArrowLeft,
 ArrowRight,
 Bed,
 Bath,
 Maximize,
 MapPin,
 TrendingUp,
 Calendar,
 Sparkles,
 PlayCircle,
 Check,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { properties } from "@/data/properties";

export const Route = createFileRoute("/projects/$slug")({
 component: PropertyDetail,
 loader: ({ params }) => {
 const p = properties.find((x) => x.slug === params.slug);
 if (!p) throw notFound();
 return p;
 },
 notFoundComponent: () => (
 <div className="mx-auto max-w-2xl px-6 py-32 text-center">
 <h1 className="font-display text-4xl font-bold">Property not found</h1>
 <Button asChild className="mt-6"><Link to="/projects">Back to projects</Link></Button>
 </div>
 ),
 errorComponent: ({ error }) => (
 <div className="mx-auto max-w-2xl px-6 py-32 text-center">
 <h1 className="font-display text-3xl font-bold">{error.message}</h1>
 <Button asChild className="mt-6"><Link to="/projects">Back to projects</Link></Button>
 </div>
 ),
 head: ({ loaderData }) => ({
 meta: loaderData ? [
 { title: `${loaderData.name} — Bomexa` },
 { name: "description", content: `${loaderData.name} in ${loaderData.location} — from ${loaderData.price}, projected ROI ${loaderData.roi}.` },
 { property: "og:image", content: loaderData.image },
 ] : [],
 }),
});

function PropertyDetail() {
 const p = Route.useLoaderData();
 const gallery = properties.filter((x) => x.slug !== p.slug).slice(0, 3);

 return (
 <div className="bg-[#fcfdfe]">
 <section className="relative h-[85svh] flex flex-col justify-end overflow-hidden pb-12">
 <div className="absolute inset-0">
 <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
 <div className="absolute inset-0 bg-gradient-to-t from-[#fcfdfe] via-transparent to-transparent" />
 <div className="absolute inset-0 bg-black/10" />
 </div>
 <div className="mx-auto max-w-7xl px-4 sm:px-6 w-full relative z-10">
 <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-[#062B66]/60 hover:text-[#062B66] mb-8 w-fit bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/50 transition-all duration-300">
 <ArrowLeft className="h-4 w-4" /> All projects
 </Link>
 <div className="flex items-center gap-2 mb-4">
 <Badge className="bg-[#FF5A1F] text-white border-0 hover:bg-[#E04A10] px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">{p.status}</Badge>
 <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#062B66]/60 flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-[#FF5A1F]" />{p.location}</span>
 </div>
 <motion.h1
 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
 className="font-display text-6xl sm:text-7xl lg:text-[7rem] font-bold max-w-4xl leading-[0.9] text-[#062B66] tracking-tight"
 >
 {p.name}
 </motion.h1>
 <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
 {[
 { i: Maximize, l: "Type", v: p.type },
 { i: Bed, l: "Bedrooms", v: p.beds },
 { i: TrendingUp, l: "Projected ROI", v: p.roi },
 { i: Calendar, l: "Handover", v: "Q3 2026" },
 ].map((s) => (
 <div key={s.l} className="rounded-2xl bg-white/40 backdrop-blur-xl border border-white/60 p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
 <s.i className="h-5 w-5 text-[#FF5A1F] mb-3" />
 <div className="text-[10px] font-bold uppercase tracking-widest text-[#062B66]/50 leading-none">{s.l}</div>
 <div className="font-display text-xl font-bold mt-1.5 text-[#062B66]">{s.v}</div>
 </div>
 ))}
 </div>
 </div>
 </section>

 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20 grid lg:grid-cols-3 gap-10">
 <div className="lg:col-span-2 space-y-12">
 <div>
 <h2 className="font-display text-3xl sm:text-4xl font-bold">A new standard of urban living.</h2>
 <p className="mt-5 text-muted-foreground leading-relaxed">
 {p.name} sits at the intersection of modern architecture and timeless craftsmanship.
 Floor-to-ceiling glass, premium fittings, and a tech-enabled smart home stack place
 this development at the forefront of {p.location}'s skyline.
 </p>
 </div>

 <div>
 <h3 className="font-display text-2xl font-bold mb-5">Features</h3>
 <div className="grid sm:grid-cols-2 gap-3">
 {["Smart home automation", "24/7 concierge", "Rooftop infinity pool", "EV charging stations", "Co-working lounge", "Backup power & water", "Private gym & spa", "Children's play deck"].map((f) => (
 <div key={f} className="flex items-center gap-3 rounded-xl glass px-4 py-3">
 <Check className="h-4 w-4 text-[#FF5A1F]" />
 <span className="text-sm">{f}</span>
 </div>
 ))}
 </div>
 </div>

 <div>
 <h3 className="font-display text-2xl font-bold mb-5">Gallery</h3>
 <div className="grid grid-cols-3 gap-3">
 {gallery.map((g) => (
 <div key={g.slug} className="aspect-square overflow-hidden rounded-xl group">
 <img src={g.image} alt={g.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
 </div>
 ))}
 </div>
 </div>

 <div className="relative aspect-video rounded-2xl glass overflow-hidden flex items-center justify-center group cursor-pointer">
 <img src={p.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
 <div className="absolute inset-0 bg-background/40" />
 <div className="relative flex flex-col items-center gap-2">
 <PlayCircle className="h-16 w-16 text-[#FF5A1F] transition-transform group-hover:scale-110" />
 <span className="text-sm uppercase tracking-widest">Virtual Tour</span>
 </div>
 </div>
 </div>

 <aside className="lg:sticky lg:top-28 h-fit space-y-4">
 <div className="rounded-2xl glass-strong p-6">
 <div className="text-xs text-muted-foreground uppercase tracking-widest">Starting from</div>
 <div className="font-display text-4xl font-bold mt-1">{p.price}</div>
 <div className="mt-1 text-sm text-[#FF5A1F] font-semibold">{p.roi} projected ROI</div>

 <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs">
 <div className="rounded-lg bg-white/5 p-3">
 <Bed className="h-4 w-4 mx-auto text-[#FF5A1F]" />
 <div className="mt-1.5">{p.beds} Bed</div>
 </div>
 <div className="rounded-lg bg-white/5 p-3">
 <Bath className="h-4 w-4 mx-auto text-[#FF5A1F]" />
 <div className="mt-1.5">2 Bath</div>
 </div>
 <div className="rounded-lg bg-white/5 p-3">
 <Maximize className="h-4 w-4 mx-auto text-[#FF5A1F]" />
 <div className="mt-1.5">120 m²</div>
 </div>
 </div>

 <Button asChild className="w-full mt-6 bg-[#FF5A1F] text-white hover:opacity-90 rounded-full h-11 font-semibold border-0 shadow-lg shadow-[#FF5A1F]/20">
 <Link to="/contact">Schedule site visit <ArrowRight className="ml-2 h-4 w-4" /></Link>
 </Button>
 <Button asChild variant="outline" className="w-full mt-2 glass border-white/20 rounded-full h-11">
 <Link to="/investment">Invest as a group</Link>
 </Button>
 </div>

 <div className="rounded-2xl glass p-5">
 <Sparkles className="h-4 w-4 text-[#FF5A1F] mb-2" />
 <div className="text-xs uppercase tracking-widest text-[#FF5A1F]">AI Recommendation</div>
 <p className="mt-2 text-sm">High demand in {p.location}. Units typically sell out within 8 weeks of pre-launch.</p>
 </div>
 </aside>
 </section>
 </div>
 );
}
