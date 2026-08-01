import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { NAV_LINKS, RESTAURANT } from "@/lib/restaurant";

function EmberMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="none">
      <path
        d="M16 3c3.4 5.2 8.6 7.4 8.6 14A8.6 8.6 0 0 1 16 25.6 8.6 8.6 0 0 1 7.4 17C7.4 10.4 12.6 8.2 16 3Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M16 12c1.7 2.6 3.4 3.6 3.4 6.4A3.4 3.4 0 0 1 16 21.8a3.4 3.4 0 0 1-3.4-3.4c0-2.8 1.7-3.8 3.4-6.4Z"
        fill="currentColor"
        opacity="0.85"
      />
    </svg>
  );
}

export function Header() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 48));
    return () => unsub();
  }, [scrollY]);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "surface-glass py-3" : "py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6">
          <button
            onClick={() => go("#top")}
            className="flex items-center gap-3 text-left"
            aria-label={`${RESTAURANT.name} — back to top`}
          >
            <EmberMark
              className={`text-primary transition-all duration-500 ${
                scrolled ? "size-7" : "size-9"
              }`}
            />
            <span
              className={`font-display leading-none transition-all duration-500 ${
                scrolled ? "text-lg" : "text-2xl"
              }`}
            >
              Ember <span className="text-accent">&amp;</span> Ash
            </span>
          </button>

          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.href}
                onClick={() => go(link.href)}
                initial={{ y: -14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.35 + i * 0.07, duration: 0.6 }}
                aria-current={active === link.href ? "true" : undefined}
                className={`link-underline relative text-[0.78rem] uppercase tracking-[0.2em] transition-colors ${
                  active === link.href
                    ? "text-accent [text-shadow:0_0_16px_oklch(0.81_0.125_85/0.5)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {active === link.href && (
                  <span className="bouncing-dot absolute -bottom-3 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent" />
                )}
              </motion.button>
            ))}
            <button
              onClick={() => go("#reservations")}
              className="rounded-full border border-primary/60 px-5 py-2 text-[0.72rem] uppercase tracking-[0.2em] text-primary-glow transition-all hover:border-primary hover:bg-primary/15 hover:shadow-[var(--shadow-ember)]"
            >
              Order Online
            </button>
          </nav>

          <button
            className="relative z-50 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <svg viewBox="0 0 32 32" className="size-8 text-foreground" fill="none">
              <motion.path
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                animate={{ d: open ? "M9 9 L23 23" : "M7 12 L25 12" }}
                transition={{ duration: 0.35 }}
              />
              <motion.path
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                animate={{ d: open ? "M23 9 L9 23" : "M7 20 L25 20" }}
                transition={{ duration: 0.35 }}
              />
            </svg>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-ash/90 backdrop-blur-xl" />
            <div className="grain-layer absolute inset-0 opacity-25 mix-blend-overlay" />
            <nav
              aria-label="Mobile"
              className="relative flex h-full flex-col items-center justify-center gap-7"
            >
              {[...NAV_LINKS, { label: "Order Online", href: "#reservations" }].map(
                (link, i) => (
                  <motion.button
                    key={link.label}
                    onClick={() => go(link.href)}
                    initial={{ opacity: 0, y: 26, rotate: i % 2 ? 5 : -5 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    exit={{ opacity: 0, y: 18 }}
                    transition={{ delay: 0.06 * i, type: "spring", stiffness: 220, damping: 20 }}
                    className="font-display text-4xl text-foreground"
                  >
                    {link.label}
                  </motion.button>
                ),
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
