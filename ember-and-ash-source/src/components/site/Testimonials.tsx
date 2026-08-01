import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PRESS, TESTIMONIALS } from "@/lib/restaurant";
import { DrawLine } from "./SplitHeading";

const PHRASES: readonly [string, ...string[]] = [
  "What Our Guests Say",
  "Why They Come Back",
  "What Stays With Them",
];

const phraseAt = (i: number) => PHRASES[i % PHRASES.length] ?? PHRASES[0];

function TypeCycle() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(reduce ? PHRASES[0].length : 0);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const current = phraseAt(index);
    const tick = window.setTimeout(
      () => {
        if (!erasing) {
          if (count < current.length) setCount(count + 1);
          else setErasing(true);
        } else {
          if (count > 0) setCount(count - 1);
          else {
            setErasing(false);
            setIndex((i) => (i + 1) % PHRASES.length);
          }
        }
      },
      erasing ? 34 : count === phraseAt(index).length ? 2400 : 62,
    );
    return () => window.clearTimeout(tick);
  }, [count, erasing, index, reduce]);

  return (
    <h2 className="font-display text-[clamp(2.1rem,5.8vw,4.4rem)] leading-[1.05]">
      <span className="sr-only">What our guests say</span>
      <span aria-hidden>{phraseAt(index).slice(0, count)}</span>
      <span
        aria-hidden
        className="ml-1 inline-block h-[0.9em] w-[2px] translate-y-[0.08em] bg-accent"
        style={{ animation: "caret-blink 1s step-end infinite" }}
      />
    </h2>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }, (_, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 20 20"
          className="size-3.5 text-accent"
          fill="currentColor"
          aria-hidden
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.09, type: "spring", stiffness: 400, damping: 12 }}
        >
          <path d="M10 1.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.7 1-5.8L1.5 7.6l5.9-.8L10 1.5Z" />
        </motion.svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <p className="eyebrow mb-5">Guests</p>
        <TypeCycle />
        <DrawLine className="mt-7 w-24" />

        <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.li
              key={t.name}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: i * 0.12, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ rotateX: -4, rotateY: 5 }}
              style={{ transformStyle: "preserve-3d", perspective: 900 }}
              className="group relative rounded-lg border border-border/70 bg-card/60 p-7 shadow-[var(--shadow-deep)] transition-shadow duration-500 hover:shadow-[var(--shadow-ember)]"
              data-cursor="hover"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="absolute right-5 top-5 size-7 text-primary/40 transition-all duration-500 group-hover:rotate-12 group-hover:text-primary group-hover:drop-shadow-[0_0_12px_oklch(0.65_0.185_42/0.6)]"
                fill="currentColor"
              >
                <path d="M9.5 6C6.4 7.6 4.5 10.4 4.5 13.6 4.5 16.1 6 18 8.3 18c2 0 3.5-1.4 3.5-3.3 0-1.9-1.3-3.2-3.1-3.2-.3 0-.6 0-.8.1.4-1.6 1.7-3 3.3-3.9L9.5 6Zm8.2 0c-3.1 1.6-5 4.4-5 7.6 0 2.5 1.5 4.4 3.8 4.4 2 0 3.5-1.4 3.5-3.3 0-1.9-1.3-3.2-3.1-3.2-.3 0-.6 0-.8.1.4-1.6 1.7-3 3.3-3.9L17.7 6Z" />
              </svg>
              <Stars count={t.stars} />
              <blockquote className="mt-5 font-display text-xl leading-snug" data-cursor="text">
                “{t.quote}”
              </blockquote>
              <footer className="mt-6 border-t border-border/60 pt-4">
                <p className="text-sm text-foreground">{t.name}</p>
                <p className="mt-1 text-[0.68rem] uppercase tracking-[0.22em] text-smoke">
                  {t.role}
                </p>
              </footer>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="mt-20 flex flex-col gap-5">
        {[0, 1].map((row) => (
          <div key={row} className="group relative overflow-hidden">
            <div
              className="marquee-track flex w-max gap-14 group-hover:[animation-play-state:paused]"
              style={{
                animationDuration: row === 0 ? "38s" : "56s",
                animationDirection: row === 0 ? "normal" : "reverse",
              }}
            >
              {[...PRESS, ...PRESS].map((name, i) => (
                <span
                  key={`${name}-${i}`}
                  className="relative shrink-0 cursor-default font-display text-2xl text-smoke transition-all duration-300 hover:scale-110 hover:text-accent [&:hover>span]:opacity-100"
                >
                  {name}
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm border border-border bg-popover px-2 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground opacity-0 transition-opacity duration-300">
                    Featured in {name}
                  </span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
