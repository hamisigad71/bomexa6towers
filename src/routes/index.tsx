import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
 ArrowRight,
 ArrowUpRight,
 TrendingUp,
 Building2,
 BedDouble,
 Users,
 ShieldCheck,
 Sparkles, Briefcase,
 PlayCircle,
 ChevronDown,
 LineChart,
 Cpu,
 Wallet,
 Star,
 Quote,
 Search,
 MapPin,
 CheckCircle2,
 XCircle,
 Mail,
 Youtube,
 ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Counter } from "@/components/site/Counter";
import { properties } from "@/data/properties";
import hero from "@/assets/hero-skyline.jpg";
import prop1 from "@/assets/property-1.jpg";
import prop3 from "@/assets/property-3.jpg";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import prop4 from "@/assets/bomexa14.png";
export const Route = createFileRoute("/")({ component: Home });

function Home() {
 return (
 <div className="overflow-hidden">
 <Hero />
 <Marquee />
 <PressStrip />
 <Stats />
 <MarketingSpotlight />
 <ChairmanMessage />
 <FeaturedProjects />
 <MapView />
 <WhyBomexa />
 <InvestmentPlans />
 <ROICalculator />
 <InvestmentBand />
 <ERPTeaser />
 <VideoTour />
 <Testimonials />
 <NewsletterCTA />
 <CTA />
 </div>
 );
}


/* ---------------- HERO ---------------- */
function Hero() {
 const ref = useRef<HTMLDivElement>(null);
 const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
 const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
 const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
 const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

 return (
 <section ref={ref} className="relative min-h-[70vh] flex items-center overflow-hidden">
 <motion.div style={{ scale, y }} className="absolute inset-0 -z-10">
 <img src={hero} alt="Nairobi luxury skyline" className="h-full w-full object-cover" />
 {/* Dark navy overlays so the image reads well in light mode */}
 <div className="absolute inset-0 bg-gradient-to-b from-[#06132A]/60 via-[#06132A]/30 to-[#06132A]/80" />
 <div className="absolute inset-0 bg-gradient-to-r from-[#06132A]/70 via-transparent to-transparent" />
 </motion.div>

 <motion.div style={{ opacity }} className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-24 pb-12 w-full">
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.8 }}
 className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs"
 >
 <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D17] animate-pulse" />
 <span className="uppercase tracking-[0.2em] text-white/80">Now Selling · Q3 2026</span>
 </motion.div>

 <h1 className="mt-4 max-w-4xl font-display text-3xl sm:text-5xl lg:text-[4.5rem] font-extrabold leading-[1.05] tracking-tight text-white">
 <Reveal delay={0.1}>Invest in</Reveal>{" "}
 <Reveal delay={0.25}>
 <span className="text-gradient-gold">the future</span>
 </Reveal>
 <br />
 <Reveal delay={0.4}>of living.</Reveal>
 </h1>

 <motion.p
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ delay: 0.7, duration: 0.8 }}
 className="mt-4 max-w-xl text-sm sm:text-base text-white/70 leading-relaxed"
 >
 Premium real estate, group investment, and a prop-tech ERP — engineered for the next
 generation of African investors. Build wealth from a single platform.
 </motion.p>

 <motion.div
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ delay: 0.85, duration: 0.8 }}
 className="mt-6 flex flex-wrap gap-3"
 >
 <Button asChild size="lg" className="bg-[#FF4D17] hover:bg-[#E04A10] text-white border-0 font-semibold rounded-full px-7 h-12 shadow-lg">
 <Link to="/projects">
 Explore Projects <ArrowRight className="ml-2 h-4 w-4" />
 </Link>
 </Button>
 <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white rounded-full px-7 h-12 backdrop-blur-md">
 <Link to="/investment">
 <PlayCircle className="mr-2 h-4 w-4" /> Watch the Story
 </Link>
 </Button>
 </motion.div>

 {/* Search Bar */}
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ delay: 1.0, duration: 0.7 }}
 className="mt-8 max-w-2xl"
 >
 <div className="flex items-center bg-white rounded-2xl overflow-hidden border border-[#D9DEE7] shadow-xl">
 <div className="flex items-center gap-2 px-4 py-3.5 border-r border-[#D9DEE7] shrink-0">
 <MapPin className="h-4 w-4 text-[#FF4D17]" />
 <select className="bg-transparent text-sm text-[#06132A] font-medium outline-none cursor-pointer">
 <option>Nairobi</option>
 <option>Kiambu</option>
 <option>Mombasa</option>
 <option>Kisumu</option>
 </select>
 </div>
 <div className="flex items-center gap-2 px-4 py-3.5 border-r border-[#D9DEE7] shrink-0">
 <Building2 className="h-4 w-4 text-[#06132A]/50" />
 <select className="bg-transparent text-sm text-[#06132A] font-medium outline-none cursor-pointer">
 <option>All Types</option>
 <option>Apartment</option>
 <option>Villa</option>
 <option>Penthouse</option>
 <option>Townhouse</option>
 </select>
 </div>
 <input
 type="text"
 placeholder="Search projects, locations…"
 className="flex-1 px-4 py-3.5 text-sm text-[#06132A] outline-none placeholder:text-[#94A3B8] bg-transparent"
 />
 <Link
 to="/projects"
 className="m-1.5 flex items-center gap-2 rounded-xl bg-[#FF4D17] hover:bg-[#E04A10] transition px-5 py-2.5 text-sm font-semibold text-white shrink-0"
 >
 <Search className="h-4 w-4" /> Search
 </Link>
 </div>
 </motion.div>

	 {/* Floating stat cards — premium glassmorphism */}
	 <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl">
	 {[
	 { k: "Avg ROI", v: "12.8%", icon: TrendingUp },
	 { k: "Investors", v: "1,400+", icon: Users },
	 { k: "Units", v: "850+", icon: Building2 },
	 { k: "Projects", v: "24", icon: Briefcase },
	 ].map((s, i) => (
	 <motion.div
	 key={s.k}
	 initial={{ opacity: 0, y: 30 }}
	 animate={{ opacity: 1, y: 0 }}
	 transition={{ delay: 1 + i * 0.08, duration: 0.6 }}
	 whileHover={{ y: -5, transition: { duration: 0.2 } }}
	 className="group relative bg-white/10 backdrop-blur-xl rounded-[1.5rem] p-5 border border-white/20 shadow-2xl hover:bg-white/20 transition-all duration-300"
	 >
	 {/* Icon Container */}
	 <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4 ring-1 ring-white/30 group-hover:bg-[#FF4D17] transition-colors duration-300">
	 <s.icon className="h-5 w-5 text-white group-hover:text-white transition-colors" />
	 </div>
	 
	 <div className="text-3xl font-display font-bold text-white tracking-tight leading-none">{s.v}</div>
	 <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/50 mt-2.5">{s.k}</div>
	 
	 {/* Bottom accent line */}
	 <div className="absolute bottom-4 left-5 right-5 h-[1px] bg-gradient-to-r from-[#FF4D17]/0 via-[#FF4D17]/40 to-[#FF4D17]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
	 </motion.div>
	 ))}
	 </div>
 </motion.div>

 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 transition={{ delay: 1.6, duration: 1 }}
 className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs text-white/60"
 >
 <span className="uppercase tracking-[0.2em]">Scroll</span>
 <ChevronDown className="h-4 w-4 animate-bounce" />
 </motion.div>
 </section>
 );
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
 return (
 <span className="inline-block overflow-hidden align-bottom">
 <motion.span
 initial={{ y: "100%" }}
 animate={{ y: 0 }}
 transition={{ delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
 className="inline-block"
 >
 {children}
 </motion.span>
 </span>
 );
}

/* ---------------- MARQUEE ---------------- */
function Marquee() {
 const items = ["Westlands", "Karen", "Kilimani", "Upper Hill", "Lavington", "Kileleshwa", "Runda", "Diaspora Investment", "Parklands", "Loresho"];
 const row = [...items, ...items, ...items];
 return (
  <section className="relative overflow-hidden bg-[#06132A] py-5 border-y border-[#0A3A8A]">
    {/* Edge fade masks */}
    <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[#06132A] to-transparent" />
    <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#06132A] to-transparent" />

    <div className="flex marquee whitespace-nowrap gap-10">
      {row.map((t, i) => (
        <span key={i} className="inline-flex items-center gap-10 font-display font-bold text-xl tracking-wide text-white/80 hover:text-white transition-colors cursor-default select-none">
          {t}
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="flex-shrink-0 text-[#FF4D17]">
            <path d="M5 0L10 5L5 10L0 5Z" fill="currentColor"/>
          </svg>
        </span>
      ))}
    </div>
  </section>
 );
}


/* ---------------- STATS ---------------- */
function Stats() {
 const items = [
 { k: "Total assets under management", v: 12.4, prefix: "KSh ", suffix: "B", decimals: 1 },
 { k: "Average rental yield", v: 11.6, suffix: "%", decimals: 1 },
 { k: "Group investors served", v: 1400, suffix: "+" },
 { k: "Properties delivered", v: 24 },
 ];
 return (
  <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-24">
  <div className="grid grid-cols-4 gap-2 sm:gap-8">
 {items.map((s, i) => (
 <motion.div
 key={s.k}
 initial={{ opacity: 0, y: 30 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true, margin: "-80px" }}
 transition={{ delay: i * 0.1, duration: 0.6 }}
  className="border-l-2 sm:border-l-4 border-[#FF4D17] pl-2 sm:pl-5 overflow-hidden"
 >
  <div className="font-display text-lg sm:text-4xl md:text-5xl font-bold text-[#06132A] truncate">
 <Counter to={s.v} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
 </div>
  <p className="mt-1 text-[8px] sm:text-xs md:text-sm text-[#4B5563] leading-tight uppercase font-bold tracking-tighter whitespace-nowrap overflow-hidden text-ellipsis">
    {s.k.split(' ').pop()}
  </p>
 </motion.div>
 ))}
 </div>
 </section>
 );
}

/* ---------------- MARKETING SPOTLIGHT ---------------- */
function MarketingSpotlight() {
 return (
 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
 {/* Section eyebrow */}
 <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
 <div>
 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF4D17] mb-2">Spotlight · Ruiru</p>
 <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#06132A] leading-tight">
 Designed to last{" "}
 <span className="text-[#FF4D17]">
 Beyond Trends.
 </span>
 </h2>
 </div>
 <p className="text-sm text-[#4B5563] max-w-md">
 Smart investments. Timeless living. Secure your future with Bomexa — premium apartments engineered to appreciate.
 </p>
 </div>

 {/* Card: image left, details right */}
 <div className="rounded-3xl overflow-hidden border border-[#D9DEE7] bg-white flex flex-col lg:flex-row">
 {/* Image panel */}
 <div className="relative lg:w-1/2 min-h-[380px] overflow-hidden">
 <img
 src={prop3}
 alt="Bomexa Ruiru Apartments"
 className="absolute inset-0 h-full w-full object-cover"
 />
 <div className="absolute inset-0 bg-gradient-to-r from-[#001B4D]/60 via-transparent to-transparent" />
 {/* Overlay badge */}
 <div className="absolute top-5 left-5 bg-[#FF4D17] text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
 Now Selling
 </div>
 {/* Price pill */}
 <div className="absolute bottom-5 left-5 bg-white rounded-2xl px-5 py-3 border border-[#D9DEE7]">
 <p className="text-[10px] uppercase tracking-widest text-[#4B5563]">Prices From</p>
 <p className="font-display text-2xl font-bold text-[#06132A]">KSh 3.9M</p>
 </div>
 </div>

 {/* Details panel */}
 <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-between">
 <div>
 <div className="flex items-center gap-2 mb-6">
 <span className="inline-block h-1 w-8 rounded-full bg-[#FF4D17]" />
 <span className="text-xs font-semibold uppercase tracking-widest text-[#4B5563]">Investing · Living · Returns</span>
 </div>

 {/* Feature grid */}
 <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
 {[
 { icon: "🏢", title: "Premium Apartments", sub: "Studio, 1 & 2 Bedroom" },
 { icon: "📍", title: "Prime Location", sub: "Behind Zetech University, Ruiru" },
 { icon: "📈", title: "High Returns", sub: "Smart Investment for the Future" },
 ].map((f) => (
 <div key={f.title} className="rounded-2xl bg-[#F7F8FA] border border-[#D9DEE7] p-4">
 <div className="text-2xl mb-2">{f.icon}</div>
 <p className="font-semibold text-sm text-[#06132A]">{f.title}</p>
 <p className="text-xs text-[#4B5563] mt-0.5 leading-snug">{f.sub}</p>
 </div>
 ))}
 </div>

 {/* Amenities strip */}
 <div className="flex flex-wrap gap-2 mb-8">
 {["24/7 Security", "Ample Parking", "High Speed Lifts", "Rooftop Lounge"].map((a) => (
 <span key={a} className="text-xs bg-[#EEF2F7] text-[#06132A] border border-[#D9DEE7] rounded-full px-3 py-1 font-medium">
 {a}
 </span>
 ))}
 </div>
 </div>

 {/* CTA */}
 <div className="flex flex-col sm:flex-row gap-3">
 <a
 href="tel:+254716277113"
 className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[#FF4D17] hover:bg-[#E04A10] text-white font-semibold text-sm py-3 px-6 transition-colors"
 >
 Book a Site Visit →
 </a>
 <a
  href="https://wa.me/254716277113"
  target="_blank"
  rel="noopener noreferrer"
  className="flex-1 flex items-center justify-center gap-2 rounded-full border-2 border-[#25D366] text-[#06132A] hover:bg-[#25D366]/10 font-semibold text-sm py-3 px-6 transition-colors"
  >
  <img 
    src="https://upload.wikimedia.org/wikipedia/commons/5/5e/WhatsApp_icon.png" 
    alt="WhatsApp" 
    className="h-5 w-5 object-contain" 
  />
  WhatsApp · 0716 277 113
  </a>
 </div>
 </div>
 </div>
 </section>
 );
}

/* ---------------- FEATURED PROJECTS ---------------- */
function FeaturedProjects() {
 const featured = properties.slice(0, 4);
 return (
 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
 <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
 <div>
 <Badge variant="outline" className="border-[#FF4D17]/40 text-[#FF4D17] mb-4">Investment Units</Badge>
 <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight whitespace-nowrap">
 Studio, 1 & 2 Bedroom <span className="text-gradient-royal">Apartment Investments.</span>
 </h2>
 </div>
 <Button asChild variant="ghost" className="group">
 <Link to="/projects">
 View all projects
 <ArrowUpRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
 </Link>
 </Button>
 </div>

 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
 {featured.map((p, i) => (
 <motion.div
 key={p.slug}
 initial={{ opacity: 0, y: 40 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true, margin: "-80px" }}
 transition={{ delay: i * 0.1, duration: 0.6 }}
 >
 <PropertyCard p={p} />
 </motion.div>
 ))}
 </div>
 </section>
 );
}

export function PropertyCard({ p }: { p: typeof properties[number] }) {
 return (
 <Link
 to="/projects/$slug"
 params={{ slug: p.slug }}
 className="group relative block overflow-hidden rounded-2xl bg-white border border-[#D9DEE7] hover:border-[#FF4D17]/50 transition-all duration-500"
 >
 <div className="relative aspect-[3/4] overflow-hidden">
 <img
 src={p.image}
 alt={p.name}
 loading="lazy"
 className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
 />
 {/* Dark navy gradient so text is always legible */}
 <div className="absolute inset-0 bg-gradient-to-t from-[#001B4D]/90 via-[#06132A]/30 to-transparent" />
 {p.tag && (
 <div className="absolute top-3 left-3 rounded-full bg-[#FF4D17] px-2.5 py-0.5 text-[11px] font-semibold text-white">
 {p.tag}
 </div>
 )}
 <div className="absolute top-3 right-3 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-2.5 py-0.5 text-[11px] text-white">{p.status}</div>
 </div>
 <div className="absolute inset-x-0 bottom-0 p-3">
   <div className="relative group/content overflow-hidden rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 transition-all duration-300 group-hover:bg-white/20 group-hover:border-white/30">
     <div className="flex items-center gap-1.5 text-[9px] text-[#FF4D17] font-bold uppercase tracking-wider mb-1.5">
       <BedDouble className="h-3 w-3" />
       {p.type}
       <span className="h-1 w-1 rounded-full bg-white/30" />
       <MapPin className="h-3 w-3" />
       {p.location}
     </div>
     
     <h3 className="font-display text-lg font-bold text-white leading-tight group-hover:text-[#FF4D17] transition-colors duration-300">
       {p.name}
     </h3>

     <div className="mt-4 flex items-end justify-between">
       <div className="space-y-0.5">
         <div className="text-[9px] text-white/50 uppercase tracking-widest font-medium">Investment From</div>
         <div className="font-display text-base font-bold text-white tracking-tight">{p.price}</div>
       </div>
       <div className="text-right">
         <div className="inline-flex flex-col items-end gap-1">
            <div className="text-[9px] text-white/50 uppercase tracking-widest font-medium">Projected ROI</div>
            <div className="px-2.5 py-1 rounded-lg bg-[#FF4D17]/10 border border-[#FF4D17]/20">
              <span className="font-display text-sm font-bold text-[#FF4D17]">{p.roi}</span>
            </div>
         </div>
       </div>
     </div>
     
     {/* Subtle bottom glow highlight */}
     <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-[#FF4D17]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
   </div>
 </div>
 </Link>
 );
}

/* ---------------- ERP TEASER ---------------- */
function ERPTeaser() {
 return (
 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-32">
 <div className="relative overflow-hidden rounded-[2rem] bg-white border border-[#D9DEE7] p-8 sm:p-14 grain">
 <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full blur-3xl opacity-10" style={{background:'#0A3A8A'}} />
 <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full blur-3xl opacity-08" style={{background:'#FF4D17'}} />

 <div className="relative grid lg:grid-cols-2 gap-14 items-center">
 <div>
 <Badge variant="outline" className="border-royal/50 text-royal mb-5">Bomexa ERP</Badge>
 <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
 The operating system for <span className="text-gradient-gold">modern property.</span>
 </h2>
 <p className="mt-5 text-muted-foreground text-base leading-relaxed">
 From tenant onboarding to construction milestones — Bomexa ERP unifies finance,
 operations, and analytics in one beautiful dashboard. Built for owners, developers,
 and group investors.
 </p>
 <div className="mt-8 grid sm:grid-cols-2 gap-3">
 {[
 { i: LineChart, t: "Real-time analytics" },
 { i: Wallet, t: "Rent & finance automation" },
 { i: Cpu, t: "Construction tracking" },
 { i: ShieldCheck, t: "Compliance & audit ready" },
 ].map((f) => (
 <div key={f.t} className="flex items-center gap-3 rounded-xl glass px-4 py-3">
 <f.i className="h-4 w-4 text-gold" />
 <span className="text-sm">{f.t}</span>
 </div>
 ))}
 </div>
 <Button asChild className="mt-8 bg-royal hover:bg-royal/90 rounded-full px-6 h-11">
 <Link to="/erp">
 Explore the platform <ArrowRight className="ml-2 h-4 w-4" />
 </Link>
 </Button>
 </div>

 <ERPMockup />
 </div>
 </div>
 </section>
 );
}

function ERPMockup() {
 return (
 <div className="relative">
 <motion.div
 initial={{ opacity: 0, y: 30 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ duration: 0.8 }}
 className="relative rounded-2xl glass-strong border border-[#D9DEE7] overflow-hidden"
 >
 <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#D9DEE7]">
 <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
 <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
 <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
 <span className="ml-3 text-[10px] text-[#4B5563] tracking-wider uppercase">bomexa.app/dashboard</span>
 </div>
 <div className="p-5 space-y-4">
 <div className="grid grid-cols-3 gap-3">
 {[
 { l: "Portfolio", v: "KSh 412M", c: "+12.4%" },
 { l: "Occupancy", v: "94.2%", c: "+3.1%" },
 { l: "Monthly NOI", v: "KSh 4.2M", c: "+8.6%" },
 ].map((m) => (
 <div key={m.l} className="rounded-xl bg-[#EEF2F7] p-3">
 <div className="text-[10px] uppercase tracking-wider text-[#4B5563]">{m.l}</div>
 <div className="font-display text-base font-bold mt-1 text-[#06132A]">{m.v}</div>
 <div className="text-[10px] text-[#22C55E] mt-0.5">{m.c}</div>
 </div>
 ))}
 </div>

 {/* Bar chart */}
 <div className="rounded-xl bg-[#EEF2F7] p-4">
 <div className="flex items-center justify-between mb-3">
 <span className="text-xs text-[#4B5563]">Revenue trend</span>
 <span className="text-xs text-[#FF4D17] font-semibold">12 mo</span>
 </div>
 <div className="flex items-end gap-1.5 h-24">
 {[40, 55, 48, 62, 58, 70, 66, 78, 72, 85, 80, 92].map((h, i) => (
 <motion.div
 key={i}
 initial={{ height: 0 }}
 whileInView={{ height: `${h}%` }}
 viewport={{ once: true }}
 transition={{ delay: i * 0.04, duration: 0.6, ease: "easeOut" }}
 className="flex-1 rounded-t"
 style={{background:'linear-gradient(to top, #0A3A8A, #FF4D17)'}}
 />
 ))}
 </div>
 </div>

 <div className="grid grid-cols-2 gap-3">
 <div className="rounded-xl bg-[#EEF2F7] p-3">
 <div className="text-[10px] uppercase tracking-wider text-[#4B5563]">Active tenants</div>
 <div className="font-display text-xl font-bold mt-1 text-[#06132A]">328</div>
 <div className="mt-2 h-1.5 rounded-full bg-[#D9DEE7] overflow-hidden">
 <motion.div initial={{ width: 0 }} whileInView={{ width: "78%" }} viewport={{ once: true }} transition={{ duration: 1 }} className="h-full bg-[#FF4D17]" />
 </div>
 </div>
 <div className="rounded-xl bg-[#EEF2F7] p-3">
 <div className="text-[10px] uppercase tracking-wider text-[#4B5563]">Construction</div>
 <div className="font-display text-xl font-bold mt-1 text-[#06132A]">62%</div>
 <div className="mt-2 h-1.5 rounded-full bg-[#D9DEE7] overflow-hidden">
 <motion.div initial={{ width: 0 }} whileInView={{ width: "62%" }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }} className="h-full bg-[#0A3A8A]" />
 </div>
 </div>
 </div>
 </div>
 </motion.div>

 <motion.div
 initial={{ opacity: 0, x: 40 }}
 whileInView={{ opacity: 1, x: 0 }}
 viewport={{ once: true }}
 transition={{ delay: 0.4, duration: 0.8 }}
 className="hidden md:block absolute -bottom-8 -right-6 rounded-2xl glass-strong p-4 ring-gold w-56"
 >
 <div className="text-[10px] text-gold uppercase tracking-wider">AI Insight</div>
 <div className="text-sm font-medium mt-1">Indigo Tower projected ROI revised to 14.2%.</div>
 </motion.div>
 </div>
 );
}

/* ---------------- INVESTMENT BAND ---------------- */
function InvestmentBand() {
 return (
 <section className="relative py-24 overflow-hidden" style={{background:'linear-gradient(135deg, #06132A 0%, #0A3A8A 100%)'}}>
 <div className="absolute inset-0 opacity-10" style={{backgroundImage:'radial-gradient(circle at 80% 50%, #FF4D17, transparent 55%)'}} />
 <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
 <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

 {/* Left — text */}
 <div className="flex-1 text-center lg:text-left">
 <Badge variant="outline" className="border-[#FF4D17]/50 text-[#FF4D17] mb-5">Group Investment</Badge>
 <h2 className="font-display text-5xl sm:text-6xl font-bold leading-[0.95] text-white">
 Own a piece of <span className="text-[#FF4D17]">Nairobi.</span>
 <br />
 Together.
 </h2>
 <p className="mt-6 max-w-lg text-white/70 lg:mx-0 mx-auto">
 Pool capital with vetted investors and access institutional-grade real estate from
 KSh 100,000. Transparent returns, full reporting, and exit liquidity.
 </p>
 <div className="mt-10 flex flex-wrap lg:justify-start justify-center gap-3">
 <Button asChild size="lg" className="bg-[#FF4D17] hover:bg-[#E04A10] text-white rounded-full px-7 h-12 font-semibold border-0">
 <Link to="/investment">Open Investment <ArrowRight className="ml-2 h-4 w-4" /></Link>
 </Button>
 <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white rounded-full px-7 h-12 backdrop-blur-md">
 <Link to="/investment">ROI Calculator</Link>
 </Button>
 </div>
 </div>

 {/* Right — image card */}
 <div className="flex-1 w-full max-w-sm lg:max-w-md">
 <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
 <img
 src={prop3}
 alt="Bomexa Group Investment Property"
 className="w-full h-72 object-cover"
 />
 <div className="absolute inset-0 bg-gradient-to-t from-[#001B4D]/90 via-[#06132A]/20 to-transparent" />
 <div className="absolute inset-x-0 bottom-0 p-5">
 <p className="text-[10px] text-[#FF4D17] uppercase tracking-widest mb-1">Horizon One · Kilimani</p>
 <p className="font-display text-xl font-bold text-white">From KSh 100,000</p>
 </div>
 <div className="absolute top-4 right-4 bg-[#FF4D17] text-white text-xs font-bold rounded-full px-3 py-1.5">
 14.1% ROI
 </div>
 </div>
 <div className="mt-4 grid grid-cols-3 gap-3">
 {[
 { label: "Min. Entry", value: "KSh 100K" },
 { label: "Investors", value: "1,200+" },
 { label: "Avg. ROI", value: "12.8%" },
 ].map((s) => (
 <div key={s.label} className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm p-3 text-center">
 <p className="font-display text-base font-bold text-white">{s.value}</p>
 <p className="text-[10px] text-white/50 uppercase tracking-wider mt-0.5">{s.label}</p>
 </div>
 ))}
 </div>
 </div>

 </div>
 </div>
 </section>
 );
}


/* ---------------- TESTIMONIALS ---------------- */
function Testimonials() {
 const items = [
 { name: "Wanjiku M.", role: "Diaspora Investor · UK", img: team2, q: "Bomexa made it effortless to invest from London. The dashboard reporting is something I haven't seen anywhere else." },
 { name: "Daniel O.", role: "Group Investor · Nairobi", img: team1, q: "I joined a syndicate at KSh 250k and saw real distributions in the first quarter. Transparent and professional." },
 { name: "Brian K.", role: "Property Owner · Mombasa", img: team3, q: "Their ERP cut my management overhead by 60%. Rent collection, finance, maintenance — all in one place." },
 ];
 return (
 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
 <div className="mb-14">
 <Badge variant="outline" className="border-gold/40 text-gold mb-4">Trusted</Badge>
 <h2 className="font-display text-4xl sm:text-6xl font-bold max-w-3xl">
 Investors who built <span className="text-gradient-royal">with us.</span>
 </h2>
 </div>
 <div className="grid md:grid-cols-3 gap-5">
 {items.map((t, i) => (
 <motion.div
 key={t.name}
 initial={{ opacity: 0, y: 30 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: i * 0.1, duration: 0.6 }}
 className="rounded-2xl bg-white border border-[#D9DEE7] p-7 flex flex-col"
 >
 <Quote className="h-6 w-6 text-gold/60" />
 <p className="mt-4 text-base leading-relaxed flex-1">"{t.q}"</p>
 <div className="mt-6 flex items-center gap-3">
 <img src={t.img} alt={t.name} loading="lazy" className="h-11 w-11 rounded-full object-cover ring-2 ring-gold/30" />
 <div>
 <div className="font-semibold text-sm">{t.name}</div>
 <div className="text-xs text-muted-foreground">{t.role}</div>
 </div>
 <div className="ml-auto flex gap-0.5">
 {[...Array(5)].map((_, k) => <Star key={k} className="h-3 w-3 fill-gold text-gold" />)}
 </div>
 </div>
 </motion.div>
 ))}
 </div>
 </section>
 );
}

/* ---------------- CTA ---------------- */
function CTA() {
 return (
 <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-12">
 <div className="relative overflow-hidden rounded-[2rem] p-10 sm:p-16 text-center grain border border-[#0A3A8A]/30" style={{background:'linear-gradient(135deg, #06132A 0%, #0A3A8A 100%)'}}>
 <div className="absolute inset-0 opacity-20" style={{backgroundImage:'radial-gradient(circle at 30% 70%, #FF4D17, transparent 55%)'}} />
 <div className="relative">
 <h2 className="font-display text-4xl sm:text-6xl font-bold leading-tight text-white">
 Your portfolio,<br />reimagined.
 </h2>
 <p className="mt-5 max-w-xl mx-auto text-white/70">
 Book a 30-minute consultation with a Bomexa investment advisor — completely free.
 </p>
 <div className="mt-8 flex flex-wrap justify-center gap-3">
 <Button asChild size="lg" className="bg-[#FF4D17] hover:bg-[#E04A10] text-white rounded-full px-7 h-12 font-semibold border-0">
 <Link to="/contact">Book consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
 </Button>
 <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white rounded-full px-7 h-12 backdrop-blur-md">
 <Link to="/projects">Browse projects</Link>
 </Button>
 </div>
 </div>
 </div>
 </section>
 );
}

/* ---------------- PRESS STRIP ---------------- */
function PressStrip() {
 const logos = ["Business Daily", "Standard Media", "Nation Africa", "The Star", "Property254", "Kenya Homes"];
 return (
 <section className="border-y border-[#D9DEE7] bg-[#F7F8FA] py-5">
 <div className="mx-auto max-w-7xl px-4 sm:px-6">
 <div className="flex flex-col sm:flex-row items-center gap-6">
 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5563] shrink-0">As seen in</p>
 <div className="flex flex-wrap justify-center sm:justify-start gap-x-8 gap-y-2">
 {logos.map((l) => (
 <span key={l} className="font-display text-sm font-bold text-[#06132A]/30 hover:text-[#06132A]/70 transition cursor-default">{l}</span>
 ))}
 </div>
 </div>
 </div>
 </section>
 );
}

/* ---------------- CHAIRMAN MESSAGE ---------------- */
function ChairmanMessage() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-24">
      <Reveal>
        <div className="grid lg:grid-cols-[2fr_1fr] gap-0 rounded-[2rem] overflow-hidden shadow-2xl border border-[#D9DEE7]">

          {/* Left — message body */}
          <div className="bg-white p-10 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF4D17] mb-4">Message from the Chairman</p>
              <h2 className="font-display text-3xl font-bold text-[#06132A] leading-tight mb-6">
                We are Bomexians,<br />
                <span className="text-[#FF4D17]">and Bomexa is our business.</span>
              </h2>

              {/* Preview — always visible */}
              <p className="text-[#06132A]/70 leading-relaxed text-[15px] border-l-4 border-[#FF4D17]/30 pl-5 italic mb-6">
                "Dear investor, it's my unique duty and privilege from the board of directors of Bomexa Limited to pin this letter to you — conveying the imagination of our hearts, our minds, aspirations, ambitions, courage and confidence for the future; the Bomexa Future."
              </p>

              <p className="text-[#06132A]/70 leading-relaxed text-[15px]">
                Bomexa is more than simply a private limited liability company. Bomexa is our collective aspirations — it's our mutual courage for a better tomorrow for ourselves, an improved future for our children and grandchildren.
              </p>

              {/* Expandable full message */}
              <div
                className={`overflow-hidden transition-all duration-700 ease-in-out ${expanded ? 'max-h-[1200px] opacity-100 mt-5' : 'max-h-0 opacity-0'}`}
              >
                <div className="space-y-4 text-[15px] text-[#06132A]/70 leading-relaxed">
                  <p>Bomexa is the courage to take calculated risks to pull together for ambitious projects — a community of "Bomexians", a family, a tribe of like-minded visionaries whose identities transcend religion, faith, tribe, politics and any other finite considerations that have built walls of divide between us.</p>
                  <p>Bomexa is the courage to bring down these silent walls of hostility and to trust that what makes you wake up in the morning and face each uncertain day are the same things that wake me up in the morning.</p>
                  <p>Bomexa is the common spirit in all of us that secretly whispered to you and I that alone you cannot achieve the profound dreams you harbour for your loved ones. Bomexa is the promise that, just maybe, if you and I could pull together in the spirit of trust, sincerity, faith and courage — then there is enough for you, there will be enough for me, and there will be enough for our children and their children after them.</p>
                  <p>Bomexa is the desire to leave behind better communities than the ones we found. Bomexa is the desire to improve the way we live, the way we connect, the way we identify as a common people. Bomexa is the commonwealth between us and what we could all share.</p>
                  <p>Bomexa is the promise that I mean you no harm, the trust that you mean no harm. Bomexa is a simple truth that there is no me without you. Bomexa is better and safer working conditions in an atmosphere of growth, respect and reward. Bomexa is the realization that there is space for one more "Bomexian" at Bomexa.</p>
                  <p>Bomexa is the tolerance that we will try — regardless of how many times — until we get it right. In the wisdom of the board of directors and shareholders we have reduced all those shared aspirations into three broad categories:</p>
                  <div className="flex gap-4 my-4">
                    {["Investing", "Living", "Returns"].map((w) => (
                      <span key={w} className="bg-[#EEF2F7] border border-[#D9DEE7] px-4 py-2 rounded-xl text-sm font-bold text-[#06132A] tracking-wide">{w}</span>
                    ))}
                  </div>
                  <p className="italic text-[#06132A]/50">It's worth observing that there is no 'and' between the words 'Living' and 'Returns'. This is because there are no lines of divide in lifestyles…</p>
                </div>

                {/* Signature */}
                <div className="mt-8 pt-6 border-t border-[#D9DEE7] flex items-center gap-4">
                  <img src="/chairman.png" alt="Peter Njagi" className="w-10 h-10 rounded-full object-cover object-top ring-1 ring-[#D9DEE7]" />
                  <div>
                    <p className="text-sm font-bold text-[#06132A] font-display">Peter Njagi</p>
                    <p className="text-xs text-[#06132A]/50">Chairman, Bomexa Limited</p>
                  </div>
                  <p className="ml-auto text-xs text-[#06132A]/40 italic">Yours Faithfully</p>
                </div>
              </div>
            </div>

            {/* Read More toggle */}
            <button
              onClick={() => setExpanded(v => !v)}
              className="mt-7 self-start flex items-center gap-2 text-sm font-bold text-[#06132A] border border-[#D9DEE7] bg-[#EEF2F7] hover:bg-[#06132A] hover:text-white hover:border-[#06132A] px-5 py-2.5 rounded-xl transition-all duration-300 group"
            >
              {expanded ? "Collapse message" : "Read full message"}
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Right — dark navy portrait panel */}
          <div className="bg-[#06132A] relative flex flex-col justify-between p-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF4D17] mb-6">From the Board</p>
              {/* Decorative quote mark */}
              <div className="text-[120px] leading-none font-display font-bold text-white/5 select-none -mt-6 -ml-2">"</div>
            </div>

            {/* Chairman identity */}
            <div className="mt-auto">
              <img
                src="/chairman.png"
                alt="Peter Njagi — Chairman, Bomexa Limited"
                className="w-24 h-24 rounded-full object-cover object-top mb-5 shadow-xl ring-2 ring-[#FF4D17]/40"
              />
              <h3 className="text-2xl font-bold text-white font-display leading-tight">Peter Njagi</h3>
              <p className="text-sm text-white/50 mt-1 font-medium">Chairman, Bomexa Limited</p>

              <div className="mt-6 flex flex-row flex-wrap gap-x-6 gap-y-3">
                {["Investing", "Living", "Returns"].map((w) => (
                  <div key={w} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FF4D17]" />
                    <span className="text-white/70 text-sm font-semibold tracking-wider uppercase text-[11px]">{w}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- MAP VIEW ---------------- */
function MapView() {
 const pins = [
  { name: "Azure Heights", area: "Westlands", top: "38%", left: "42%" },
  { name: "Savannah Villas", area: "Karen", top: "68%", left: "35%" },
  { name: "Indigo Tower", area: "Upper Hill", top: "52%", left: "48%" },
  { name: "Garden Court", area: "Kileleshwa", top: "44%", left: "38%" },
  { name: "Horizon One", area: "Kilimani", top: "48%", left: "43%" },
 ];

 return (
  <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
  <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
  <div>
  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF4D17] mb-2">Locations</p>
  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#06132A]">
  Projects across <span className="text-[#FF4D17]">Nairobi.</span>
  </h2>
  </div>
  <Link to="/projects" className="flex items-center gap-1 text-sm font-semibold text-[#06132A] hover:text-[#FF4D17] transition">
  View all <ChevronRight className="h-4 w-4" />
  </Link>
  </div>
  <div className="relative rounded-3xl overflow-hidden border border-[#D9DEE7] bg-[#EEF2F7] shadow-inner" style={{height: '450px'}}>
    <iframe 
      width="100%" 
      height="100%" 
      frameBorder="0" 
      style={{ border: 0, filter: 'grayscale(0.1) contrast(1.1)' }}
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127640.75133604818!2d36.706716097265625!3d-1.30286079999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2ske!4v1715412345678!5m2!1sen!2ske"
      allowFullScreen
    ></iframe>
    
    {/* Decorative overlay pins to maintain the brand aesthetic over the real map */}
    <div className="absolute inset-0 pointer-events-none">
      {pins.map((p) => (
        <div key={p.name} className="absolute" style={{top: p.top, left: p.left}}>
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF4D17] border-2 border-white shadow-lg animate-bounce" style={{animationDuration: '3s'}}>
            <MapPin className="h-3 w-3 text-white" />
          </div>
        </div>
      ))}
    </div>

    <div className="absolute bottom-4 right-4 text-xs font-semibold text-[#06132A] bg-white/90 backdrop-blur-md rounded-lg px-4 py-2 border border-[#D9DEE7] shadow-lg">
      <span className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#FF4D17] animate-pulse" />
        {pins.length} active projects in Nairobi
      </span>
    </div>
  </div>
  </section>
 );
}


/* ---------------- WHY BOMEXA ---------------- */
function WhyBomexa() {
 const rows = [
 { feature: "Min. Investment", trad: "KSh 5M+", bom: "KSh 100K" },
 { feature: "Liquidity", trad: "Illiquid — years", bom: "Exit options available" },
 { feature: "Avg. Returns", trad: "6–8% p.a.", bom: "12–15% p.a." },
 { feature: "Legal & Due Diligence", trad: "Hire your own lawyer", bom: "Handled for you" },
 { feature: "Portfolio Tracking", trad: "Spreadsheets", bom: "Real-time ERP dashboard" },
 { feature: "Group Investing", trad: "Complex chamas", bom: "One-click syndication" },
 ];
 return (
 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
 <div className="mb-12">
 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF4D17] mb-2">The Difference</p>
 <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#06132A]">
 Why Bomexa beats <span className="text-[#FF4D17]">traditional</span> real estate.
 </h2>
 </div>
 <div className="rounded-3xl overflow-hidden border border-[#D9DEE7]">
 <div className="grid grid-cols-3 bg-[#06132A] text-white text-xs font-bold uppercase tracking-widest">
 <div className="px-6 py-4">Feature</div>
 <div className="px-6 py-4 border-l border-white/10">Traditional</div>
 <div className="px-6 py-4 border-l border-white/10 text-[#FF4D17]">Bomexa ✓</div>
 </div>
 {rows.map((r, i) => (
 <div key={r.feature} className={`grid grid-cols-3 text-sm border-t border-[#D9DEE7] ${i % 2 === 0 ? 'bg-white' : 'bg-[#F7F8FA]'}`}>
 <div className="px-6 py-4 font-semibold text-[#06132A]">{r.feature}</div>
 <div className="px-6 py-4 text-[#4B5563] border-l border-[#D9DEE7] flex items-center gap-2">
 <XCircle className="h-4 w-4 text-red-400 shrink-0" />{r.trad}
 </div>
 <div className="px-6 py-4 text-[#06132A] font-medium border-l border-[#D9DEE7] flex items-center gap-2">
 <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />{r.bom}
 </div>
 </div>
 ))}
 </div>
 </section>
 );
}

/* ---------------- INVESTMENT PLANS ---------------- */
function InvestmentPlans() {
 const plans = [
 { name: "Starter", price: "KSh 100K", roi: "10–12%", accent: false,
 perks: ["1 project access", "Quarterly reports", "Email support", "Digital certificate"] },
 { name: "Growth", price: "KSh 500K", roi: "12–14%", accent: true,
 perks: ["3 project access", "Monthly reports", "Priority support", "ERP dashboard", "Exit liquidity tier"] },
 { name: "Premium", price: "KSh 2M+", roi: "14–16%", accent: false,
 perks: ["Unlimited access", "Weekly briefings", "Dedicated advisor", "Full ERP suite", "Early access deals", "Board-level reporting"] },
 ];
 return (
 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
 <div className="text-center mb-12">
 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF4D17] mb-2">Investment Plans</p>
 <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#06132A]">
 Start at any level. <span className="text-[#FF4D17]">Scale with us.</span>
 </h2>
 <p className="mt-3 text-[#4B5563] max-w-xl mx-auto text-sm">
 All plans include legal coverage and real-time portfolio tracking.
 </p>
 </div>
 <div className="grid md:grid-cols-3 gap-6">
 {plans.map((p) => (
 <motion.div key={p.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
 className={`relative rounded-3xl border p-8 flex flex-col ${p.accent ? 'bg-[#06132A] border-[#0A3A8A] text-white' : 'bg-white border-[#D9DEE7] text-[#06132A]'}`}>
 {p.accent && (
 <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FF4D17] text-white text-xs font-bold uppercase tracking-wider rounded-full px-4 py-1">Most Popular</div>
 )}
 <div className="text-xs font-bold uppercase tracking-widest text-[#FF4D17] mb-2">{p.name}</div>
 <div className="font-display text-4xl font-extrabold mb-1">{p.price}</div>
 <div className={`text-sm mb-6 ${p.accent ? 'text-white/60' : 'text-[#4B5563]'}`}>
 Projected ROI: <span className="font-semibold text-[#FF4D17]">{p.roi} p.a.</span>
 </div>
 <ul className="space-y-2.5 flex-1 mb-8">
 {p.perks.map((pk) => (
 <li key={pk} className={`flex items-center gap-2.5 text-sm ${p.accent ? 'text-white/80' : 'text-[#4B5563]'}`}>
 <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />{pk}
 </li>
 ))}
 </ul>
 <Button asChild className={`w-full rounded-full font-semibold h-11 border-0 ${p.accent ? 'bg-[#FF4D17] hover:bg-[#E04A10] text-white' : 'bg-[#EEF2F7] hover:bg-[#D9DEE7] text-[#06132A]'}`}>
 <Link to="/investment">Get Started</Link>
 </Button>
 </motion.div>
 ))}
 </div>
 </section>
 );
}

/* ---------------- ROI CALCULATOR ---------------- */
function ROICalculator() {
 const [amount, setAmount] = useState(500000);
 const [years, setYears] = useState(3);
 const [roi, setRoi] = useState(12);
 const result = Math.round(amount * Math.pow(1 + roi / 100, years));
 const profit = result - amount;
 const fmt = (n: number) => `KSh ${n >= 1_000_000 ? (n / 1_000_000).toFixed(2) + 'M' : (n / 1000).toFixed(0) + 'K'}`;
 return (
 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
 <div className="rounded-3xl overflow-hidden border border-[#D9DEE7] bg-white">
 <div className="flex flex-col lg:flex-row">
 <div className="flex-1 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-[#D9DEE7]">
 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF4D17] mb-2">Interactive Tool</p>
 <h2 className="font-display text-3xl font-bold text-[#06132A] mb-8">
 Calculate your <span className="text-[#FF4D17]">returns.</span>
 </h2>
 <div className="mb-7">
 <div className="flex justify-between mb-2">
 <label className="text-sm font-semibold text-[#06132A]">Investment Amount</label>
 <span className="text-sm font-bold text-[#FF4D17]">{fmt(amount)}</span>
 </div>
 <input type="range" min={100000} max={10000000} step={100000} value={amount}
 onChange={(e) => setAmount(Number(e.target.value))}
 className="w-full accent-[#FF4D17] h-2 rounded-full cursor-pointer" />
 <div className="flex justify-between text-xs text-[#94A3B8] mt-1"><span>KSh 100K</span><span>KSh 10M</span></div>
 </div>
 <div className="mb-7">
 <div className="flex justify-between mb-2">
 <label className="text-sm font-semibold text-[#06132A]">Investment Period</label>
 <span className="text-sm font-bold text-[#FF4D17]">{years} {years === 1 ? 'year' : 'years'}</span>
 </div>
 <input type="range" min={1} max={10} step={1} value={years}
 onChange={(e) => setYears(Number(e.target.value))}
 className="w-full accent-[#FF4D17] h-2 rounded-full cursor-pointer" />
 <div className="flex justify-between text-xs text-[#94A3B8] mt-1"><span>1 yr</span><span>10 yrs</span></div>
 </div>
 <div>
 <label className="text-sm font-semibold text-[#06132A] mb-3 block">Expected ROI</label>
 <div className="flex gap-2">
 {[10, 12, 14, 16].map((r) => (
 <button key={r} onClick={() => setRoi(r)}
 className={`flex-1 rounded-xl py-2 text-sm font-bold border transition ${roi === r ? 'bg-[#FF4D17] border-[#FF4D17] text-white' : 'border-[#D9DEE7] text-[#4B5563] hover:border-[#FF4D17]'}`}>
 {r}%
 </button>
 ))}
 </div>
 </div>
 </div>
 <div className="flex-1 p-8 lg:p-12 bg-[#06132A] flex flex-col justify-center">
 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF4D17] mb-6">Projected Returns</p>
 <div className="mb-4">
 <p className="text-white/50 text-sm mb-1">Total Portfolio Value</p>
 <p className="font-display text-5xl font-extrabold text-white">{fmt(result)}</p>
 </div>
 <div className="h-px bg-white/10 my-6" />
 <div className="grid grid-cols-2 gap-4">
 <div className="bg-white/10 rounded-2xl p-4">
 <p className="text-white/50 text-xs mb-1 uppercase tracking-wider">Capital</p>
 <p className="font-display text-xl font-bold text-white">{fmt(amount)}</p>
 </div>
 <div className="bg-[#FF4D17]/20 border border-[#FF4D17]/30 rounded-2xl p-4">
 <p className="text-[#FF4D17] text-xs mb-1 uppercase tracking-wider">Profit</p>
 <p className="font-display text-xl font-bold text-[#FF4D17]">+{fmt(profit)}</p>
 </div>
 </div>
 <p className="mt-6 text-white/40 text-xs">Projections are illustrative. Past performance does not guarantee future results.</p>
 <Button asChild className="mt-6 bg-[#FF4D17] hover:bg-[#E04A10] text-white rounded-full font-semibold border-0 h-11">
 <Link to="/investment">Open an Investment →</Link>
 </Button>
 </div>
 </div>
 </div>
 </section>
 );
}

/* ---------------- VIDEO TOUR ---------------- */
function VideoTour() {
 const [playing, setPlaying] = useState(false);
 return (
 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
 <div className="text-center mb-10">
 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF4D17] mb-2">Virtual Experience</p>
 <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#06132A]">
 Take a virtual <span className="text-[#FF4D17]">tour.</span>
 </h2>
 </div>
 <div className="relative rounded-3xl overflow-hidden cursor-pointer" style={{paddingTop: '56.25%'}}
 onClick={() => setPlaying(true)}>
 {!playing ? (
 <>
 <img src={prop4} alt="Property tour" className="absolute inset-0 h-full w-full object-cover" />
 <div className="absolute inset-0 bg-[#06132A]/60" />
 <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
 <motion.div whileHover={{ scale: 1.1 }}
 className="flex h-20 w-20 items-center justify-center rounded-full bg-[#FF4D17] shadow-2xl">
 <PlayCircle className="h-10 w-10 text-white" />
 </motion.div>
 <p className="text-white font-semibold text-lg">Watch: Azure Heights Walkthrough</p>
 <p className="text-white/60 text-sm">3 min · Westlands, Nairobi</p>
 </div>
 </>
 ) : (
 <iframe className="absolute inset-0 h-full w-full"
 src="https://www.youtube.com/embed/VX2mIGU_7vc?si=liJMYybAEjFtpt56&autoplay=1"
 title="Bomexa Property Tour" allow="autoplay; fullscreen" allowFullScreen />
 )}
 </div>
 </section>
 );
}



/* ---------------- NEWSLETTER CTA ---------------- */

function NewsletterCTA() {
 const [email, setEmail] = useState("");
 const [sent, setSent] = useState(false);
 return (
 <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10 mb-4">
 <div className="rounded-3xl border border-[#D9DEE7] bg-[#EEF2F7] px-8 py-12 flex flex-col lg:flex-row items-center gap-8 justify-between">
 <div>
 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF4D17] mb-2">Early Access</p>
 <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#06132A]">
 Get the Q2 Market Report — <span className="text-[#FF4D17]">free.</span>
 </h2>
 <p className="mt-2 text-sm text-[#4B5563]">Join 3,200+ investors receiving Bomexa's quarterly property intelligence.</p>
 </div>
 {sent ? (
 <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl px-6 py-4 shrink-0">
 <CheckCircle2 className="h-6 w-6 text-emerald-500" />
 <p className="text-emerald-700 font-semibold">You're on the list!</p>
 </div>
 ) : (
 <form onSubmit={(e) => { e.preventDefault(); if (email) setSent(true); }}
 className="flex items-center bg-white border border-[#D9DEE7] rounded-2xl overflow-hidden shadow-sm shrink-0 w-full max-w-md">
 <Mail className="h-4 w-4 text-[#94A3B8] ml-4 shrink-0" />
 <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
 placeholder="your@email.com"
 className="flex-1 px-3 py-3.5 text-sm text-[#06132A] outline-none bg-transparent placeholder:text-[#94A3B8]" />
 <button type="submit"
 className="m-1.5 rounded-xl bg-[#FF4D17] hover:bg-[#E04A10] text-white text-sm font-semibold px-5 py-2.5 transition shrink-0">
 Subscribe
 </button>
 </form>
 )}
 </div>
 </section>
 );
}
