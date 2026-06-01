import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Calculator, 
  TrendingUp, 
  Wallet, 
  Users, 
  BarChart3, 
  Sparkles, 
  CheckCircle2, 
  Building2, 
  MapPin, 
  Coffee, 
  Wifi, 
  Shield, 
  Gamepad2, 
  Dumbbell, 
  Waves, 
  UtensilsCrossed, 
  MonitorPlay,
  Briefcase,
  ShoppingBag,
  Clock
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Counter } from "@/components/site/Counter";
import b1 from "@/assets/bomexa2026501.png";
import b2 from "@/assets/bomexa2026502.png";
import b3 from "@/assets/bomexa2026503.png";
import b4 from "@/assets/bomexa2026504.png";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import hero from "@/assets/bomexa2026501.png";

export const Route = createFileRoute("/investment")({
  component: Investment,
  head: () => ({
    meta: [
      { title: "Group Investment — Bomexa 6 Towers | Own Prime Property Together" },
      { name: "description", content: "Own property with 4 people. 1 Property. Shared Success. Invest in Bomexa 6 Towers, Ruiru from KES 149,750 deposit." },
    ],
  }),
});

function Investment() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <ROICalculator />
      <GroupTiers />
      <WhyThisWorks />
      <ProjectHighlights />
      <AmenitiesGrid />
      <InvestmentCallout />
      <CTA />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[#062B66]/5" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 text-center lg:text-left">
            <Badge variant="outline" className="border-[#FF5A1F]/40 text-[#FF5A1F] mb-6 px-4 py-1 uppercase tracking-widest text-[10px] font-bold">
              Group Investment Model
            </Badge>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight text-[#062B66]">
              Invest As <br className="hidden sm:block" /> 
              <span className="text-[#FF5A1F]">A Group.</span>
            </h1>
            <p className="mt-8 text-xl font-display font-medium text-[#062B66]/80 lg:mx-0 mx-auto">
              Own Prime Property. 4 People. 1 Property. <br className="hidden sm:block" /> 
              <span className="text-[#FF5A1F]">Shared Success.</span>
            </p>
            <div className="mt-10 flex flex-wrap lg:justify-start justify-center gap-4">
              <Button size="lg" className="bg-[#FF5A1F] hover:bg-[#E04A10] text-white rounded-full px-8 h-14 font-bold text-lg shadow-xl shadow-[#FF5A1F]/20">
                Start Investing <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
          <div className="flex-1 w-full relative">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-[#D9DEE7] aspect-square lg:aspect-auto lg:h-[600px]">
              <img src={hero} alt="Bomexa 6 Towers Ruiru" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062B66]/60 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-[#FF5A1F] flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white text-lg font-bold">Bomexa 6 Towers</div>
                    <div className="flex items-center gap-1.5 text-white/70 text-sm">
                      <MapPin className="h-3.5 w-3.5" /> Ruiru, Nairobi
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GroupTiers() {
  const tiers = [
    {
      type: "Studio",
      label: "Group Investment",
      project: "Bomexa 6 Towers",
      totalPrice: "KES 2.99M",
      deposit: "KES 149,750",
      monthly: "KES 19,967",
      roi: "10.77%",
      repay: "43 Months",
      popular: false,
      image: b4
    },
    {
      type: "1 Bedroom",
      label: "Group Investment",
      project: "Bomexa 6 Towers",
      totalPrice: "KES 4.85M",
      deposit: "KES 242,500",
      monthly: "KES 33,000",
      roi: "9.31%",
      repay: "37 Months",
      popular: true,
      image: b3
    },
    {
      type: "2 Bedroom",
      label: "Group Investment",
      project: "Bomexa 6 Towers",
      totalPrice: "KES 6.9M",
      deposit: "KES 345,000",
      monthly: "KES 46,000",
      roi: "9.11%",
      repay: "44 Months",
      popular: false,
      image: b2
    }
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="text-center mb-16">
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#062B66]">Pick your room type.</h2>
        <p className="mt-4 text-[#4B5563]">Shared investment opportunities designed for modern portfolios.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {tiers.map((t, i) => (
          <motion.div
            key={t.type}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`relative flex flex-col group p-8 rounded-[2rem] border transition-all duration-500 ${
              t.popular 
                ? "bg-[#062B66] border-[#0A3A8A] text-white shadow-2xl scale-105 z-10" 
                : "bg-white border-[#D9DEE7] text-[#062B66] hover:border-[#FF5A1F]/30 shadow-lg"
            }`}
          >
            {t.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF5A1F] text-white text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full ring-4 ring-[#062B66] z-20">
                Most Recommended
              </div>
            )}

            <div className="relative h-48 -mx-8 -mt-8 mb-8 overflow-hidden rounded-t-[2rem]">
              <img src={t.image} alt={t.type} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            <div className="mb-6">
              <div className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${t.popular ? "text-[#FF5A1F]" : "text-[#FF5A1F]"}`}>
                {t.type} — {t.label}
              </div>
              <h3 className="font-display text-4xl font-bold tracking-tight">{t.type}</h3>
              <div className={`text-sm mt-1 ${t.popular ? "text-white/60" : "text-[#4B5563]"}`}>Starting at <span className={t.popular ? "text-white font-bold" : "text-[#062B66] font-bold"}>{t.totalPrice}</span></div>
            </div>

            <div className="space-y-6 flex-1">
              <div className={`p-5 rounded-2xl transition-colors ${t.popular ? "bg-white/10" : "bg-[#F7F8FA]"}`}>
                <div className="text-[10px] uppercase tracking-widest opacity-60 font-bold mb-3">Investment metrics (per person)</div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-[11px] opacity-70">Deposit</div>
                    <div className="font-display text-base font-bold">{t.deposit}</div>
                  </div>
                  <div>
                    <div className="text-[11px] opacity-70">Monthly</div>
                    <div className="font-display text-base font-bold">{t.monthly}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div className={`flex items-center justify-between p-4 rounded-xl border ${t.popular ? "border-white/20" : "border-[#062B66]/10"}`}>
                   <span className={`text-xs uppercase tracking-wider font-bold ${t.popular ? "text-white/70" : "text-[#4B5563]"}`}>Projected ROI</span>
                   <span className="font-display font-bold text-[#FF5A1F] text-lg">{t.roi} / Year</span>
                </div>
                <div className={`flex items-center gap-2 p-1 text-xs ${t.popular ? "text-white/70" : "text-[#4B5563]"}`}>
                  <Clock className="h-3.5 w-3.5" /> Repay Back In {t.repay}
                </div>
              </div>
            </div>

            <Button className={`w-full mt-10 h-14 rounded-full font-bold text-lg transition-transform active:scale-95 ${
              t.popular 
                ? "bg-[#FF5A1F] hover:bg-[#E04A10] text-white border-0" 
                : "bg-[#062B66] hover:bg-[#0A3A8A] text-white border-0"
            }`}>
              Secure Unit
            </Button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function WhyThisWorks() {
  const points = [
    "Low Entry Cost",
    "Flexible 30-Month Plan",
    "Perfect for Airbnb & Rentals",
    "Own Property Together"
  ];
  return (
    <section className="bg-[#F7F8FA] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/2">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#062B66] leading-tight">
              Why This Works.<br />
              <span className="text-[#FF5A1F]">Smart. Collective. Secure.</span>
            </h2>
            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              {points.map((p) => (
                <div key={p} className="flex items-center gap-3 bg-white p-5 rounded-2xl border border-[#D9DEE7] shadow-sm">
                  <div className="h-6 w-6 rounded-full bg-[#FF5A1F]/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-4 w-4 text-[#FF5A1F]" />
                  </div>
                  <span className="font-semibold text-[#062B66]">{p}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 bg-[#062B66] p-10 sm:p-14 rounded-[3rem] text-white text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 h-40 w-40 bg-[#FF5A1F]/20 rounded-full blur-3xl -mr-20 -mt-20" />
             <h3 className="font-display text-3xl font-bold leading-tight">Smart Investors Are <br /> Teaming Up!</h3>
             <p className="mt-6 text-white/70">Pooling capital isn't just about lower costs — it's about scaling faster and together.</p>
             <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs font-bold uppercase tracking-widest">
               <span>Start Small</span>
               <span className="text-[#FF5A1F]">•</span>
               <span>Grow Bigger</span>
               <span className="text-[#FF5A1F]">•</span>
               <span>Scale Together</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectHighlights() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
           <Badge variant="outline" className="border-[#062B66]/30 text-[#062B66] mb-6">Project Overview</Badge>
           <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#062B66] leading-tight">
             Residences designed for <br />
             <span className="text-[#FF5A1F]">Modern Living.</span>
           </h2>
           <div className="mt-8 space-y-6 text-[#4B5563] text-lg leading-relaxed">
             <p>
               Bomexa 6 Towers features six thoughtfully designed towers offering studios, one-bedroom, and two-bedroom apartments, including furnished units. 
             </p>
             <p>
               Every architectural detail has been curated to create openness, flow, and elegance. Generous interiors, expansive windows, and refined finishes allow natural light to enhance each living space, balancing beauty with functionality.
             </p>
             <p className="font-semibold text-[#062B66]">
               Handover December 2029 • Zero Interest Plans Available
             </p>
           </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
           <div className="space-y-4 pt-12">
             <div className="h-64 rounded-3xl overflow-hidden bg-gray-200">
               <img src={b1} className="w-full h-full object-cover" alt="Interior" />
             </div>
             <div className="h-48 rounded-3xl overflow-hidden bg-gray-200">
               <img src={b2} className="w-full h-full object-cover" alt="Modern Living" />
             </div>
           </div>
           <div className="space-y-4">
             <div className="h-48 rounded-3xl overflow-hidden bg-gray-200">
               <img src={b3} className="w-full h-full object-cover" alt="Exterior" />
             </div>
             <div className="h-64 rounded-3xl overflow-hidden bg-gray-200">
               <img src={b4} className="w-full h-full object-cover" alt="Comfort" />
             </div>
           </div>
        </div>
      </div>
    </section>
  );
}

function AmenitiesGrid() {
  const amenities = [
    { n: "High Speed Elevators", i: ArrowRight },
    { n: "Laundry Room", i: Waves },
    { n: "Gym", i: Dumbbell },
    { n: "Mini-mart", i: ShoppingBag },
    { n: "Swimming Pool", i: Waves },
    { n: "Uninterrupted Water", i: Waves },
    { n: "Meeting Rooms", i: Briefcase },
    { n: "Grocers", i: UtensilsCrossed },
    { n: "24/7 Security", i: Shield },
    { n: "Smart Access", i: Shield },
    { n: "Restaurants", i: UtensilsCrossed },
    { n: "CCTV surveillance", i: MonitorPlay },
    { n: "Lounges", i: Coffee },
    { n: "Movie Theatre", i: MonitorPlay },
    { n: "Co-working spaces", i: Briefcase },
    { n: "Butchery", i: UtensilsCrossed },
    { n: "Wifi", i: Wifi }
  ];
  return (
    <section className="bg-[#062B66] py-24 text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-5" style={{backgroundImage:'radial-gradient(circle at 10% 10%, #FF5A1F, transparent 50%)'}} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <Badge variant="outline" className="border-white/20 text-white/70 mb-4 px-3 py-1">Lifestyle & Amenities</Badge>
            <h2 className="font-display text-4xl sm:text-5xl font-bold">World-Class Facilities.</h2>
          </div>
          <p className="max-w-md text-white/60">From wellness to work — everything you need is curated within the six iconic towers.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {amenities.map((a, i) => (
            <motion.div
              key={a.n}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.15)" }}
              className="bg-white/10 backdrop-blur-sm border border-white/10 p-5 rounded-[1.5rem] flex flex-col items-center text-center gap-3 transition-all duration-300"
            >
              <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                <a.i className="h-5 w-5 text-[#FF5A1F]" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest opacity-80 leading-tight">{a.n}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ROICalculator() {
  const [amount, setAmount] = useState(149750);
  const [years, setYears] = useState(5);
  const annualROI = 0.1077;

  const data = useMemo(() => {
    const out = [];
    let v = amount;
    for (let i = 0; i <= years; i++) {
      out.push({ year: `Y${i}`, value: Math.round(v) });
      v *= 1 + annualROI;
    }
    return out;
  }, [amount, years]);

  const projected = data[data.length - 1].value;
  const profit = projected - amount;
  const monthlyYield = (amount * annualROI) / 12;

  return (
    <section id="calculator" className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
      <div className="rounded-[3rem] bg-white border border-[#D9DEE7] shadow-xl p-8 lg:p-16 relative overflow-hidden group">
        <div className="absolute top-0 right-0 h-64 w-64 bg-[#FF5A1F]/5 rounded-full blur-3xl -mr-32 -mt-32 transition-all duration-700 group-hover:scale-150" />
        
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-start">
          <div>
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#FF5A1F] mb-4">Investment Analysis</p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold text-[#062B66] leading-tight">Simulate your growth.</h2>
            <p className="mt-4 text-[#4B5563] text-lg max-w-lg">Using Ruiru's current appreciation rates and the shared group model to project your returns over time.</p>
            
            <div className="mt-12 space-y-10">
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <span className="text-sm font-bold text-[#062B66]/60 uppercase tracking-widest">Entry Capital</span>
                  <span className="font-display text-3xl font-bold text-[#062B66]">KES {amount.toLocaleString()}</span>
                </div>
                <Slider value={[amount]} min={149750} max={10000000} step={25000} onValueChange={(v) => setAmount(v[0])} className="h-2" />
              </div>

              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <span className="text-sm font-bold text-[#062B66]/60 uppercase tracking-widest">Holding Period</span>
                  <span className="font-display text-3xl font-bold text-[#062B66]">{years} Years</span>
                </div>
                <Slider value={[years]} min={1} max={20} step={1} onValueChange={(v) => setYears(v[0])} className="h-2" />
              </div>
            </div>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { l: "Total Projection", v: projected, p: "KES " },
                { l: "Net Appreciation", v: profit, p: "KES " },
                { l: "Monthly Yield", v: Math.round(monthlyYield), p: "KES " },
              ].map((s) => (
                <div key={s.l} className="p-5 rounded-2xl bg-[#F7F8FA] border border-[#D9DEE7]">
                  <p className="text-[9px] uppercase font-bold tracking-widest text-[#4B5563] mb-2 leading-none">{s.l}</p>
                  <p className="font-display text-xl font-bold text-[#062B66] truncate">{s.p}<Counter to={s.v} /></p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#062B66] p-6 h-[400px] sm:h-[500px] border border-white/10 shadow-2xl overflow-hidden shadow-[#062B66]/40">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-[#FF5A1F]/10 flex items-center justify-center">
                   <TrendingUp className="h-4 w-4 text-[#FF5A1F]" />
                </div>
                <span className="text-xs font-bold text-white uppercase tracking-widest">Compounding Yield</span>
              </div>
              <span className="text-[10px] bg-white/10 text-white/70 px-2 py-1 rounded-full">{annualROI * 100}% p.a.</span>
            </div>
            <ResponsiveContainer width="100%" height="80%">
              <AreaChart data={data}>
                <defs>
                   <linearGradient id="calcG" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="#FF5A1F" stopOpacity={0.4} />
                     <stop offset="100%" stopColor="#FF5A1F" stopOpacity={0} />
                   </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="year" stroke="rgba(255,255,255,0.3)" fontSize={10} axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                <Tooltip 
                  contentStyle={{ background: "#062B66", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, color: "white" }}
                  itemStyle={{ color: "#FF5A1F", fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="value" stroke="#FF5A1F" strokeWidth={3} fill="url(#calcG)" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-4 text-[10px] text-center text-white/40 uppercase tracking-[0.2em] font-bold">Projected Portfolio Value (Inclusive of Entry)</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InvestmentCallout() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-24">
       <div className="rounded-[3rem] bg-[#F7F8FA] border border-[#D9DEE7] p-12 text-center max-w-4xl mx-auto overflow-hidden relative">
          <div className="absolute -bottom-20 -left-20 h-64 w-64 bg-[#FF5A1F]/5 rounded-full blur-3xl opacity-50" />
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#062B66]">Exceptional Innovation, <br />Conventional Perfection.</h2>
          <p className="mt-6 text-[#4B5563] text-lg leading-relaxed">
            Bomexa 6 Towers delivers an elevated living experience defined by comfort, security, and modern convenience. Developed through Bomexa Ltd, guaranteed to bring profitable returns to every group investor.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-[#062B66]">
             <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Call/WhatsApp</span>
                <span className="font-bold">0746 000 400 / 0705 333 000</span>
             </div>
             <div className="hidden sm:block h-8 w-[1px] bg-[#D9DEE7]" />
             <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Direct Email</span>
                <span className="font-bold underline">info@bomexa.com</span>
             </div>
          </div>
       </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">
      <div className="relative overflow-hidden rounded-[3rem] bg-[#062B66] p-12 sm:p-20 text-center text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A3A8A] to-[#062B66]" />
        <div className="absolute inset-0 opacity-10" style={{backgroundImage:'radial-gradient(circle at 70% 30%, #FF5A1F, transparent 50%)'}} />
        
        <div className="relative z-10">
          <h2 className="font-display text-5xl sm:text-6xl font-bold leading-tight text-white">Start Your Portfolio <br /> Now.</h2>
          <p className="mt-6 max-w-xl mx-auto text-white/60 text-lg">
            Download the full brochure and floor plans for Bomexa 6 Towers. Vetted. Transparent. Collaborative.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-[#FF5A1F] hover:bg-[#E04A10] text-white rounded-full px-10 h-14 font-bold text-lg border-0 shadow-lg shadow-[#FF5A1F]/30">
              Download Brochure
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 border-white/30 text-white rounded-full px-10 h-14 font-bold text-lg backdrop-blur-md">
              View Site Plans
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
