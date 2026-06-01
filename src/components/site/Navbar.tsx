import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/investment", label: "Invest" },
  { to: "/erp", label: "ERP" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-[#D9DEE7] z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center shrink-0">
            <Logo className="h-8" />
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => {
              const active = path === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                    active
                      ? "text-[#06132A]"
                      : "text-[#4B5563] hover:text-[#06132A]"
                  }`}
                >
                  {l.label}
                  {active && (
                    <motion.div
                      layoutId="navdot"
                      className="absolute -bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-[#FF4D17]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-2">
            <Button
              asChild
              size="sm"
              className="hidden sm:inline-flex bg-[#FF4D17] hover:bg-[#E04A10] text-white border-0 font-semibold rounded-full px-5"
            >
              <Link to="/contact">Book Consultation</Link>
            </Button>
            <button
              onClick={() => setOpen((s) => !s)}
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[#EEF2F7] transition"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5 text-[#06132A]" /> : <Menu className="h-5 w-5 text-[#06132A]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-[#D9DEE7] bg-white"
          >
            <div className="px-4 py-3 space-y-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-medium ${
                    path === l.to
                      ? "bg-[#EEF2F7] text-[#06132A]"
                      : "text-[#4B5563] hover:bg-[#F7F8FA]"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <div className="pt-2 pb-1">
                <Button
                  asChild
                  className="w-full bg-[#FF4D17] hover:bg-[#E04A10] text-white font-semibold rounded-full"
                >
                  <Link to="/contact" onClick={() => setOpen(false)}>Book Consultation</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
