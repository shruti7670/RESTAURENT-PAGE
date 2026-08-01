import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DrawLine } from "./SplitHeading";
import { MagneticButton } from "./MagneticButton";

const SLOTS = ["5:30pm", "6:00pm", "6:45pm", "7:30pm", "8:15pm", "9:00pm", "9:45pm"];

function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  valid,
  ...rest
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  valid: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "id" | "type">) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  return (
    <div className="relative pt-6">
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-0 origin-left transition-all duration-300 ${
          lifted
            ? "top-0 text-[0.62rem] uppercase tracking-[0.24em] text-accent"
            : "top-7 text-sm text-muted-foreground"
        }`}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full border-b border-border bg-transparent pb-2 pt-1 text-foreground outline-none"
        {...rest}
      />
      <span
        aria-hidden
        className={`absolute bottom-0 left-0 h-px origin-left bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          focused || value ? "scale-x-100" : "scale-x-0"
        } w-full`}
      />
      {valid && (
        <motion.svg
          viewBox="0 0 24 24"
          className="absolute bottom-2 right-0 size-4 text-accent"
          fill="none"
          aria-hidden
        >
          <motion.path
            d="M4 13l5 5L20 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        </motion.svg>
      )}
    </div>
  );
}

export function Reservations() {
  const reduce = useReducedMotion();
  const [form, setForm] = useState({ date: "", guests: "2", name: "", contact: "" });
  const [slot, setSlot] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));
  const emailOk = /\S+@\S+\.\S+/.test(form.contact) || /^[\d\s()+-]{9,}$/.test(form.contact);
  const canSubmit = Boolean(form.date && slot && form.name.length > 1 && emailOk);

  const days = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 14 }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      return d;
    });
  }, []);

  const headline = "Reserve Your Table".split("");

  const submit = () => {
    if (!canSubmit || status !== "idle") return;
    setStatus("loading");
    window.setTimeout(() => setStatus("done"), 1400);
  };

  return (
    <section id="reservations" className="relative isolate overflow-hidden bg-ash py-28 sm:py-36">
      <div
        aria-hidden
        className="spotlight pointer-events-none absolute -top-1/3 left-1/2 -z-10 h-[46rem] w-[46rem] -translate-x-1/2 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.65 0.185 42 / 0.5) 0%, transparent 68%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6">
        <p className="eyebrow mb-5">Reservations</p>
        <motion.h2
          className="flex flex-wrap font-display text-[clamp(2.2rem,6.4vw,4.8rem)] leading-[1.02]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.035 }}
        >
          <span className="sr-only">Reserve Your Table</span>
          {headline.map((ch, i) => (
            <motion.span
              key={`${ch}-${i}`}
              aria-hidden
              variants={{
                hidden: { opacity: 0, rotate: (i % 2 ? 1 : -1) * (12 + (i % 5) * 6), y: 26 },
                show: { opacity: 1, rotate: 0, y: 0 },
              }}
              transition={{ type: "spring", stiffness: 220, damping: 14 }}
              className="glow-pulse"
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          ))}
        </motion.h2>

        <DrawLine className="mt-7 w-32" />

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <form
            className="flex flex-col gap-7"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              <Field
                id="res-date"
                label="Date"
                type="date"
                value={form.date}
                onChange={set("date")}
                valid={Boolean(form.date)}
              />
              <Field
                id="res-guests"
                label="Guests"
                type="number"
                min={1}
                max={12}
                value={form.guests}
                onChange={set("guests")}
                valid={Number(form.guests) > 0}
              />
            </div>
            <Field
              id="res-name"
              label="Name"
              value={form.name}
              onChange={set("name")}
              valid={form.name.length > 1}
              autoComplete="name"
            />
            <Field
              id="res-contact"
              label="Email or phone"
              value={form.contact}
              onChange={set("contact")}
              valid={emailOk}
              autoComplete="email"
            />

            <p aria-live="polite" className="text-sm text-muted-foreground">
              {slot
                ? `Holding ${slot}${form.date ? ` on ${form.date}` : ""} for ${form.guests} guests.`
                : "Pick a time from the availability panel."}
            </p>

            <div>
              <MagneticButton type="submit" disabled={!canSubmit || status !== "idle"}>
                {status === "idle" && "Confirm Reservation"}
                {status === "loading" && (
                  <span className="flex items-center gap-3">
                    <span className="size-3.5 animate-spin rounded-full border border-current border-t-transparent" />
                    Sending
                  </span>
                )}
                {status === "done" && (
                  <span className="flex items-center gap-3">
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
                      <motion.path
                        d="M4 13l5 5L20 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5 }}
                      />
                    </svg>
                    Table booked
                  </span>
                )}
              </MagneticButton>
            </div>
          </form>

          <aside className="rounded-lg border border-border/70 bg-card/50 p-6 backdrop-blur-sm sm:p-8">
            <h3 className="font-display text-2xl">Availability</h3>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-smoke">Next two weeks</p>

            <div className="mt-6 grid grid-cols-7 gap-2">
              {days.map((d, i) => {
                const closed = d.getDay() === 1;
                const iso = d.toISOString().slice(0, 10);
                const selected = form.date === iso;
                return (
                  <motion.button
                    key={iso}
                    type="button"
                    disabled={closed}
                    onClick={() => set("date")(iso)}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.03, duration: 0.5 }}
                    className={`rounded-sm border px-1 py-2 text-center text-xs transition-colors ${
                      selected
                        ? "border-accent bg-accent/20 text-accent"
                        : closed
                          ? "border-border/40 text-smoke/50"
                          : "border-border/70 text-muted-foreground hover:border-accent/60 hover:text-foreground"
                    }`}
                  >
                    <span className="block text-[0.55rem] uppercase tracking-widest">
                      {d.toLocaleDateString("en-US", { weekday: "narrow" })}
                    </span>
                    {d.getDate()}
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {SLOTS.map((s) => {
                const selected = slot === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    aria-pressed={selected}
                    className={`relative overflow-hidden rounded-full border px-4 py-2 text-xs tracking-widest transition-all duration-300 ${
                      selected
                        ? "border-accent bg-accent/20 text-accent"
                        : slot
                          ? "border-border/50 text-smoke hover:text-foreground"
                          : `border-border/70 text-muted-foreground hover:border-accent/60 hover:text-foreground ${
                              reduce ? "" : "animate-pulse"
                            }`
                    }`}
                  >
                    {s}
                    {selected && !reduce && (
                      <motion.span
                        aria-hidden
                        className="absolute left-1/2 top-1/2 -z-10 rounded-full bg-accent/40"
                        style={{ translateX: "-50%", translateY: "-50%" }}
                        initial={{ width: 0, height: 0, opacity: 0.8 }}
                        animate={{ width: 180, height: 180, opacity: 0 }}
                        transition={{ duration: 0.7 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-8 border-t border-border/60 pt-6 text-xs leading-relaxed text-smoke">
              Parties of seven or more are seated at the hearth counter — call us and we will build
              the menu around you.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
