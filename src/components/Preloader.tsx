import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Logo } from "./ui";

/* ============================================================
   Preloader — logo dessiné au trait, compteur de progression,
   sortie en rideau vertical. Respecte prefers-reduced-motion.
   ============================================================ */

const WORD = "GODWIN PRODUCTION";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion() ?? false;
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reduced) {
      setProgress(100);
      const t = setTimeout(() => setLeaving(true), 350);
      return () => clearTimeout(t);
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1650;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      setProgress(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setLeaving(true), 320);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!leaving && (
        <motion.div
          key="preloader"
          role="status"
          aria-label="Chargement du site Godwin Production"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-navy-950"
          exit={{ y: "-100%" }}
          transition={{ duration: reduced ? 0 : 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Halo discret derrière le logo */}
          <div
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-gold-500/10 blur-3xl"
            aria-hidden="true"
          />

          <Logo animated className="h-20 w-20 text-ink" />

          <p className="mt-6 flex overflow-hidden font-display text-lg font-bold tracking-[0.32em] text-ink">
            {WORD.split("").map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.65 + i * 0.035, duration: 0.4, ease: "easeOut" }}
                aria-hidden="true"
              >
                {ch === " " ? "\u00A0" : ch}
              </motion.span>
            ))}
          </p>

          <div className="mt-10 w-44">
            <div className="h-px w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-gold-500 transition-[width] duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 text-center font-mono text-[11px] tabular-nums tracking-[0.25em] text-navy-300">
              {progress}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
