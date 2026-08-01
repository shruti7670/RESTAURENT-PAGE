import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import heroFire from "@/assets/hero-fire.jpg";
import { RESTAURANT } from "@/lib/restaurant";
import { MagneticButton } from "./MagneticButton";

function Typewriter({ text, delay = 1.6 }: { text: string; delay?: number }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? text.length : 0);

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    let interval: number | undefined;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length && interval) window.clearInterval(interval);
      }, 42);
    }, delay * 1000);
    return () => {
      window.clearTimeout(start);
      if (interval) window.clearInterval(interval);
    };
  }, [text, delay, reduce]);

  const done = count >= text.length;

  return (
    <p
      className={`font-sans text-sm tracking-[0.18em] text-muted-foreground sm:text-base ${
        done ? "glow-pulse" : ""
      }`}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>{text.slice(0, count)}</span>
      {!done && (
        <span
          aria-hidden
          className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-accent"
          style={{ animation: "caret-blink 1s step-end infinite" }}
        />
      )}
    </p>
  );
}

function Embers() {
  const reduce = useReducedMotion();
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: (i * 37) % 100,
        size: 2 + ((i * 7) % 5),
        duration: 12 + ((i * 5) % 11),
        delay: (i * 1.3) % 14,
        drift: ((i % 5) - 2) * 34,
      })),
    [],
  );

  if (reduce) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute bottom-0 rounded-full bg-primary-glow blur-[1px]"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            ["--drift-x" as string]: `${p.drift}px`,
            animation: `drift-up ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const bgY = useTransform(scrollYProgress, [0, 0.35], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.35], [1.08, 1.22]);
  const contentY = useTransform(scrollYProgress, [0, 0.3], ["0%", "-30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  const letters = RESTAURANT.name.split("");

  const scrollTo = (id: string) =>
    document
      .querySelector(id)
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });

  return (
    <section id="top" className="relative isolate h-dvh min-h-[38rem] overflow-hidden">
      <motion.div
        className="absolute inset-0 -z-20"
        {...(reduce ? {} : { style: { y: bgY, scale: bgScale } })}
      >
        <img
          src={heroFire}
          alt="Chef working a live-fire grill in the Ember & Ash kitchen"
          width={1920}
          height={1280}
          className="size-full object-cover"
        />
      </motion.div>

      <div className="veil hue-drift absolute inset-0 -z-10" />
      <Embers />

      <motion.div
        {...(reduce ? {} : { style: { y: contentY, opacity: contentOpacity } })}
        className="relative flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <svg viewBox="0 0 40 40" className="size-12 text-primary" fill="none" aria-hidden>
            <path
              d="M20 4c4.2 6.5 10.8 9.2 10.8 17.5A10.8 10.8 0 0 1 20 32.3 10.8 10.8 0 0 1 9.2 21.5C9.2 13.2 15.8 10.5 20 4Z"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <path
              d="M20 15c2.1 3.3 4.3 4.6 4.3 8a4.3 4.3 0 0 1-8.6 0c0-3.4 2.2-4.7 4.3-8Z"
              fill="currentColor"
            />
          </svg>
        </motion.div>

        <p className="eyebrow mb-5">
          {RESTAURANT.cuisine} · {RESTAURANT.city}
        </p>

        <h1 className="flex flex-wrap justify-center overflow-hidden font-display text-[clamp(2.9rem,11vw,7.5rem)] leading-[0.95]">
          <span className="sr-only">{RESTAURANT.name}</span>
          {letters.map((ch, i) => (
            <motion.span
              key={`${ch}-${i}`}
              aria-hidden
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.35 + i * 0.055,
                type: "spring",
                stiffness: 260,
                damping: 16,
              }}
              className={ch === "&" ? "px-2 text-accent" : ""}
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          ))}
        </h1>

        <div className="mt-6 max-w-xl">
          <Typewriter text={RESTAURANT.tagline} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-11 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton onClick={() => scrollTo("#reservations")}>
            Reserve a Table
          </MagneticButton>
          <button
            onClick={() => scrollTo("#menu")}
            className="link-underline text-[0.72rem] uppercase tracking-[0.26em] text-muted-foreground transition-colors hover:text-accent"
          >
            See the menu
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          {...(reduce ? {} : { animate: { y: [0, 10, 0] } })}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="h-12 w-px bg-gradient-to-b from-accent/80 to-transparent"
        />
      </motion.div>
    </section>
  );
}
