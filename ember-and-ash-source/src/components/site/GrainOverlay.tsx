import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Film grain + vignette that fades in on load and thickens slightly on scroll. */
export function GrainOverlay() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 1], [0.16, 0.3]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      {reduce ? (
        <div className="absolute inset-0 grain-layer opacity-[0.14] mix-blend-overlay" />
      ) : (
        <motion.div
          className="absolute inset-0 grain-layer mix-blend-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.16 }}
          style={{ opacity }}
          transition={{ duration: 2.4, ease: "easeOut" }}
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, oklch(0.08 0.008 55 / 0.55) 100%)",
        }}
      />
    </div>
  );
}
