import { motion, useReducedMotion, type Variants } from "framer-motion";
import { SERVICES, type Service } from "../content";
import { IconArrowRight, IconCamera, IconFrames, IconPen, IconSpark, SectionHeading } from "./ui";

/* ============================================================
   Services — 3 cartes interactives, apparition en cascade
   ============================================================ */

const ICONS = {
  camera: IconCamera,
  pen: IconPen,
  frames: IconFrames,
} as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

export default function Services() {
  const reduced = useReducedMotion() ?? false;

  const item: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 48 },
    show: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="services"
      aria-label="Nos services"
      className="relative border-y border-white/5 bg-navy-900/45 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading kicker="02 — Services" title="Ce que nous façonnons" />
          <p className="max-w-sm leading-relaxed text-navy-300 lg:pb-2 lg:text-right">
            Trois métiers complémentaires qui dialoguent sur chaque projet — pour des
            identités cohérentes, à l'écran comme sur papier.
          </p>
        </div>

        <motion.div
          className="mt-16 grid items-start gap-6 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {SERVICES.map((service: Service, i: number) => {
            const Icon = ICONS[service.icon];
            return (
              <motion.article
                key={service.id}
                variants={item}
                className={`group relative overflow-hidden border border-white/10 bg-navy-900/70 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-gold-500/60 hover:bg-navy-850 hover:shadow-[0_30px_80px_-24px_rgba(232,168,56,0.3)] lg:p-10 ${
                  i === 1 ? "lg:mt-12" : i === 2 ? "lg:mt-24" : ""
                }`}
              >
                {/* Numéro filigrane */}
                <span
                  className="text-outline-gold pointer-events-none absolute right-6 top-5 select-none font-display text-7xl font-extrabold opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  {service.num}
                </span>

                <div className="text-gold-500">
                  <Icon className="h-14 w-14" />
                </div>

                <h3 className="mt-7 font-display text-2xl font-bold text-ink">{service.title}</h3>
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                  {service.tagline}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-navy-200">{service.description}</p>

                <ul className="mt-7 space-y-2.5 border-t border-white/8 pt-6">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-navy-100">
                      <IconSpark className="mt-1 h-3 w-3 shrink-0 text-gold-500" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 transition-colors duration-300 hover:text-gold-300"
                >
                  Démarrer un projet
                  <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </a>

                {/* Liseré bas */}
                <span
                  className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gold-500 transition-transform duration-500 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
