import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type Ripple = { id: number; x: number; y: number };

/**
 * Magnetic CTA: SVG stroke draws itself on mount, the button pulls toward the
 * cursor, a liquid fill rises on hover and a ripple blooms from the click point.
 */
export function MagneticButton({
  children,
  onClick,
  variant = "ember",
  className = "",
  type = "button",
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "ember" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 18 });
  const y = useSpring(my, { stiffness: 260, damping: 18 });

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      {...(reduce ? {} : { style: { x, y } })}
      onPointerMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set(((e.clientX - (r.left + r.width / 2)) / r.width) * 18);
        my.set(((e.clientY - (r.top + r.height / 2)) / r.height) * 14);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      onClick={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (r && !reduce) {
          const id = Date.now();
          setRipples((p) => [...p, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
          window.setTimeout(() => setRipples((p) => p.filter((d) => d.id !== id)), 700);
        }
        onClick?.();
      }}
      whileTap={{ scale: 0.96 }}
      className={`group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full px-9 py-4 text-[0.74rem] uppercase tracking-[0.26em] transition-shadow duration-500 disabled:opacity-60 ${
        variant === "ember"
          ? "text-foreground hover:shadow-[var(--shadow-ember)]"
          : "text-muted-foreground hover:text-foreground"
      } ${className}`}
    >
      <svg
        aria-hidden
        className="absolute inset-0 -z-10 size-full"
        viewBox="0 0 240 60"
        preserveAspectRatio="none"
      >
        <motion.rect
          x="1"
          y="1"
          width="238"
          height="58"
          rx="29"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 1.6, delay: 0.9, ease: "easeInOut" }}
        />
      </svg>

      {variant === "ember" && (
        <span
          aria-hidden
          className="absolute inset-0 -z-10 translate-y-full transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
          style={{ background: "var(--gradient-ember)", opacity: 0.9 }}
        />
      )}

      {ripples.map((r) => (
        <motion.span
          key={r.id}
          aria-hidden
          className="pointer-events-none absolute -z-10 rounded-full bg-accent/50"
          style={{ left: r.x, top: r.y, translateX: "-50%", translateY: "-50%" }}
          initial={{ width: 0, height: 0, opacity: 0.7 }}
          animate={{ width: 420, height: 420, opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
      ))}

      <span className="relative transition-colors duration-500 group-hover:text-primary-foreground">
        {children}
      </span>
    </motion.button>
  );
}
