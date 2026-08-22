import { useEffect, useState } from "react";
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

export default function App() {
  const [ready, setReady] = useState(false);

  /* Verrouille le scroll pendant le preloader */
  useEffect(() => {
    document.body.style.overflow = ready ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ready]);

  return (
    <>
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
    </>
  );
}
