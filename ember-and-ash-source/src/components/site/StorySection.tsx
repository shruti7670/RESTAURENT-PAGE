import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import story1 from "@/assets/story-1.jpg";
import story2 from "@/assets/story-2.jpg";
import story3 from "@/assets/story-3.jpg";
import { DrawLine, SplitHeading } from "./SplitHeading";

const PARAGRAPHS: { text: string; highlight?: string }[] = [
  {
    text: "We opened in a former ironworks on Flanders Street with one piece of equipment that mattered: a five-foot hearth we built by hand.",
  },
  {
    text: "Every plate begins with wood. Oak for beef, grapevine for fish, applewood for anything sweet. Nothing is finished on a burner.",
    highlight: "Every plate begins with wood.",
  },
  {
    text: "Our vegetables come from four farms inside a ninety-mile radius, picked the morning we cook them — locally sourced, seasonally stubborn.",
    highlight: "locally sourced",
  },
  {
    text: "The recipes are a family tradition carried from a village kitchen in Getaria, translated to an Oregon winter and a room full of strangers who become regulars.",
    highlight: "family tradition",
  },
];

function Paragraph({ item, index }: { item: (typeof PARAGRAPHS)[number]; index: number }) {
  const parts = item.highlight ? item.text.split(item.highlight) : [item.text];

  return (
    <motion.p
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 0.9, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="text-[0.98rem] leading-[1.85] text-muted-foreground"
    >
      {parts[0]}
      {item.highlight && (
        <motion.strong
          initial={{ color: "oklch(0.72 0.02 75)", scale: 1 }}
          whileInView={{ color: "oklch(0.81 0.125 85)", scale: 1.02 }}
          viewport={{ once: true, margin: "-25%" }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="inline-block font-normal"
        >
          {item.highlight}
        </motion.strong>
      )}
      {parts[1]}
    </motion.p>
  );
}

function CollageImage({
  src,
  caption,
  className,
  delay,
  width,
  height,
}: {
  src: string;
  caption: string;
  className: string;
  delay: number;
  width: number;
  height: number;
}) {
  return (
    <motion.figure
      className={`group relative overflow-hidden rounded-md border border-border/60 ${className}`}
      initial={{ clipPath: "inset(0 0 0 100%)" }}
      whileInView={{ clipPath: "inset(0 0 0 0%)" }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
      data-cursor="hover"
    >
      <div className="float-slow size-full" style={{ animationDelay: `${delay * 2}s` }}>
        <img
          src={src}
          alt={caption}
          loading="lazy"
          width={width}
          height={height}
          className="size-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
        />
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-ash/80 px-4 py-3 text-[0.7rem] uppercase tracking-[0.2em] text-accent opacity-0 blur-sm backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-hover:blur-0">
        {caption}
      </figcaption>
    </motion.figure>
  );
}

export function StorySection() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const iconTop = useTransform(progress, [0, 1], ["0%", "100%"]);
  const scaleY = useTransform(progress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      ref={ref}
      className="relative border-y border-border/60 bg-ash/60 py-28 sm:py-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="relative">
          {!reduce && (
            <div
              aria-hidden
              className="absolute -left-6 top-2 hidden h-[calc(100%-1rem)] w-px bg-border sm:block"
            >
              <motion.div
                className="absolute inset-x-0 top-0 h-full origin-top bg-accent/80"
                style={{ scaleY }}
              />
              <motion.span
                className="absolute -left-2 text-accent"
                style={{ top: iconTop, translateY: "-50%" }}
              >
                <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden>
                  <path d="M8 1c2.2 2.2 4 3.4 4 6a4 4 0 0 1-8 0c0-2.6 1.8-3.8 4-6Z" />
                </svg>
              </motion.span>
            </div>
          )}

          <p className="eyebrow mb-5">Our story</p>
          <SplitHeading
            text="Fire first, everything else after"
            className="font-display text-[clamp(2.1rem,5.4vw,4rem)] leading-[1.04]"
          />
          <DrawLine className="mt-7 w-28" />
          <div className="mt-8 flex flex-col gap-6" data-cursor="text">
            {PARAGRAPHS.map((p, i) => (
              <Paragraph key={p.text} item={p} index={i} />
            ))}
          </div>
          <p className="mt-9 font-display text-2xl text-accent">— Iker Aldaz, Chef & Owner</p>
        </div>

        <div className="grid grid-cols-2 grid-rows-[14rem_11rem_9rem] gap-4 sm:grid-rows-[18rem_13rem_10rem]">
          <CollageImage
            src={story1}
            caption="Plating over the hearth"
            className="col-span-1 row-span-2"
            delay={0}
            width={800}
            height={1104}
          />
          <CollageImage
            src={story2}
            caption="Market haul, Tuesday"
            className="col-span-1 row-span-1"
            delay={0.15}
            width={816}
            height={816}
          />
          <CollageImage
            src={story3}
            caption="The room at 8pm"
            className="col-span-1 row-span-2"
            delay={0.3}
            width={800}
            height={912}
          />
        </div>
      </div>
    </section>
  );
}
