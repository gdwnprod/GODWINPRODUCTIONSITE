import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_LINKS, SOCIALS } from "../content";
import { Logo, Magnetic, SOCIAL_ICONS } from "./ui";

/* ============================================================
   Navigation sticky : transparente sur le hero, se densifie au
   scroll ; lien actif suivi par IntersectionObserver.
   ============================================================ */

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const reduced = useReducedMotion() ?? false;

  /* Densification au scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Section active */
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  /* Verrouillage du scroll quand le menu mobile est ouvert */
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/5 bg-navy-950/90 py-2.5 shadow-lg shadow-navy-950/50 backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#accueil"
            className="group flex items-center gap-3"
            aria-label="Godwin Production — retour à l'accueil"
          >
            <Logo className="h-9 w-9 text-ink transition-transform duration-700 ease-out group-hover:rotate-[360deg]" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-[0.22em] text-ink">
                GODWIN
              </span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.44em] text-gold-500">
                Production
              </span>
            </span>
          </a>

          <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`group relative text-sm font-medium transition-colors duration-300 ${
                  active === l.id ? "text-gold-400" : "text-navy-200 hover:text-ink"
                }`}
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gold-500 transition-transform duration-300 ${
                    active === l.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Magnetic strength={0.3}>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-gold-500/60 px-5 py-2.5 text-sm font-semibold text-gold-400 transition-all duration-300 hover:bg-gold-500 hover:text-navy-950"
              >
                Démarrer un projet
              </a>
            </Magnetic>
          </div>

          {/* Bouton burger */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="relative z-50 flex h-11 w-11 items-center justify-center border border-white/15 text-ink transition-colors hover:border-gold-500/60 lg:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-full bg-current transition-all duration-300 ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-all duration-300 ${
                  open ? "bottom-1/2 translate-y-1/2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu-mobile"
            className="fixed inset-0 z-40 flex flex-col justify-center bg-navy-950/[0.985] px-8 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <nav aria-label="Navigation mobile" className="flex flex-col">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: reduced ? 0 : -26 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduced ? 0 : -26 }}
                  transition={{ delay: reduced ? 0 : 0.06 + i * 0.06, duration: 0.4, ease: "easeOut" }}
                  className="group flex items-baseline gap-4 border-b border-white/10 py-4"
                >
                  <span className="font-mono text-xs text-gold-500">0{i + 1}</span>
                  <span className="font-display text-3xl font-bold text-ink transition-colors duration-300 group-hover:text-gold-400">
                    {l.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduced ? 0 : 0.45 }}
              className="mt-10 flex items-center gap-4"
            >
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.id];
                return (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-navy-200 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500 hover:text-gold-400"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
