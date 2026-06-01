import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingCTAs() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 20, pointerEvents: show ? "auto" : "none" }}
      transition={{ duration: 0.4 }}
      className="fixed bottom-6 right-4 sm:right-6 z-40 flex flex-col gap-3"
    >
      <a
        href="https://wa.me/254716277113"
        target="_blank"
        rel="noreferrer"
        className="group flex items-center gap-2 rounded-full bg-[#25D366] pl-4 pr-5 py-3 text-white text-sm font-medium hover:scale-105 transition-transform shadow-lg"
      >
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/5/5e/WhatsApp_icon.png" 
          alt="WhatsApp" 
          className="h-5 w-5 object-contain" 
        />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
      <a
        href="tel:+254700000000"
        className="flex items-center gap-2 rounded-full bg-[#FF4D17] pl-4 pr-5 py-3 text-[#06132A] text-sm font-semibold hover:scale-105 transition-transform"
      >
        <Phone className="h-5 w-5" />
        <span className="hidden sm:inline">Call us</span>
      </a>
    </motion.div>
  );
}
