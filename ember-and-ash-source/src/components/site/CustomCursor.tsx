import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Film-set cursor: a small ember dot with a trailing ring that expands over
 * interactive elements. Hidden on touch devices and when reduce-motion is set.
 */
export function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<"idle" | "hover" | "text">("idle");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 220, damping: 26, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 220, damping: 26, mass: 0.5 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement | null;
      if (el?.closest("[data-cursor='text']")) setVariant("text");
      else if (el?.closest("a, button, input, textarea, select, [data-cursor='hover']"))
        setVariant("hover");
      else setVariant("idle");
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  if (!enabled) return null;

  const ring =
    variant === "hover"
      ? { width: 58, height: 58, opacity: 1, borderWidth: 1 }
      : variant === "text"
        ? { width: 12, height: 40, opacity: 0.9, borderWidth: 1 }
        : { width: 30, height: 30, opacity: 0.6, borderWidth: 1 };

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <motion.span
        className="absolute rounded-full border border-accent"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={ring}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
      />
      <motion.span
        className="absolute size-1.5 rounded-full bg-primary"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: variant === "hover" ? 0.4 : 1 }}
      />
    </div>
  );
}
