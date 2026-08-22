import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { IconArrowUp } from "./ui";

/* ============================================================
   Curseur personnalisé (pointer fin uniquement), barre de
   progression de scroll et bouton retour en haut.
   ============================================================ */

const INTERACTIVE = "a, button, input, select, textarea, label, [role='button']";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 260, damping: 22, mass: 0.6 });
  const ringY = useSpring(dotY, { stiffness: 260, damping: 22, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const prm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || prm) return;
    setEnabled(true);
    document.documentElement.classList.add("cursor-none-mode");

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      setHidden(false);
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      setHovering(!!t?.closest(INTERACTIVE));
    };
    const onLeave = () => setHidden(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      document.documentElement.classList.remove("cursor-none-mode");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [dotX, dotY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-1 -mt-1 h-2 w-2 rounded-full bg-gold-500"
        style={{ x: dotX, y: dotY }}
        animate={{ scale: hidden ? 0 : hovering ? 0.4 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[18px] -mt-[18px] h-9 w-9 rounded-full border border-gold-400/70"
        style={{ x: ringX, y: ringY }}
        animate={{ scale: hidden ? 0 : hovering ? 1.9 : 1, opacity: hovering ? 0.9 : 0.65 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
    </>
  );
}

/* ---------- Barre de progression de lecture (haut de page) ---------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-gold-500"
      style={{ scaleX }}
    />
  );
}

/* ---------- Retour en haut ---------- */

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Retour en haut de page"
          initial={{ opacity: 0, scale: 0.6, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 14 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
          className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/50 bg-navy-900/85 text-gold-400 backdrop-blur-sm transition-colors duration-300 hover:bg-gold-500 hover:text-navy-950"
        >
          <IconArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
