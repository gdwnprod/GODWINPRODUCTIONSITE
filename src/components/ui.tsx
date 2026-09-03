import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";

/* ============================================================
   Logo Godwin Production — monogramme « G » + triangle play
   ============================================================ */

export function Logo({
  className = "h-10 w-10",
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${className} ${animated ? "logo-draw" : ""}`}
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="ring"
        d="M50.8 18.8 A23 23 0 1 0 50.8 45.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path className="play" d="M37 24 L37 40 L53 32 Z" fill="var(--color-gold-500)" />
    </svg>
  );
}

/* ============================================================
   Reveal — apparition au scroll (Intersection Observer via
   framer-motion), avec fallback mouvement réduit.
   ============================================================ */

const revealVariants: Variants = {
  hidden: (reduced: boolean) => ({ opacity: 0, y: reduced ? 0 : 38 }),
  show: (reduced: boolean) => ({
    opacity: 1,
    y: 0,
    transition: { duration: reduced ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Reveal({
  children,
  className,
  delay = 0,
  x = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  x?: number;
}) {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.div
      className={className}
      custom={reduced}
      initial={{ opacity: 0, y: reduced ? 0 : 38, x: reduced ? 0 : x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: reduced ? 0 : 0.85, ease: [0.22, 1, 0.36, 1], delay }}
      variants={undefined}
    >
      {children}
    </motion.div>
  );
}

/* Garde revealVariants référencé (utilisé par d'autres modules si besoin) */
export { revealVariants };

/* ============================================================
   SectionHeading — kicker numéroté + titre en révélation masquée
   ============================================================ */

export function SectionHeading({
  kicker,
  title,
  className = "",
}: {
  kicker: string;
  title: string;
  className?: string;
}) {
  const reduced = useReducedMotion() ?? false;
  return (
    <div className={className}>
      <motion.p
        className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-400"
        initial={{ opacity: 0, x: reduced ? 0 : -18 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="h-px w-10 bg-gold-500" aria-hidden="true" />
        {kicker}
      </motion.p>
      <div className="mt-4 overflow-hidden">
        <motion.h2
          className="font-display text-3xl font-bold leading-[1.08] text-ink sm:text-4xl lg:text-5xl"
          initial={{ y: reduced ? 0 : "110%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduced ? 0 : 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          {title}
        </motion.h2>
      </div>
    </div>
  );
}

/* ============================================================
   Magnetic — enveloppe magnétique pour boutons / liens
   ============================================================ */

export function Magnetic({
  children,
  className = "",
  strength = 0.35,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 });
  const [finePointer, setFinePointer] = useState(true);

  useEffect(() => {
    setFinePointer(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const enabled = finePointer && !reduced;

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={enabled ? { x: sx, y: sy } : undefined}
      onMouseMove={(e) => {
        if (!enabled || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================
   Counter — compteur animé déclenché à l'entrée dans le viewport
   ============================================================ */

export function Counter({
  value,
  suffix = "",
  duration = 1700,
  className = "",
}: {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion() ?? false;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4); // easeOutQuart
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      {display}
      <span className="text-gold-500">{suffix}</span>
    </span>
  );
}

/* ============================================================
   Icônes SVG dessinées sur mesure (trait 1.6, coins arrondis)
   ============================================================ */

type IconProps = { className?: string };
const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const IconSpark = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <path d="M12 3v18M3 12h18M6.5 6.5l11 11M17.5 6.5l-11 11" strokeWidth={1.4} />
  </svg>
);

export const IconArrowRight = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <path d="M4 12h15M13 5.5 19.5 12 13 18.5" />
  </svg>
);

export const IconArrowUp = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <path d="M12 20V5M5.5 11 12 4.5 18.5 11" />
  </svg>
);

export const IconPlay = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
  </svg>
);

export const IconPlus = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconClose = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconChevronLeft = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <path d="M14.5 5.5 8 12l6.5 6.5" />
  </svg>
);

export const IconChevronRight = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <path d="M9.5 5.5 16 12l-6.5 6.5" />
  </svg>
);

/* --- Icônes animées des services --- */

export const IconCamera = ({ className = "h-14 w-14" }: IconProps) => (
  <svg viewBox="0 0 48 48" className={`svg-anim ${className}`} aria-hidden="true" {...S}>
    <rect x="6" y="14" width="26" height="20" rx="3" />
    <path d="M32 21l10-5v16l-10-5" />
    <circle className="lens-ring" cx="17" cy="24" r="6" strokeDasharray="3 4" />
    <circle cx="17" cy="24" r="2.4" />
    <path d="M11 14l4-6h8l3 6" />
    <circle className="rec-pulse" cx="28.5" cy="18.5" r="1.7" fill="var(--color-gold-500)" stroke="none" />
  </svg>
);

export const IconPen = ({ className = "h-14 w-14" }: IconProps) => (
  <svg viewBox="0 0 48 48" className={`svg-anim ${className}`} aria-hidden="true" {...S}>
    <path className="icon-draw" d="M6 38c8 2 18-4 22-14 2.5-6.5 6-10 12-11" />
    <circle cx="6" cy="38" r="2.2" />
    <circle cx="40" cy="13" r="2.2" />
    <g className="pen-nib">
      <path d="M24.5 28.5 33 20l-2.5 8.5-5 2.5z" />
      <path d="M33 20l4-4" />
    </g>
  </svg>
);

export const IconFrames = ({ className = "h-14 w-14" }: IconProps) => (
  <svg viewBox="0 0 48 48" className={`svg-anim ${className}`} aria-hidden="true" {...S}>
    <rect className="frame-a" x="8" y="10" width="24" height="24" rx="2" opacity="0.45" />
    <rect className="frame-c" x="16" y="14" width="24" height="24" rx="2" opacity="0.7" />
    <rect x="12" y="12" width="24" height="24" rx="2" fill="var(--color-navy-900)" />
    <path d="M21 19.5v9l8-4.5z" fill="var(--color-gold-500)" stroke="none" />
  </svg>
);

/* --- Icônes du processus --- */

export const IconSearch = ({ className = "h-6 w-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <circle cx="10.5" cy="10.5" r="6" />
    <path d="M15.2 15.2 20 20" />
  </svg>
);

export const IconSliders = ({ className = "h-6 w-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h13M20 17h0.01" />
    <circle cx="15.5" cy="7" r="2" />
    <circle cx="9.5" cy="12" r="2" />
    <circle cx="18.5" cy="17" r="2" />
  </svg>
);

export const IconSend = ({ className = "h-6 w-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <path d="M20.5 3.5 3.5 10l7 2.5M20.5 3.5 14 20.5l-3.5-8M20.5 3.5 10.5 12.5" />
  </svg>
);

/* --- Icônes de contact --- */

export const IconMail = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="m4.5 7.5 7.5 6 7.5-6" />
  </svg>
);

export const IconPhone = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <path d="M7.5 3.5h3l1.5 4.5-2.2 1.6a12.5 12.5 0 0 0 4.6 4.6l1.6-2.2 4.5 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5.5 5.7a2 2 0 0 1 2-2.2z" />
  </svg>
);

export const IconPin = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <path d="M12 21s-6.5-5.6-6.5-10.4A6.5 6.5 0 0 1 12 4a6.5 6.5 0 0 1 6.5 6.6C18.5 15.4 12 21 12 21z" />
    <circle cx="12" cy="10.5" r="2.3" />
  </svg>
);

export const IconClock = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7v5.2l3.4 2" />
  </svg>
);

/* --- Réseaux sociaux --- */

export const IconInstagram = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="16.8" cy="7.2" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

export const IconYoutube = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <rect x="3" y="6" width="18" height="12.5" rx="3.5" />
    <path d="M10.2 9.5v5.5l5-2.75z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconBehance = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <path d="M3.5 6.5h5.2a2.9 2.9 0 0 1 0 5.8H3.5zM3.5 12.3h5.9a3 3 0 0 1 0 6H3.5z" />
    <path d="M14.5 14.7a3.4 3.4 0 1 0 6.6-1.2h-6.6v.1a3.4 3.4 0 0 0 0 1.1zM15 7.5h5.5" />
  </svg>
);

export const IconLinkedIn = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...S}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
    <path d="M7.5 10.5V17M7.5 7.4v.1M11.5 17v-4a2.2 2.2 0 0 1 4.4 0v4" />
  </svg>
);

export const SOCIAL_ICONS: Record<string, ComponentType<IconProps>> = {
  instagram: IconInstagram,
  youtube: IconYoutube,
  behance: IconBehance,
  linkedin: IconLinkedIn,
};
