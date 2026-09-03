import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { STATS } from "../content";
import { StudioArt } from "./Artwork";
import { Counter, IconSpark, Reveal, SectionHeading } from "./ui";

/* ============================================================
   À propos — image en parallaxe + statistiques animées
   ============================================================ */

const VALUES = [
  "Direction artistique soignée, du brief à la livraison",
  "Équipe pluridisciplinaire : réalisateurs, graphistes, animateurs",
  "Des formats pensés pour chaque écran, du cinéma au mobile",
];

export default function About() {
  const imgRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [65, -65]);

  return (
    <section id="studio" aria-label="Le studio" className="relative overflow-hidden py-24 lg:py-32">
      {/* Lueur d'ambiance */}
      <div
        className="absolute right-[-10%] top-1/4 h-96 w-96 rounded-full bg-navy-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Visuel en parallaxe */}
          <Reveal>
            <div className="relative">
              <div
                className="absolute -left-5 -top-5 h-full w-full border border-gold-500/40"
                aria-hidden="true"
              />
              <div ref={imgRef} className="relative overflow-hidden">
                <motion.div
                  className="h-[400px] w-full scale-110 sm:h-[480px] lg:h-[540px]"
                  style={{ y: reduced ? undefined : imgY }}
                >
                  <StudioArt
                    className="h-full w-full"
                    label="Les coulisses du studio : caméra cinéma et lumières tungstène"
                  />
                </motion.div>
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Pastille expérience */}
              <div className="animate-float absolute -bottom-8 -right-4 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-gold-500 text-center text-navy-950 shadow-xl shadow-gold-700/30 sm:-right-8">
                <span className="font-display text-3xl font-extrabold leading-none">8+</span>
                <span className="mt-1 px-4 text-[9px] font-bold uppercase tracking-[0.18em]">
                  ans d'expérience
                </span>
              </div>
            </div>
          </Reveal>

          {/* Texte */}
          <div>
            <SectionHeading kicker="01 — Le studio" title="Trois savoir-faire, une même exigence" />
            <Reveal delay={0.15}>
              <p className="mt-7 leading-relaxed text-navy-200">
                Né en 2016 dans un atelier du 11ᵉ arrondissement de Paris, Godwin Production
                réunit réalisateurs, graphistes et animateurs autour d'une conviction simple&nbsp;:
                une image juste vaut mieux que mille effets.
              </p>
              <p className="mt-4 leading-relaxed text-navy-200">
                Nous accompagnons marques, institutions et artistes de la première idée jusqu'à la
                diffusion — avec une exigence artisanale, des délais tenus et une obsession du
                détail qui se voit à l'écran.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <ul className="mt-8 space-y-3.5">
                {VALUES.map((v) => (
                  <li key={v} className="flex items-start gap-3 text-sm text-navy-100">
                    <IconSpark className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-500" />
                    {v}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Statistiques animées */}
        <div className="mt-24 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-12 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div>
                <Counter
                  value={s.value}
                  suffix={s.suffix}
                  className="font-display text-5xl font-extrabold text-ink sm:text-6xl"
                />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.22em] text-navy-300">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
