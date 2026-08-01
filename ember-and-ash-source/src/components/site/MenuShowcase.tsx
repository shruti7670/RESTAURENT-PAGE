import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { DISHES, type Dish } from "@/lib/restaurant";
import { DrawLine, SplitHeading } from "./SplitHeading";

function DishCard({ dish, index }: { dish: Dish; index: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  return (
    <motion.article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }}
      transition={{
        delay: index * 0.12,
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
        delayChildren: index * 0.12,
      }}
      className="group relative w-[78vw] shrink-0 snap-center sm:w-[22rem]"
      style={{ perspective: 1200 }}
      data-cursor="hover"
    >
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        className="relative rounded-lg border border-border/70 bg-card/70 p-3 shadow-[var(--shadow-deep)] transition-shadow duration-500 group-hover:shadow-[var(--shadow-ember)]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="relative overflow-hidden rounded-md">
          <motion.img
            src={dish.image}
            alt={dish.name}
            loading="lazy"
            width={912}
            height={1104}
            className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
            variants={{
              hidden: { clipPath: "inset(0 0 100% 0)" },
              show: { clipPath: "inset(0 0 0% 0)" },
            }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ash/85 via-transparent to-transparent" />
          <span className="shimmer absolute left-3 top-3 rounded-full border border-accent/50 bg-ash/70 px-3 py-1 text-[0.62rem] uppercase tracking-[0.22em] text-accent">
            {dish.tag}
          </span>
          <span className="pointer-events-none absolute bottom-3 right-3 translate-x-6 rounded-full bg-accent px-4 py-1.5 text-[0.62rem] uppercase tracking-[0.2em] text-accent-foreground opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
            View details
          </span>
        </div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="px-2 pb-3 pt-5"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl leading-tight">{dish.name}</h3>
            <span className="shimmer rounded-sm bg-secondary px-2 py-1 font-display text-lg text-accent">
              {dish.price}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{dish.description}</p>
        </motion.div>
      </motion.div>
    </motion.article>

  );
}

export function MenuShowcase() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const patternY = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);
  const patternRotate = useTransform(scrollYProgress, [0, 1], [0, 42]);

  return (
    <section id="menu" ref={ref} className="relative isolate overflow-hidden py-28 sm:py-36">
      {!reduce && (
        <motion.div
          aria-hidden
          style={{ y: patternY, rotate: patternRotate }}
          className="pointer-events-none absolute -right-40 top-10 -z-10 size-[42rem] opacity-[0.07]"
        >
          <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" className="text-accent">
            <circle cx="100" cy="100" r="96" strokeWidth="0.6" />
            <circle cx="100" cy="100" r="70" strokeWidth="0.6" />
            <circle cx="100" cy="100" r="44" strokeWidth="0.6" />
            {Array.from({ length: 18 }, (_, i) => (
              <line
                key={i}
                x1="100"
                y1="100"
                x2={(100 + 96 * Math.cos((i * Math.PI) / 9)).toFixed(2)}
                y2={(100 + 96 * Math.sin((i * Math.PI) / 9)).toFixed(2)}
                strokeWidth="0.4"
              />
            ))}
          </svg>
        </motion.div>
      )}

      <div className="mx-auto max-w-7xl px-6">
        <p className="eyebrow mb-5">The board</p>
        <SplitHeading
          text="Our Signature Dishes"
          className="max-w-3xl font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[1.02]"
        />
        <DrawLine className="mt-7 w-40" />
        <p className="mt-7 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Everything passes over oak and grapevine embers. The menu changes as the market does —
          these four never leave.
        </p>
      </div>

      <div className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 [scrollbar-width:none] sm:mx-auto sm:max-w-7xl [&::-webkit-scrollbar]:hidden">
        {DISHES.map((dish, i) => (
          <DishCard key={dish.name} dish={dish} index={i} />
        ))}
      </div>
      <p className="mx-auto max-w-7xl px-6 text-[0.68rem] uppercase tracking-[0.24em] text-smoke">
        Scroll sideways →
      </p>
    </section>
  );
}
