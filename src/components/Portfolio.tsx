import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CATEGORY_LABELS, PROJECTS, type Category, type Project } from "../content";
import {
  IconArrowRight,
  IconChevronLeft,
  IconChevronRight,
  IconClose,
  IconPlus,
  SectionHeading,
} from "./ui";

/* ============================================================
   Portfolio — grille filtrable avec transitions layout et
   lightbox accessible (clavier, focus, ARIA).
   ============================================================ */

type Filter = "all" | Category;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Tous" },
  { id: "video", label: "Vidéo" },
  { id: "graphisme", label: "Graphisme" },
  { id: "animation", label: "Animation 2D" },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ---------- Lightbox ---------- */

function Lightbox({
  projects,
  index,
  onClose,
  onNav,
}: {
  projects: Project[];
  index: number;
  onClose: () => void;
  onNav: (dir: 1 | -1) => void;
}) {
  const p = projects[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion() ?? false;

  /* Navigation clavier + verrou scroll */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNav(-1);
      if (e.key === "ArrowRight") onNav(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNav]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-navy-950/92 backdrop-blur-sm" aria-hidden="true" />

      <motion.div
        className="relative z-10 grid max-h-full w-full max-w-5xl overflow-y-auto border border-white/12 bg-navy-900 shadow-2xl shadow-navy-950 lg:grid-cols-[1.25fr_1fr] lg:overflow-visible"
        initial={{ scale: reduced ? 1 : 0.94, y: reduced ? 0 : 26 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: reduced ? 1 : 0.96, opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer la fenêtre de projet"
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center border border-white/15 bg-navy-950/70 text-ink backdrop-blur-sm transition-colors duration-300 hover:border-gold-500 hover:bg-gold-500 hover:text-navy-950"
        >
          <IconClose className="h-5 w-5" />
        </button>

        {/* Visuel */}
        <div className="relative overflow-hidden bg-navy-950">
          <motion.img
            key={p.id}
            src={p.image}
            alt={p.alt}
            className="h-60 w-full object-cover sm:h-80 lg:h-full lg:min-h-[500px]"
            initial={{ opacity: 0, x: reduced ? 0 : 34 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          />
          <span className="absolute bottom-3 left-4 bg-navy-950/70 px-2 py-1 font-mono text-[10px] tracking-[0.2em] text-navy-200">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        {/* Détails */}
        <div className="flex flex-col p-7 sm:p-9">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-400">
            {p.catLabel} — {p.year}
          </p>
          <h3 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">{p.title}</h3>

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-white/10 py-5">
            {[
              ["Client", p.client],
              ["Année", p.year],
              ["Service", p.service],
              ["Catégorie", CATEGORY_LABELS[p.category]],
            ].map(([dt, dd]) => (
              <div key={dt}>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-300">
                  {dt}
                </dt>
                <dd className="mt-1.5 text-sm text-ink">{dd}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 flex-1 text-sm leading-relaxed text-navy-200">{p.description}</p>

          <div className="mt-8 flex items-center justify-between">
            <span className="font-mono text-xs tracking-[0.2em] text-navy-300">
              {String(index + 1).padStart(2, "0")} — {String(projects.length).padStart(2, "0")}
            </span>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => onNav(-1)}
                aria-label="Projet précédent"
                className="flex h-11 w-11 items-center justify-center border border-white/15 text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500 hover:bg-gold-500 hover:text-navy-950"
              >
                <IconChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNav(1)}
                aria-label="Projet suivant"
                className="flex h-11 w-11 items-center justify-center border border-white/15 text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500 hover:bg-gold-500 hover:text-navy-950"
              >
                <IconChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Section Portfolio ---------- */

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const reduced = useReducedMotion() ?? false;

  const filtered = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const countFor = (f: Filter) =>
    f === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;

  const changeFilter = (f: Filter) => {
    setFilter(f);
    setLightbox(null);
  };

  const nav = useCallback(
    (dir: 1 | -1) =>
      setLightbox((i) => (i === null ? null : (i + dir + filtered.length) % filtered.length)),
    [filtered.length]
  );

  const close = useCallback(() => setLightbox(null), []);

  return (
    <section id="projets" aria-label="Portfolio" className="relative overflow-hidden py-24 lg:py-32">
      <div
        className="absolute right-[-6%] top-10 h-80 w-80 rounded-full bg-gold-500/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading kicker="03 — Portfolio" title="Projets sélectionnés" />

          {/* Filtres */}
          <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filtrer les projets">
            {FILTERS.map((f) => {
              const isActive = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => changeFilter(f.id)}
                  aria-pressed={isActive}
                  className={`relative overflow-hidden px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                    isActive
                      ? "text-navy-950"
                      : "border border-white/15 text-navy-200 hover:border-gold-500/60 hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 bg-gold-500"
                      transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {f.label}
                    <span className={`ml-1.5 font-mono text-[11px] ${isActive ? "text-navy-800" : "text-gold-500"}`}>
                      {countFor(f.id)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grille */}
        <motion.div layout className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((p, idx) => (
              <motion.button
                key={p.id}
                type="button"
                layout
                onClick={() => setLightbox(idx)}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
                whileHover={reduced ? undefined : { y: -6 }}
                aria-label={`Voir le projet ${p.title}`}
                className="group relative block w-full overflow-hidden border border-white/10 bg-navy-900 text-left"
              >
                <div className={`w-full overflow-hidden ${p.aspect}`}>
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </div>

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/25 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-95"
                  aria-hidden="true"
                />

                <span className="absolute left-4 top-4 border border-white/15 bg-navy-950/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-400 backdrop-blur-sm">
                  {p.catLabel}
                </span>

                <span
                  className="absolute right-4 top-4 flex h-9 w-9 scale-50 items-center justify-center rounded-full bg-gold-500 text-navy-950 opacity-0 transition-all duration-400 group-hover:scale-100 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <IconPlus className="h-4 w-4" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-lg font-bold leading-snug text-ink">{p.title}</h3>
                  <p className="mt-1 text-xs text-navy-200">
                    {p.client} · {p.year}
                  </p>
                  <p className="mt-2.5 flex translate-y-2 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                    Voir le projet <IconArrowRight className="h-3.5 w-3.5" />
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-12 text-sm text-navy-300">
          Envie d'en voir plus&nbsp;?{" "}
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 font-semibold text-gold-400 transition-colors hover:text-gold-300"
          >
            Demandez notre showreel complet
            <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </p>
      </div>

      <AnimatePresence>
        {lightbox !== null && filtered[lightbox] && (
          <Lightbox
            projects={filtered}
            index={lightbox}
            onClose={close}
            onNav={nav}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
