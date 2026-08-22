import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { MARQUEE_ITEMS, STUDIO_IMAGE } from "../content";
import { IconArrowRight, IconPlay, IconSpark, Logo, Magnetic } from "./ui";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ============================================================
   Champ de particules dorées (canvas 2D, 60 fps, DPR limité)
   avec parallaxe souris et liaisons en constellation.
   ============================================================ */

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; tw: number; depth: number };
    let particles: P[] = [];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const init = () => {
      const count = Math.min(85, Math.max(28, Math.floor((w * h) / 16000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 0.8 + Math.random() * 1.6,
        a: 0.18 + Math.random() * 0.5,
        tw: Math.random() * Math.PI * 2,
        depth: 0.4 + Math.random() * 0.6,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / w - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / h - 0.5) * 2;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.tw += 0.02;
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;
        if (p.y < -12) p.y = h + 12;
        if (p.y > h + 12) p.y = -12;

        const alpha = p.a * (0.6 + 0.4 * Math.sin(p.tw));
        ctx.beginPath();
        ctx.arc(p.x + mouse.x * 18 * p.depth, p.y + mouse.y * 18 * p.depth, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232,168,56,${alpha.toFixed(3)})`;
        ctx.fill();
      }

      /* Liaisons façon constellation */
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 14400) {
            const d = Math.sqrt(d2);
            ctx.strokeStyle = `rgba(232,168,56,${(0.07 * (1 - d / 120)).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x + mouse.x * 18 * a.depth, a.y + mouse.y * 18 * a.depth);
            ctx.lineTo(b.x + mouse.x * 18 * b.depth, b.y + mouse.y * 18 * b.depth);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

/* ============================================================
   Machine à écrire — mots rotatifs du titre principal
   ============================================================ */

const WORDS = ["des films.", "des identités.", "des animations 2D.", "des émotions."];

function useTypewriter(started: boolean, reduced: boolean) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (reduced) {
      setText("des films, des marques & des animations.");
      return;
    }
    if (!started) return;
    let word = 0;
    let char = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const w = WORDS[word];
      if (!deleting) {
        char++;
        setText(w.slice(0, char));
        if (char === w.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1750);
        } else {
          timer = window.setTimeout(tick, 62 + Math.random() * 45);
        }
      } else {
        char--;
        setText(w.slice(0, char));
        if (char === 0) {
          deleting = false;
          word = (word + 1) % WORDS.length;
          timer = window.setTimeout(tick, 380);
        } else {
          timer = window.setTimeout(tick, 30);
        }
      }
    };

    timer = window.setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [started, reduced]);

  return text;
}

/* ---------- Timecode 25 fps (clin d'œil plateau de tournage) ---------- */

function useTimecode(reduced: boolean) {
  const [tc, setTc] = useState("00:00:00:00");
  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    const pad = (n: number) => String(n).padStart(2, "0");
    const id = window.setInterval(() => {
      frame++;
      setTc(
        `${pad(Math.floor(frame / 90000) % 24)}:${pad(Math.floor(frame / 1500) % 60)}:${pad(
          Math.floor(frame / 25) % 60
        )}:${pad(frame % 25)}`
      );
    }, 40);
    return () => clearInterval(id);
  }, [reduced]);
  return tc;
}

/* ---------- Badge circulaire rotatif ---------- */

function RotatingBadge() {
  return (
    <Magnetic strength={0.22}>
      <a
        href="#projets"
        aria-label="Découvrir nos projets"
        className="group relative block h-44 w-44"
      >
        <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slower" aria-hidden="true">
          <defs>
            <path id="gp-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
          </defs>
          <text className="fill-navy-300 font-display uppercase" fontSize="12.5" letterSpacing="3.4">
            <textPath href="#gp-circle">Godwin Production · Studio créatif · Paris ·</textPath>
          </text>
        </svg>
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-navy-950 transition-transform duration-500 group-hover:scale-110">
            <IconPlay className="h-5 w-5 translate-x-[1px]" />
          </span>
        </span>
      </a>
    </Magnetic>
  );
}

/* ---------- Moniteur plateau (Ken Burns + REC + timecode) ---------- */

function MonitorCard() {
  const reduced = useReducedMotion() ?? false;
  const tc = useTimecode(reduced);
  return (
    <div className="animate-float w-[320px]">
      <div className="border border-white/12 bg-navy-900/85 p-3 shadow-2xl shadow-navy-950/70 backdrop-blur-sm">
        {/* Bandes claquette */}
        <div className="mb-3 flex h-2.5 gap-1" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className={`flex-1 ${i % 2 === 0 ? "bg-ink" : "bg-navy-950"}`} />
          ))}
        </div>
        <div className="relative overflow-hidden">
          <img
            src={STUDIO_IMAGE}
            alt="Plateau de tournage du studio Godwin Production"
            className={`h-44 w-full object-cover ${reduced ? "" : "kenburns"}`}
            width={1500}
            height={1000}
          />
          <span className="absolute left-3 top-3 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-ink">
            <span className="rec-pulse inline-block h-2 w-2 rounded-full bg-gold-500" />
            REC
          </span>
          <span className="absolute right-3 top-3 bg-navy-950/65 px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-ink/90">
            {tc}
          </span>
          <span className="absolute bottom-2 left-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/90">
            Studio B — Plateau 2
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between px-1">
          <span className="font-display text-[11px] font-bold tracking-[0.2em] text-ink">
            GODWIN PROD.
          </span>
          <span className="font-mono text-[10px] text-navy-300">4K · 25 fps</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Bandeau défilant ---------- */

function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className="relative z-10 -rotate-[1.15deg] scale-x-105 overflow-hidden border-y-2 border-navy-950 bg-gold-500 py-3"
      aria-hidden="true"
    >
      <div className="animate-marquee flex w-max items-center">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 pr-6 font-display text-sm font-bold uppercase tracking-[0.18em] text-navy-950"
          >
            {item}
            <IconSpark className="h-3.5 w-3.5" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   HERO
   ============================================================ */

export default function Hero({ started }: { started: boolean }) {
  const reduced = useReducedMotion() ?? false;
  const typed = useTypewriter(started, reduced);
  const sectionRef = useRef<HTMLElement>(null);

  /* Parallaxe du filigrane */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 170]);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 36 },
    show: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.95, ease: EASE } },
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="accueil"
        aria-label="Introduction"
        className="relative flex min-h-[100svh] flex-col overflow-hidden"
      >
        {/* Fond en couches : dégradés + particules + filigrane */}
        <div
          className="absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_10%,rgba(232,168,56,0.09),transparent_65%),radial-gradient(55%_45%_at_8%_88%,rgba(44,99,159,0.28),transparent_70%)]"
          aria-hidden="true"
        />
        <ParticleField />
        <motion.div
          className="text-outline-navy pointer-events-none absolute -bottom-10 left-0 select-none whitespace-nowrap font-display text-[24vw] font-extrabold leading-none"
          style={{ y: reduced ? undefined : watermarkY }}
          aria-hidden="true"
        >
          GODWIN
        </motion.div>

        <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-28 pt-32 sm:px-8 lg:pt-36">
          <motion.div
            className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]"
            variants={container}
            initial="hidden"
            animate={started ? "show" : "hidden"}
          >
            {/* Colonne éditoriale */}
            <div>
              <motion.div variants={item} className="flex items-center gap-4">
                <Logo animated className="h-11 w-11 text-ink" />
                <div className="leading-none">
                  <p className="font-display text-lg font-bold tracking-[0.24em] text-ink">GODWIN</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.5em] text-gold-500">
                    Production
                  </p>
                </div>
              </motion.div>

              <motion.p
                variants={item}
                className="mt-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-navy-200"
              >
                <span className="rec-pulse inline-block h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
                Studio de création audiovisuelle — Paris
              </motion.p>

              <motion.h1
                variants={item}
                className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] text-ink sm:text-6xl lg:text-[4.4rem]"
              >
                <span className="block">Nous créons</span>
                <span className="block min-h-[1.1em] text-gold-400">
                  {typed}
                  <span
                    className="animate-caret ml-1.5 inline-block h-[0.82em] w-[3px] translate-y-[0.1em] bg-gold-500"
                    aria-hidden="true"
                  />
                </span>
              </motion.h1>

              <motion.p variants={item} className="mt-7 max-w-xl text-base leading-relaxed text-navy-200 sm:text-lg">
                Production vidéo, graphisme & animation 2D. Nous imaginons et fabriquons
                des images qui restent — pour les marques, les institutions et les rêveurs.
              </motion.p>

              <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-5">
                <Magnetic>
                  <a
                    href="#projets"
                    className="group relative inline-flex items-center gap-3 overflow-hidden bg-gold-500 px-8 py-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-navy-950 transition-colors duration-300 hover:bg-gold-400"
                  >
                    <span
                      className="absolute inset-0 -translate-x-[130%] skew-x-[-20deg] bg-white/25 transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
                      aria-hidden="true"
                    />
                    <span className="relative">Découvrir nos projets</span>
                    <IconArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-3 border border-navy-400/40 px-8 py-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-navy-100 transition-all duration-300 hover:border-gold-500 hover:text-gold-400"
                  >
                    Nous contacter
                  </a>
                </Magnetic>
              </motion.div>

              <motion.div
                variants={item}
                className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6"
              >
                {[
                  ["Fondé en", "2016"],
                  ["Basé à", "Paris"],
                  ["Projets livrés", "120+"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-navy-300">{k}</p>
                    <p className="mt-1 font-display text-lg font-bold text-ink">{v}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Colonne vivante : badge rotatif + moniteur plateau */}
            <motion.div
              variants={item}
              className="hidden flex-col items-end justify-between gap-12 self-stretch py-6 lg:flex"
            >
              <RotatingBadge />
              <MonitorCard />
            </motion.div>
          </motion.div>
        </div>

        {/* Indice de scroll */}
        <motion.div
          className="pointer-events-none absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: started ? 1 : 0 }}
          transition={{ delay: reduced ? 0 : 1.6, duration: 0.8 }}
          aria-hidden="true"
        >
          <span className="text-[9px] font-semibold uppercase tracking-[0.4em] text-navy-300">Scroll</span>
          <span className="relative block h-9 w-px overflow-hidden bg-white/15">
            <span className="scroll-dot absolute left-0 top-0 h-2.5 w-px bg-gold-500" />
          </span>
        </motion.div>
      </section>

      <Marquee />
    </>
  );
}
