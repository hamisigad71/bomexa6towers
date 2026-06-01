import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, MessageCircle, Calendar, ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/contact")({
 component: Contact,
 head: () => ({
 meta: [
 { title: "Contact — Bomexa | Book a Property Consultation" },
 { name: "description", content: "Talk to a Bomexa property advisor. Book a free consultation, schedule a site visit, or request an investment briefing." },
 ],
 }),
});

function Contact() {
 const [sent, setSent] = useState(false);
 return (
 <div>
 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
 <Badge variant="outline" className="border-gold/40 text-gold mb-5">Get in touch</Badge>
 <h1 className="font-display text-5xl sm:text-7xl font-bold leading-[0.95]">
 Let's <span className="text-gradient-gold">build something.</span>
 </h1>
 <p className="mt-6 max-w-xl text-muted-foreground">
 Whether you're investing, buying, or partnering — our team replies within 24 hours.
 </p>

 <div className="mt-14 grid lg:grid-cols-5 gap-6">
 <div className="lg:col-span-3 rounded-3xl glass-strong p-6 sm:p-10">
 {sent ? (
 <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-20 text-center">
 <div className="mx-auto h-16 w-16 rounded-full bg-gold flex items-center justify-center">
 <Check className="h-8 w-8 text-gold-foreground" />
 </div>
 <h3 className="mt-5 font-display text-3xl font-bold">Message received.</h3>
 <p className="mt-2 text-muted-foreground">A Bomexa advisor will reach out within 24 hours.</p>
 </motion.div>
 ) : (
 <form
 onSubmit={(e) => { e.preventDefault(); setSent(true); }}
 className="space-y-5"
 >
 <h2 className="font-display text-2xl font-bold">Book your consultation</h2>
 <div className="grid sm:grid-cols-2 gap-4">
 <Field label="Full name"><Input required className="glass border-white/10 bg-transparent h-11" /></Field>
 <Field label="Email"><Input required type="email" className="glass border-white/10 bg-transparent h-11" /></Field>
 </div>
 <div className="grid sm:grid-cols-2 gap-4">
 <Field label="Phone"><Input className="glass border-white/10 bg-transparent h-11" /></Field>
 <Field label="Interested in">
 <select className="w-full glass border border-white/10 bg-transparent rounded-md h-11 px-3 text-sm">
 <option className="bg-card">Property purchase</option>
 <option className="bg-card">Group investment</option>
 <option className="bg-card">ERP platform</option>
 <option className="bg-card">Partnership</option>
 </select>
 </Field>
 </div>
 <Field label="Message"><Textarea rows={5} className="glass border-white/10 bg-transparent" /></Field>
 <Button className="bg-gold text-gold-foreground hover:opacity-90 rounded-full h-11 px-6 font-semibold w-full sm:w-auto">
 Send message <ArrowRight className="ml-2 h-4 w-4" />
 </Button>
 </form>
 )}
 </div>

 <div className="lg:col-span-2 space-y-4">
 {[
 { i: MapPin, t: "Visit us", v: "Mirage Tower, 8th Floor, Westlands, Nairobi" },
 { i: Phone, t: "Call us", v: "+254 700 000 000" },
 { i: Mail, t: "Email", v: "invest@bomexa.co.ke" },
 { i: () => (
    <img 
      src="https://upload.wikimedia.org/wikipedia/commons/5/5e/WhatsApp_icon.png" 
      alt="WhatsApp" 
      className="h-5 w-5 object-contain" 
    />
  ), t: "WhatsApp", v: "+254 716 277 113" },
 { i: Calendar, t: "Office hours", v: "Mon — Sat · 8:30am — 6pm EAT" },
 ].map((c) => (
 <div key={c.t} className="rounded-2xl glass p-5 flex gap-4">
 <div className="h-10 w-10 shrink-0 rounded-lg bg-royal/20 flex items-center justify-center">
 <c.i className="h-5 w-5 text-gold" />
 </div>
 <div>
 <div className="text-xs uppercase tracking-widest text-gold">{c.t}</div>
 <div className="text-sm mt-1">{c.v}</div>
 </div>
 </div>
 ))}

 <div className="rounded-2xl overflow-hidden h-64 glass">
 <iframe
 title="Bomexa office"
 src="https://www.openstreetmap.org/export/embed.html?bbox=36.795,-1.275,36.825,-1.255&layer=mapnik"
 className="w-full h-full grayscale-[40%] opacity-90"
 loading="lazy"
 />
 </div>
 </div>
 </div>
 </section>
 </div>
 );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
 return (
 <div>
 <Label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">{label}</Label>
 {children}
 </div>
 );
}
