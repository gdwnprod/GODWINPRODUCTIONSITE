import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTACT_INFOS, SERVICES, SOCIALS } from "../content";
import {
  IconArrowRight,
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
  Magnetic,
  Reveal,
  SectionHeading,
  SOCIAL_ICONS,
} from "./ui";

/* ============================================================
   Contact — formulaire à labels flottants avec validation en
   temps réel + coordonnées du studio.
   ============================================================ */

interface FormValues {
  name: string;
  email: string;
  service: string;
  message: string;
}

type Errors = Partial<Record<keyof FormValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: FormValues): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Veuillez indiquer votre nom (2 caractères min.).";
  if (!EMAIL_RE.test(v.email)) e.email = "Cette adresse email ne semble pas valide.";
  if (!v.service) e.service = "Sélectionnez le service concerné.";
  if (v.message.trim().length < 10) e.message = "Dites-nous en un peu plus (10 caractères min.).";
  return e;
}

const INFO_ICONS = { mail: IconMail, phone: IconPhone, pin: IconPin, clock: IconClock } as const;

/* ---------- Champ texte avec label flottant ---------- */

function FloatingInput({
  id,
  label,
  error,
  as = "input",
  ...props
}: {
  id: string;
  label: string;
  error?: string;
  as?: "input" | "textarea";
  type?: string;
  autoComplete?: string;
  value: string;
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void;
  onBlur: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}) {
  const base =
    "peer w-full border bg-navy-950/60 px-4 pb-2.5 pt-6 text-sm text-ink outline-none transition-colors duration-300 placeholder-transparent";
  const border = error
    ? "border-red-400/70"
    : "border-white/15 hover:border-white/30 focus:border-gold-500";
  const labelCls =
    "pointer-events-none absolute left-4 text-navy-300 transition-all duration-300 " +
    "peer-focus:top-2 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.18em] peer-focus:text-gold-400 " +
    "peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.18em]";

  return (
    <div>
      <div className="relative">
        {as === "input" ? (
          <input
            id={id}
            placeholder=" "
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            className={`${base} ${border}`}
            {...props}
          />
        ) : (
          <textarea
            id={id}
            placeholder=" "
            rows={5}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            className={`${base} ${border} resize-none`}
            {...props}
          />
        )}
        <label
          htmlFor={id}
          className={`${labelCls} ${
            as === "textarea" ? "top-5 text-sm" : "top-1/2 -translate-y-1/2 text-sm peer-focus:translate-y-0 peer-[:not(:placeholder-shown)]:translate-y-0"
          }`}
        >
          {label}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
          <span className="inline-block h-1 w-1 rounded-full bg-red-400" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

/* ---------- Section Contact ---------- */

export default function Contact() {
  const [values, setValues] = useState<FormValues>({ name: "", email: "", service: "", message: "" });
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const errors = validate(values);
  const shown = (f: keyof FormValues) => (touched[f] ? errors[f] : undefined);

  const set = (f: keyof FormValues) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [f]: e.target.value }));

  const blur = (f: keyof FormValues) => () => setTouched((t) => ({ ...t, [f]: true }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, service: true, message: true });
    if (Object.keys(errors).length > 0) return;
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1400)); // simulation d'envoi
    setStatus("sent");
  };

  const reset = () => {
    setValues({ name: "", email: "", service: "", message: "" });
    setTouched({});
    setStatus("idle");
  };

  const firstName = values.name.trim().split(" ")[0];

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative border-t border-white/5 bg-navy-900/45 py-24 lg:py-32"
    >
      <div
        className="absolute left-[-8%] bottom-0 h-96 w-96 rounded-full bg-navy-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker="05 — Contact" title="Parlons de votre projet" />

        <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          {/* Coordonnées */}
          <div>
            <Reveal>
              <p className="max-w-md leading-relaxed text-navy-200">
                Un film à produire, une identité à dessiner, une histoire à animer&nbsp;?
                Écrivez-nous — nous répondons à chaque demande avec une première piste
                concrète, jamais avec un message automatique.
              </p>
            </Reveal>

            <ul className="mt-10 space-y-4">
              {CONTACT_INFOS.map((info, i) => {
                const Icon = INFO_ICONS[info.icon];
                const inner = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/12 text-gold-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-gold-500">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-navy-300">
                        {info.label}
                      </span>
                      <span className="mt-1 block font-medium text-ink transition-colors duration-300 group-hover:text-gold-300">
                        {info.value}
                      </span>
                    </span>
                  </>
                );
                return (
                  <Reveal key={info.label} delay={i * 0.08}>
                    <li>
                      {info.href ? (
                        <a href={info.href} className="group flex items-center gap-4">
                          {inner}
                        </a>
                      ) : (
                        <div className="group flex items-center gap-4">{inner}</div>
                      )}
                    </li>
                  </Reveal>
                );
              })}
            </ul>

            <Reveal delay={0.3}>
              <div className="mt-10 flex items-center gap-4">
                {SOCIALS.map((s) => {
                  const Icon = SOCIAL_ICONS[s.id];
                  return (
                    <a
                      key={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-navy-200 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500 hover:bg-gold-500 hover:text-navy-950"
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </a>
                  );
                })}
              </div>

              <p className="mt-10 flex items-start gap-3 border-l-2 border-gold-500 pl-4 text-sm leading-relaxed text-navy-300">
                <span className="rec-pulse mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                Disponibles pour de nouveaux projets — réponse garantie sous 24&nbsp;h ouvrées.
              </p>
            </Reveal>
          </div>

          {/* Formulaire */}
          <Reveal delay={0.15}>
            <div className="relative border border-white/10 bg-navy-900/80 p-7 sm:p-9">
              <span className="absolute -top-px left-8 h-[3px] w-16 bg-gold-500" aria-hidden="true" />

              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <svg viewBox="0 0 52 52" className="h-16 w-16" aria-hidden="true">
                      <circle cx="26" cy="26" r="24" fill="none" stroke="var(--color-gold-500)" strokeWidth="2" opacity="0.35" />
                      <path
                        className="draw-check"
                        d="M15 27l8 8 15-16"
                        fill="none"
                        stroke="var(--color-gold-500)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <h3 className="mt-6 font-display text-2xl font-bold text-ink">
                      Merci{firstName ? ` ${firstName}` : ""}&nbsp;!
                    </h3>
                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-navy-200">
                      Votre message a bien été envoyé. Nous revenons vers vous sous 24&nbsp;h
                      ouvrées avec une première piste.
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-8 border border-gold-500/60 px-6 py-3 text-sm font-semibold text-gold-400 transition-all duration-300 hover:bg-gold-500 hover:text-navy-950"
                    >
                      Envoyer un autre message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FloatingInput
                        id="name"
                        label="Votre nom"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={set("name")}
                        onBlur={blur("name")}
                        error={shown("name")}
                      />
                      <FloatingInput
                        id="email"
                        label="Votre email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={set("email")}
                        onBlur={blur("email")}
                        error={shown("email")}
                      />
                    </div>

                    {/* Select service */}
                    <div>
                      <div className="relative">
                        <select
                          id="service"
                          value={values.service}
                          onChange={set("service")}
                          onBlur={blur("service")}
                          aria-invalid={!!shown("service")}
                          aria-describedby={shown("service") ? "service-error" : undefined}
                          className={`peer w-full cursor-pointer appearance-none border bg-navy-950/60 px-4 pb-2.5 pt-6 text-sm text-ink outline-none transition-colors duration-300 ${
                            shown("service")
                              ? "border-red-400/70"
                              : "border-white/15 hover:border-white/30 focus:border-gold-500"
                          } ${values.service ? "" : "text-transparent"}`}
                        >
                          <option value="" disabled className="bg-navy-900 text-navy-300">
                            Choisir…
                          </option>
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.title} className="bg-navy-900 text-ink">
                              {s.title}
                            </option>
                          ))}
                          <option value="Projet mixte" className="bg-navy-900 text-ink">
                            Projet mixte (vidéo + graphisme + animation)
                          </option>
                          <option value="Autre" className="bg-navy-900 text-ink">
                            Autre demande
                          </option>
                        </select>
                        <label
                          htmlFor="service"
                          className={`pointer-events-none absolute left-4 font-semibold uppercase tracking-[0.18em] transition-all duration-300 peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-gold-400 ${
                            values.service
                              ? "top-2 text-[10px] text-navy-300"
                              : "top-1/2 -translate-y-1/2 text-sm text-navy-300 peer-focus:translate-y-0"
                          }`}
                        >
                          Service souhaité
                        </label>
                        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-navy-300" aria-hidden="true">
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </span>
                      </div>
                      {shown("service") && (
                        <p id="service-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
                          <span className="inline-block h-1 w-1 rounded-full bg-red-400" aria-hidden="true" />
                          {shown("service")}
                        </p>
                      )}
                    </div>

                    <FloatingInput
                      id="message"
                      label="Votre message"
                      as="textarea"
                      value={values.message}
                      onChange={set("message")}
                      onBlur={blur("message")}
                      error={shown("message")}
                    />

                    <Magnetic className="w-full" strength={0.15}>
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="group relative flex w-full items-center justify-center gap-3 overflow-hidden bg-gold-500 px-8 py-4 font-display text-sm font-bold uppercase tracking-[0.16em] text-navy-950 transition-colors duration-300 hover:bg-gold-400 disabled:opacity-80"
                      >
                        {status === "sending" ? (
                          <>
                            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                              <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                            </svg>
                            Envoi en cours…
                          </>
                        ) : (
                          <>
                            Envoyer le message
                            <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </>
                        )}
                      </button>
                    </Magnetic>

                    <p className="text-center text-xs text-navy-400">
                      Vos données restent au studio — jamais partagées, jamais revendues.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
