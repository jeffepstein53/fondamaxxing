export type Nature = "concept" | "theorie" | "methode" | "indicateur" | "piege" | "evenement" | "acteur";
export type Niveau = "debutant" | "intermediaire" | "expert";

export interface SousBranche {
  slug: string;
  nom: string;
  ordre: number;
}

export interface Famille {
  n: number;
  slug: string;
  nom: string;
  court: string;
  intro: string;
  sousBranches: SousBranche[];
}

export interface ConceptMeta {
  slug: string;
  titre: string;
  famille: string;
  familleN: number;
  sousBranche: string;
  ordre: number;
  nature: Nature;
  niveau: Niveau;
  essentiel: boolean;
  resume: string;
  prerequis: string[];
  lies: string[];
  statut: "a-rediger" | "redige";
  emoji?: string;
  anglais?: string;
}

export interface Concept extends ConceptMeta {
  body: string;
}

/** Version allégée envoyée au navigateur (carte, recherche, progression). */
export interface ConceptLite {
  s: string; // slug
  t: string; // titre
  f: number; // numéro de famille
  b: string; // sous-branche
  o: number; // ordre
  n: Nature;
  l: Niveau;
  e: boolean; // essentiel
  r: string; // résumé
  p: string[]; // prérequis
  w: boolean; // fiche rédigée
}

export interface FamilleLite {
  n: number;
  slug: string;
  nom: string;
  court: string;
  intro: string;
  subs: { slug: string; nom: string }[];
}

export const NATURES: Record<Nature, { label: string; court: string }> = {
  concept: { label: "Concept, notion", court: "Concept" },
  theorie: { label: "Théorie, loi, modèle", court: "Théorie" },
  methode: { label: "Méthode, outil", court: "Méthode" },
  indicateur: { label: "Indicateur, mesure", court: "Indicateur" },
  piege: { label: "Piège, idée reçue", court: "Piège" },
  evenement: { label: "Événement, cas pratique", court: "Événement" },
  acteur: { label: "Acteur, institution", court: "Acteur" },
};

export const NIVEAUX: Record<Niveau, { lettre: "D" | "I" | "E"; label: string; rang: number }> = {
  debutant: { lettre: "D", label: "Débutant", rang: 1 },
  intermediaire: { lettre: "I", label: "Intermédiaire", rang: 2 },
  expert: { lettre: "E", label: "Expert", rang: 3 },
};
