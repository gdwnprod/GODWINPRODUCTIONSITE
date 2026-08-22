/* ============================================================
   Contenu éditorial du site Godwin Production
   ============================================================ */

export type Category = "video" | "graphisme" | "animation";

export interface Project {
  id: string;
  title: string;
  category: Category;
  catLabel: string;
  year: string;
  client: string;
  service: string;
  description: string;
  image: string;
  alt: string;
  aspect: string; // classes Tailwind de ratio
}

export const CATEGORY_LABELS: Record<Category, string> = {
  video: "Vidéo",
  graphisme: "Graphisme",
  animation: "Animation 2D",
};

const IMG = {
  studio:
    "https://image.qwenlm.ai/generated-images/30b84acd-9630-42bf-ae57-a6adaedf1d02/_result.png",
  filmHorizon:
    "https://image.qwenlm.ai/generated-images/f94aa021-3a1d-420c-af82-69a853f972cf/_result.png",
  filmNuit:
    "https://image.qwenlm.ai/generated-images/47a17846-206c-4141-ba15-0b91bf7db416/_result.png",
  brandKanso:
    "https://image.qwenlm.ai/generated-images/10a35228-7ce1-4065-a78d-9cb48427ab85/_result.png",
  posterLumiere:
    "https://image.qwenlm.ai/generated-images/6ce02833-bd8e-451f-8402-cf3f96bd7a29/_result.png",
  animMilo:
    "https://image.qwenlm.ai/generated-images/1f18f5b1-49e1-4ce9-aa3f-ccb6e9a8408d/_result.png",
  animSolaris:
    "https://image.qwenlm.ai/generated-images/34f24556-6cb1-48a0-b506-7d9787f39006/_result.png",
};

export const STUDIO_IMAGE = IMG.studio;

export const PROJECTS: Project[] = [
  {
    id: "horizon",
    title: "Horizon — Film de marque",
    category: "video",
    catLabel: "Vidéo",
    year: "2025",
    client: "Groupe Horizon",
    service: "Réalisation, captation, étalonnage",
    description:
      "Un film corporate de 3 minutes pour incarner la vision d'un groupe industriel en pleine transformation. Tournage sur deux sites, direction artistique chaleureuse et étalonnage signature aux accents dorés.",
    image: IMG.filmHorizon,
    alt: "Équipe de tournage sur le plateau du film corporate Horizon",
    aspect: "aspect-[4/3]",
  },
  {
    id: "nuit-electrique",
    title: "Nuit Électrique — Aftermovie",
    category: "video",
    catLabel: "Vidéo",
    year: "2024",
    client: "Festival Nuit Électrique",
    service: "Captation live, montage, sound design",
    description:
      "Aftermovie officiel du festival : 40 000 spectateurs, 6 caméras, un montage rythmé au BPM des sets. Plus de 800 000 vues cumulées en dix jours sur les réseaux du festival.",
    image: IMG.filmNuit,
    alt: "Foule en silhouette sous les projecteurs dorés du festival",
    aspect: "aspect-[16/10]",
  },
  {
    id: "kanso",
    title: "Kanso — Identité visuelle",
    category: "graphisme",
    catLabel: "Graphisme",
    year: "2025",
    client: "Maison Kanso",
    service: "Logo, charte, papeterie, packaging",
    description:
      "Identité complète pour une maison de thé contemporaine : monogramme géométrique, système graphique décliné sur papeterie, packagings et signalétique. Un équilibre entre rigueur et chaleur artisanale.",
    image: IMG.brandKanso,
    alt: "Papeterie et cartes de visite Kanso disposées en flat lay",
    aspect: "aspect-square",
  },
  {
    id: "festival-lumiere",
    title: "Festival Lumière — Affiches",
    category: "graphisme",
    catLabel: "Graphisme",
    year: "2024",
    client: "Ville de Montreuil",
    service: "Direction artistique, print, affichage urbain",
    description:
      "Série d'affiches pour la 12ᵉ édition du festival : typographie expressive, formes découpées et palette marine & or déclinée en 14 formats, du mupi à la toile grand format.",
    image: IMG.posterLumiere,
    alt: "Série d'affiches dorées du Festival Lumière accrochées au mur",
    aspect: "aspect-[3/4]",
  },
  {
    id: "milo-phare",
    title: "Milo & le Phare — Court-métrage",
    category: "animation",
    catLabel: "Animation 2D",
    year: "2025",
    client: "Production originale",
    service: "Scénario, animation 2D, compositing",
    description:
      "Court-métrage d'animation 2D de 6 minutes, sélectionné dans 4 festivals. Un conte nocturne sur la transmission, animé image par image avec des textures granuleuses et une lumière signature.",
    image: IMG.animMilo,
    alt: "Personnage animé face à un phare lumineux dans la nuit étoilée",
    aspect: "aspect-[16/10]",
  },
  {
    id: "solaris",
    title: "Solaris — Série animée",
    category: "animation",
    catLabel: "Animation 2D",
    year: "2024",
    client: "Studio Orbite",
    service: "Character design, animation, motion design",
    description:
      "Développement visuel et animation de la saison 1 d'une série jeunesse spatiale : 26 épisodes, univers vectoriel texturé, générique en motion design et kit de personnages complet.",
    image: IMG.animSolaris,
    alt: "Illustration animée d'une fusée orbitant une planète dorée",
    aspect: "aspect-square",
  },
];

/* ---------- Services ---------- */

export interface Service {
  id: string;
  num: string;
  icon: "camera" | "pen" | "frames";
  title: string;
  tagline: string;
  description: string;
  features: string[];
}

export const SERVICES: Service[] = [
  {
    id: "video",
    num: "01",
    icon: "camera",
    title: "Production Vidéo",
    tagline: "Filmer · Raconter · Émouvoir",
    description:
      "De l'écriture du script à l'étalonnage final, nous produisons des films qui portent votre message avec justesse : films corporate, publicités, aftermovies, interviews et contenus sociaux.",
    features: [
      "Films corporate & institutionnels",
      "Spots publicitaires & brand content",
      "Aftermovies & captation d'événements",
      "Interviews, documentaires & podcasts filmés",
    ],
  },
  {
    id: "graphisme",
    num: "02",
    icon: "pen",
    title: "Graphisme",
    tagline: "Identités · Print · Digital",
    description:
      "Nous construisons des identités visuelles durables et des supports qui se remarquent : logotypes, chartes graphiques, éditions, packagings et visuels pour les réseaux sociaux.",
    features: [
      "Identité visuelle & logotypes",
      "Édition, affiches & papeterie",
      "Packaging & PLV",
      "Visuels réseaux sociaux & bannières",
    ],
  },
  {
    id: "animation",
    num: "03",
    icon: "frames",
    title: "Animation 2D",
    tagline: "Dessiner · Animer · Vivre",
    description:
      "Courts-métrages, séries, motion design ou vidéos explicatives : notre équipe d'animateurs donne une âme à vos idées, image par image, avec un univers graphique sur mesure.",
    features: [
      "Courts-métrages & séries animées",
      "Motion design & habillage",
      "Vidéos explicatives & pédagogiques",
      "Character design & univers graphiques",
    ],
  },
];

/* ---------- Processus ---------- */

export interface ProcessStep {
  num: string;
  icon: "search" | "pen" | "camera" | "sliders" | "send";
  title: string;
  description: string;
}

export const PROCESS: ProcessStep[] = [
  {
    num: "01",
    icon: "search",
    title: "Découverte & brief",
    description:
      "Nous commençons par écouter : vos objectifs, votre audience, votre univers. Un atelier de cadrage pose les fondations du projet, le planning et le budget.",
  },
  {
    num: "02",
    icon: "pen",
    title: "Conception",
    description:
      "Script, storyboard, moodboard, recherches graphiques : les intentions deviennent des directions concrètes que vous validez étape par étape.",
  },
  {
    num: "03",
    icon: "camera",
    title: "Production",
    description:
      "Tournage avec nos équipes et notre matériel cinéma, ou production des illustrations et de l'animation en studio. Vous suivez l'avancement en temps réel.",
  },
  {
    num: "04",
    icon: "sliders",
    title: "Post-production",
    description:
      "Montage, étalonnage, sound design, mixage, compositing et animations finales. Deux allers-retours de corrections sont inclus dans chaque projet.",
  },
  {
    num: "05",
    icon: "send",
    title: "Livraison & suivi",
    description:
      "Master et déclinaisons multi-formats (16:9, 9:16, 1:1), exports optimisés par plateforme, et accompagnement pour la diffusion. Nous restons disponibles après la mise en ligne.",
  },
];

/* ---------- Chiffres clés ---------- */

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: 120, suffix: "+", label: "Projets livrés" },
  { value: 8, suffix: "", label: "Années d'expérience" },
  { value: 64, suffix: "+", label: "Clients satisfaits" },
  { value: 12, suffix: "", label: "Prix & sélections" },
];

/* ---------- Navigation & liens ---------- */

export const NAV_LINKS = [
  { id: "studio", label: "Le studio" },
  { id: "services", label: "Services" },
  { id: "projets", label: "Projets" },
  { id: "processus", label: "Processus" },
  { id: "contact", label: "Contact" },
];

export const SOCIALS = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com" },
  { id: "behance", label: "Behance", href: "https://www.behance.net" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com" },
] as const;

export const MARQUEE_ITEMS = [
  "Production vidéo",
  "Graphisme",
  "Animation 2D",
  "Motion design",
  "Films corporate",
  "Identité visuelle",
  "Storytelling",
];

export const CONTACT_INFOS = [
  {
    icon: "mail" as const,
    label: "Email",
    value: "hello@godwinproduction.com",
    href: "mailto:hello@godwinproduction.com",
  },
  {
    icon: "phone" as const,
    label: "Téléphone",
    value: "+33 1 84 60 72 30",
    href: "tel:+33184607230",
  },
  {
    icon: "pin" as const,
    label: "Studio",
    value: "24 rue des Lumières, 75011 Paris",
    href: undefined,
  },
  {
    icon: "clock" as const,
    label: "Horaires",
    value: "Lun – Ven · 9h à 19h",
    href: undefined,
  },
];
