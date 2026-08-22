/* ============================================================
   Artwork — visuels 100 % autonomes (SVG dessinés sur mesure)
   Aucune dépendance réseau : chaque scène est composée de
   dégradés, formes et typographie dans la palette du studio.
   Les IDs SVG sont préfixés par scène pour éviter tout conflit.
   ============================================================ */

type ArtProps = { className?: string; label?: string };

const GRAIN = "0.8";

function Grain({ id }: { id: string }) {
  return (
    <>
      <filter id={`${id}-grain`}>
        <feTurbulence type="fractalNoise" baseFrequency={GRAIN} numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id}-grain)`} opacity="0.055" />
    </>
  );
}

function Chips({
  left,
  right,
  light = true,
}: {
  left: string;
  right: string;
  light?: boolean;
}) {
  const c = light ? "fill-navy-950/85" : "fill-navy-950/60";
  const t = light ? "#F2F6FB" : "#F2F6FB";
  return (
    <g fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="13" letterSpacing="2.5">
      <rect x="26" y="24" width={left.length * 10.2 + 30} height="30" className={c} />
      <circle cx="42" cy="39" r="4.5" fill="#E8A838" />
      <text x="56" y="44" fill={t}>
        {left}
      </text>
      <text x="100%" y="44" textAnchor="end" fill={t} opacity="0.75" dx="-30">
        {right}
      </text>
    </g>
  );
}

/* ---------- 1. Studio (hero + à propos) ---------- */

export function StudioArt({ className = "", label }: ArtProps) {
  const id = "gpw-studio";
  return (
    <svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label ?? "Plateau de tournage du studio"}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#00224A" />
          <stop offset="1" stopColor="#001224" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.72" cy="0.24" r="0.6">
          <stop offset="0" stopColor="#E8A838" stopOpacity="0.28" />
          <stop offset="1" stopColor="#E8A838" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E8A838" stopOpacity="0.5" />
          <stop offset="1" stopColor="#E8A838" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-vig`} cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.55" stopColor="#001224" stopOpacity="0" />
          <stop offset="1" stopColor="#001224" stopOpacity="0.6" />
        </radialGradient>
      </defs>

      <rect width="1200" height="900" fill={`url(#${id}-bg)`} />
      <rect width="1200" height="900" fill={`url(#${id}-glow)`} />

      {/* Sol */}
      <rect y="650" width="1200" height="250" fill="#001C38" />
      <rect y="648" width="1200" height="2" fill="#E8A838" opacity="0.22" />

      {/* Projecteur gauche + faisceau */}
      <g>
        <polygon points="252,180 900,520 900,650 210,260" fill={`url(#${id}-beam)`} opacity="0.5" />
        <line x1="230" y1="190" x2="180" y2="650" stroke="#0B3B6E" strokeWidth="7" />
        <line x1="270" y1="190" x2="330" y2="650" stroke="#0B3B6E" strokeWidth="7" />
        <line x1="250" y1="185" x2="250" y2="650" stroke="#0B3B6E" strokeWidth="4" opacity="0.6" />
        <rect x="205" y="130" width="92" height="64" rx="8" fill="#001224" stroke="#E8A838" strokeWidth="2.5" />
        <circle cx="251" cy="162" r="17" fill="#E8A838" opacity="0.9" />
      </g>

      {/* Projecteur droit (contre-jour) */}
      <g opacity="0.85">
        <polygon points="1010,230 640,560 700,650 1060,300" fill={`url(#${id}-beam)`} opacity="0.32" />
        <line x1="1020" y1="240" x2="1080" y2="650" stroke="#0B3B6E" strokeWidth="6" />
        <line x1="990" y1="240" x2="940" y2="650" stroke="#0B3B6E" strokeWidth="6" />
        <rect x="975" y="185" width="80" height="56" rx="7" fill="#001224" stroke="#86ABD2" strokeWidth="2" opacity="0.9" />
        <circle cx="1015" cy="213" r="13" fill="#F2BC5C" opacity="0.7" />
      </g>

      {/* Caméra cinéma sur pied */}
      <g>
        <line x1="700" y1="640" x2="620" y2="860" stroke="#001224" strokeWidth="10" strokeLinecap="round" />
        <line x1="760" y1="640" x2="840" y2="860" stroke="#001224" strokeWidth="10" strokeLinecap="round" />
        <line x1="730" y1="640" x2="730" y2="870" stroke="#001224" strokeWidth="8" strokeLinecap="round" />
        <rect x="640" y="520" width="180" height="112" rx="10" fill="#001224" stroke="#E8A838" strokeWidth="2.5" />
        <rect x="655" y="494" width="70" height="30" rx="5" fill="#001224" stroke="#86ABD2" strokeWidth="2" />
        <circle cx="690" cy="509" r="7" fill="#E8A838" />
        <polygon points="820,540 890,522 890,610 820,592" fill="#001224" stroke="#86ABD2" strokeWidth="2.5" />
        <rect x="886" y="514" width="26" height="104" rx="4" fill="#001224" stroke="#E8A838" strokeWidth="2.5" />
        <circle cx="700" cy="576" r="26" fill="none" stroke="#86ABD2" strokeWidth="2.5" strokeDasharray="4 5" />
        <circle cx="700" cy="576" r="10" fill="#E8A838" opacity="0.85" />
      </g>

      {/* Câble au sol */}
      <path d="M330 860 C 480 800, 560 880, 700 830 S 980 850, 1120 800" fill="none" stroke="#0B3B6E" strokeWidth="5" strokeLinecap="round" opacity="0.8" />

      {/* Poussières dans la lumière */}
      {[
        [430, 300, 3], [520, 360, 2.2], [610, 300, 2.6], [500, 440, 2], [700, 380, 3.2],
        [580, 250, 1.8], [820, 420, 2.4], [760, 320, 2], [660, 460, 2.8], [880, 350, 2.2],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#E8A838" opacity={0.25 + (i % 4) * 0.12} />
      ))}

      <rect width="1200" height="900" fill={`url(#${id}-vig)`} />
      <Grain id={id} />

      {/* Barres letterbox */}
      <rect width="1200" height="62" fill="#001224" />
      <rect y="838" width="1200" height="62" fill="#001224" />
      <Chips left="REC — STUDIO B" right="4K · 25 FPS" />
      <g fontFamily="ui-monospace, Menlo, monospace" fontSize="13" letterSpacing="2.5" fill="#F2F6FB" opacity="0.75">
        <text x="30" y="876">GODWIN PRODUCTION — PLATEAU 2</text>
        <text x="1170" y="876" textAnchor="end">SC. 07 · TK 03</text>
      </g>
    </svg>
  );
}

/* ---------- 2. Horizon — film de marque ---------- */

export function HorizonArt({ className = "", label }: ArtProps) {
  const id = "gpw-horizon";
  return (
    <svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label ?? "Image du film de marque Horizon"}>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#001C38" />
          <stop offset="0.75" stopColor="#164C86" />
          <stop offset="1" stopColor="#2C639F" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FAE3B3" />
          <stop offset="0.55" stopColor="#E8A838" />
          <stop offset="1" stopColor="#C9891F" />
        </radialGradient>
        <radialGradient id={`${id}-halo`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#E8A838" stopOpacity="0.5" />
          <stop offset="1" stopColor="#E8A838" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B3B6E" />
          <stop offset="1" stopColor="#001224" />
        </linearGradient>
      </defs>

      <rect width="1200" height="600" fill={`url(#${id}-sky)`} />
      <circle cx="600" cy="560" r="300" fill={`url(#${id}-halo)`} />
      <circle cx="600" cy="560" r="150" fill={`url(#${id}-sun)`} />

      {/* Oiseaux */}
      <g stroke="#001224" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.75">
        <path d="M330 220 q14 -14 28 0 q14 -14 28 0" />
        <path d="M420 180 q11 -11 22 0 q11 -11 22 0" />
        <path d="M840 250 q12 -12 24 0 q12 -12 24 0" />
      </g>

      {/* Mer + reflets */}
      <rect y="600" width="1200" height="300" fill={`url(#${id}-sea)`} />
      {[
        [470, 622, 260], [420, 648, 360], [500, 676, 200], [380, 706, 440],
        [460, 740, 280], [350, 778, 500], [480, 816, 240],
      ].map(([x, y, w], i) => (
        <rect key={i} x={x} y={y} width={w} height="7" rx="3.5" fill="#E8A838" opacity={0.4 - i * 0.045} />
      ))}

      {/* Silhouette voilier */}
      <g fill="#001224">
        <path d="M880 596 l8 -74 6 74 z" />
        <path d="M897 596 l5 -56 22 56 z" opacity="0.9" />
        <path d="M856 596 q40 20 84 0 l-8 14 h-68 z" />
      </g>

      {/* Silhouette caméra en amorce */}
      <g fill="#001224" stroke="#001224">
        <rect x="-30" y="640" width="250" height="150" rx="12" />
        <polygon points="218,668 300,646 300,760 218,738" />
        <rect x="296" y="636" width="30" height="134" rx="5" />
        <circle cx="90" cy="700" r="34" fill="none" stroke="#E8A838" strokeWidth="3" strokeDasharray="5 6" opacity="0.8" />
      </g>

      <Grain id={id} />
      <rect width="1200" height="62" fill="#001224" />
      <rect y="838" width="1200" height="62" fill="#001224" />
      <Chips left="REC — HORIZON" right="ÉTALONNAGE OR" />
      <g fontFamily="ui-monospace, Menlo, monospace" fontSize="13" letterSpacing="2.5" fill="#F2F6FB" opacity="0.75">
        <text x="30" y="876">FILM DE MARQUE — 03:12</text>
        <text x="1170" y="876" textAnchor="end">F/2.8 · ISO 800</text>
      </g>
    </svg>
  );
}

/* ---------- 3. Nuit Électrique — aftermovie ---------- */

export function NuitArt({ className = "", label }: ArtProps) {
  const id = "gpw-nuit";
  return (
    <svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label ?? "Aftermovie du festival Nuit Électrique"}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#001224" />
          <stop offset="1" stopColor="#00224A" />
        </linearGradient>
        <linearGradient id={`${id}-cone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2BC5C" stopOpacity="0.55" />
          <stop offset="1" stopColor="#E8A838" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-haze`} cx="0.5" cy="0.75" r="0.65">
          <stop offset="0" stopColor="#2C639F" stopOpacity="0.55" />
          <stop offset="1" stopColor="#2C639F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-flare`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E8A838" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FAE3B3" stopOpacity="0.85" />
          <stop offset="1" stopColor="#E8A838" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1200" height="750" fill={`url(#${id}-bg)`} />
      <rect width="1200" height="750" fill={`url(#${id}-haze)`} />

      {/* Faisceaux */}
      <polygon points="300,-20 60,750 300,750" fill={`url(#${id}-cone)`} opacity="0.5" />
      <polygon points="520,-20 300,750 560,750" fill={`url(#${id}-cone)`} opacity="0.34" />
      <polygon points="760,-20 700,750 950,750" fill={`url(#${id}-cone)`} opacity="0.42" />
      <polygon points="980,-20 930,750 1180,750" fill={`url(#${id}-cone)`} opacity="0.3" />

      {/* Scène */}
      <rect x="430" y="560" width="340" height="14" fill="#E8A838" opacity="0.85" />
      <g fill="#001224" stroke="#E8A838" strokeWidth="2">
        <rect x="470" y="470" width="10" height="92" />
        <rect x="720" y="470" width="10" height="92" />
        <rect x="462" y="458" width="276" height="14" rx="4" />
      </g>
      <circle cx="600" cy="520" r="26" fill="#001224" stroke="#F2BC5C" strokeWidth="2.5" />
      <rect x="588" y="540" width="24" height="34" rx="8" fill="#001224" stroke="#F2BC5C" strokeWidth="2.5" />

      {/* Foule */}
      <path
        d="M0 750 L0 668 q30 -26 60 0 q14 -34 34 -6 l10 -40 12 38 q26 -22 52 -2 l8 -34 14 36 q30 -26 58 -2 l6 -30 12 30 q28 -24 54 -2 l10 -44 14 42 q26 -20 52 0 l8 -32 12 32 q30 -28 60 -4 l6 -26 10 28 q28 -22 54 0 l12 -46 14 44 q26 -18 52 2 l8 -30 12 32 q30 -26 58 -2 l6 -36 12 36 q28 -22 56 0 l10 -42 14 40 q26 -20 52 -2 l8 -30 12 32 q30 -24 58 0 l10 -40 12 38 q26 -22 54 -2 L1200 750 Z"
        fill="#001224"
      />
      {/* Bras levés */}
      <g stroke="#001224" strokeWidth="9" strokeLinecap="round">
        <line x1="120" y1="640" x2="104" y2="560" />
        <line x1="330" y1="630" x2="352" y2="548" />
        <line x1="560" y1="640" x2="540" y2="556" />
        <line x1="880" y1="632" x2="900" y2="548" />
        <line x1="1080" y1="644" x2="1062" y2="562" />
      </g>

      {/* Confettis */}
      {[
        [180, 180, 0], [260, 120, 20], [420, 220, -15], [700, 140, 30], [860, 200, 10],
        [1020, 120, -25], [940, 320, 15], [300, 330, -10], [620, 90, 25], [1120, 260, 5],
      ].map(([x, y, r], i) => (
        <rect key={i} x={x} y={y} width="9" height="14" rx="2" transform={`rotate(${r} ${x} ${y})`} fill={i % 3 === 0 ? "#F2BC5C" : i % 3 === 1 ? "#86ABD2" : "#E8A838"} opacity="0.8" />
      ))}

      {/* Flare anamorphique */}
      <rect x="0" y="302" width="1200" height="4" fill={`url(#${id}-flare)`} opacity="0.7" />
      <circle cx="600" cy="304" r="9" fill="#FAE3B3" opacity="0.9" />

      <Grain id={id} />
      <Chips left="REC — LIVE" right="APRESMOVIE 2024" />
    </svg>
  );
}

/* ---------- 4. Kanso — identité visuelle ---------- */

export function KansoArt({ className = "", label }: ArtProps) {
  const id = "gpw-kanso";
  return (
    <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label ?? "Identité visuelle Kanso en flat lay"}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00224A" />
          <stop offset="1" stopColor="#001C38" />
        </linearGradient>
        <pattern id={`${id}-grid`} width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M50 0H0V50" fill="none" stroke="#86ABD2" strokeWidth="1" opacity="0.12" />
        </pattern>
      </defs>

      <rect width="1000" height="1000" fill={`url(#${id}-bg)`} />
      <rect width="1000" height="1000" fill={`url(#${id}-grid)`} />

      {/* Monogramme géant en filigrane */}
      <g transform="translate(700 260) scale(3.4)" opacity="0.28">
        <path d="M50.8 18.8 A23 23 0 1 0 50.8 45.2" fill="none" stroke="#E8A838" strokeWidth="4" strokeLinecap="round" />
        <path d="M37 24 L37 40 L53 32 Z" fill="#E8A838" />
      </g>

      {/* Carte 1 */}
      <g transform="rotate(-7 300 380)">
        <rect x="120" y="300" width="360" height="205" rx="6" fill="#001224" stroke="#E8A838" strokeWidth="2" />
        <g transform="translate(150 330) scale(0.85)">
          <path d="M50.8 18.8 A23 23 0 1 0 50.8 45.2" fill="none" stroke="#E8A838" strokeWidth="5" strokeLinecap="round" />
          <path d="M37 24 L37 40 L53 32 Z" fill="#E8A838" />
        </g>
        <text x="150" y="430" fontFamily="Syne, sans-serif" fontWeight="700" fontSize="30" letterSpacing="6" fill="#F2F6FB">
          KANSO
        </text>
        <text x="150" y="462" fontFamily="ui-monospace, Menlo, monospace" fontSize="13" letterSpacing="3" fill="#86ABD2">
          MAISON DE THÉ — PARIS
        </text>
      </g>

      {/* Carte 2 */}
      <g transform="rotate(4 640 600)">
        <rect x="460" y="520" width="360" height="205" rx="6" fill="#E8A838" />
        <text x="500" y="610" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="58" fill="#001224">
          煎
        </text>
        <text x="500" y="662" fontFamily="ui-monospace, Menlo, monospace" fontSize="13" letterSpacing="3" fill="#001224" opacity="0.75">
          L'ART DE L'INFUSION
        </text>
        <rect x="500" y="682" width="120" height="3" fill="#001224" opacity="0.6" />
      </g>

      {/* Carnet */}
      <g transform="rotate(-3 330 730)">
        <rect x="180" y="620" width="300" height="230" rx="8" fill="#0B3B6E" stroke="#86ABD2" strokeWidth="2" />
        <line x1="210" y1="620" x2="210" y2="850" stroke="#E8A838" strokeWidth="3" />
        <text x="240" y="700" fontFamily="Syne, sans-serif" fontWeight="700" fontSize="24" letterSpacing="4" fill="#F2F6FB">
          CHARTES
        </text>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="240" y={724 + i * 24} width={200 - i * 30} height="4" rx="2" fill="#86ABD2" opacity="0.55" />
        ))}
      </g>

      {/* Cotations graphiques */}
      <g stroke="#E8A838" strokeWidth="1.6" opacity="0.8">
        <line x1="120" y1="270" x2="480" y2="270" />
        <line x1="120" y1="262" x2="120" y2="278" />
        <line x1="480" y1="262" x2="480" y2="278" />
      </g>
      <text x="300" y="256" textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace" fontSize="14" letterSpacing="2" fill="#E8A838">
        85 × 55 — DORURE À CHAUD
      </text>

      <Grain id={id} />
    </svg>
  );
}

/* ---------- 5. Festival Lumière — affiches ---------- */

export function LumiereArt({ className = "", label }: ArtProps) {
  const id = "gpw-lum";
  return (
    <svg viewBox="0 0 900 1200" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label ?? "Affiche du Festival Lumière"}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2BC5C" />
          <stop offset="1" stopColor="#E8A838" />
        </linearGradient>
        <clipPath id={`${id}-arch`}>
          <path d="M250 560 v-150 a200 200 0 0 1 400 0 v150 z" />
        </clipPath>
      </defs>

      <rect width="900" height="1200" fill={`url(#${id}-bg)`} />

      {/* Soleil rayonnant dans l'arche */}
      <path d="M250 560 v-150 a200 200 0 0 1 400 0 v150 z" fill="#001C38" />
      <g clipPath={`url(#${id}-arch)`}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={i}
            x="443"
            y="180"
            width="14"
            height="400"
            fill="#E8A838"
            opacity={i % 2 === 0 ? 0.9 : 0.45}
            transform={`rotate(${i * 15} 450 560)`}
          />
        ))}
        <circle cx="450" cy="560" r="92" fill="#FAE3B3" />
      </g>
      <path d="M250 560 v-150 a200 200 0 0 1 400 0 v150" fill="none" stroke="#001224" strokeWidth="8" />

      {/* Typographie affiche */}
      <text x="450" y="760" textAnchor="middle" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="128" letterSpacing="8" fill="#001224">
        LUMIÈRE
      </text>
      <rect x="180" y="800" width="540" height="6" fill="#001224" />
      <text x="450" y="862" textAnchor="middle" fontFamily="Syne, sans-serif" fontWeight="700" fontSize="34" letterSpacing="14" fill="#001224">
        FESTIVAL — 12ᵉ ÉDITION
      </text>
      <text x="450" y="916" textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace" fontSize="20" letterSpacing="5" fill="#001224" opacity="0.75">
        14 — 22 JUIN · MONTREUIL
      </text>

      {/* Trame demi-teinte */}
      <g fill="#001224">
        {Array.from({ length: 18 }).map((_, r) =>
          Array.from({ length: 26 }).map((__, c) => (
            <circle key={`${r}-${c}`} cx={30 + c * 34} cy={990 + r * 12} r={Math.max(0.6, 4.4 - r * 0.32)} opacity="0.8" />
          ))
        )}
      </g>

      {/* Repères d'impression */}
      <g stroke="#001224" strokeWidth="3" opacity="0.65">
        <path d="M40 60 v-20 h20" fill="none" />
        <path d="M860 60 v-20 h-20" fill="none" />
        <path d="M40 1140 v20 h20" fill="none" />
        <path d="M860 1140 v20 h-20" fill="none" />
      </g>

      <Grain id={id} />
    </svg>
  );
}

/* ---------- 6. Milo & le Phare — court-métrage ---------- */

export function MiloArt({ className = "", label }: ArtProps) {
  const id = "gpw-milo";
  return (
    <svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label ?? "Scène du court-métrage Milo et le Phare"}>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#001224" />
          <stop offset="1" stopColor="#0B3B6E" />
        </linearGradient>
        <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F2BC5C" stopOpacity="0.7" />
          <stop offset="1" stopColor="#F2BC5C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#164C86" />
          <stop offset="1" stopColor="#001C38" />
        </linearGradient>
      </defs>

      <rect width="1200" height="750" fill={`url(#${id}-sky)`} />

      {/* Étoiles */}
      {[
        [90, 80, 2.4], [200, 150, 1.6], [320, 60, 2], [430, 190, 1.4], [540, 100, 2.6],
        [660, 60, 1.5], [760, 170, 2], [1050, 90, 2.2], [1130, 200, 1.6], [150, 260, 1.8],
        [380, 300, 1.3], [620, 250, 1.7], [90, 400, 1.5], [500, 330, 2.1],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#F2F6FB" opacity={0.35 + (i % 3) * 0.2} />
      ))}
      {/* Étoile filante */}
      <line x1="700" y1="70" x2="820" y2="130" stroke="#F2F6FB" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

      {/* Lune */}
      <circle cx="250" cy="150" r="46" fill="#FAE3B3" />
      <circle cx="268" cy="138" r="42" fill="#001224" opacity="0.9" />

      {/* Mer */}
      <rect y="560" width="1200" height="190" fill={`url(#${id}-sea)`} />
      <g stroke="#86ABD2" strokeWidth="3" strokeLinecap="round" opacity="0.4" fill="none">
        <path d="M60 610 q40 -14 80 0 t80 0" />
        <path d="M340 650 q40 -14 80 0 t80 0" />
        <path d="M180 700 q40 -14 80 0 t80 0" />
        <path d="M520 600 q40 -14 80 0 t80 0" />
      </g>

      {/* Falaise + phare */}
      <path d="M820 750 L860 560 Q 900 500 980 505 L1200 520 L1200 750 Z" fill="#001C38" />
      <path d="M860 560 Q 900 500 980 505 L1030 508 L1000 560 Z" fill="#00224A" />
      <g>
        <polygon points="985,330 1200,240 1200,300 992,352" fill={`url(#${id}-beam)`} opacity="0.55" />
        <polygon points="985,330 700,270 700,330 980,352" fill={`url(#${id}-beam)`} opacity="0.35" transform="scale(-1 1) translate(-1680 0)" />
        <rect x="940" y="340" width="52" height="40" rx="4" fill="#001224" stroke="#F2BC5C" strokeWidth="3" />
        <circle cx="966" cy="360" r="11" fill="#FAE3B3" />
        <rect x="948" y="380" width="36" height="128" fill="#F2F6FB" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x="948" y={396 + i * 40} width="36" height="18" fill="#0B3B6E" />
        ))}
        <path d="M948 508 h36 l10 30 h-56 z" fill="#F2F6FB" />
        <path d="M936 328 h60 l-8 -16 h-44 z" fill="#001224" stroke="#F2BC5C" strokeWidth="2.5" />
      </g>

      {/* Milo */}
      <g>
        <line x1="268" y1="618" x2="262" y2="668" stroke="#001224" strokeWidth="9" strokeLinecap="round" />
        <line x1="286" y1="618" x2="292" y2="668" stroke="#001224" strokeWidth="9" strokeLinecap="round" />
        <rect x="252" y="560" width="50" height="66" rx="22" fill="#001224" />
        <circle cx="277" cy="540" r="24" fill="#001224" />
        <path d="M296 566 q52 8 78 -14 q-30 34 -80 28 z" fill="#E8A838" />
        <path d="M296 574 q40 14 60 2 q-26 22 -62 10 z" fill="#C9891F" />
      </g>

      <Grain id={id} />
      <rect width="1200" height="52" fill="#001224" />
      <rect y="698" width="1200" height="52" fill="#001224" />
      <Chips left="MILO & LE PHARE" right="ANIMATION 2D — 06:00" />
    </svg>
  );
}

/* ---------- 7. Solaris — série animée ---------- */

export function SolarisArt({ className = "", label }: ArtProps) {
  const id = "gpw-solaris";
  return (
    <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label ?? "Univers de la série animée Solaris"}>
      <defs>
        <radialGradient id={`${id}-bg`} cx="0.3" cy="0.25" r="1">
          <stop offset="0" stopColor="#0B3B6E" />
          <stop offset="1" stopColor="#001224" />
        </radialGradient>
        <linearGradient id={`${id}-planet`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2BC5C" />
          <stop offset="1" stopColor="#C9891F" />
        </linearGradient>
      </defs>

      <rect width="1000" height="1000" fill={`url(#${id}-bg)`} />

      {/* Étoiles */}
      {[
        [120, 120, 2.6], [240, 80, 1.6], [420, 160, 2.2], [640, 90, 1.8], [840, 150, 2.8],
        [920, 320, 1.6], [80, 360, 2], [180, 560, 1.5], [60, 760, 2.4], [900, 620, 2],
        [760, 420, 1.4], [520, 60, 1.6], [960, 80, 2], [360, 300, 1.3],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#F2F6FB" opacity={0.3 + (i % 4) * 0.16} />
      ))}
      <g stroke="#86ABD2" strokeWidth="2" opacity="0.6" strokeLinecap="round">
        <path d="M700 220 v16 M692 228 h16" />
        <path d="M160 250 v14 M153 257 h14" />
        <path d="M860 470 v14 M853 477 h14" />
      </g>

      {/* Planète + anneau */}
      <g transform="rotate(-18 320 760)">
        <ellipse cx="320" cy="760" rx="300" ry="66" fill="none" stroke="#86ABD2" strokeWidth="14" opacity="0.5" />
      </g>
      <circle cx="320" cy="760" r="185" fill={`url(#${id}-planet)`} />
      <path d="M160 700 q160 -60 320 0" fill="none" stroke="#001224" strokeWidth="16" opacity="0.18" strokeLinecap="round" />
      <path d="M150 790 q170 60 340 0" fill="none" stroke="#001224" strokeWidth="20" opacity="0.14" strokeLinecap="round" />
      <circle cx="255" cy="700" r="26" fill="#001224" opacity="0.16" />
      <circle cx="390" cy="830" r="38" fill="#001224" opacity="0.14" />
      <g transform="rotate(-18 320 760)">
        <path d="M20 760 a300 66 0 0 0 300 66" fill="none" stroke="#E8A838" strokeWidth="14" opacity="0.9" />
      </g>

      {/* Lune */}
      <circle cx="830" cy="760" r="46" fill="#86ABD2" />
      <circle cx="816" cy="748" r="10" fill="#4E7FB5" />
      <circle cx="846" cy="776" r="7" fill="#4E7FB5" />

      {/* Fusée + trajectoire */}
      <path d="M120 180 Q 420 120 640 330" fill="none" stroke="#E8A838" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" opacity="0.85" />
      <g transform="translate(660 350) rotate(38)">
        <path d="M0 -64 Q 34 -20 26 34 L-26 34 Q -34 -20 0 -64 Z" fill="#F2F6FB" />
        <circle cx="0" cy="-14" r="13" fill="#164C86" stroke="#001224" strokeWidth="3" />
        <path d="M-26 10 L-52 44 L-24 38 Z" fill="#E8A838" />
        <path d="M26 10 L52 44 L24 38 Z" fill="#E8A838" />
        <path d="M-14 36 L0 62 L14 36 Z" fill="#C9891F" />
        <path d="M-9 40 Q 0 78 9 40 Q 0 58 -9 40 Z" fill="#F2BC5C" opacity="0.9" />
      </g>

      <Grain id={id} />
      <Chips left="SOLARIS — S01" right="26 ÉPISODES" />
    </svg>
  );
}

/* ---------- Registre ---------- */

export type ArtId = "studio" | "horizon" | "nuit" | "kanso" | "lumiere" | "milo" | "solaris";

const REGISTRY: Record<ArtId, (p: ArtProps) => ReturnType<typeof StudioArt>> = {
  studio: StudioArt,
  horizon: HorizonArt,
  nuit: NuitArt,
  kanso: KansoArt,
  lumiere: LumiereArt,
  milo: MiloArt,
  solaris: SolarisArt,
};

export default function Artwork({ id, ...props }: ArtProps & { id: ArtId }) {
  const Cmp = REGISTRY[id];
  return <Cmp {...props} />;
}
