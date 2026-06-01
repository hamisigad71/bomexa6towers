import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Twitter, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="absolute inset-0 -z-10 bg-hero opacity-40" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center">
              <Logo className="h-10" isWhite={true} />
            </Link>
            <p className="mt-5 max-w-md text-sm text-muted-foreground leading-relaxed">
              Building Africa's future of modern living. We blend luxury real estate, group investment,
              and prop-tech ERP into one premium platform — engineered for the next generation of
              investors, developers, and residents.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="flex h-10 w-10 items-center justify-center rounded-lg glass hover:bg-white/10 transition">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-5">Explore</h4>
            <ul className="space-y-3 text-sm">
              {[
                ["About", "/about"],
                ["Projects", "/projects"],
                ["Investment", "/investment"],
                ["ERP Platform", "/erp"],
                ["Careers", "/careers"],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-muted-foreground hover:text-foreground transition">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-royal" />Westlands, Nairobi, Kenya</li>
              <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-royal" />+254 700 000 000</li>
              <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-royal" />invest@bomexa.co.ke</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Bomexa Properties Ltd. All rights reserved.</p>
          <p>Designed for the future of African real estate.</p>
        </div>
      </div>
    </footer>
  );
}
