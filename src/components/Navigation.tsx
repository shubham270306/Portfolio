"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { navItems } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useScrollProgress";
import { useMemo, useState } from "react";

export default function Navigation() {
  const sectionIds = useMemo(() => ["hero", ...navItems.map((item) => item.id)], []);
  const activeSection = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-dark-surface/80 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo / Brand */}
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2 group"
            aria-label="Go to top"
          >
            {/* Location pin icon */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-glow to-sunset-orange flex items-center justify-center shadow-[0_0_15px_rgba(255,140,0,0.3)] group-hover:shadow-[0_0_25px_rgba(255,140,0,0.5)] transition-shadow duration-300">
              <svg
                className="w-4 h-4 text-dark-surface"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
            </div>
            <span
              className="text-lg font-bold text-warm-white tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              road<span className="text-amber-glow">.</span>map
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${
                  activeSection === item.id
                    ? "text-sun-gold"
                    : "text-warm-white/60 hover:text-warm-white"
                }`}
                aria-label={`Navigate to ${item.label}`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-amber-glow to-sunset-orange rounded-full"
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToSection("contact")}
              className="hidden md:inline-flex px-5 py-2 rounded-full bg-gradient-to-r from-amber-glow to-sunset-orange text-dark-surface text-sm font-bold tracking-wide hover:shadow-[0_0_25px_rgba(255,140,0,0.4)] transition-all duration-300 hover:scale-105"
            >
              Let&apos;s Talk
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
              aria-label="Toggle mobile menu"
            >
              <motion.span
                className="w-5 h-0.5 bg-warm-white/80 rounded-full"
                animate={mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="w-5 h-0.5 bg-warm-white/80 rounded-full"
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="w-5 h-0.5 bg-warm-white/80 rounded-full"
                animate={mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className="md:hidden overflow-hidden"
          initial={false}
          animate={mobileOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="px-6 pb-6 space-y-1 bg-dark-surface/95 backdrop-blur-xl border-t border-white/5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeSection === item.id
                    ? "text-sun-gold bg-sun-gold/10"
                    : "text-warm-white/60 hover:text-warm-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full mt-2 px-4 py-3 rounded-full bg-gradient-to-r from-amber-glow to-sunset-orange text-dark-surface text-sm font-bold"
            >
              Let&apos;s Talk
            </button>
          </div>
        </motion.div>
      </motion.nav>
    </>
  );
}
