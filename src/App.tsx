import { Component, useEffect, useState, type ReactNode } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import { BackToTop, CustomCursor, ScrollProgress } from "./components/Cursor";

/* ============================================================
   Godwin Production — one-page
   Preloader → Hero → Studio → Services → Portfolio →
   Processus → Contact → Footer
   ============================================================ */

/* ---------- Filet de sécurité : jamais d'écran blanc ---------- */

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-navy-950 px-6 text-center">
          <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
            <path
              d="M50.8 18.8 A23 23 0 1 0 50.8 45.2"
              fill="none"
              stroke="#F2F6FB"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path d="M37 24 L37 40 L53 32 Z" fill="#E8A838" />
          </svg>
          <h1 className="mt-6 font-display text-2xl font-bold text-ink">
            Un incident de plateau…
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-navy-200">
            Quelque chose a interrompu le rendu. Rechargez la page — si le problème
            persiste, écrivez-nous à hello@godwinproduction.com.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-8 bg-gold-500 px-7 py-3.5 font-display text-sm font-bold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-gold-400"
          >
            Recharger la page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [ready, setReady] = useState(false);

  /* Verrouille le scroll pendant le preloader */
  useEffect(() => {
    document.body.style.overflow = ready ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ready]);

  /* Garde-fou : le preloader ne peut jamais bloquer l'accès au site */
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 5000);
    return () => clearTimeout(t);
  }, []);

  return (
    <ErrorBoundary>
      {/* Lien d'évitement (accessibilité clavier) */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold-500 focus:px-5 focus:py-3 focus:font-semibold focus:text-navy-950"
      >
        Aller au contenu principal
      </a>

      <ScrollProgress />
      <CustomCursor />
      <div className="noise-layer" aria-hidden="true" />

      {!ready && <Preloader onDone={() => setReady(true)} />}

      <Navbar />

      <main id="main">
        <Hero started={ready} />
        <About />
        <Services />
        <Portfolio />
        <Process />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </ErrorBoundary>
  );
}
