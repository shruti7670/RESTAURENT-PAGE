import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HOURS, RESTAURANT } from "@/lib/restaurant";

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M12 7.6A4.4 4.4 0 1 0 16.4 12 4.4 4.4 0 0 0 12 7.6Zm0 7.2A2.8 2.8 0 1 1 14.8 12 2.8 2.8 0 0 1 12 14.8ZM17.9 6.1a1 1 0 1 1-1 1 1 1 0 0 1 1-1ZM12 3.6c-2.3 0-2.6 0-3.5.05a4.9 4.9 0 0 0-4.85 4.85C3.6 9.4 3.6 9.7 3.6 12s0 2.6.05 3.5a4.9 4.9 0 0 0 4.85 4.85c.9.05 1.2.05 3.5.05s2.6 0 3.5-.05a4.9 4.9 0 0 0 4.85-4.85c.05-.9.05-1.2.05-3.5s0-2.6-.05-3.5A4.9 4.9 0 0 0 15.5 3.65C14.6 3.6 14.3 3.6 12 3.6Zm6.75 11.83a3.3 3.3 0 0 1-3.32 3.32c-.86.04-1.13.05-3.43.05s-2.57-.01-3.43-.05a3.3 3.3 0 0 1-3.32-3.32C5.21 14.57 5.2 14.3 5.2 12s.01-2.57.05-3.43A3.3 3.3 0 0 1 8.57 5.25C9.43 5.21 9.7 5.2 12 5.2s2.57.01 3.43.05a3.3 3.3 0 0 1 3.32 3.32c.04.86.05 1.13.05 3.43s-.01 2.57-.05 3.43Z",
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    path: "M13.5 21v-7.3h2.5l.4-2.9h-2.9V9c0-.8.2-1.4 1.4-1.4h1.5V5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8v2.9h2.5V21h3Z",
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    path: "M15.6 3h-2.7v11.1a2.2 2.2 0 1 1-1.6-2.1V9.2a5 5 0 1 0 4.3 5V8.6a5.4 5.4 0 0 0 3.1 1V6.9a2.9 2.9 0 0 1-3.1-2.6V3Z",
  },
];

const CONFETTI = ["🌿", "★", "🍴", "🔥", "🍋", "✦"];

function FooterHeading({ children }: { children: string }) {
  return (
    <div className="mb-5">
      <motion.h3
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-[0.68rem] uppercase tracking-[0.26em] text-accent"
      >
        {children}
      </motion.h3>
      <motion.span
        aria-hidden
        className="mt-3 block h-px w-14 origin-left bg-border"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.15 }}
      />
    </div>
  );
}

export function SiteFooter() {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [focused, setFocused] = useState(false);
  const [burst, setBurst] = useState(false);
  const lifted = focused || email.length > 0;

  const signup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) return;
    setBurst(true);
    setEmail("");
    window.setTimeout(() => setBurst(false), 1600);
  };

  return (
    <footer id="contact" className="relative border-t border-border/60 bg-ash pt-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <FooterHeading>Find us</FooterHeading>
          <address className="not-italic text-sm leading-relaxed text-muted-foreground">
            {RESTAURANT.address}
          </address>
          <div
            className="mt-5 h-32 overflow-hidden rounded-md border border-border/60"
            role="img"
            aria-label="Map of the Pearl District location"
          >
            <svg viewBox="0 0 200 120" className="size-full text-border" aria-hidden>
              <rect width="200" height="120" fill="oklch(0.19 0.014 55)" />
              {[20, 55, 90, 125].map((y) => (
                <line key={y} x1="0" y1={y} x2="200" y2={y} stroke="currentColor" strokeWidth="1" />
              ))}
              {[30, 75, 120, 165].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="120" stroke="currentColor" strokeWidth="1" />
              ))}
              <circle cx="120" cy="55" r="5" fill="var(--ember)" />
              <circle cx="120" cy="55" r="12" fill="none" stroke="var(--ember)" strokeWidth="0.8" />
            </svg>
          </div>
        </div>

        <div>
          <FooterHeading>Hours</FooterHeading>
          <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
            {HOURS.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className="text-smoke">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Contact</FooterHeading>
          <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
            <li>
              <a className="link-underline" href={`tel:${RESTAURANT.phone.replace(/\D/g, "")}`}>
                {RESTAURANT.phone}
              </a>
            </li>
            <li>
              <a className="link-underline" href={`mailto:${RESTAURANT.email}`}>
                {RESTAURANT.email}
              </a>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noreferrer"
                className="group relative grid size-11 place-items-center rounded-full border border-border/70 text-muted-foreground transition-all duration-400 hover:rotate-6 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                  <path d={s.path} />
                </svg>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-full border border-primary/70 opacity-0 transition-all duration-700 group-hover:scale-150 group-hover:opacity-0 group-hover:[transition-duration:700ms] group-active:scale-100 group-active:opacity-100"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="relative">
          <FooterHeading>Newsletter</FooterHeading>
          <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
            Menu changes, hearth dinners and the odd bottle we could not keep to ourselves.
          </p>
          <form onSubmit={signup} className="relative pt-6">
            <label
              htmlFor="newsletter"
              className={`pointer-events-none absolute left-0 transition-all duration-300 ${
                lifted
                  ? "top-0 text-[0.6rem] uppercase tracking-[0.24em] text-accent"
                  : "top-7 text-sm text-muted-foreground"
              }`}
            >
              Email address
            </label>
            <input
              id="newsletter"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              className="w-full border-b border-border bg-transparent pb-2 pr-24 pt-1 outline-none"
            />
            <span
              aria-hidden
              className={`absolute bottom-0 left-0 h-px w-full origin-left bg-accent transition-transform duration-500 ${
                lifted ? "scale-x-100" : "scale-x-0"
              }`}
            />
            <button
              type="submit"
              className="absolute bottom-2 right-0 text-[0.65rem] uppercase tracking-[0.22em] text-accent transition-opacity hover:opacity-70"
            >
              Sign up
            </button>
          </form>

          <AnimatePresence>
            {burst &&
              !reduce &&
              CONFETTI.map((icon, i) => (
                <motion.span
                  key={`${icon}-${i}`}
                  aria-hidden
                  className="pointer-events-none absolute bottom-2 left-1/2 text-lg"
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.6 }}
                  animate={{
                    opacity: 0,
                    x: (i - CONFETTI.length / 2) * 34,
                    y: -70 - (i % 3) * 26,
                    scale: 1.1,
                    rotate: (i % 2 ? 1 : -1) * 90,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.4, ease: "easeOut" }}
                >
                  {icon}
                </motion.span>
              ))}
          </AnimatePresence>
          <p aria-live="polite" className="mt-3 text-xs text-accent">
            {burst ? "You are on the list." : ""}
          </p>
        </div>
      </div>

      <div className="mt-20 overflow-hidden border-t border-border/50">
        <svg viewBox="0 0 480 40" className="h-10 w-full text-primary/70" fill="none" aria-hidden>
          <path
            d="M0 20h40l8-12 8 24 8-12h40l8-14 8 28 8-14h40l8-12 8 24 8-12h40l8-14 8 28 8-14h40l8-12 8 24 8-12h40l8-14 8 28 8-14h40"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="240 240"
            style={reduce ? undefined : { animation: "heartbeat-wave 6s linear infinite" }}
          />
        </svg>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 pb-10 text-[0.65rem] uppercase tracking-[0.22em] text-smoke sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {RESTAURANT.name}
        </p>
        <p>{RESTAURANT.city}</p>
      </div>
    </footer>
  );
}
