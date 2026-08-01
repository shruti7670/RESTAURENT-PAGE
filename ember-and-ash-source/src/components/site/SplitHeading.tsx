import { motion, useReducedMotion } from "framer-motion";

const wordVariants = {
  hidden: { y: "115%" },
  show: { y: 0 },
};

/**
 * Split-text reveal: each word slides up out of an overflow-hidden mask.
 * The IntersectionObserver is attached to the *wrapper* — the words themselves
 * are clipped by their mask, so observing them directly never fires.
 */
export function SplitHeading({
  text,
  className = "",
  as: Tag = "h2",
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h2" | "h3";
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        className="flex flex-wrap gap-x-[0.28em]"
        initial={reduce ? "show" : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        transition={{ delayChildren: delay, staggerChildren: 0.08 }}
      >
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.08em]">
            <motion.span
              className="inline-block"
              variants={wordVariants}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Thin rule that draws itself when scrolled into view. */
export function DrawLine({ className = "" }: { className?: string }) {
  return (
    <motion.span
      aria-hidden
      className={`block h-px origin-left bg-accent/70 ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
