import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { properties } from "@/data/properties";

export const Route = createFileRoute("/projects/")({
  component: Projects,
  head: () => ({
    meta: [
      { title: "Projects — Bomexa | Luxury Developments in Nairobi" },
      { name: "description", content: "Browse Bomexa's portfolio of luxury apartments, villas, and group-investment opportunities across Nairobi and Kenya." },
    ],
  }),
});

const filters = ["All", "Selling", "Pre-launch", "Construction", "Ready"] as const;

function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [q, setQ] = useState("");

  const list = properties.filter(
    (p) =>
      (filter === "All" || p.status === filter) &&
      (q === "" ||
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.location.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <Badge variant="outline" className="border-gold/40 text-gold mb-5">Our Portfolio</Badge>
        <h1 className="font-display text-5xl sm:text-7xl font-bold max-w-4xl leading-[0.95]">
          Projects, <span className="text-gradient-gold">designed to last.</span>
        </h1>
        <p className="mt-6 max-w-xl text-muted-foreground">
          Explore live developments, pre-launch opportunities and ready units across Bomexa's portfolio.
        </p>

        <div className="mt-10 flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or location..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="pl-11 h-12 rounded-full glass border-white/10 bg-transparent"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 h-12 rounded-full text-sm transition-all ${
                  filter === f
                    ? "bg-[#FF4D17] text-white font-semibold"
                    : "glass hover:bg-white/10 text-muted-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
            >
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="group block overflow-hidden rounded-3xl glass hover:border-[#FF4D17]/40 transition-all duration-500"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  {p.tag && <span className="absolute top-3 left-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-gold-foreground">{p.tag}</span>}
                  <span className="absolute top-3 right-3 rounded-full glass px-3 py-1 text-xs">{p.status}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1 text-xs text-gold uppercase tracking-widest">
                    <MapPin className="h-3 w-3" />{p.location}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold">{p.name}</h3>
                  <div className="mt-2 text-xs text-muted-foreground">{p.type} · {p.beds} bed</div>
                  <div className="mt-5 flex items-end justify-between border-t border-white/5 pt-4">
                    <div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider">From</div>
                      <div className="font-display text-base font-semibold">{p.price}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider">ROI</div>
                      <div className="font-display text-base font-semibold text-gradient-gold">{p.roi}</div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        {list.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">No properties match your search.</div>
        )}

        <div className="mt-16 rounded-3xl glass-strong p-10 text-center grain relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-royal rounded-full blur-3xl opacity-20" />
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Looking for something specific?</h2>
          <p className="mt-3 text-muted-foreground">Our advisors curate off-market opportunities for serious investors.</p>
          <Button asChild className="mt-6 bg-gold text-gold-foreground hover:opacity-90 rounded-full">
            <Link to="/contact">Talk to an advisor <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
