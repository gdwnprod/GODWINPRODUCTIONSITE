import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { PROCESS } from "../content";
import { IconCamera, IconPen, IconSearch, IconSend, IconSliders, Reveal, SectionHeading } from "./ui";

/* ============================================================
   Processus — timeline verticale qui se dessine au scroll
   ============================================================ */

const STEP_ICONS = {
  search: IconSearch,
  pen: IconPen,
  camera: IconCamera,
  sliders: IconSliders,
  send: IconSend,
} as const;

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.72", "end 0.5"],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scaleY = useSpring(raw, { stiffness: 90, damping: 24, mass: 0.5 });

  return (
    <section
      ref={sectionRef}
      id="processus"
      aria-label="Notre processus de travail"
      className="relative overflow-hidden py-24 lg:py-32"
    >
      <div
        className="absolute left-[-8%] top-1/3 h-[420px] w-[420px] rounded-full bg-gold-500/[0.05] blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="04 — Processus"
          title="De l'idée à l'écran, en cinq actes"
          className="mx-auto max-w-2xl text-center [&>p]:justify-center"
        />

        <div className="relative mx-auto mt-20 max-w-4xl">
          {/* Rail + progression dorée */}
          <div
            className="absolute bottom-4 left-5 top-2 w-px bg-white/10 lg:left-1/2"
            aria-hidden="true"
          />
          <motion.div
            className="absolute bottom-4 left-5 top-2 w-px origin-top bg-gold-500 lg:left-1/2"
            style={{ scaleY: reduced ? 1 : scaleY }}
            aria-hidden="true"
          />

          <ol className="space-y-14">
            {PROCESS.map((step, i) => {
              const Icon = STEP_ICONS[step.icon];
              const left = i % 2 === 0;
              return (
                <li key={step.num} className="relative">
                  {/* Nœud de la timeline */}
                  <span
                    className="absolute left-5 top-1 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-gold-500/70 bg-navy-950 text-gold-500 shadow-[0_0_24px_rgba(232,168,56,0.18)] lg:left-1/2"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <div className="lg:grid lg:grid-cols-2 lg:gap-16">
                    <Reveal
                      x={reduced ? 0 : left ? -34 : 34}
                      className={`pl-14 lg:pl-0 ${
                        left ? "lg:col-start-1 lg:pr-2 lg:text-right" : "lg:col-start-2 lg:pl-2"
                      }`}
                    >
                      <div className="group border border-white/10 bg-navy-900/70 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/55 hover:shadow-[0_24px_60px_-24px_rgba(232,168,56,0.25)]">
                        <p className="font-mono text-[11px] tracking-[0.3em] text-gold-500">
                          ÉTAPE {step.num}
                        </p>
                        <h3 className="mt-2.5 font-display text-xl font-bold text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-navy-200">
                          {step.description}
                        </p>
                      </div>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
