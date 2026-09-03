import { useState, type FormEvent } from "react";
import { NAV_LINKS, SERVICES, SOCIALS } from "../content";
import { IconArrowRight, Logo, SOCIAL_ICONS } from "./ui";

/* ============================================================
   Footer — wordmark filigrane, navigation, newsletter
   ============================================================ */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "ok">("idle");
  const year = new Date().getFullYear();

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setState("error");
      return;
    }
    setState("ok");
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-950" role="contentinfo">
      {/* Wordmark géant en contour */}
      <div
        className="text-outline-gold-soft pointer-events-none -mb-[3vw] mt-6 select-none whitespace-nowrap text-center font-display text-[14vw] font-extrabold leading-none"
        aria-hidden="true"
      >
        GODWIN
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 border-t border-white/10 pt-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.9fr_1.1fr]">
          {/* Marque */}
          <div>
            <a href="#accueil" className="flex items-center gap-3" aria-label="Godwin Production — accueil">
              <Logo className="h-10 w-10 text-ink" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-base font-bold tracking-[0.22em] text-ink">GODWIN</span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.44em] text-gold-500">
                  Production
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-300">
              Studio de création parisien — production vidéo, graphisme et animation 2D.
              Des images justes, du brief à l'écran.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.id];
                return (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-navy-200 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500 hover:bg-gold-500 hover:text-navy-950"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Navigation pied de page">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.26em] text-gold-500">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="group inline-flex items-center gap-2 text-sm text-navy-200 transition-all duration-300 hover:translate-x-1 hover:text-gold-400"
                  >
                    <span className="h-px w-0 bg-gold-500 transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Nos services">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.26em] text-gold-500">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="group inline-flex items-center gap-2 text-sm text-navy-200 transition-all duration-300 hover:translate-x-1 hover:text-gold-400"
                  >
                    <span className="h-px w-0 bg-gold-500 transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 text-sm text-navy-200 transition-all duration-300 hover:translate-x-1 hover:text-gold-400"
                >
                  <span className="h-px w-0 bg-gold-500 transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                  Devis gratuit
                </a>
              </li>
            </ul>
          </nav>

          {/* Newsletter */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.26em] text-gold-500">
              Newsletter
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-navy-300">
              Making-of, coulisses du studio et nouveaux projets — une fois par mois,
              jamais plus.
            </p>
            {state === "ok" ? (
              <p className="mt-5 flex items-center gap-2.5 border border-gold-500/40 bg-gold-500/10 px-4 py-3.5 text-sm text-gold-300">
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
                Merci, à très vite dans votre boîte mail&nbsp;!
              </p>
            ) : (
              <form onSubmit={subscribe} className="mt-5" noValidate>
                <div
                  className={`flex border transition-colors duration-300 focus-within:border-gold-500 ${
                    state === "error" ? "border-red-400/70" : "border-white/15"
                  }`}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (state === "error") setState("idle");
                    }}
                    placeholder="votre@email.com"
                    aria-label="Votre adresse email pour la newsletter"
                    className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-ink outline-none placeholder:text-navy-400"
                  />
                  <button
                    type="submit"
                    aria-label="S'inscrire à la newsletter"
                    className="flex items-center gap-2 bg-gold-500 px-4 font-display text-xs font-bold uppercase tracking-[0.14em] text-navy-950 transition-colors duration-300 hover:bg-gold-400"
                  >
                    OK
                    <IconArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                {state === "error" && (
                  <p role="alert" className="mt-2 text-xs text-red-300">
                    Adresse email invalide — vérifiez la saisie.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Barre finale */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-xs text-navy-400 sm:flex-row sm:items-center">
          <p>© {year} Godwin Production. Tous droits réservés.</p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
            Vidéo · Graphisme · Animation 2D — Paris
          </p>
          <p>Site conçu &amp; animé par le studio</p>
        </div>
      </div>
    </footer>
  );
}
